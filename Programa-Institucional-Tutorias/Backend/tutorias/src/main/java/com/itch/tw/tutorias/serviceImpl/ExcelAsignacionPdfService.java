package com.itch.tw.tutorias.serviceImpl;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.file.Files;
import java.util.List;
import java.util.concurrent.TimeUnit;

import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.AlumnoDto;
import com.itch.tw.tutorias.dto.MaestroDto;
import com.itch.tw.tutorias.service.MaestroService;
import com.itch.tw.tutorias.service.TutorTutoradoService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ExcelAsignacionPdfService {

    private static final Logger logger = LoggerFactory.getLogger(ExcelAsignacionPdfService.class);

    private final MaestroService maestroService;
    private final TutorTutoradoService tutoriaService;

    @Value("${libreoffice.soffice.path:soffice}")
    private String sofficePath;

    @Transactional(readOnly = true)
    public byte[] generarPdfDesdeTemplate(Long maestroId) {
        try (InputStream templateStream = getClass().getResourceAsStream("/templates/FORMATO UNICO DE ASIGNACION E-J 2025.xlsx")) {

            if (templateStream == null) {
                throw new RuntimeException("No se encontró la plantilla FORMATO UNICO DE ASIGNACION E-J 2025.xlsx en /templates");
            }

            XSSFWorkbook workbook = new XSSFWorkbook(templateStream);
            Sheet sheet = workbook.getSheetAt(0);

            MaestroDto maestro = maestroService.getMaestroById(maestroId);
            List<AlumnoDto> alumnos = tutoriaService.obtenerAlumnosPorMaestro(maestroId);

            // === Rellenar datos del maestro ===
            setCellValue(sheet, 4, 3, maestro.getNombre());
            setCellValue(sheet, 5, 3, maestro.getRfc());
            //setCellValue(sheet, 6, 3, maestro.getCorreo());

            // === Llenar la lista de alumnos ===
            int startRow = 11; // Donde inicia la tabla en tu formato
            for (int i = 0; i < alumnos.size(); i++) {
                AlumnoDto a = alumnos.get(i);
                Row row = getOrCreateRow(sheet, startRow + i);
                copyRowStyle(sheet, startRow, startRow + i);

                createCellWithValue(row, 0, String.valueOf(i + 1));
                createCellWithValue(row, 1, a.getNombreAlumno().toUpperCase() + " " + a.getApellidosAlumno().toUpperCase());
                createCellWithValue(row, 2, a.getNumeroControl());
                createCellWithValue(row, 3, String.valueOf(a.getSemestre()));
                createCellWithValue(row, 4, a.getNombreCarrera().toUpperCase());
                createCellWithValue(row, 5, a.getSexo().toString().equalsIgnoreCase("MASCULINO") ? "X" : "");
                createCellWithValue(row, 6, a.getSexo().toString().equalsIgnoreCase("FEMENINO") ? "X" : "");
                createCellWithValue(row, 7, maestro.getNombre().toUpperCase());
                createCellWithValue(row, 8, maestro.getRfc().toUpperCase());
                
            }

            // Guardar Excel temporal
            File tempExcel = Files.createTempFile("asignacion_", ".xlsx").toFile();
            try (FileOutputStream fos = new FileOutputStream(tempExcel)) {
                workbook.write(fos);
            }
            workbook.close();

            // Convertir Excel a PDF
            File tempPdf = convertExcelToPdfWithLibreOffice(tempExcel);

            byte[] pdfBytes = Files.readAllBytes(tempPdf.toPath());

            // Limpieza
            Files.deleteIfExists(tempExcel.toPath());
            Files.deleteIfExists(tempPdf.toPath());

            return pdfBytes;

        } catch (Exception e) {
            throw new RuntimeException("Error generando PDF desde plantilla Excel: " + e.getMessage(), e);
        }
    }

    private void setCellValue(Sheet sheet, int rowIdx, int colIdx, String value) {
        Row row = getOrCreateRow(sheet, rowIdx);
        Cell cell = row.getCell(colIdx);
        if (cell == null) cell = row.createCell(colIdx);
        cell.setCellValue(value != null ? value : "");
    }

    private Row getOrCreateRow(Sheet sheet, int rowIndex) {
        Row row = sheet.getRow(rowIndex);
        return row != null ? row : sheet.createRow(rowIndex);
    }

    private void createCellWithValue(Row row, int colIndex, String value) {
        Cell cell = row.getCell(colIndex);
        if (cell == null) cell = row.createCell(colIndex);
        cell.setCellValue(value);
    }

    /**
     * Copia el estilo de una fila modelo para mantener anchos, márgenes y bordes.
     */
    private void copyRowStyle(Sheet sheet, int sourceRowIndex, int targetRowIndex) {
        Row sourceRow = sheet.getRow(sourceRowIndex);
        Row targetRow = getOrCreateRow(sheet, targetRowIndex);

        if (sourceRow == null) return;

        targetRow.setHeight(sourceRow.getHeight());
        for (int i = 0; i < sourceRow.getLastCellNum(); i++) {
            Cell sourceCell = sourceRow.getCell(i);
            Cell targetCell = targetRow.getCell(i);
            if (targetCell == null) targetCell = targetRow.createCell(i);
            if (sourceCell == null) continue;

            CellStyle newStyle = sheet.getWorkbook().createCellStyle();
            newStyle.cloneStyleFrom(sourceCell.getCellStyle());
            targetCell.setCellStyle(newStyle);
            targetCell.setCellType(sourceCell.getCellType());
        }

        // Copiar anchos de columnas (solo la primera vez)
        for (int i = 0; i < sourceRow.getLastCellNum(); i++) {
            sheet.setColumnWidth(i, sheet.getColumnWidth(i));
        }
    }

    private File convertExcelToPdfWithLibreOffice(File excelFile) throws IOException, InterruptedException {
        File outDir = excelFile.getParentFile();
        ProcessBuilder pb = new ProcessBuilder(
                sofficePath,
                "--headless",
                "--convert-to", "pdf",
                "--outdir", outDir.getAbsolutePath(),
                excelFile.getAbsolutePath()
        );

        pb.redirectErrorStream(true);
        Process p = pb.start();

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

        File pdfFile = new File(outDir, excelFile.getName().replaceAll("\\.xlsx$", ".pdf"));
        if (!pdfFile.exists()) {
            throw new RuntimeException("No se generó el PDF esperado: " + pdfFile.getAbsolutePath());
        }
        return pdfFile;
    }
}
