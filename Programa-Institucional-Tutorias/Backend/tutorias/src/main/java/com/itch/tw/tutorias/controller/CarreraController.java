package com.itch.tw.tutorias.controller;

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

import com.itch.tw.tutorias.dto.AlumnoDto;
import com.itch.tw.tutorias.dto.CarreraDto;
import com.itch.tw.tutorias.service.CarreraService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/carreras")
@RequiredArgsConstructor
public class CarreraController {

    private final CarreraService carreraService;

    @GetMapping
    public ResponseEntity<List<CarreraDto>> listarTodas() {
        return ResponseEntity.ok(carreraService.listarTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CarreraDto> buscarPorId(@PathVariable Long id) {
        return ResponseEntity.ok(carreraService.buscarPorId(id));
    }

    @PostMapping
    public ResponseEntity<CarreraDto> crear(@RequestBody CarreraDto dto) {
        return ResponseEntity.ok(carreraService.guardar(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CarreraDto> actualizar(@PathVariable Long id, @RequestBody CarreraDto dto) {
        return ResponseEntity.ok(carreraService.actualizar(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        carreraService.eliminar(id);
        return ResponseEntity.noContent().build();
    }

    // --- Endpoints relacionales ---
    @PostMapping("/{idCarrera}/alumnos/{idAlumno}")
    public ResponseEntity<CarreraDto> agregarAlumno(
            @PathVariable Long idCarrera,
            @PathVariable Long idAlumno) {
        return ResponseEntity.ok(carreraService.agregarAlumno(idCarrera, idAlumno));
    }

    @DeleteMapping("/{idCarrera}/alumnos/{idAlumno}")
    public ResponseEntity<CarreraDto> quitarAlumno(
            @PathVariable Long idCarrera,
            @PathVariable Long idAlumno) {
        return ResponseEntity.ok(carreraService.quitarAlumno(idCarrera, idAlumno));
    }
    
    @GetMapping("/{idCarrera}/alumnos")
    public ResponseEntity<List<AlumnoDto>> obtenerAlumnosPorCarrera(@PathVariable Long idCarrera) {
        List<AlumnoDto> alumnos = carreraService.obtenerAlumnosPorCarrera(idCarrera);
        return ResponseEntity.ok(alumnos);
    }

}
