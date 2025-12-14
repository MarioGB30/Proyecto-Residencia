package com.itch.tw.tutorias.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.itch.tw.tutorias.dto.ImportReportDto;
import com.itch.tw.tutorias.serviceImpl.AlumnoImportService;


@CrossOrigin("*")
@RestController
@RequestMapping("/api/alumnos")

public class AlumnoImportController {
	
	private final AlumnoImportService importService;

    public AlumnoImportController(AlumnoImportService importService) {
        this.importService = importService;
    }

    @PostMapping("/import")
    public ResponseEntity<ImportReportDto> importCsv(@RequestParam("file") MultipartFile file) {
        ImportReportDto report = importService.importCsv(file);
        return ResponseEntity.ok(report);
    }
    	
}
