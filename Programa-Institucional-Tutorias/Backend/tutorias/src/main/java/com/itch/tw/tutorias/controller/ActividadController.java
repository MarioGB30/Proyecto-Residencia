package com.itch.tw.tutorias.controller;

import java.util.List;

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

import com.itch.tw.tutorias.dto.ActividadDetallesDto;
import com.itch.tw.tutorias.dto.ActividadDto;
import com.itch.tw.tutorias.service.ActividadService;

import lombok.AllArgsConstructor;

@CrossOrigin("*")
@AllArgsConstructor
@RestController
@RequestMapping("/api/actividad")
public class ActividadController {

    private final ActividadService actividadService;

    @PostMapping
    public ResponseEntity<ActividadDto> createActividad(@RequestBody ActividadDto actividadDto) {
        ActividadDto savedActividad = actividadService.createActividad(actividadDto);
        return new ResponseEntity<>(savedActividad, HttpStatus.CREATED);
    }

    // BUSCAR POR ID:
    @GetMapping("/findById/{id}")
    public ResponseEntity<ActividadDto> getActividadById(@PathVariable("id") Long id) {
        ActividadDto actividadDto = actividadService.getActividadById(id);
        return ResponseEntity.ok(actividadDto);
    }

    @GetMapping
    public ResponseEntity<List<ActividadDto>> getAllActividades() {
        List<ActividadDto> actividades = actividadService.getAllActividades();
        return ResponseEntity.ok(actividades);
    }

    @PutMapping("{id}")
    public ResponseEntity<ActividadDto> updateActividad(@PathVariable("id") Long actividadId, @RequestBody ActividadDto updateActividad) {
        ActividadDto updatedActividad = actividadService.updateActividad(actividadId, updateActividad);
        return ResponseEntity.ok(updatedActividad);
    }

    // REST API para eliminar por ID
    @DeleteMapping("/deleteById/{id}")
    public ResponseEntity<String> deleteActividad(@PathVariable("id") Long idActividad) {
        actividadService.deleteActividadById(idActividad);
        return ResponseEntity.ok("Actividad eliminada correctamente");
    }
    
    
    
    
    
    
    
	// ------------------------------------------------------------------------------------------------------//
	// METODOS PARA OBTENER LOS DETALLES TANTO DE UNA ACTIVIDAD COMO DE TODAS LAS
    
    
	// ACTIVIDADES EXISTENTES
	// Endpoint para obtener los detalles de una actividad específica
	@GetMapping("/detallesActividad/{idActividad}")
	public ResponseEntity<ActividadDetallesDto> getDetallesDeActividad(@PathVariable Long idActividad) {
		return ResponseEntity.ok(actividadService.getDetallesDeActividad(idActividad));
	}

	// Endpoint para obtener los detalles de todas las actividades
	@GetMapping("/detalles")
	public ResponseEntity<List<ActividadDetallesDto>> getDetallesDeTodasLasActividades() {
		return ResponseEntity.ok(actividadService.getDetallesDeTodasLasActividades());
	}
	
	
	/**
	 * Endpoint para obtener actividades visibles por un tutor específico
	 * (basado en las carreras de sus tutorados)
	 */
	@GetMapping("/tutor/{tutorId}")
	public ResponseEntity<List<ActividadDto>> getActividadesPorTutor(@PathVariable("tutorId") Long tutorId) {
	    List<ActividadDto> actividades = actividadService.getActividadesPorTutor(tutorId);
	    return ResponseEntity.ok(actividades);
	}
}
