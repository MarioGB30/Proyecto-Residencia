package com.comite.academico.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.comite.academico.dto.ManualLineamientosRecomendacionDto;
import com.comite.academico.service.ManualLineamientosRecomendacionService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/recomendaciones-lineamientos")
@RequiredArgsConstructor
public class ManualLineamientosRecomendacionController {

    private final ManualLineamientosRecomendacionService relacionService;

    // Agregar un lineamiento a una recomendación
    @PostMapping("/{recomendacionId}/lineamientos/{lineamientoId}")
    public ResponseEntity<ManualLineamientosRecomendacionDto> agregarLineamiento(
            @PathVariable Long recomendacionId,
            @PathVariable Long lineamientoId) {
        return ResponseEntity.ok(relacionService.agregarLineamientoARecomendacion(recomendacionId, lineamientoId));
    }

    // Obtener todos los lineamientos de una recomendación
    @GetMapping("/{recomendacionId}/lineamientos")
    public ResponseEntity<List<ManualLineamientosRecomendacionDto>> obtenerLineamientos(
            @PathVariable Long recomendacionId) {
        return ResponseEntity.ok(relacionService.obtenerLineamientosPorRecomendacion(recomendacionId));
    }

    // Eliminar una relación (quitar un lineamiento de una recomendación)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarRelacion(@PathVariable Long id) {
        relacionService.eliminarRelacion(id);
        return ResponseEntity.noContent().build();
    }
}
