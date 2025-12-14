package com.comite.academico.controller;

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

import com.comite.academico.dto.ManualLineamientosDto;
import com.comite.academico.service.ManualLineamientosService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/manual-lineamientos")
@RequiredArgsConstructor
public class ManualLineamientosController {

    private final ManualLineamientosService manualService;

    @PostMapping
    public ResponseEntity<ManualLineamientosDto> crearManual(@RequestBody ManualLineamientosDto dto) {
        return ResponseEntity.ok(manualService.crearManual(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ManualLineamientosDto> actualizarManual(
            @PathVariable Long id,
            @RequestBody ManualLineamientosDto dto) {
        return ResponseEntity.ok(manualService.actualizarManual(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarManual(@PathVariable Long id) {
        manualService.eliminarManual(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<List<ManualLineamientosDto>> obtenerTodosLosManuales() {
        return ResponseEntity.ok(manualService.obtenerTodosLosManuales());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ManualLineamientosDto> obtenerManualPorId(@PathVariable Long id) {
        return ResponseEntity.ok(manualService.obtenerManualPorId(id));
    }

    @GetMapping("/subcapitulo/{subCapitulo}")
    public ResponseEntity<List<ManualLineamientosDto>> obtenerManualesPorSubCapitulo(@PathVariable String subCapitulo) {
        return ResponseEntity.ok(manualService.obtenerManualesPorSubCapitulo(subCapitulo));
    }

    @GetMapping("/categoria/{categoriaId}")
    public ResponseEntity<List<ManualLineamientosDto>> obtenerManualesPorCategoria(@PathVariable Long categoriaId) {
        return ResponseEntity.ok(manualService.obtenerManualesPorCategoria(categoriaId));
    }
}
