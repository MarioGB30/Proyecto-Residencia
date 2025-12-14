package com.itch.tw.tutorias.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.dto.CarreraActividadDto;
import com.itch.tw.tutorias.service.CarreraActividadService;

@RestController
@RequestMapping("/api/carrera-actividad")
@CrossOrigin(origins = "*")
public class CarreraActividadController {

    @Autowired
    private CarreraActividadService carreraActividadService;

    @PostMapping("/asignar/{idCarrera}/{idActividad}")
    public ResponseEntity<CarreraActividadDto> asignarActividadACarrera(
            @PathVariable Long idCarrera, @PathVariable Long idActividad) {
        return ResponseEntity.ok(carreraActividadService.createRelacion(idCarrera, idActividad));
    }

    @GetMapping("/carrera/{idCarrera}")
    public ResponseEntity<List<CarreraActividadDto>> obtenerActividadesPorCarrera(@PathVariable Long idCarrera) {
        return ResponseEntity.ok(carreraActividadService.getActividadesByCarrera(idCarrera));
    }

    @GetMapping("/actividad/{idActividad}")
    public ResponseEntity<List<CarreraActividadDto>> obtenerCarrerasPorActividad(@PathVariable Long idActividad) {
        return ResponseEntity.ok(carreraActividadService.getCarrerasByActividad(idActividad));
    }

    @DeleteMapping("/{idCarreraActividad}")
    public ResponseEntity<Void> eliminarRelacion(@PathVariable Long idCarreraActividad) {
        carreraActividadService.deleteRelacion(idCarreraActividad);
        return ResponseEntity.noContent().build();
    }
}
