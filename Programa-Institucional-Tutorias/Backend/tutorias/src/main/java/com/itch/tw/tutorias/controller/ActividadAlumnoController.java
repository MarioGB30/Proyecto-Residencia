package com.itch.tw.tutorias.controller;

import java.util.List;
import java.util.Map;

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
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.dto.ActividadAlumnoDto;
import com.itch.tw.tutorias.entity.AlumnoDto;
import com.itch.tw.tutorias.service.ActividadAlumnoService;

import lombok.RequiredArgsConstructor;
@CrossOrigin("*")

@RestController
@RequestMapping("/api/actividad-alumno")
@RequiredArgsConstructor

public class ActividadAlumnoController {

    private final ActividadAlumnoService actividadAlumnoService;

    
    @PostMapping
    public ResponseEntity<ActividadAlumnoDto> createActividadAlumno(@RequestBody Map<String, Object> request) {
        Long alumnoId = Long.valueOf(request.get("alumnoId").toString());
        Long actividadId = Long.valueOf(request.get("actividadId").toString());
        
        ActividadAlumnoDto createdActividad = actividadAlumnoService.createActividadAlumno(
            alumnoId, actividadId);
        return new ResponseEntity<>(createdActividad, HttpStatus.CREATED);
    }
    /*
    @PostMapping
    public ResponseEntity<ActividadAlumnoDto> createActividadAlumno(@RequestBody Map<String, Object> request) {
        Long alumnoId = Long.valueOf(request.get("alumnoId").toString());
        Long actividadId = Long.valueOf(request.get("actividadId").toString());
        int numeroSemana = Integer.parseInt(request.get("numeroSemana").toString());
        
        ActividadAlumnoDto createdActividad = actividadAlumnoService.createActividadAlumno(
            alumnoId, actividadId, numeroSemana);
        return new ResponseEntity<>(createdActividad, HttpStatus.CREATED);
    }
    */

    @GetMapping("/{id}")
    public ResponseEntity<ActividadAlumnoDto> getActividadAlumnoById(@PathVariable Long id) {
        return ResponseEntity.ok(actividadAlumnoService.getActividadAlumnoById(id));
    }

    @GetMapping("/alumno/{alumnoId}")
    public ResponseEntity<List<ActividadAlumnoDto>> getActividadesByAlumnoId(@PathVariable Long alumnoId) {
        return ResponseEntity.ok(actividadAlumnoService.getActividadesByAlumnoId(alumnoId));
    }

    /*
    @GetMapping("/alumno/{alumnoId}/semana/{semana}")
    public ResponseEntity<List<ActividadAlumnoDto>> getActividadesByAlumnoIdAndSemana(
            @PathVariable Long alumnoId,
            @PathVariable int semana) {
        return ResponseEntity.ok(actividadAlumnoService.getActividadesByAlumnoIdAndSemana(alumnoId, semana));
    }
*/
    @GetMapping("/actividad/{actividadId}")
    public ResponseEntity<List<ActividadAlumnoDto>> getActividadesByActividadId(@PathVariable Long actividadId) {
        return ResponseEntity.ok(actividadAlumnoService.getActividadesByActividadId(actividadId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteActividadAlumno(@PathVariable Long id) {
        actividadAlumnoService.deleteActividadAlumno(id);
        return ResponseEntity.noContent().build();
    }
    
    @DeleteMapping("/actividad/{actividadId}/alumno/{alumnoId}")
    public ResponseEntity<Void> eliminarAlumnoDeActividad(
        @PathVariable Long actividadId,
        @PathVariable Long alumnoId
    ) {
        actividadAlumnoService.eliminarAlumnoDeActividad(actividadId, alumnoId);
        return ResponseEntity.noContent().build();
    }
    

    @PutMapping("/{id}/semana")
    public ResponseEntity<ActividadAlumnoDto> updateActividadAlumnoSemana(
            @PathVariable Long id,
            @RequestBody Map<String, Integer> request) {
        int nuevaSemana = request.get("numeroSemana");
        return ResponseEntity.ok(actividadAlumnoService.updateActividadAlumno(id, nuevaSemana));
    }
    
    @GetMapping("/no-asignados/{actividadId}")
    public ResponseEntity<List<AlumnoDto>> obtenerAlumnosNoAsignados(@PathVariable Long actividadId) {
        return ResponseEntity.ok(actividadAlumnoService.obtenerAlumnosNoAsignados(actividadId));
    }
}
