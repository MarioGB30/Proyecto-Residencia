package com.itch.tw.tutorias.serviceImpl;

import java.io.*;
import java.nio.file.Files;
import java.time.LocalDate;
import java.time.format.TextStyle;
import java.util.*;
import java.util.concurrent.TimeUnit;
import java.util.Locale;

import org.apache.poi.xwpf.usermodel.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.AlumnoInfoDto;
import com.itch.tw.tutorias.entity.Empleado;
import com.itch.tw.tutorias.repository.AlumnoRepository;
import com.itch.tw.tutorias.repository.EmpleadoRepository;
import com.itch.tw.tutorias.service.PDFServiceAnexoXVI;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class PDFServiceAnexoXVIImpl implements PDFServiceAnexoXVI {

    private final AlumnoRepository alumnoRepository;
    private final EmpleadoRepository empleadoRepository;

    @Value("${libreoffice.soffice.path:soffice}")
    private String sofficePath;

    @Override
    @Transactional(readOnly = true)
    public byte[] generarAnexoXVI(Long idAlumno) {

        // ============================
        // 1️⃣ Obtener la información del alumno
        // ============================
        AlumnoInfoDto info = alumnoRepository.obtenerInfoAlumno(idAlumno);

        if (info == null) {
            throw new RuntimeException("No se encontró información del alumno con ID " + idAlumno);
        }

        // ============================
        // 2️⃣ Obtener firmantes automáticamente
        // ============================

        // JEFE/JEFA DEL DEPTO DE DESARROLLO ACADÉMICO
        Empleado firmante = empleadoRepository.obtenerFirmanteDepartamentoDesarrollo();
        if (firmante == null) {
            throw new RuntimeException("No se encontró la persona encargada del Departamento de Desarrollo Académico.");
        }

        // SUBDIRECTOR ACADÉMICO
        Empleado subdirector = empleadoRepository.obtenerSubdirector();
        if (subdirector == null) {
            throw new RuntimeException("No se encontró al Subdirector Académico.");
        }

        // ============================
        // 3️⃣ Generar la fecha actual en formato largo
        // ============================
        LocalDate hoy = LocalDate.now();
        String fechaLarga = String.format(
                "a los %d días del mes de %s de %d",
                hoy.getDayOfMonth(),
                hoy.getMonth().getDisplayName(TextStyle.FULL, new Locale("es", "MX")),
                hoy.getYear()
        );

        // ============================
        // 4️⃣ Cargar plantilla WORD
        // ============================
        try (InputStream templateIs = getClass().getResourceAsStream("/templates/ANEXO_XVI.docx")) {

            if (templateIs == null) {
                throw new RuntimeException("No se encontró la plantilla ANEXO_XVI.docx");
            }

            XWPFDocument doc = new XWPFDocument(templateIs);

            // ============================
            // 5️⃣ Preparar todos los reemplazos del documento
            // ============================
            Map<String, String> rep = new HashMap<>();

            rep.put("${NOMBRE_ALUMNO}", info.getNombreAlumno().toUpperCase() +" "+info.getApellidosAlumno().toUpperCase());
            rep.put("${NUMERO_CONTROL}", info.getNumeroControl());
            rep.put("${CARRERA}", info.getCarrera().toUpperCase());
            rep.put("${PERIODO_ESCOLAR}", info.getPeriodo().toUpperCase());

            // Firmantes
            rep.put("${NOMBRE_FIRMANTE}", firmante.getNombreEmpleado());
            rep.put("${PUESTO_FIRMANTE}", firmante.getPuesto().getNombre());

            rep.put("${NOMBRE_SUBDIRECTOR}", subdirector.getNombreEmpleado());
            rep.put("${PUESTO_SUBDIRECTOR}", subdirector.getPuesto().getNombre());

            // Datos adicionales del formato
            rep.put("${PROGRAMA}", "PROGRAMA INSTITUCIONAL DE TUTORÍAS (PIT)");
            rep.put("${TIPO_PARTICIPACION}", "TUTORADO");
            rep.put("${DESEMPENO}", "BUENO");
            rep.put("${VALOR_NUMERICO}", "2.00");
            rep.put("${CREDITOS}", "1");
            rep.put("${FECHA_EMISION}", fechaLarga);

            // ============================
            // 6️⃣ Reemplazar en todo el documento (tablas + párrafos)
            // ============================
            replaceInParagraphs(doc.getParagraphs(), rep);

            for (XWPFTable table : doc.getTables()) {
                for (XWPFTableRow row : table.getRows()) {
                    for (XWPFTableCell cell : row.getTableCells()) {
                        replaceInParagraphs(cell.getParagraphs(), rep);
                    }
                }
            }

            // ============================
            // 7️⃣ Guardar DOCX temporal
            // ============================
         // Antes de guardar temporal .docx:
            applyDefaultFont(doc, "Montserrat", 10);

            File tempDocx = Files.createTempFile("anexo_xvi_", ".docx").toFile();
            try (FileOutputStream fos = new FileOutputStream(tempDocx)) {
                doc.write(fos);
            }

            // ============================
            // 8️⃣ Convertir a PDF usando LibreOffice
            // ============================
            File pdf = convertDocxToPdf(tempDocx);
            byte[] pdfBytes = Files.readAllBytes(pdf.toPath());

            tempDocx.delete();
            pdf.delete();

            return pdfBytes;

        } catch (Exception e) {
            throw new RuntimeException("Error generando ANEXO XVI: " + e.getMessage(), e);
        }
    }

    // ========================
    // Método para reemplazar texto en Word
    // ========================
    private void replaceInParagraphs(List<XWPFParagraph> paragraphs, Map<String, String> replacements) {
        for (XWPFParagraph paragraph : paragraphs) {
            for (XWPFRun run : paragraph.getRuns()) {

                String text = run.getText(0);
                if (text == null) continue;

                boolean modified = false;

                for (Map.Entry<String, String> entry : replacements.entrySet()) {
                    if (text.contains(entry.getKey())) {
                        text = text.replace(entry.getKey(), entry.getValue());
                        modified = true;
                    }
                }

                if (modified) {
                    run.setText(text, 0);
                }
            }
        }
    }

    /*
    private void replaceInParagraphs(List<XWPFParagraph> paragraphs, Map<String, String> replacements) {
        for (XWPFParagraph p : paragraphs) {

            List<XWPFRun> runs = p.getRuns();
            if (runs == null) continue;

            StringBuilder text = new StringBuilder();

            for (XWPFRun r : runs) {
                text.append(r.getText(0) == null ? "" : r.getText(0));
            }

            String replaced = text.toString();
            boolean changed = false;

            for (Map.Entry<String, String> entry : replacements.entrySet()) {
                if (replaced.contains(entry.getKey())) {
                    replaced = replaced.replace(entry.getKey(), entry.getValue());
                    changed = true;
                }
            }

            if (changed) {
                for (int i = runs.size() - 1; i >= 0; i--) {
                    p.removeRun(i);
                }
                XWPFRun newRun = p.createRun();
                newRun.setText(replaced, 0);
            }
        }
    }
    */

    // ========================
    // Conversión DOCX → PDF
    // ========================
    private File convertDocxToPdf(File docxFile) throws IOException, InterruptedException {

        File outDir = docxFile.getParentFile();

        ProcessBuilder pb = new ProcessBuilder(
                sofficePath,
                "--headless",
                "--convert-to", "pdf",
                "--outdir", outDir.getAbsolutePath(),
                docxFile.getAbsolutePath()
        );

        pb.redirectErrorStream(true);
        Process p = pb.start();

        BufferedReader reader = new BufferedReader(new InputStreamReader(p.getInputStream()));
        while (reader.readLine() != null) {}

        boolean finished = p.waitFor(60, TimeUnit.SECONDS);
        if (!finished) {
            p.destroyForcibly();
            throw new RuntimeException("La conversión a PDF tardó demasiado.");
        }

        File pdf = new File(outDir, docxFile.getName().replace(".docx", ".pdf"));
        if (!pdf.exists()) throw new RuntimeException("LibreOffice no generó el PDF.");
        
        return pdf;
    }
    
    
    private void applyDefaultFont(XWPFDocument doc, String fontFamily, int fontSize) {
        // Párrafos del documento
        for (XWPFParagraph paragraph : doc.getParagraphs()) {
            for (XWPFRun run : paragraph.getRuns()) {
                run.setFontFamily(fontFamily);
                run.setFontSize(fontSize);
            }
        }

        // Tablas
        for (XWPFTable table : doc.getTables()) {
            for (XWPFTableRow row : table.getRows()) {
                for (XWPFTableCell cell : row.getTableCells()) {
                    for (XWPFParagraph paragraph : cell.getParagraphs()) {
                        for (XWPFRun run : paragraph.getRuns()) {
                            run.setFontFamily(fontFamily);
                            run.setFontSize(fontSize);
                        }
                    }
                }
            }
        }
    }

    
}

