package com.itch.tw.tutorias.controller;

import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.serviceImpl.ExcelAsignacionPdfService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/asignacion")
@RequiredArgsConstructor
public class AsignacionPdfController {

    private final ExcelAsignacionPdfService excelAsignacionPdfService;

    @GetMapping("/{id}/pdf-from-template")
    public ResponseEntity<byte[]> descargarPdfDesdeTemplate(@PathVariable Long id) {
        byte[] pdf = excelAsignacionPdfService.generarPdfDesdeTemplate(id);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDisposition(ContentDisposition.builder("attachment")
                .filename("Asignacion_" + id + ".pdf").build());

        return new ResponseEntity<>(pdf, headers, HttpStatus.OK);
    }
}

