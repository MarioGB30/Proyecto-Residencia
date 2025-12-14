package com.itch.tw.tutorias.serviceImpl;

import java.io.ByteArrayOutputStream;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.entity.DetalleAsistencia;
import com.itch.tw.tutorias.entity.ListaAsistencia;
import com.itch.tw.tutorias.repository.DetalleAsistenciaRepository;
import com.itch.tw.tutorias.repository.ListaAsistenciaRepository;
import com.itch.tw.tutorias.service.ListaPdfService;

import com.lowagie.text.Document;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ListaPdfServiceImpl implements ListaPdfService {

    private final ListaAsistenciaRepository listaAsistenciaRepository;
    private final DetalleAsistenciaRepository detalleAsistenciaRepository;

    @Override
    @Transactional(readOnly = true)
    public byte[] generarPdfListaAsistencia(Long idLista) {
        ListaAsistencia lista = listaAsistenciaRepository.findById(idLista)
                .orElseThrow(() -> new RuntimeException("Lista de asistencia no encontrada: " + idLista));

        List<DetalleAsistencia> detalles = detalleAsistenciaRepository.findByListaAsistencia_IdListaAsistencia(idLista);

        try (ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            Document document = new Document(PageSize.A4, 36, 36, 54, 36);
            PdfWriter.getInstance(document, baos);
            document.open();

            // Título
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14);
            Paragraph title = new Paragraph("FORMATO ÚNICO DE ASISTENCIA", titleFont);
            title.setAlignment(Paragraph.ALIGN_CENTER);
            document.add(title);

            document.add(new Paragraph(" ")); // espacio

            // Metadatos: tabla 2 columnas
            PdfPTable meta = new PdfPTable(2);
            meta.setWidthPercentage(100);
            meta.setSpacingBefore(6f);
            meta.setSpacingAfter(8f);

            Font labelFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10);
            Font valueFont = FontFactory.getFont(FontFactory.HELVETICA, 10);

            meta.addCell(makeCell("No. Lista:", labelFont));
            meta.addCell(makeCell(String.valueOf(lista.getIdListaAsistencia()), valueFont));

            meta.addCell(makeCell("Fecha:", labelFont));
            meta.addCell(makeCell(lista.getFecha() != null ? lista.getFecha().toString() : "", valueFont));

            meta.addCell(makeCell("Semana:", labelFont));
            meta.addCell(makeCell(lista.getSemana() != null ? lista.getSemana() : "", valueFont));

            meta.addCell(makeCell("Periodo:", labelFont));
            meta.addCell(makeCell(lista.getPeriodo() != null ? lista.getPeriodo() : "", valueFont));

            meta.addCell(makeCell("Tutor:", labelFont));
            meta.addCell(makeCell(lista.getTutor() != null ? lista.getTutor().getNombre() : lista.getTutor().getNombre(), valueFont));

            if (lista.getSemestreActividad().getActividad() != null) {
                meta.addCell(makeCell("Actividad:", labelFont));
                //meta.addCell(makeCell(lista.getActividad().getNombreActividad(), valueFont));
            }

            document.add(meta);

            // Tabla de tutorados
            PdfPTable table = new PdfPTable(new float[] { 1f, 3f, 8f, 2f });
            table.setWidthPercentage(100);
            table.setSpacingBefore(6f);

            table.addCell(makeCell("#", labelFont));
            table.addCell(makeCell("Número Control", labelFont));
            table.addCell(makeCell("Nombre del Tutorado", labelFont));
            table.addCell(makeCell("Asistencia", labelFont));

            int idx = 1;
            for (DetalleAsistencia d : detalles) {
                String numControl = d.getTutorado() != null ? d.getTutorado().getNumeroControl() : "";
                String nombre = d.getTutorado() != null ? d.getTutorado().getNombreAlumno() + " " + d.getTutorado().getApellidosAlumno() : d.getTutorado().getNombreAlumno();
                String asistencia = d.isAsistencia() ? "X" : "";

                table.addCell(makeCell(String.valueOf(idx++), valueFont));
                table.addCell(makeCell(numControl, valueFont));
                table.addCell(makeCell(nombre, valueFont));
                table.addCell(makeCell(asistencia, valueFont));
            }

            document.add(table);

            // Firma
            document.add(new Paragraph(" "));
            document.add(new Paragraph("__________________________________"));
            document.add(new Paragraph("Firma del tutor"));

            document.close();

            return baos.toByteArray();
        } catch (Exception e) {
            throw new RuntimeException("Error al generar PDF: " + e.getMessage(), e);
        }
    }

    private PdfPCell makeCell(String text, Font font) {
        PdfPCell cell = new PdfPCell(new Phrase(text, font));
        cell.setPadding(6f);
        return cell;
    }
}

