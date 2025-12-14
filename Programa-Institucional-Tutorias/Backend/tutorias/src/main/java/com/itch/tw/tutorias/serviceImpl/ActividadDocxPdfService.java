package com.itch.tw.tutorias.serviceImpl;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.file.Files;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.concurrent.TimeUnit;
import java.util.stream.Collectors;

import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.usermodel.XWPFParagraph;
import org.apache.poi.xwpf.usermodel.XWPFRun;
import org.apache.poi.xwpf.usermodel.XWPFTable;
import org.apache.poi.xwpf.usermodel.XWPFTableCell;
import org.apache.poi.xwpf.usermodel.XWPFTableRow;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.ActividadDetallesDto;
import com.itch.tw.tutorias.dto.SemestreDto;
import com.itch.tw.tutorias.service.ActividadService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class ActividadDocxPdfService {

    private final ActividadService actividadService;

    @Value("${libreoffice.soffice.path:soffice}")
    private String sofficePath;
    


    @Transactional(readOnly = true)
    public byte[] generarPdfActividadesPorSemestre(Integer numeroSemestre, Integer carreraId) {
        // Obtener todos los detalles (método existente)
        List<ActividadDetallesDto> actividades = actividadService.getDetallesDeTodasLasActividades();

        if (actividades == null || actividades.isEmpty()) {
            throw new RuntimeException("No hay actividades registradas en el sistema.");
        }

        // Filtrar actividades del semestre (robusto ante semestres nulos)
        List<ActividadDetallesDto> filtradas = actividades.stream()
                .filter(a -> a.getSemestres() != null &&
                        a.getSemestres().stream()
                                .anyMatch(s -> Objects.equals(s.getNumeroSemestre(), numeroSemestre)))
                .collect(Collectors.toList());

        if (filtradas.isEmpty()) {
            throw new RuntimeException("No se encontraron actividades para el semestre " + numeroSemestre);
        }

        // Si se pasó carreraId, filtrar por carrera usando IDs (no asumimos que DTO contiene carreras)
        if (carreraId != null) {
            // Se espera que exista este método en actividadService; abajo incluyo cómo implementarlo si no existe.
            Set<Long> idsPorCarrera = actividadService.getIdsActividadesPorCarrera(carreraId)
                    .stream().collect(Collectors.toSet());

            filtradas = filtradas.stream()
                    .filter(a -> a.getIdActividad() != null && idsPorCarrera.contains(a.getIdActividad()))
                    .collect(Collectors.toList());

            if (filtradas.isEmpty()) {
                throw new RuntimeException("No se encontraron actividades para semestre " + numeroSemestre +
                        " y carrera " + carreraId);
            }
        }

        try (InputStream templateIs = getClass().getResourceAsStream("/templates/Propuesta_PAT.docx")) {
            if (templateIs == null) {
                throw new RuntimeException("No se encontró la plantilla: /templates/Propuesta_PAT.docx");
            }

            XWPFDocument doc = new XWPFDocument(templateIs);

            // Reemplazar ${PERIODO}
            String periodo = filtradas.stream()
                    .flatMap(a -> a.getSemestres().stream())
                    .filter(s -> Objects.equals(s.getNumeroSemestre(), numeroSemestre))
                    .map(SemestreDto::getPeriodo)
                    .findFirst()
                    .orElse("Periodo sin especificar");

            Map<String, String> headerReplacements = new HashMap<>();
            headerReplacements.put("${PERIODO}", periodo.toUpperCase());
            replaceInParagraphs(doc.getParagraphs(), headerReplacements);
            for (XWPFTable t : doc.getTables()) {
                for (XWPFTableRow r : t.getRows()) {
                    for (XWPFTableCell c : r.getTableCells()) {
                        replaceInParagraphs(c.getParagraphs(), headerReplacements);
                    }
                }
            }

            // Buscar tabla de actividades
            XWPFTable tablaActividades = null;
            for (XWPFTable table : doc.getTables()) {
                String tableText = table.getText();
                if (tableText != null && tableText.contains("ACTIVIDAD") && tableText.contains("EVIDENCIAS")) {
                    tablaActividades = table;
                    break;
                }
            }

            if (tablaActividades == null) {
                throw new RuntimeException("No se encontró la tabla de actividades en la plantilla.");
            }

            // Fila plantilla (buscar la que contiene ${ACTIVIDAD})
            XWPFTableRow templateRow = null;
            int templateRowIndex = -1;
            for (int i = 0; i < tablaActividades.getRows().size(); i++) {
                XWPFTableRow row = tablaActividades.getRow(i);
                StringBuilder rowText = new StringBuilder();
                for (XWPFTableCell cell : row.getTableCells()) {
                    rowText.append(cell.getText()).append(" ");
                }
                if (rowText.toString().contains("${ACTIVIDAD}")) {
                    templateRow = row;
                    templateRowIndex = i;
                    break;
                }
            }

            if (templateRow == null) {
                throw new RuntimeException("No se encontró la fila plantilla con marcador ${ACTIVIDAD}.");
            }

            // Limpiar filas después de la plantilla
            while (tablaActividades.getNumberOfRows() > templateRowIndex + 1) {
                tablaActividades.removeRow(templateRowIndex + 1);
            }

            // Llenar filas con actividades (clonar la fila plantilla)
            for (ActividadDetallesDto act : filtradas) {
                // Insertar fila nueva en la posición siguiente a la plantilla
                XWPFTableRow newRow = tablaActividades.insertNewTableRow(templateRowIndex + 1);

                // Para cada celda de la plantilla, copiar contenido y formato
                for (int c = 0; c < templateRow.getTableCells().size(); c++) {
                    XWPFTableCell templateCell = templateRow.getCell(c);
                    XWPFTableCell newCell = newRow.addNewTableCell();

                    if (templateCell.getCTTc().getTcPr() != null) {
                        newCell.getCTTc().setTcPr(templateCell.getCTTc().getTcPr());
                    }

                    // Copiar párrafos y runs
                    for (XWPFParagraph p : templateCell.getParagraphs()) {
                        XWPFParagraph newP = newCell.addParagraph();
                        if (p.getCTP() != null && p.getCTP().getPPr() != null) {
                            newP.getCTP().setPPr(p.getCTP().getPPr());
                        }
                        if (p.getRuns() != null) {
                            for (XWPFRun r : p.getRuns()) {
                                XWPFRun newR = newP.createRun();
                                if (r.getCTR() != null && r.getCTR().getRPr() != null) {
                                    newR.getCTR().setRPr(r.getCTR().getRPr());
                                }
                                String text = r.getText(0);
                                if (text != null) newR.setText(text);
                            }
                        }
                    }
                }

                // Preparar mapa de reemplazos por actividad
                Map<String, String> replacements = new HashMap<>();
                replacements.put("${SEMANA}", act.getNumeroSemana() != 0 ? String.valueOf(act.getNumeroSemana()) : "");
                replacements.put("${FECHA}", act.getFecha() != null ? act.getFecha().toString() : "");
                replacements.put("${ACTIVIDAD}", act.getNombreActividad() != null ? act.getNombreActividad() : "");
                replacements.put("${MATERIALES}", act.getMateriales() != null ?
                        act.getMateriales().stream().map(m -> m.getDescripcion()).collect(Collectors.joining(", ")) : "");
                replacements.put("${RESPONSABLES}", act.getResponsables() != null ?
                        act.getResponsables().stream().map(r -> r.getNombreResponsable()).collect(Collectors.joining(", ")) : "");
                replacements.put("${EVIDENCIAS}", act.getEvidencias() != null ?
                        act.getEvidencias().stream().map(e -> e.getDescripcion()).collect(Collectors.joining(", ")) : "");

                // Aplicar reemplazos dentro de las celdas clonadas
                for (XWPFTableCell cell : newRow.getTableCells()) {
                    replaceInParagraphs(cell.getParagraphs(), replacements);
                }
            }

            // Eliminar la fila plantilla original
            tablaActividades.removeRow(templateRowIndex);

            // Guardar temporal .docx
            File tempDocx = Files.createTempFile("actividades_", ".docx").toFile();
            try (FileOutputStream fos = new FileOutputStream(tempDocx)) {
                doc.write(fos);
            }

            // Convertir a PDF (uso de tu método existente convertDocxToPdf)
            File pdf = convertDocxToPdf(tempDocx); // asumo que este método existe y devuelve File
            byte[] pdfBytes = Files.readAllBytes(pdf.toPath());

            // Limpiar temporales
            tempDocx.delete();
            pdf.delete();

            return pdfBytes;

        } catch (Exception e) {
            throw new RuntimeException("Error generando PDF de actividades: " + e.getMessage(), e);
        }
    }
    


    // 🔁 Clonar fila plantilla con estilo y contenido
    private XWPFTableRow copyTableRowWithStyle(XWPFTable table, XWPFTableRow sourceRow) {
        XWPFTableRow newRow = table.createRow();
        int numCells = sourceRow.getTableCells().size();

        while (newRow.getTableCells().size() < numCells) {
            newRow.addNewTableCell();
        }

        for (int i = 0; i < numCells; i++) {
            XWPFTableCell srcCell = sourceRow.getCell(i);
            XWPFTableCell destCell = newRow.getCell(i);

            destCell.getCTTc().set(srcCell.getCTTc().copy());
        }
        return newRow;
    }

    // 🔁 Reemplazo de texto genérico
    private void replaceInParagraphs(List<XWPFParagraph> paragraphs, Map<String, String> replacements) {
        for (XWPFParagraph p : paragraphs) {
            List<XWPFRun> runs = p.getRuns();
            if (runs == null) continue;

            StringBuilder text = new StringBuilder();
            for (XWPFRun r : runs)
                text.append(r.getText(0) == null ? "" : r.getText(0));

            String replaced = text.toString();
            boolean changed = false;

            for (Map.Entry<String, String> entry : replacements.entrySet()) {
                if (replaced.contains(entry.getKey())) {
                    replaced = replaced.replace(entry.getKey(), entry.getValue());
                    changed = true;
                }
            }

            if (changed) {
                for (int i = runs.size() - 1; i >= 0; i--) p.removeRun(i);
                XWPFRun newRun = p.createRun();
                newRun.setText(replaced, 0);
            }
        }
    }

    // 🔄 Conversión a PDF
    private File convertDocxToPdf(File docxFile) throws IOException, InterruptedException {
        File outDir = docxFile.getParentFile();
        ProcessBuilder pb = new ProcessBuilder(
                sofficePath, "--headless", "--convert-to", "pdf",
                "--outdir", outDir.getAbsolutePath(), docxFile.getAbsolutePath());
        pb.redirectErrorStream(true);
        Process p = pb.start();

        try (BufferedReader reader = new BufferedReader(new InputStreamReader(p.getInputStream()))) {
            String line;
            while ((line = reader.readLine()) != null) {
                log.debug("[soffice] {}", line);
            }
        }

        boolean finished = p.waitFor(60, TimeUnit.SECONDS);
        if (!finished) {
            p.destroyForcibly();
            throw new RuntimeException("Conversión a PDF con LibreOffice tardó demasiado.");
        }

        File pdf = new File(outDir, docxFile.getName().replace(".docx", ".pdf"));
        if (!pdf.exists()) throw new RuntimeException("Error al convertir DOCX a PDF con LibreOffice.");
        return pdf;
    }
}

