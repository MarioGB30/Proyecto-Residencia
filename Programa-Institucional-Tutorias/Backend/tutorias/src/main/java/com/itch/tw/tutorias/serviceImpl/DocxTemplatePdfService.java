package com.itch.tw.tutorias.serviceImpl;

import java.io.*;
import java.nio.file.Files;
import java.util.*;
import java.util.concurrent.TimeUnit;
import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Method;

import org.apache.poi.xwpf.usermodel.*;
import org.openxmlformats.schemas.wordprocessingml.x2006.main.CTTcPr;
import org.openxmlformats.schemas.wordprocessingml.x2006.main.CTTrPr;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.entity.DetalleAsistencia;
import com.itch.tw.tutorias.entity.ListaAsistencia;
import com.itch.tw.tutorias.repository.DetalleAsistenciaRepository;
import com.itch.tw.tutorias.repository.ListaAsistenciaRepository;

import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
@RequiredArgsConstructor
public class DocxTemplatePdfService {

    private final ListaAsistenciaRepository listaAsistenciaRepository;
    private final DetalleAsistenciaRepository detalleAsistenciaRepository;

    // ruta al ejecutable soffice; configúralo en application.properties si es
    // necesario
    @Value("${libreoffice.soffice.path:soffice}")
    private String sofficePath;

    private static final Logger logger = LoggerFactory.getLogger(DocxTemplatePdfService.class);

    @Transactional(readOnly = true)
    public byte[] generarPdfDesdeTemplate(Long idLista) {
        ListaAsistencia lista = listaAsistenciaRepository.findById(idLista)
                .orElseThrow(() -> new RuntimeException("Lista no encontrada: " + idLista));

        List<DetalleAsistencia> detalles = detalleAsistenciaRepository.findByListaAsistencia_IdListaAsistencia(idLista);

        // Cargar plantilla desde resources/templates/lista_template.docx
        try (InputStream templateIs = getClass().getResourceAsStream("/templates/lista_template.docx")) {
            if (templateIs == null) {
                throw new RuntimeException("No se encontró la plantilla: /templates/lista_template.docx en classpath");
            }

            XWPFDocument doc = new XWPFDocument(templateIs);

            
            // Mapa de reemplazo simple
            Map<String, String> replacements = new HashMap<>();
            replacements.put("${NO_LISTA}", String.valueOf(lista.getIdListaAsistencia()));
            replacements.put("${FECHA}", lista.getFecha() != null ? lista.getFecha().toString() : "");
            replacements.put("${SEMANA}",  "SEMANA " + Integer.toString(lista.getSemestreActividad().getNumeroSemana()) != null ? Integer.toString(lista.getSemestreActividad().getNumeroSemana()) : "");
            replacements.put("${PERIODO}", lista.getSemestreActividad().getSemestre().getPeriodo() != null ? lista.getSemestreActividad().getSemestre().getPeriodo() : "");
            String tutorName = "";
            if (lista.getTutor() != null) {
                // intentar nombre completo conocido, si no usar nombre simple o toString
                try {
                    tutorName = lista.getTutor().getNombre() != null ? lista.getTutor().getNombre()
                            : (lista.getTutor().getNombre() != null ? lista.getTutor().getNombre() : lista.getTutor().toString());
                } catch (Exception ex) {
                    try {
                        tutorName = lista.getTutor().getNombre() != null ? lista.getTutor().getNombre()
                                : lista.getTutor().toString();
                    } catch (Exception ex2) {
                        tutorName = lista.getTutor().toString();
                    }
                }
            } else {
                tutorName = lista.getTutor().getNombre() != null ? lista.getTutor().getNombre() : "";
            }
            if (lista.getSemestreActividad() != null && lista.getSemestreActividad().getActividad() != null) {
                replacements.put("${ACTIVIDAD}", lista.getSemestreActividad().getActividad().getNombreActividad());
            } else {
                replacements.put("${ACTIVIDAD}", "");
            }

            replacements.put("${TUTOR}", tutorName);

            // Reemplazar en párrafos
            replaceInParagraphs(doc.getParagraphs(), replacements);

            // Reemplazar en tablas (no asistentes) y localizar tabla de asistentes
            XWPFTable asistenciaTable = null;
            for (XWPFTable table : doc.getTables()) {
                boolean tableHasNumControlPlaceholder = false;
                for (XWPFTableRow row : table.getRows()) {
                    for (XWPFTableCell cell : row.getTableCells()) {
                        String cellText = cell.getText();
                        if (cellText != null && cellText.contains("${NUM_CONTROL}")) {
                            tableHasNumControlPlaceholder = true;
                            break;
                        }
                    }
                    if (tableHasNumControlPlaceholder)
                        break;
                }
                // reemplazar placeholders generales en todas las tablas
                for (XWPFTableRow row : table.getRows()) {
                    for (XWPFTableCell cell : row.getTableCells()) {
                        replaceInParagraphs(cell.getParagraphs(), replacements);
                    }
                }

                if (tableHasNumControlPlaceholder && asistenciaTable == null) {
                    asistenciaTable = table;
                }
            }

            // Si encontramos la tabla de asistentes, clonamos la fila de ejemplo
            if (asistenciaTable != null) {
                cloneAndFillAsistenciaTable(asistenciaTable, detalles);
            } else {
                logger.warn("No se encontró tabla de asistentes con marcador ${NUM_CONTROL} en la plantilla.");
            }

            // Guardar documento modificado a un archivo temporal .docx
            File tempDocx = Files.createTempFile("lista_asistencia_", ".docx").toFile();
            try (FileOutputStream fos = new FileOutputStream(tempDocx)) {
                doc.write(fos);
            }

            // Convertir el docx a PDF con LibreOffice headless
            File tempPdf = convertDocxToPdfWithLibreOffice(tempDocx);

            // Leer bytes del PDF resultante
            byte[] pdfBytes = Files.readAllBytes(tempPdf.toPath());

            // limpiar temporales
            try {
                Files.deleteIfExists(tempDocx.toPath());
            } catch (Exception e) { /* ignore */ }
            try {
                Files.deleteIfExists(tempPdf.toPath());
            } catch (Exception e) { /* ignore */ }

            return pdfBytes;

        } catch (Exception e) {
            throw new RuntimeException("Error generando PDF desde template: " + e.getMessage(), e);
        }
    }

    private void replaceInParagraphs(List<XWPFParagraph> paragraphs, Map<String, String> replacements) {
        for (XWPFParagraph p : paragraphs) {
            List<XWPFRun> runs = p.getRuns();
            if (runs == null)
                continue;
            StringBuilder paragraphText = new StringBuilder();
            for (XWPFRun r : runs)
                paragraphText.append(r.getText(0) == null ? "" : r.getText(0));
            String replaced = paragraphText.toString();
            boolean changed = false;
            for (Map.Entry<String, String> entry : replacements.entrySet()) {
                if (replaced.contains(entry.getKey())) {
                    replaced = replaced.replace(entry.getKey(), entry.getValue());
                    changed = true;
                }
            }
            if (changed) {
                // borrar runs y crear uno nuevo con el texto reemplazado (simplifica
                // conservación de estilos)
                int numRuns = runs.size();
                for (int i = numRuns - 1; i >= 0; i--)
                    p.removeRun(i);
                XWPFRun newRun = p.createRun();
                newRun.setText(replaced, 0);
            }
        }
    }



  

    
    private void cloneAndFillAsistenciaTable(XWPFTable table, List<DetalleAsistencia> detalles) {
        // Buscar la fila plantilla que contiene ${NUM_CONTROL}
        int templateRowIndex = -1;
        List<XWPFTableRow> rows = table.getRows();
        for (int i = 0; i < rows.size(); i++) {
            XWPFTableRow r = rows.get(i);
            for (XWPFTableCell c : r.getTableCells()) {
                String t = c.getText();
                if (t != null && t.contains("${NUM_CONTROL}")) {
                    templateRowIndex = i;
                    break;
                }
            }
            if (templateRowIndex != -1) break;
        }

        if (templateRowIndex == -1) {
            logger.warn("No se encontró fila plantilla con marcador ${NUM_CONTROL}.");
            return;
        }

        XWPFTableRow templateRow = table.getRow(templateRowIndex);
        int numCols = templateRow.getTableCells().size();
        if (numCols < 5) numCols = 5;

        // Eliminar cualquier fila adicional después de la plantilla
        while (table.getNumberOfRows() > templateRowIndex + 1) {
            table.removeRow(templateRowIndex + 1);
        }

        int idx = 1;
        for (DetalleAsistencia d : detalles) {
            // Clonar la fila plantilla (NO agregar manualmente después)
            XWPFTableRow newRow = copyTableRowWithStyle(table, templateRow);

            for (int c = 0; c < numCols; c++) {
                XWPFTableCell cell = newRow.getCell(c);
                if (cell == null) cell = newRow.createCell();

                XWPFParagraph p;
                if (cell.getParagraphs().size() > 0) {
                    p = cell.getParagraphs().get(0);
                    for (int rIndex = p.getRuns().size() - 1; rIndex >= 0; rIndex--) {
                        p.removeRun(rIndex);
                    }
                } else {
                    p = cell.addParagraph();
                }

                XWPFRun r = p.createRun();
                r.setFontSize(10);
                r.setFontFamily("Calibri");
                p.setAlignment(ParagraphAlignment.CENTER);

                String text = "";
                switch (c) {
                    case 0 -> text = String.valueOf(idx++);
                    case 1 -> {
                        if (d.getTutorado() != null) {
                            String nombre = Optional.ofNullable(d.getTutorado().getNombreAlumno()).orElse("");
                            String apellidos = Optional.ofNullable(d.getTutorado().getApellidosAlumno()).orElse("");
                            text = (nombre + " " + apellidos).trim();
                        }
                    }
                    case 2 -> text = (d.getTutorado() != null)
                            ? Optional.ofNullable(d.getTutorado().getNumeroControl()).orElse("")
                            : "";
                    case 3 -> text = extractCarrera(d);
                    case 4 -> text = d.isAsistencia() ? "X" : "";
                }

                r.setText(text);
            }
        }

        // Eliminar la fila plantilla original (ya no se necesita)
        table.removeRow(templateRowIndex);

        // Asegurar bordes y formato
        table.setInsideHBorder(XWPFTable.XWPFBorderType.SINGLE, 1, 0, "000000");
        table.setInsideVBorder(XWPFTable.XWPFBorderType.SINGLE, 1, 0, "000000");
        table.setWidth("100%");
        table.setTableAlignment(TableRowAlign.CENTER);
    }
    
    
    private XWPFTableRow copyTableRowWithStyle(XWPFTable table, XWPFTableRow sourceRow) {
        XWPFTableRow newRow = table.createRow();

        // Copiar propiedades de fila
        if (sourceRow.getCtRow().getTrPr() != null) {
            newRow.getCtRow().setTrPr(sourceRow.getCtRow().getTrPr());
        }

        // Asegurar el mismo número de celdas
        int numCells = sourceRow.getTableCells().size();
        while (newRow.getTableCells().size() < numCells) {
            newRow.createCell();
        }

        // Copiar propiedades de celda (bordes, alineación, ancho)
        for (int i = 0; i < numCells; i++) {
            XWPFTableCell srcCell = sourceRow.getCell(i);
            XWPFTableCell newCell = newRow.getCell(i);

            if (srcCell.getCTTc().getTcPr() != null) {
                newCell.getCTTc().setTcPr(srcCell.getCTTc().getTcPr());
            }

            newCell.removeParagraph(0);
            XWPFParagraph p = newCell.addParagraph();
            p.setAlignment(ParagraphAlignment.CENTER);
            p.setVerticalAlignment(TextAlignment.CENTER);
        }

        return newRow;
    }
    


    private String extractCarrera(DetalleAsistencia d) {
        try {
            if (d.getTutorado() == null) return "";
            Object tutorado = d.getTutorado();
            // intentar método getCarrera()
            try {
                Method m = tutorado.getClass().getMethod("getCarrera");
                Object carreraObj = m.invoke(tutorado);
                if (carreraObj == null) return "";
                if (carreraObj instanceof String) return (String) carreraObj;
                // intentar getNombre / getNombreCarrera
                try {
                    Method m2 = carreraObj.getClass().getMethod("getAbreviatura");
                    Object name = m2.invoke(carreraObj);
                    if (name != null) return name.toString();
                } catch (NoSuchMethodException ns) {
                }
                try {
                    Method m3 = carreraObj.getClass().getMethod("getNombreCarrera");
                    Object name = m3.invoke(carreraObj);
                    if (name != null) return name.toString();
                } catch (NoSuchMethodException ns2) {
                }
                return carreraObj.toString();
            } catch (NoSuchMethodException ex) {
                // intentar getNombreCarrera directamente en tutorado
                try {
                    Method m4 = tutorado.getClass().getMethod("getNombreCarrera");
                    Object res = m4.invoke(tutorado);
                    if (res != null) return res.toString();
                } catch (NoSuchMethodException | IllegalAccessException | InvocationTargetException e) {
                }
            }
        } catch (Exception e) {
            logger.debug("No se pudo extraer la carrera via reflection: {}", e.getMessage());
        }
        return "";
    }

    private File convertDocxToPdfWithLibreOffice(File docxFile) throws IOException, InterruptedException {
        // salida PDF en el mismo directorio temporal con mismo nombre .pdf
        File outDir = docxFile.getParentFile();
        ProcessBuilder pb = new ProcessBuilder(sofficePath, "--headless", "--convert-to", "pdf", "--outdir",
                outDir.getAbsolutePath(), docxFile.getAbsolutePath());

        pb.redirectErrorStream(true);
        Process p = pb.start();

        // opcional: log output
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(p.getInputStream()))) {
            String line;
            while ((line = reader.readLine()) != null) {
                logger.debug("[soffice] {}", line);
            }
        }

        boolean finished = p.waitFor(60, TimeUnit.SECONDS);
        if (!finished) {
            p.destroyForcibly();
            throw new RuntimeException("La conversión a PDF con LibreOffice tardó demasiado o falló.");
        }
        int exit = p.exitValue();
        if (exit != 0) {
            throw new RuntimeException("LibreOffice retornó código de salida: " + exit);
        }

        String pdfName = docxFile.getName().replaceAll("\\.docx$", ".pdf");
        File pdfFile = new File(outDir, pdfName);
        if (!pdfFile.exists()) {
            throw new RuntimeException("No se generó el PDF esperado: " + pdfFile.getAbsolutePath());
        }
        return pdfFile;
    }

}


/*
package com.itch.tw.tutorias.serviceImpl;

import java.io.*;
import java.nio.file.Files;
import java.util.*;
import java.util.concurrent.TimeUnit;

import org.apache.poi.xwpf.usermodel.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.entity.DetalleAsistencia;
import com.itch.tw.tutorias.entity.ListaAsistencia;
import com.itch.tw.tutorias.repository.DetalleAsistenciaRepository;
import com.itch.tw.tutorias.repository.ListaAsistenciaRepository;

import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
@RequiredArgsConstructor
public class DocxTemplatePdfService {

	private final ListaAsistenciaRepository listaAsistenciaRepository;
	private final DetalleAsistenciaRepository detalleAsistenciaRepository;

	// ruta al ejecutable soffice; configúralo en application.properties si es
	// necesario
	@Value("${libreoffice.soffice.path:soffice}")
	private String sofficePath;

	private static final Logger logger = LoggerFactory.getLogger(DocxTemplatePdfService.class);

	@Transactional(readOnly = true)
	public byte[] generarPdfDesdeTemplate(Long idLista) {
		ListaAsistencia lista = listaAsistenciaRepository.findById(idLista)
				.orElseThrow(() -> new RuntimeException("Lista no encontrada: " + idLista));

		List<DetalleAsistencia> detalles = detalleAsistenciaRepository.findByListaAsistencia_IdListaAsistencia(idLista);

		// Cargar plantilla desde resources/templates/lista_template.docx
		try (InputStream templateIs = getClass().getResourceAsStream("/templates/lista_template.docx")) {
			if (templateIs == null) {
				throw new RuntimeException("No se encontró la plantilla: /templates/lista_template.docx en classpath");
			}

			XWPFDocument doc = new XWPFDocument(templateIs);

			// Mapa de reemplazo simple
			Map<String, String> replacements = new HashMap<>();
			replacements.put("${NO_LISTA}", String.valueOf(lista.getIdListaAsistencia()));
			replacements.put("${FECHA}", lista.getFecha() != null ? lista.getFecha().toString() : "");
			replacements.put("${SEMANA}", lista.getSemana() != null ? lista.getSemana() : "");
			replacements.put("${PERIODO}", lista.getPeriodo() != null ? lista.getPeriodo() : "");
			String tutorName = (lista.getTutor() != null) ? lista.getTutor().getNombre() : lista.getTutor().getNombre();
			replacements.put("${TUTOR}", tutorName != null ? tutorName : "");
			if (lista.getActividad() != null) {
				replacements.put("${ACTIVIDAD}", lista.getActividad().getNombreActividad());
			} else {
				replacements.put("${ACTIVIDAD}", "");
			}

			// Reemplazar en párrafos
			replaceInParagraphs(doc.getParagraphs(), replacements);

			// Reemplazar en tablas (no asistentes) y localizar tabla de asistentes
			XWPFTable asistenciaTable = null;
			for (XWPFTable table : doc.getTables()) {
				boolean tableHasNumControlPlaceholder = false;
				for (XWPFTableRow row : table.getRows()) {
					for (XWPFTableCell cell : row.getTableCells()) {
						String cellText = cell.getText();
						if (cellText != null && cellText.contains("${NUM_CONTROL}")) {
							tableHasNumControlPlaceholder = true;
							break;
						}
					}
					if (tableHasNumControlPlaceholder)
						break;
				}
				// reemplazar placeholders generales en todas las tablas
				for (XWPFTableRow row : table.getRows()) {
					for (XWPFTableCell cell : row.getTableCells()) {
						replaceInParagraphs(cell.getParagraphs(), replacements);
					}
				}

				if (tableHasNumControlPlaceholder && asistenciaTable == null) {
					asistenciaTable = table;
				}
			}

			// Si encontramos la tabla de asistentes, clonamos la fila de ejemplo
			if (asistenciaTable != null) {
				cloneAndFillAsistenciaTable(asistenciaTable, detalles);
			} else {
				logger.warn("No se encontró tabla de asistentes con marcador ${NUM_CONTROL} en la plantilla.");
			}

			// Guardar documento modificado a un archivo temporal .docx
			File tempDocx = Files.createTempFile("lista_asistencia_", ".docx").toFile();
			try (FileOutputStream fos = new FileOutputStream(tempDocx)) {
				doc.write(fos);
			}

			// Convertir el docx a PDF con LibreOffice headless
			File tempPdf = convertDocxToPdfWithLibreOffice(tempDocx);

			// Leer bytes del PDF resultante
			byte[] pdfBytes = Files.readAllBytes(tempPdf.toPath());

			// limpiar temporales
			try {
				Files.deleteIfExists(tempDocx.toPath());
			} catch (Exception e) {
				/* ignore  }
			try {
				Files.deleteIfExists(tempPdf.toPath());
			} catch (Exception e) {
				/* ignore  }

			return pdfBytes;

		} catch (Exception e) {
			throw new RuntimeException("Error generando PDF desde template: " + e.getMessage(), e);
		}
	}

	private void replaceInParagraphs(List<XWPFParagraph> paragraphs, Map<String, String> replacements) {
		for (XWPFParagraph p : paragraphs) {
			List<XWPFRun> runs = p.getRuns();
			if (runs == null)
				continue;
			StringBuilder paragraphText = new StringBuilder();
			for (XWPFRun r : runs)
				paragraphText.append(r.getText(0) == null ? "" : r.getText(0));
			String replaced = paragraphText.toString();
			boolean changed = false;
			for (Map.Entry<String, String> entry : replacements.entrySet()) {
				if (replaced.contains(entry.getKey())) {
					replaced = replaced.replace(entry.getKey(), entry.getValue());
					changed = true;
				}
			}
			if (changed) {
				// borrar runs y crear uno nuevo con el texto reemplazado (simplifica
				// conservación de estilos)
				int numRuns = runs.size();
				for (int i = numRuns - 1; i >= 0; i--)
					p.removeRun(i);
				XWPFRun newRun = p.createRun();
				newRun.setText(replaced, 0);
			}
		}
	}

	private void cloneAndFillAsistenciaTable(XWPFTable table, List<DetalleAsistencia> detalles) {
		// localizar fila plantilla que contiene ${NUM_CONTROL}
		int templateRowIndex = -1;
		List<XWPFTableRow> rows = table.getRows();
		for (int i = 0; i < rows.size(); i++) {
			XWPFTableRow r = rows.get(i);
			String rowText = r.getCell(0) != null ? r.getCell(0).getText() : "";
			boolean isTemplateRow = false;
			for (XWPFTableCell c : r.getTableCells()) {
				String t = c.getText();
				if (t != null && t.contains("${NUM_CONTROL}")) {
					isTemplateRow = true;
					break;
				}
			}
			if (isTemplateRow) {
				templateRowIndex = i;
				break;
			}
		}

		if (templateRowIndex == -1) {
			// no hay fila plantilla; no hacemos nada
			return;
		}

		// conservar el estilo/num de columnas
		XWPFTableRow templateRow = table.getRow(templateRowIndex);
		int numCols = templateRow.getTableCells().size();

		// eliminar la fila plantilla (la reemplazaremos por filas reales)
		table.removeRow(templateRowIndex);

		// insertar filas en la posición templateRowIndex (para mantener orden)
		int idx = 1;
		for (int i = 0; i < detalles.size(); i++) {
			DetalleAsistencia d = detalles.get(i);
			XWPFTableRow newRow = table.insertNewTableRow(templateRowIndex + i);

			// crear/llenar celdas
			for (int c = 0; c < numCols; c++) {
				XWPFTableCell cell = newRow.createCell();
				String text = "";
				// Asumo orden columns: #, Número Control, Nombre, Asistencia
				if (c == 0) {
					text = String.valueOf(idx++);

				} else if (c == 2) {
					if (d.getTutorado() != null) {
						String nombre = d.getTutorado().getNombreAlumno() != null ? d.getTutorado().getNombreAlumno()
								: "";
						String apellidos = d.getTutorado().getApellidosAlumno() != null
								? d.getTutorado().getApellidosAlumno()
								: "";
						text = (nombre + " " + apellidos).trim();
					} else {
						text = d.getTutorado().getNombreAlumno() != null
								? d.getTutorado().getNombreAlumno() + " " + d.getTutorado().getApellidosAlumno()
								: "";
					}
				} else if (c == 1) {
					text = d.getTutorado() != null
							? (d.getTutorado().getNumeroControl() != null ? d.getTutorado().getNumeroControl() : "")
							: (d.getTutorado().getNumeroControl() != null ? d.getTutorado().getNumeroControl() : "");
				} else if (c == 3) {
					text = d.isAsistencia() ? "X" : "";
				} else {
					text = "";
				}
				// limpiar runs previos (si los hubiera) y setear texto
				cell.removeParagraph(0);
				XWPFParagraph p = cell.addParagraph();
				XWPFRun r = p.createRun();
				r.setText(text);
			}
		}
	}

	private File convertDocxToPdfWithLibreOffice(File docxFile) throws IOException, InterruptedException {
		// salida PDF en el mismo directorio temporal con mismo nombre .pdf
		File outDir = docxFile.getParentFile();
		ProcessBuilder pb = new ProcessBuilder(sofficePath, "--headless", "--convert-to", "pdf", "--outdir",
				outDir.getAbsolutePath(), docxFile.getAbsolutePath());

		pb.redirectErrorStream(true);
		Process p = pb.start();

		// opcional: log output
		try (BufferedReader reader = new BufferedReader(new InputStreamReader(p.getInputStream()))) {
			String line;
			while ((line = reader.readLine()) != null) {
				logger.debug("[soffice] {}", line);
			}
		}

		boolean finished = p.waitFor(60, TimeUnit.SECONDS);
		if (!finished) {
			p.destroyForcibly();
			throw new RuntimeException("La conversión a PDF con LibreOffice tardó demasiado o falló.");
		}
		int exit = p.exitValue();
		if (exit != 0) {
			throw new RuntimeException("LibreOffice retornó código de salida: " + exit);
		}

		String pdfName = docxFile.getName().replaceAll("\\.docx$", ".pdf");
		File pdfFile = new File(outDir, pdfName);
		if (!pdfFile.exists()) {
			throw new RuntimeException("No se generó el PDF esperado: " + pdfFile.getAbsolutePath());
		}
		return pdfFile;
	}
}
*/
