package com.itch.tw.tutorias.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.dto.ActividadResponsableDto;
import com.itch.tw.tutorias.dto.ResponsableDto;
import com.itch.tw.tutorias.service.ActividadEvidenciaService;
import com.itch.tw.tutorias.service.ActividadResponsableService;

import lombok.AllArgsConstructor;

@CrossOrigin("*")
@AllArgsConstructor
@RestController
@RequestMapping("/api/actividad-responsable")
public class ActividadResponsableController {

    @Autowired
    private ActividadResponsableService service;

    @GetMapping
    public ResponseEntity<List<ActividadResponsableDto>> listarTodos() {
        return ResponseEntity.ok(service.listarTodos());
    }

    @GetMapping("/{idActividad}/{idResponsable}")
    public ResponseEntity<ActividadResponsableDto> obtenerPorId(@PathVariable Long idActividad, @PathVariable Long idResponsable) {
        ActividadResponsableDto dto = service.obtenerPorId(idActividad, idResponsable);
        return (dto != null) ? ResponseEntity.ok(dto) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<ActividadResponsableDto> guardar(@RequestBody ActividadResponsableDto dto) {
        return ResponseEntity.ok(service.guardar(dto));
    }

    @DeleteMapping("/{idActividad}/{idResponsable}")
    public ResponseEntity<Void> eliminar(@PathVariable Long idActividad, @PathVariable Long idResponsable) {
        service.eliminar(idActividad, idResponsable);
        return ResponseEntity.noContent().build();
    }
    
    
    @GetMapping("/no-asignados/{idActividad}")
    public ResponseEntity<List<ResponsableDto>> obtenerResponsablesNoAsignados(@PathVariable Long idActividad) {
        return ResponseEntity.ok(service.obtenerResponsablesNoAsignados(idActividad));
    }
}
