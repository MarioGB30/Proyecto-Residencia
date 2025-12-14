package com.itch.tw.tutorias.controller;

import com.itch.tw.tutorias.service.PDFServiceAnexoXVI;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pdf")
@RequiredArgsConstructor
@CrossOrigin("*")
public class PDFAnexoXVIController {

    private final PDFServiceAnexoXVI pdfService;

    @GetMapping("/anexo-xvi/{idAlumno}")
    public ResponseEntity<byte[]> generar(@PathVariable Long idAlumno) {

        byte[] pdf = pdfService.generarAnexoXVI(idAlumno);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=ANEXO_XVI_" + idAlumno + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdf);
    }
}

