package com.comite.academico.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.comite.academico.dto.ManualLineamientosDictamenDto;
import com.comite.academico.service.ManualLineamientosDictamenService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/dictamenes-lineamientos")
@RequiredArgsConstructor
public class ManualLineamientosDictamenController {

    private final ManualLineamientosDictamenService relacionService;

    // Agregar un lineamiento a un dictamen
    @PostMapping("/{dictamenId}/lineamientos/{lineamientoId}")
    public ResponseEntity<ManualLineamientosDictamenDto> agregarLineamiento(
            @PathVariable Long dictamenId,
            @PathVariable Long lineamientoId) {
        
        ManualLineamientosDictamenDto relacion = relacionService.agregarLineamientoADictamen(dictamenId, lineamientoId);
        return new ResponseEntity<>(relacion, HttpStatus.CREATED);
    }

    // Obtener todos los lineamientos de un dictamen
    @GetMapping("/{dictamenId}/lineamientos")
    public ResponseEntity<List<ManualLineamientosDictamenDto>> obtenerLineamientosPorDictamen(
            @PathVariable Long dictamenId) {
        
        List<ManualLineamientosDictamenDto> lineamientos = relacionService.obtenerLineamientosPorDictamen(dictamenId);
        return ResponseEntity.ok(lineamientos);
    }

    // Obtener una relación específica
    @GetMapping("/{id}")
    public ResponseEntity<ManualLineamientosDictamenDto> obtenerRelacion(@PathVariable Long id) {
        ManualLineamientosDictamenDto relacion = relacionService.obtenerRelacionPorId(id);
        return ResponseEntity.ok(relacion);
    }

    // Verificar si existe una relación
    @GetMapping("/{dictamenId}/lineamientos/{lineamientoId}/existe")
    public ResponseEntity<Boolean> existeRelacion(
            @PathVariable Long dictamenId,
            @PathVariable Long lineamientoId) {
        
        boolean existe = relacionService.existeRelacion(dictamenId, lineamientoId);
        return ResponseEntity.ok(existe);
    }

    // Contar lineamientos por dictamen
    @GetMapping("/{dictamenId}/lineamientos/count")
    public ResponseEntity<Long> contarLineamientosPorDictamen(@PathVariable Long dictamenId) {
        Long count = relacionService.contarLineamientosPorDictamen(dictamenId);
        return ResponseEntity.ok(count);
    }

    // Eliminar una relación por ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarRelacion(@PathVariable Long id) {
        relacionService.eliminarRelacion(id);
        return ResponseEntity.noContent().build();
    }

    // Eliminar una relación específica por dictamen y lineamiento
    @DeleteMapping("/{dictamenId}/lineamientos/{lineamientoId}")
    public ResponseEntity<Void> eliminarRelacionEspecifica(
            @PathVariable Long dictamenId,
            @PathVariable Long lineamientoId) {
        
        relacionService.eliminarRelacionEspecifica(dictamenId, lineamientoId);
        return ResponseEntity.noContent().build();
    }
}
