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

import com.itch.tw.tutorias.dto.EspecialidadDto;
import com.itch.tw.tutorias.service.EspecialidadService;

import lombok.AllArgsConstructor;

@CrossOrigin("*")
@AllArgsConstructor
@RestController
@RequestMapping("/api/especialidad")

public class EspecialidadController {
	//@Autowired
	private EspecialidadService especialidadService;
	
	@PostMapping
    public ResponseEntity<EspecialidadDto> createEspecialidad(@RequestBody EspecialidadDto especialidadDto) {
        EspecialidadDto savedEspecialidad = especialidadService.createEspecialidad(especialidadDto);
        return new ResponseEntity<>(savedEspecialidad, HttpStatus.CREATED);
    }

    // BUSCAR POR ID:
    @GetMapping("/findById/{id}")
    public ResponseEntity<EspecialidadDto> getEspecialidadById(@PathVariable("id") Long id) {
        EspecialidadDto especialidadDto = especialidadService.getEspecialidadById(id);
        return ResponseEntity.ok(especialidadDto);
    }

    @GetMapping
    public ResponseEntity<List<EspecialidadDto>> getAllEspecialidades() {
        List<EspecialidadDto> especialidades = especialidadService.getAllEspecialidades();
        return ResponseEntity.ok(especialidades);
    }

    @PutMapping("{id}")
    public ResponseEntity<EspecialidadDto> updateEspecialidad(@PathVariable("id") Long especialidadId, @RequestBody EspecialidadDto updateEspecialidad) {
        EspecialidadDto updatedEspecialidad = especialidadService.updateEspecialidad(especialidadId, updateEspecialidad);
        return ResponseEntity.ok(updatedEspecialidad);
    }

    // REST API para eliminar por ID
    @DeleteMapping("/deleteById/{id}")
    public ResponseEntity<String> deleteEspecialidad(@PathVariable("id") Long idEspecialidad) {
        especialidadService.deleteEspecialidadById(idEspecialidad);
        return ResponseEntity.ok("Especialidad eliminada correctamente");
    }
    
    
    @GetMapping("/count")
    public ResponseEntity<Long> getCount() {
    	long count = especialidadService.totalEspecialidades();
    	return ResponseEntity.ok(count);
    	
    }
    

}
