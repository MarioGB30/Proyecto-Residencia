package com.comite.academico.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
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

import com.comite.academico.dto.AlumnoSimpleDto;
import com.comite.academico.dto.CarreraDto;
import com.comite.academico.service.CarreraService;
@CrossOrigin("*")
@RestController
@RequestMapping("/api/carreras")
public class CarrerasController {

    @Autowired
    private CarreraService carreraService;

    @PostMapping
    public ResponseEntity<CarreraDto> crearCarrera(@RequestBody CarreraDto carreraDto) {
        CarreraDto nuevaCarrera = carreraService.crearCarrera(carreraDto);
        return ResponseEntity.ok(nuevaCarrera);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CarreraDto> obtenerCarreraPorId(@PathVariable Long id) {
        CarreraDto carrera = carreraService.obtenerCarreraPorId(id);
        if (carrera != null) {
            return ResponseEntity.ok(carrera);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<CarreraDto> actualizarCarrera(@PathVariable Long id, @RequestBody CarreraDto carreraDto) {
        CarreraDto actualizada = carreraService.actualizarCarrera(id, carreraDto);
        if (actualizada != null) {
            return ResponseEntity.ok(actualizada);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarCarrera(@PathVariable Long id) {
        carreraService.eliminarCarrera(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<List<CarreraDto>> listarCarreras() {
        List<CarreraDto> carreras = carreraService.listarCarreras();
        return ResponseEntity.ok(carreras);
    }
    
 // NUEVO ENDPOINT: Obtener alumnos por carrera
    @GetMapping("/{idCarrera}/alumnos")
    public ResponseEntity<List<AlumnoSimpleDto>> obtenerAlumnosPorCarrera(@PathVariable Long idCarrera) {
        List<AlumnoSimpleDto> alumnos = carreraService.obtenerAlumnosPorCarrera(idCarrera);
        return ResponseEntity.ok(alumnos);
    }
}
