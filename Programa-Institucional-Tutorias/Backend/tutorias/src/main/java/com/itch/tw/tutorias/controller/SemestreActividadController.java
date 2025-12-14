package com.itch.tw.tutorias.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.dto.SemestreActividadDto;
import com.itch.tw.tutorias.service.SemestreActividadService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/semestre-actividad")
@RequiredArgsConstructor
public class SemestreActividadController {

    private final SemestreActividadService semestreActividadService;

    // Asignar una actividad a un semestre
    @PostMapping("/{idSemestre}/{idActividad}")
    public SemestreActividadDto asignarActividadASemestre(
            @PathVariable Long idSemestre,
            @PathVariable Long idActividad) {
        return semestreActividadService.asignarActividadASemestre(idSemestre, idActividad);
    }

    // Obtener todas las relaciones
    @GetMapping
    public List<SemestreActividadDto> getAll() {
        return semestreActividadService.getAll();
    }

    // Obtener relación por ID
    @GetMapping("/{id}")
    public SemestreActividadDto getById(@PathVariable Long id) {
        return semestreActividadService.getById(id);
    }

    // Eliminar relación
    @DeleteMapping("/{id}")
    public void eliminarRelacion(@PathVariable Long id) {
        semestreActividadService.eliminarRelacion(id);
    }

    // Consultas relacionales
    @GetMapping("/semestre/{idSemestre}")
    public List<SemestreActividadDto> getBySemestreId(@PathVariable Long idSemestre) {
        return semestreActividadService.getBySemestreId(idSemestre);
    }

    @GetMapping("/numero-semestre/{numero}")
    public List<SemestreActividadDto> getByNumeroSemestre(@PathVariable int numero) {
        return semestreActividadService.getByNumeroSemestre(numero);
    }

    @GetMapping("/periodo/{periodo}")
    public List<SemestreActividadDto> getByPeriodo(@PathVariable String periodo) {
        return semestreActividadService.getByPeriodo(periodo);
    }

    @GetMapping("/fechas")
    public List<SemestreActividadDto> getByFechas(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fin) {
        return semestreActividadService.getByFechas(inicio, fin);
    }

    // Desde Actividad → Semestre
    @GetMapping("/actividad/{idActividad}")
    public List<SemestreActividadDto> getByActividadId(@PathVariable Long idActividad) {
        return semestreActividadService.getByActividadId(idActividad);
    }
}