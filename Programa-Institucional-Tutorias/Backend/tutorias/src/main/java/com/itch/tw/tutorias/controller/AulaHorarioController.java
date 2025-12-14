package com.itch.tw.tutorias.controller;

import java.util.List;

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

import com.itch.tw.tutorias.dto.AulaHorarioDto;
import com.itch.tw.tutorias.service.AulaHorarioService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/aula-horarios")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AulaHorarioController {

    private final AulaHorarioService aulaHorarioService;

    @GetMapping
    public ResponseEntity<List<AulaHorarioDto>> listarTodos() {
        return ResponseEntity.ok(aulaHorarioService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<AulaHorarioDto> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.ok(aulaHorarioService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<AulaHorarioDto> crear(@RequestBody AulaHorarioDto dto) {
        return ResponseEntity.ok(aulaHorarioService.crear(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<AulaHorarioDto> actualizar(@PathVariable Long id, @RequestBody AulaHorarioDto dto) {
        return ResponseEntity.ok(aulaHorarioService.actualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        aulaHorarioService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/con-Maestros")
    public ResponseEntity<List<AulaHorarioDto>> listar() {
        return ResponseEntity.ok(aulaHorarioService.listar());
    }
}
