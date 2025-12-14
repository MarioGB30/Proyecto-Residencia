package com.itch.tw.tutorias.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.dto.ActividadEvidenciaDto;
import com.itch.tw.tutorias.dto.EvidenciaDto;
import com.itch.tw.tutorias.service.ActividadEvidenciaService;

import lombok.AllArgsConstructor;
@CrossOrigin("*")
@AllArgsConstructor
@RestController
@RequestMapping("/api/actividad-evidencia")
public class ActividadEvidenciaController {
    
    @Autowired
    private ActividadEvidenciaService service;
    
    @GetMapping
    public List<ActividadEvidenciaDto> listarTodos() {
        return service.listarTodos();
    }
    
    @GetMapping("/{idActividad}/{idEvidencia}")
    public ResponseEntity<ActividadEvidenciaDto> obtenerPorId(@PathVariable Long idActividad, @PathVariable Long idEvidencia) {
        ActividadEvidenciaDto dto = service.obtenerPorId(idActividad, idEvidencia);
        return dto != null ? ResponseEntity.ok(dto) : ResponseEntity.notFound().build();
    }
    
    @PostMapping
    public ResponseEntity<ActividadEvidenciaDto> guardar(@RequestBody ActividadEvidenciaDto dto) {
        return new ResponseEntity<>(service.guardar(dto), HttpStatus.CREATED);
    }
    
    @DeleteMapping("/{idActividad}/{idEvidencia}")
    public ResponseEntity<Void> eliminar(@PathVariable Long idActividad, @PathVariable Long idEvidencia) {
        service.eliminar(idActividad, idEvidencia);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/no-asignadas/{idActividad}")
    public ResponseEntity<List<EvidenciaDto>> obtenerEvidenciasNoAsignadas(@PathVariable Long idActividad) {
        List<EvidenciaDto> evidenciasNoAsignadas = service.obtenerEvidenciasNoAsignadas(idActividad);
        return ResponseEntity.ok(evidenciasNoAsignadas);
    }
}

