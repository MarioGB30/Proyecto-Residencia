package com.itch.tw.tutorias.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.dto.EvidenciaDto;
import com.itch.tw.tutorias.service.EvidenciaService;

import lombok.AllArgsConstructor;

@CrossOrigin("*")
@AllArgsConstructor
@RestController
@RequestMapping("/api/evidencia")
public class EvidenciaController {

    private final EvidenciaService evidenciaService;

    @PostMapping
    public ResponseEntity<EvidenciaDto> createEvidencia(@RequestBody EvidenciaDto evidenciaDto) {
        EvidenciaDto savedEvidencia = evidenciaService.createEvidencia(evidenciaDto);
        return new ResponseEntity<>(savedEvidencia, HttpStatus.CREATED);
    }

    // BUSCAR POR ID:
    @GetMapping("/findById/{id}")
    public ResponseEntity<EvidenciaDto> getEvidenciaById(@PathVariable("id") Long id) {
        EvidenciaDto evidenciaDto = evidenciaService.getEvidenciaById(id);
        return ResponseEntity.ok(evidenciaDto);
    }

    @GetMapping
    public ResponseEntity<List<EvidenciaDto>> getAllEvidencias() {
        List<EvidenciaDto> evidencias = evidenciaService.getAllEvidencias();
        return ResponseEntity.ok(evidencias);
    }

    @PutMapping("{id}")
    public ResponseEntity<EvidenciaDto> updateEvidencia(@PathVariable("id") Long evidenciaId, @RequestBody EvidenciaDto updateEvidencia) {
        EvidenciaDto updatedEvidencia = evidenciaService.updateEvidencia(evidenciaId, updateEvidencia);
        return ResponseEntity.ok(updatedEvidencia);
    }

    // REST API para eliminar por ID
    @DeleteMapping("/deleteById/{id}")
    public ResponseEntity<String> deleteEvidencia(@PathVariable("id") Long idEvidencia) {
        evidenciaService.deleteEvidenciaById(idEvidencia);
        return ResponseEntity.ok("Evidencia eliminada correctamente");
    }
    
    @GetMapping("/count")
    public ResponseEntity<Long> getCount() {
        long count = evidenciaService.totalEvidencias();
        return ResponseEntity.ok(count);
    }
}
