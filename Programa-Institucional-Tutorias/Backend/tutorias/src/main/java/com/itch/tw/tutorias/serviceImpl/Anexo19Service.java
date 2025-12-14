package com.itch.tw.tutorias.serviceImpl;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.apache.poi.xwpf.usermodel.XWPFParagraph;
import org.apache.poi.xwpf.usermodel.XWPFRun;
import org.apache.poi.xwpf.usermodel.XWPFTable;
import org.apache.poi.xwpf.usermodel.XWPFTableCell;
import org.apache.poi.xwpf.usermodel.XWPFTableRow;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.AlumnoTutoriaCountDto;
import com.itch.tw.tutorias.dto.MaestroDto;
import com.itch.tw.tutorias.dto.ReporteAsistenciaDto;
import com.itch.tw.tutorias.entity.Empleado;
import com.itch.tw.tutorias.repository.EmpleadoRepository;
import com.itch.tw.tutorias.service.DetalleAsistenciaService;
import com.itch.tw.tutorias.service.MaestroService;
import com.itch.tw.tutorias.service.TutoriaIndividualService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class Anexo19Service {

    private final MaestroService maestroService;
    private final TutoriaIndividualService tutoriaIndividualService;
    private final DetalleAsistenciaService detalleAsistenciaService;
    private final EmpleadoRepository empleadoRepository;

    private static final Logger log = LoggerFactory.getLogger(Anexo19Service.class);

    @Transactional(readOnly = true)
    public byte[] generarAnexo19(Long maestroId) {

        try (InputStream templateIs = getClass().getResourceAsStream("/templates/anexo_19_2025.docx")) {

            if (templateIs == null) {
                throw new RuntimeException("❌ No se encontró la plantilla /templates/anexo_19_2025.docx");
            }

            try (XWPFDocument doc = new XWPFDocument(templateIs)) {

                // =====================================================
                // 1) Cargar datos necesarios
                // =====================================================
                MaestroDto maestro = maestroService.getMaestroById(maestroId);
                List<AlumnoTutoriaCountDto> tutorias = tutoriaIndividualService
                        .conteoTutoriaPorAlumnoPorMaestro(maestroId);
                List<ReporteAsistenciaDto> asistencias = detalleAsistenciaService
                        .obtenerReporteAsistenciaPorTutor(maestroId);
                
                // JEFE/JEFA DEL DEPTO DE DESARROLLO ACADÉMICO
                Empleado firmante = empleadoRepository.obtenerFirmanteDepartamentoDesarrollo();
                if (firmante == null) {
                    throw new RuntimeException("No se encontró la persona encargada del Departamento de Desarrollo Académico.");
                }

                // SUBDIRECTOR ACADÉMICO
                /*
                Empleado subdirector = empleadoRepository.obtenerSubdirector();
                if (subdirector == null) {
                    throw new RuntimeException("No se encontró al Subdirector Académico.");
                }
                */
                
                // COORDINADOR DE TUTORÍAS
                Empleado coordinador = empleadoRepository.obtenerCoordinadorTutorias();
                if (coordinador == null) {
					throw new RuntimeException("No se encontró al Coordinador de Tutorías.");
				}
                
                DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd/MM/yyyy");
                //encabezado.put("${FECHA}", LocalDate.now().format(fmt));

                
                // =====================================================
                // 2) Rellenar encabezado
                // =====================================================
                Map<String, String> encabezado = new HashMap<>();
                encabezado.put("${TUTOR}", maestro.getNombre().toUpperCase());
                encabezado.put("${FECHA}", LocalDate.now().format(fmt));
                encabezado.put("${HORA}", maestro.getNombreAula() != null
                        ? maestro.getHoraInicio() + " - "
                                + maestro.getHoraFin()
                        : "");
                encabezado.put("${FECHA_ACTUAL}", LocalDate.now().format(fmt));
                encabezado.put("${JEFE_DEPTO}", firmante.getNombreEmpleado().toUpperCase());
                //encabezado.put("${SUBDIRECTOR}", subdirector.getNombreEmpleado());
                encabezado.put("${COORDINADOR}", coordinador.getNombreEmpleado().toUpperCase());

                replaceInDocument(doc, encabezado);

                // =====================================================
                // 3) Localizar tabla principal
                // =====================================================
                XWPFTable mainTable = findMainTable(doc);
                if (mainTable == null) {
                    throw new RuntimeException("❌ No se encontró la tabla principal del Anexo 19.");
                }

                // =====================================================
                // 4) Localizar fila plantilla
                // =====================================================
                XWPFTableRow templateRow = findTemplateRow(mainTable);
                if (templateRow == null) {
                    throw new RuntimeException("❌ No se encontró la fila plantilla con ${NO}");
                }

                int templateIndex = mainTable.getRows().indexOf(templateRow);

                // Eliminar filas debajo de plantilla
                while (mainTable.getRows().size() > templateIndex + 1) {
                    mainTable.removeRow(templateIndex + 1);
                }

                // =====================================================
                // 5) Construcción de filas dinámicas
                // =====================================================
                int idx = 1;

                for (AlumnoTutoriaCountDto alum : tutorias) {

                    XWPFTableRow row = mainTable.insertNewTableRow(templateIndex + idx);

                    while (row.getTableCells().size() > 0) row.removeCell(0);

                    // Buscar asistencia según el id del alumno
                    ReporteAsistenciaDto asis = asistencias.stream()
                            .filter(x -> Objects.equals(x.getId(), alum.getIdAlumno()))
                            .findFirst()
                            .orElse(null);

                    Map<String, String> rep = new HashMap<>();
                    rep.put("${NO}", String.valueOf(idx));
                    rep.put("${NOMBRE}", asis != null ? asis.getNombreAlumno().toUpperCase() + " " + asis.getApellidosAlumno().toUpperCase() : alum.getNombreAlumno().toUpperCase());
                    rep.put("${CONTROL}", asis != null ? asis.getNumeroControl() : "");

                    // Tutorias individuales
                    rep.put("${ATENDIDOS}", String.valueOf(alum.getCantidadTutoria()));

                    // Asistencias
                    String grupal = asis != null ? String.valueOf(asis.getTotalActividades()) : "0";
                    String indiv  = asis != null ? String.valueOf(asis.getTotalAsistencias()) : "0";

                    rep.put("${T_GRUPAL}", grupal);
                    rep.put("${T_INDIVIDUAL}", indiv);

                    // Compatibilidad con plantillas antiguas
                    rep.put("${T_INDIV}", indiv);

                    // Campos vacíos
                    rep.put("${CANALIZADOS}", "");
                    rep.put("${AREA}", "");
                    rep.put("${FIRMA}", "");

                    for (XWPFTableCell templateCell : templateRow.getTableCells()) {
                        XWPFTableCell newCell = row.addNewTableCell();
                        // Intentar reemplazo directo en el XML de la celda para cubrir placeholders fragmentados en runs
                        try {
                            String cellXml = templateCell.getCTTc().xmlText();
                            String replacedXml = cellXml;
                            for (Map.Entry<String, String> e : rep.entrySet()) {
                                String k = e.getKey();
                                String v = e.getValue() == null ? "" : e.getValue();
                                if (replacedXml.contains(k)) {
                                    replacedXml = replacedXml.replace(k, v);
                                }
                            }
                            org.openxmlformats.schemas.wordprocessingml.x2006.main.CTTc parsed = org.openxmlformats.schemas.wordprocessingml.x2006.main.CTTc.Factory.parse(replacedXml);
                            newCell.getCTTc().set(parsed);
                        } catch (Exception ex) {
                            // si falla el parseo XML, usar la copia por defecto
                            newCell.getCTTc().set(templateCell.getCTTc().copy());
                        }
                    }

                    // Log diagnóstico por alumno: qué reemplazos se intentarán
                    try {
                        log.info("Reemplazos para alumno id={} -> {}", alum.getIdAlumno(), rep);
                    } catch (Exception e) {
                        log.trace("No se pudo loggear rep por alumno", e);
                    }

                    for (XWPFTableCell cell : row.getTableCells()) {
                        for (XWPFParagraph p : cell.getParagraphs()) {
                            replaceInParagraphs(p.getRuns(), rep, p);
                        }
                    }

                    idx++;
                }
                



                // Eliminar fila plantilla
                mainTable.removeRow(templateIndex);

                // Exportar DOCX final
                ByteArrayOutputStream out = new ByteArrayOutputStream();
                doc.write(out);
                return out.toByteArray();
            }

        } catch (Exception ex) {
            log.error("Error generando Anexo 19", ex);
            throw new RuntimeException("Error generando Anexo 19: " + ex.getMessage(), ex);
        }
    }

    // ==========================================================
    // Utilidades
    // ==========================================================

    private String safe(Object o) {
        return o == null ? "" : o.toString();
    }

    private XWPFTable findMainTable(XWPFDocument doc) {
        for (XWPFTable t : doc.getTables()) {
            if (t.getText().contains("${NO}")) { // DETECTOR SEGURO
                return t;
            }
        }
        return null;
    }

    private XWPFTableRow findTemplateRow(XWPFTable table) {
        for (XWPFTableRow row : table.getRows()) {
            for (XWPFTableCell cell : row.getTableCells()) {
                if (cell.getText() != null && cell.getText().contains("${NO}")) {
                    return row;
                }
            }
        }
        return null;
    }

    private void replaceInDocument(XWPFDocument doc, Map<String, String> replacements) {
        for (XWPFParagraph p : doc.getParagraphs()) {
            replaceInParagraphs(p.getRuns(), replacements, p);
        }
        for (XWPFTable t : doc.getTables()) {
            for (XWPFTableRow r : t.getRows()) {
                for (XWPFTableCell c : r.getTableCells()) {
                    for (XWPFParagraph p : c.getParagraphs()) {
                        replaceInParagraphs(p.getRuns(), replacements, p);
                    }
                }
            }
        }
    }

    /**
     * Maneja placeholders fragmentados en múltiples runs.
     */
    private void replaceInParagraphs(List<XWPFRun> runs, Map<String, String> replacements, XWPFParagraph paragraph) {

        // Si no nos pasan runs o están vacíos, intentar obtener los runs del párrafo
        if (runs == null || runs.isEmpty()) {
            runs = paragraph.getRuns();
        }

        // Reconstruir el texto del párrafo a partir de los runs — más fiable
        StringBuilder combined = new StringBuilder();
        if (runs != null) {
            for (XWPFRun r : runs) {
                String rt = r.getText(0);
                combined.append(rt == null ? "" : rt);
            }
        }

        String combinedText = combined.toString();
        String newText = combinedText;

        for (Map.Entry<String, String> en : replacements.entrySet()) {
            String key = en.getKey();
            String value = en.getValue();
            if (newText.contains(key)) {
                newText = newText.replace(key, value == null ? "" : value);
            }
        }

        // Si no hubo cambios, salir (pero loggear que no se detectó placeholder, para diagnóstico)
        if (Objects.equals(newText, combinedText)) {
            try {
                if (replacements != null && !replacements.isEmpty()) {
                    log.info("replaceInParagraphs - No se detectó placeholder en el texto. Texto='{}' | Claves={}", combinedText, replacements.keySet());
                }
            } catch (Exception e) {
                log.trace("No se pudo loggear estado sin cambios", e);
            }

            // FALLBACK: algunos documentos o versiones de POI pueden no exponer runs correctamente
            // Intentar reemplazar en paragraph.getText() y reescribir runs si se detecta alguna clave.
            try {
                String paraText = paragraph.getText();
                if (paraText != null && replacements != null && !replacements.isEmpty()) {
                    String paraNew = paraText;
                    boolean any = false;
                    for (Map.Entry<String, String> en : replacements.entrySet()) {
                        String k = en.getKey();
                        String v = en.getValue();
                        if (paraNew.contains(k)) {
                            paraNew = paraNew.replace(k, v == null ? "" : v);
                            any = true;
                        }
                    }

                    if (any) {
                        log.info("replaceInParagraphs - FALLBACK reemplazo en paragraph.getText() | Antes='{}' | Después='{}' | Claves={}", paraText, paraNew, replacements.keySet());
                        // Reescribir runs: conservar formato del primer run si existe
                        XWPFRun templateRun = null;
                        if (runs != null && !runs.isEmpty()) {
                            templateRun = runs.get(0);
                        } else if (paragraph.getRuns() != null && !paragraph.getRuns().isEmpty()) {
                            templateRun = paragraph.getRuns().get(0);
                        }

                        // Eliminar todos los runs existentes
                        int count = paragraph.getRuns() == null ? 0 : paragraph.getRuns().size();
                        for (int i = count - 1; i >= 0; i--) {
                            paragraph.removeRun(i);
                        }

                        XWPFRun newRun = paragraph.createRun();
                        if (templateRun != null) {
                            try {
                                newRun.getCTR().setRPr(templateRun.getCTR().getRPr());
                            } catch (Exception ignore) {
                            }
                        }
                        newRun.setText(paraNew, 0);
                        return;
                    }
                }
            } catch (Exception e) {
                log.trace("Fallo en fallback replaceInParagraphs", e);
            }

            return;
        }

        // Log diagnóstico: muestra el texto antes/después y las claves que se intentaron reemplazar
        try {
            log.info("replaceInParagraphs - Antes='{}' | Después='{}' | Claves={}", combinedText, newText, replacements.keySet());
        } catch (Exception e) {
            // no bloquear por logging
            log.trace("No se pudo loggear replaceInParagraphs", e);
        }

        // Escribir el texto nuevo en el primer run y vaciar los demás (preserva formato del primer run)
        XWPFRun first = runs.get(0);
        first.setText(newText, 0);
        for (int i = 1; i < runs.size(); i++) {
            runs.get(i).setText("", 0);
        }
    }
}
