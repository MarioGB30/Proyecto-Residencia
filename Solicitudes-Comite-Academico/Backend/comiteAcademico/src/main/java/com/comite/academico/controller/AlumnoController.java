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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.comite.academico.dto.AlumnoDto;
import com.comite.academico.service.AlumnoService;
@CrossOrigin("*")
@RestController
@RequestMapping("/api/alumnos")
public class AlumnoController {

    @Autowired
    private AlumnoService alumnoService;

    // Crear alumno (y su usuario)
    @PostMapping
    public ResponseEntity<AlumnoDto> crearAlumno(@RequestBody AlumnoDto alumnoDto) {
        AlumnoDto creado = alumnoService.crearAlumno(alumnoDto);
        return ResponseEntity.ok(creado);
    }

    // Obtener alumno por ID
    @GetMapping("/{id}")
    public ResponseEntity<AlumnoDto> obtenerAlumnoPorId(@PathVariable Long id) {
        AlumnoDto alumno = alumnoService.obtenerAlumnoPorId(id);
        if (alumno != null) {
            return ResponseEntity.ok(alumno);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Actualizar alumno
    @PutMapping("/{id}")
    public ResponseEntity<AlumnoDto> actualizarAlumno(@PathVariable Long id, @RequestBody AlumnoDto alumnoDto) {
        AlumnoDto actualizado = alumnoService.actualizarAlumno(id, alumnoDto);
        if (actualizado != null) {
            return ResponseEntity.ok(actualizado);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Eliminar alumno
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarAlumno(@PathVariable Long id) {
        alumnoService.eliminarAlumno(id);
        return ResponseEntity.noContent().build();
    }

    // Listar todos los alumnos
    @GetMapping
    public ResponseEntity<List<AlumnoDto>> listarAlumnos() {
        List<AlumnoDto> alumnos = alumnoService.listarAlumnos();
        return ResponseEntity.ok(alumnos);
    }
    
    
 // Buscar alumno por numeroControl
    @GetMapping("/buscar")
    public ResponseEntity<AlumnoDto> buscarPorNumeroControl(@RequestParam String numeroControl) {
        AlumnoDto alumno = alumnoService.buscarPorNumeroControl(numeroControl);
        if (alumno != null) {
            return ResponseEntity.ok(alumno);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
