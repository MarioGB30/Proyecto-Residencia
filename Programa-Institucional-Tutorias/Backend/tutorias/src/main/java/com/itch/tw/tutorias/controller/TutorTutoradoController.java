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
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.dto.AlumnoDto;
import com.itch.tw.tutorias.dto.AsignacionTutoradosDTO;
import com.itch.tw.tutorias.dto.EstadoUpdateDto;
import com.itch.tw.tutorias.dto.TutorTutoradoDto;
import com.itch.tw.tutorias.entity.TutorTutorado;
import com.itch.tw.tutorias.service.TutorTutoradoService;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/tutorias")
public class TutorTutoradoController {

    @Autowired
    private TutorTutoradoService tutoriaService;
    @Autowired
    private TutorTutoradoService service;
    
    

    @PostMapping("/asignar")
    public ResponseEntity<?> asignarTutorados(@RequestBody AsignacionTutoradosDTO dto) {
        tutoriaService.asignarTutorados(dto.getTutorId(), dto.getAlumnosIds());
        return ResponseEntity.ok("Tutorados asignados correctamente");
    }

    @GetMapping("/alumnos/no-asignados")
    public ResponseEntity<List<AlumnoDto>> getAlumnosNoAsignados() {
        return ResponseEntity.ok(tutoriaService.obtenerAlumnosNoAsignados());
    }

    @GetMapping("/alumnosPorMaestro/{maestroId}")
    public ResponseEntity<List<AlumnoDto>> getAlumnosPorMaestro(@PathVariable Long maestroId) {
        return ResponseEntity.ok(tutoriaService.obtenerAlumnosPorMaestro(maestroId));
    }

    @GetMapping("/tutoriasPorAlumno/{alumnoId}")
    public ResponseEntity<List<TutorTutorado>> getTutoriasPorAlumno(@PathVariable Long alumnoId) {
        return ResponseEntity.ok(tutoriaService.obtenerTutoriasPorAlumno(alumnoId));
    }

    @GetMapping("/existeTutoria")
    public ResponseEntity<Boolean> existeTutoria(@RequestParam Long maestroId, @RequestParam Long alumnoId) {
        return ResponseEntity.ok(tutoriaService.existeTutoria(maestroId, alumnoId));
    }

    @PostMapping
    public ResponseEntity<TutorTutorado> crearTutoria(@RequestBody TutorTutorado tutoria) {
        return new ResponseEntity<>(tutoriaService.crearTutoria(tutoria), HttpStatus.CREATED);
    }

    @DeleteMapping("/{tutoriaId}")
    public ResponseEntity<Void> eliminarTutoria(@PathVariable Long tutoriaId) {
        tutoriaService.eliminarTutoria(tutoriaId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/eliminar-tutorado/{tutorId}/{alumnoId}")
    public ResponseEntity<?> eliminarTutorado(@PathVariable Long tutorId, @PathVariable Long alumnoId) {
        tutoriaService.eliminarTutoriaPorTutorYAlumno(tutorId, alumnoId);
        return ResponseEntity.ok("Tutorado eliminado correctamente");
    }
    
    
    
    @GetMapping("/relacion/{maestroId}/{alumnoId}")
    public ResponseEntity<TutorTutoradoDto> getRelacion(@PathVariable Long maestroId, @PathVariable Long alumnoId) {
        TutorTutoradoDto dto = service.findByMaestroAndAlumno(maestroId, alumnoId);
        if (dto == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(dto);
    }
    
    @PutMapping("/estado/{alumnoId}")
    public ResponseEntity<?> actualizarEstadoPorAlumno(@PathVariable Long alumnoId, @RequestBody EstadoUpdateDto body) {
        if (body == null || body.getEstado() == null) {
            return ResponseEntity.badRequest().body("El campo 'estado' es obligatorio");
        }
        try {
            tutoriaService.actualizarEstadoPorAlumno(alumnoId, body.getEstado());
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error al actualizar estado: " + e.getMessage());
        }
    }

}
