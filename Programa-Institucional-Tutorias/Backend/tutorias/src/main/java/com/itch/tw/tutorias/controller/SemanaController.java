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

import com.itch.tw.tutorias.dto.SemanaDto;
import com.itch.tw.tutorias.service.SemanaService;

import lombok.AllArgsConstructor;

@CrossOrigin("*")
@AllArgsConstructor
@RestController
@RequestMapping("/api/semana")
public class SemanaController {

    private final SemanaService semanaService;

    @PostMapping
    public ResponseEntity<SemanaDto> createSemana(@RequestBody SemanaDto semanaDto) {
        SemanaDto savedSemana = semanaService.createSemana(semanaDto);
        return new ResponseEntity<>(savedSemana, HttpStatus.CREATED);
    }

    // BUSCAR POR ID:
    @GetMapping("/findById/{id}")
    public ResponseEntity<SemanaDto> getSemanaById(@PathVariable("id") Long id) {
        SemanaDto semanaDto = semanaService.getSemanaById(id);
        return ResponseEntity.ok(semanaDto);
    }

    @GetMapping
    public ResponseEntity<List<SemanaDto>> getAllSemanas() {
        List<SemanaDto> semanas = semanaService.getAllSemanas();
        return ResponseEntity.ok(semanas);
    }

    @PutMapping("{id}")
    public ResponseEntity<SemanaDto> updateSemana(@PathVariable("id") Long semanaId, @RequestBody SemanaDto updateSemana) {
        SemanaDto updatedSemana = semanaService.updateSemana(semanaId, updateSemana);
        return ResponseEntity.ok(updatedSemana);
    }

    // REST API para eliminar por ID
    @DeleteMapping("/deleteById/{id}")
    public ResponseEntity<String> deleteSemana(@PathVariable("id") Long idSemana) {
        semanaService.deleteSemanaById(idSemana);
        return ResponseEntity.ok("Semana eliminada correctamente");
    }
}
