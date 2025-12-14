package com.itch.tw.tutorias.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.serviceImpl.Anexo19Service;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")

@RestController
@RequestMapping("/api/anexo19")
@RequiredArgsConstructor
public class Anexo19Controller {

    private final Anexo19Service anexo19Service;

    @GetMapping("/generar/{maestroId}")
    public ResponseEntity<byte[]> generar(@PathVariable Long maestroId) {

        byte[] docx = anexo19Service.generarAnexo19(maestroId);

        return ResponseEntity.ok()
                .header("Content-Disposition", "attachment; filename=Anexo_19.docx")
                .header("Content-Type", 
                        "application/vnd.openxmlformats-officedocument.wordprocessingml.document")
                .header("Content-Length", String.valueOf(docx.length))
                .body(docx);
    }

}