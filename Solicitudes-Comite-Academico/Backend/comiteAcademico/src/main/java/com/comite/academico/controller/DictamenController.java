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

import com.comite.academico.dto.DictamenDto;
import com.comite.academico.dto.DictamenRecomendacionDto;
import com.comite.academico.service.DictamenService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/dictamenes")
@RequiredArgsConstructor
public class DictamenController {

    private final DictamenService dictamenService;

    // ENDPOINTS BÁSICOS
    @PostMapping
    public ResponseEntity<DictamenDto> crearDictamen(@RequestBody DictamenDto dto) {
        return ResponseEntity.ok(dictamenService.crearDictamen(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DictamenDto> actualizarDictamen(
            @PathVariable Long id,
            @RequestBody DictamenDto dto) {
        return ResponseEntity.ok(dictamenService.actualizarDictamen(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarDictamen(@PathVariable Long id) {
        dictamenService.eliminarDictamen(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<List<DictamenDto>> obtenerTodosLosDictamenes() {
        return ResponseEntity.ok(dictamenService.obtenerTodosLosDictamenes());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DictamenDto> obtenerDictamenPorId(@PathVariable Long id) {
        return ResponseEntity.ok(dictamenService.obtenerDictamenPorId(id));
    }

    @GetMapping("/{id}/completo")
    public ResponseEntity<DictamenRecomendacionDto> obtenerDictamenCompletoPorId(@PathVariable Long id) {
        return ResponseEntity.ok(dictamenService.obtenerDictamenCompletoPorId(id));
    }

    @GetMapping("/folio/{folio}")
    public ResponseEntity<DictamenDto> obtenerDictamenPorFolio(@PathVariable String folio) {
        return ResponseEntity.ok(dictamenService.obtenerDictamenPorFolio(folio));
    }

    // ENDPOINTS POR RELACIONES
    @GetMapping("/director/{directorId}")
    public ResponseEntity<List<DictamenDto>> obtenerDictamenesPorDirector(@PathVariable Long directorId) {
        return ResponseEntity.ok(dictamenService.obtenerDictamenesPorDirector(directorId));
    }

    /*
    @GetMapping("/recomendacion/{recomendacionId}")
    public ResponseEntity<List<DictamenDto>> obtenerDictamenesPorRecomendacion(@PathVariable Long recomendacionId) {
        return ResponseEntity.ok(dictamenService.obtenerDictamenesPorRecomendacion(recomendacionId));
    }
    */
    
    @GetMapping("/recomendacion/{recomendacionId}")
    public ResponseEntity<DictamenDto> obtenerDictamenPorRecomendacion(@PathVariable Long recomendacionId) {
        DictamenDto dictamen = dictamenService.obtenerDictamenPorRecomendacion(recomendacionId);
        if (dictamen != null) {
            return ResponseEntity.ok(dictamen);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/decision/{desicionFinal}")
    public ResponseEntity<List<DictamenDto>> obtenerDictamenesPorDecision(@PathVariable String desicionFinal) {
        return ResponseEntity.ok(dictamenService.obtenerDictamenesPorDecision(desicionFinal));
    }

    @GetMapping("/rango-fechas")
    public ResponseEntity<List<DictamenDto>> obtenerDictamenesPorRangoFechas(
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date fechaInicio,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") Date fechaFin) {
        return ResponseEntity.ok(dictamenService.obtenerDictamenesPorRangoFechas(fechaInicio, fechaFin));
    }

    // ENDPOINTS AVANZADOS - DATOS DE ALUMNO (a través de recomendación -> solicitud)
    @GetMapping("/alumno/{alumnoId}")
    public ResponseEntity<List<DictamenRecomendacionDto>> obtenerDictamenesPorAlumno(@PathVariable Long alumnoId) {
        return ResponseEntity.ok(dictamenService.obtenerDictamenesPorAlumno(alumnoId));
    }

    @GetMapping("/alumno/numero-control/{numeroControl}")
    public ResponseEntity<List<DictamenRecomendacionDto>> obtenerDictamenesPorNumeroControl(@PathVariable String numeroControl) {
        return ResponseEntity.ok(dictamenService.obtenerDictamenesPorNumeroControl(numeroControl));
    }

    @GetMapping("/carrera/{carreraId}")
    public ResponseEntity<List<DictamenRecomendacionDto>> obtenerDictamenesPorCarrera(@PathVariable Long carreraId) {
        return ResponseEntity.ok(dictamenService.obtenerDictamenesPorCarrera(carreraId));
    }

    // ENDPOINTS ESTADÍSTICOS
    @GetMapping("/contar/{desicionFinal}")
    public ResponseEntity<Long> contarDictamenesPorDecision(@PathVariable String desicionFinal) {
        return ResponseEntity.ok(dictamenService.contarDictamenesPorDecision(desicionFinal));
    }

    // ENDPOINT ESPECIAL PARA FORMULARIO FRONTEND
    @GetMapping("/recomendacion/{recomendacionId}/datos")
    public ResponseEntity<DictamenRecomendacionDto> obtenerDatosRecomendacionParaDictamen(@PathVariable Long recomendacionId) {
        return ResponseEntity.ok(dictamenService.obtenerDatosRecomendacionParaDictamen(recomendacionId));
    }
}