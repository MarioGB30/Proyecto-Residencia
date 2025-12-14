package com.comite.academico.controller;

import java.util.Date;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.comite.academico.dto.ReunionDto;
import com.comite.academico.service.ReunionService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/reuniones")
@RequiredArgsConstructor
public class ReunionController {

    private final ReunionService reunionService;

    @PostMapping
    public ResponseEntity<ReunionDto> crearReunion(@RequestBody ReunionDto dto) {
        return ResponseEntity.ok(reunionService.crearReunion(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ReunionDto> actualizarReunion(
            @PathVariable Long id,
            @RequestBody ReunionDto dto) {
        return ResponseEntity.ok(reunionService.actualizarReunion(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarReunion(@PathVariable Long id) {
        reunionService.eliminarReunion(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<List<ReunionDto>> obtenerTodasLasReuniones() {
        return ResponseEntity.ok(reunionService.obtenerTodasLasReuniones());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReunionDto> obtenerReunionPorId(@PathVariable Long id) {
        return ResponseEntity.ok(reunionService.obtenerReunionPorId(id));
    }

    @GetMapping("/fecha/{fecha}")
    public ResponseEntity<ReunionDto> obtenerReunionPorFecha(
            @PathVariable @DateTimeFormat(pattern = "yyyy-MM-dd") Date fecha) {
        return ResponseEntity.ok(reunionService.obtenerReunionPorFecha(fecha));
    }

    @GetMapping("/lugar/{lugar}")
    public ResponseEntity<ReunionDto> obtenerReunionPorLugar(@PathVariable String lugar) {
        return ResponseEntity.ok(reunionService.obtenerReunionPorLugar(lugar));
    }

    @GetMapping("/rango-fechas")
    public ResponseEntity<List<ReunionDto>> obtenerReunionesPorRangoFechas(
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date fechaInicio,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date fechaFin) {
        return ResponseEntity.ok(reunionService.obtenerReunionesPorRangoFechas(fechaInicio, fechaFin));
    }

    @GetMapping("/buscar")
    public ResponseEntity<List<ReunionDto>> buscarReunionesPorLugar(@RequestParam String lugar) {
        return ResponseEntity.ok(reunionService.buscarReunionesPorLugar(lugar));
    }

    @GetMapping("/contar")
    public ResponseEntity<Long> contarReunionesPorRangoFechas(
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date fechaInicio,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date fechaFin) {
        return ResponseEntity.ok(reunionService.contarReunionesPorRangoFechas(fechaInicio, fechaFin));
    }
}
