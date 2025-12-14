package com.itch.tw.tutorias.controller;

import com.itch.tw.tutorias.serviceImpl.ActividadDocxPdfService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/actividades-pdf")
@RequiredArgsConstructor
public class ActividadPdfController {

    private final ActividadDocxPdfService actividadDocxPdfService;
    
    /**
     * Endpoint para generar el PDF del formato Propuesta_PAT
     * a partir de las actividades del semestre especificado.
     *
     * Ejemplo de uso en Postman:
     *   GET http://localhost:8082/api/actividades-pdf/semestre/1
     */
    @GetMapping("/semestre/{numeroSemestre}")
    public ResponseEntity<byte[]> generarPdfPorSemestreYCarrera(
            @PathVariable Integer numeroSemestre,
            @RequestParam(name = "carreraId", required = false) Integer carreraId
    ) {
        byte[] pdfBytes = actividadDocxPdfService.generarPdfActividadesPorSemestre(numeroSemestre, carreraId);

        if (pdfBytes == null || pdfBytes.length == 0) {
            // Opcional: devolver 404 si no hay actividades
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(("No se encontraron actividades para el criterio solicitado.").getBytes());
        }

        String filename = String.format("Propuesta_PAT_Semestre_%d%s.pdf",
                numeroSemestre,
                (carreraId != null ? "_Carrera_" + carreraId : "")
        );

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_TYPE, "application/pdf")
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                .body(pdfBytes);
    }
}
    /*
    @GetMapping("/semestre/{numeroSemestre}")
    public ResponseEntity<byte[]> generarPdfPorSemestre(@PathVariable Integer numeroSemestre) {
        byte[] pdfBytes = actividadDocxPdfService.generarPdfActividadesPorSemestre(numeroSemestre);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDisposition(ContentDisposition
                .builder("attachment")
                .filename("Propuesta_PAT_Semestre_" + numeroSemestre + ".pdf")
                .build());

        return new ResponseEntity<>(pdfBytes, headers, HttpStatus.OK);
    }
    */


