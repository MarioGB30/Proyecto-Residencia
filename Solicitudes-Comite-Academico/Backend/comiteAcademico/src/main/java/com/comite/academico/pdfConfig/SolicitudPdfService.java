package com.comite.academico.pdfConfig;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

import org.docx4j.Docx4J;
import org.docx4j.openpackaging.packages.WordprocessingMLPackage;
import org.docx4j.openpackaging.parts.WordprocessingML.MainDocumentPart;
import org.springframework.stereotype.Service;

import com.comite.academico.dto.SolicitudDto;

@Service
public class SolicitudPdfService {

    public byte[] generarPdfDesdePlantilla(SolicitudDto solicitud) throws Exception {
        // Cargar la plantilla desde resources
        InputStream templateStream = getClass().getResourceAsStream("/templates/Solicitud_Comite_Academico.docx");
        WordprocessingMLPackage wordMLPackage = WordprocessingMLPackage.load(templateStream);
        MainDocumentPart documentPart = wordMLPackage.getMainDocumentPart();

        // Crear mapa de reemplazo
        Map<String, String> variables = new HashMap<>();
        variables.put("${nombreAlumno}", solicitud.getAlumno().getNombreAlumno());
        variables.put("${numeroControl}", solicitud.getAlumno().getNumeroControl());
        variables.put("${semestre}", String.valueOf(solicitud.getAlumno().getSemestre()));
        variables.put("carrera", solicitud.getAlumno().getCarrera().getNombreCarrera());
        variables.put("asunto", solicitud.getAsunto());
        variables.put("descripcion", solicitud.getDescripcion_sol());
        variables.put("motivosAcademicos", solicitud.getMotivosAcademicos() != null ? solicitud.getMotivosAcademicos() : "N/A");
        variables.put("motivosPersonales", solicitud.getMotivosPersonales() != null ? solicitud.getMotivosPersonales() : "N/A");
        variables.put("otrosMotivos", solicitud.getOtrosMotivos() != null ? solicitud.getOtrosMotivos() : "N/A");
        variables.put("fecha", solicitud.getFecha_creacion().toString());

        // Reemplazar variables (${variable} en la plantilla)
        documentPart.variableReplace(variables);

        // Exportar a PDF (iText/PDFBox via docx4j-export-ppdf)
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Docx4J.toPDF(wordMLPackage, out);

        return out.toByteArray();
    }
}




/*
package com.comite.academico.pdfConfig;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

import org.apache.commons.lang3.Conversion;
import org.docx4j.Docx4J;
import org.docx4j.convert.out.pdf.PdfConversion;
import org.docx4j.openpackaging.packages.WordprocessingMLPackage;
import org.docx4j.openpackaging.parts.WordprocessingML.MainDocumentPart;
import org.springframework.stereotype.Service;
import org.docx4j.convert.out.pdf.PdfConversion;


import com.comite.academico.dto.SolicitudDto;

@Service
public class SolicitudPdfService {

    public byte[] generarPdfDesdePlantilla(SolicitudDto solicitud) throws Exception {
        // Cargar la plantilla desde resources
        InputStream templateStream = getClass().getResourceAsStream("/templates/Solicitud_Comite_Academico.docx");
        WordprocessingMLPackage wordMLPackage = WordprocessingMLPackage.load(templateStream);
        MainDocumentPart documentPart = wordMLPackage.getMainDocumentPart();

        // Crear mapa de reemplazo
        Map<String, String> variables = new HashMap<>();
        variables.put("nombreAlumno", solicitud.getAlumno().getNombreAlumno());
        variables.put("numeroControl", solicitud.getAlumno().getNumeroControl());
        variables.put("semestre", String.valueOf(solicitud.getAlumno().getSemestre()));
        variables.put("carrera", solicitud.getAlumno().getCarrera().getNombreCarrera());
        variables.put("asunto", solicitud.getAsunto());
        variables.put("descripcion", solicitud.getDescripcion_sol());
        variables.put("motivosAcademicos", solicitud.getMotivosAcademicos() != null ? solicitud.getMotivosAcademicos() : "N/A");
        variables.put("motivosPersonales", solicitud.getMotivosPersonales() != null ? solicitud.getMotivosPersonales() : "N/A");
        variables.put("otrosMotivos", solicitud.getOtrosMotivos() != null ? solicitud.getOtrosMotivos() : "N/A");
        variables.put("fecha", solicitud.getFecha_creacion().toString());

        // Reemplazar variables
        documentPart.variableReplace(variables);

        // Exportar a PDF
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        //PdfConversion conversion = new Conversion(wordMLPackage);
        Docx4J.toPDF(wordMLPackage, out);

        return out.toByteArray();
    }
}
*/
