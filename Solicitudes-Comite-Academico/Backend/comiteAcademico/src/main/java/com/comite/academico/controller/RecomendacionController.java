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

import com.comite.academico.dto.RecomendacionCompletaDto;
import com.comite.academico.dto.RecomendacionDto;
import com.comite.academico.dto.RecomendacionResponseDto;
import com.comite.academico.dto.RecomendacionSolicitudDto;
import com.comite.academico.service.RecomendacionService;

import lombok.RequiredArgsConstructor;
@CrossOrigin("*")
@RestController
@RequestMapping("/api/recomendaciones")
@RequiredArgsConstructor
public class RecomendacionController {

    private final RecomendacionService recomendacionService;

    // ENDPOINTS BÁSICOS
    /*
    @PostMapping
    public ResponseEntity<RecomendacionDto> crearRecomendacion(@RequestBody RecomendacionDto dto) {
        return ResponseEntity.ok(recomendacionService.crearRecomendacion(dto));
    }*/
    
    @PostMapping
    public ResponseEntity<RecomendacionResponseDto> crearRecomendacion(@RequestBody RecomendacionDto dto) {
        return ResponseEntity.ok(recomendacionService.crearRecomendacion(dto));
    }


    @PutMapping("/{id}")
    public ResponseEntity<RecomendacionResponseDto> actualizarRecomendacion(
            @PathVariable Long id,
            @RequestBody RecomendacionDto dto) {
        return ResponseEntity.ok(recomendacionService.actualizarRecomendacion(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarRecomendacion(@PathVariable Long id) {
        recomendacionService.eliminarRecomendacion(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<List<RecomendacionResponseDto>> obtenerTodasLasRecomendaciones() {
        return ResponseEntity.ok(recomendacionService.obtenerTodasLasRecomendaciones());
    }

    @GetMapping("/{id}")
    public ResponseEntity<RecomendacionResponseDto> obtenerRecomendacionPorId(@PathVariable Long id) {
        return ResponseEntity.ok(recomendacionService.obtenerRecomendacionPorId(id));
    }

    @GetMapping("/{id}/completa")
    public ResponseEntity<RecomendacionSolicitudDto> obtenerRecomendacionCompletaPorId(@PathVariable Long id) {
        return ResponseEntity.ok(recomendacionService.obtenerRecomendacionCompletaPorId(id));
    }

    @GetMapping("/folio/{folio}")
    public ResponseEntity<RecomendacionResponseDto> obtenerRecomendacionPorFolio(@PathVariable String folio) {
        return ResponseEntity.ok(recomendacionService.obtenerRecomendacionPorFolio(folio));
    }

    @GetMapping("/numero/{numeroRecomendacion}")
    public ResponseEntity<RecomendacionResponseDto> obtenerRecomendacionPorNumero(@PathVariable int numeroRecomendacion) {
        return ResponseEntity.ok(recomendacionService.obtenerRecomendacionPorNumero(numeroRecomendacion));
    }

    // ENDPOINTS AVANZADOS - RELACIONES
    @GetMapping("/solicitud/{solicitudId}")
    public ResponseEntity<List<RecomendacionResponseDto>> obtenerRecomendacionesPorSolicitud(@PathVariable Long solicitudId) {
        return ResponseEntity.ok(recomendacionService.obtenerRecomendacionesPorSolicitud(solicitudId));
    }

    @GetMapping("/presidente/{presidenteId}")
    public ResponseEntity<List<RecomendacionResponseDto>> obtenerRecomendacionesPorPresidente(@PathVariable Long presidenteId) {
        return ResponseEntity.ok(recomendacionService.obtenerRecomendacionesPorPresidente(presidenteId));
    }

    @GetMapping("/reunion/{reunionId}")
    public ResponseEntity<List<RecomendacionResponseDto>> obtenerRecomendacionesPorReunion(@PathVariable Long reunionId) {
        return ResponseEntity.ok(recomendacionService.obtenerRecomendacionesPorReunion(reunionId));
    }

    @GetMapping("/decision/{seRecomienda}")
    public ResponseEntity<List<RecomendacionResponseDto>> obtenerRecomendacionesPorDecision(@PathVariable boolean seRecomienda) {
        return ResponseEntity.ok(recomendacionService.obtenerRecomendacionesPorDecision(seRecomienda));
    }

    // ENDPOINTS AVANZADOS - DATOS DE ALUMNO (a través de solicitud)
    @GetMapping("/alumno/{alumnoId}")
    public ResponseEntity<List<RecomendacionSolicitudDto>> obtenerRecomendacionesPorAlumno(@PathVariable Long alumnoId) {
        return ResponseEntity.ok(recomendacionService.obtenerRecomendacionesPorAlumno(alumnoId));
    }

    @GetMapping("/alumno/numero-control/{numeroControl}")
    public ResponseEntity<List<RecomendacionSolicitudDto>> obtenerRecomendacionesPorNumeroControl(@PathVariable String numeroControl) {
        return ResponseEntity.ok(recomendacionService.obtenerRecomendacionesPorNumeroControl(numeroControl));
    }

    @GetMapping("/carrera/{carreraId}")
    public ResponseEntity<List<RecomendacionSolicitudDto>> obtenerRecomendacionesPorCarrera(@PathVariable Long carreraId) {
        return ResponseEntity.ok(recomendacionService.obtenerRecomendacionesPorCarrera(carreraId));
    }

    // ENDPOINT ESPECIAL PARA FORMULARIO FRONTEND
    @GetMapping("/solicitud/{solicitudId}/datos")
    public ResponseEntity<RecomendacionSolicitudDto> obtenerDatosSolicitudParaRecomendacion(@PathVariable Long solicitudId) {
        return ResponseEntity.ok(recomendacionService.obtenerDatosSolicitudParaRecomendacion(solicitudId));
    }
    
    
    @PostMapping("/completa")
    public ResponseEntity<RecomendacionResponseDto> crearRecomendacionCompleta(
            @RequestBody RecomendacionCompletaDto dto) {
        return ResponseEntity.ok(recomendacionService.crearRecomendacionCompleta(dto));
    }

}