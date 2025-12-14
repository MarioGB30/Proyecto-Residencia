package com.itch.tw.tutorias.controller;

import java.util.List;
import java.util.Map;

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
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.dto.AlumnoDto;
import com.itch.tw.tutorias.dto.AlumnoInfoDto;
import com.itch.tw.tutorias.entity.Alumno;
import com.itch.tw.tutorias.repository.AlumnoRepository;
import com.itch.tw.tutorias.service.AlumnoService;

import lombok.AllArgsConstructor;

@CrossOrigin("*")

@AllArgsConstructor
@RestController
@RequestMapping("/api/alumno")
public class AlumnoController {
	
	private AlumnoService alumnoService;

	@Autowired
	private AlumnoRepository alumnoRepository;
	

	@PostMapping
	public ResponseEntity<AlumnoDto>
	 createAlumno(@RequestBody AlumnoDto alumnoDto){
		
		AlumnoDto saveAlumno = alumnoService.createAlumno(alumnoDto);
		
		return new ResponseEntity<>(saveAlumno,HttpStatus.CREATED);
	}
	
	@GetMapping("{id}")
	public ResponseEntity<AlumnoDto> getAlumnoById(@PathVariable("id") Long alumnoid){
		AlumnoDto alumnodto = alumnoService.getAlumnoById(alumnoid);
		return ResponseEntity.ok(alumnodto);
	}
	
	@GetMapping
	public ResponseEntity<List<AlumnoDto>> getAllAlumnos(){
		List<AlumnoDto> alumnos=alumnoService.getAllAlumno();
		return ResponseEntity.ok(alumnos);
	}
	
	@PostMapping("/lista/ids")
    public ResponseEntity<List<Alumno>> getAllAlumnosById(@RequestBody List<Long> ids) {
        List<Alumno> alumnos = alumnoRepository.findAllById(ids);
        return ResponseEntity.ok(alumnos);
    }
	
	//REST API para actualizar
	@PutMapping("{id}")
    public ResponseEntity<AlumnoDto> updateAlumno(@PathVariable("id") Long alumnoId, @RequestBody AlumnoDto updateAlumno) {
        AlumnoDto updatedAlumno = alumnoService.updateAlumno(alumnoId, updateAlumno);
        return ResponseEntity.ok(updatedAlumno);
    }
	
	/*
	@DeleteMapping("{id}")
	public void deleteAlumno(@PathVariable("id") Long alumnoId ){
		alumnoService.deleteAlumno(alumnoId);
	}*/
	
	
	//REST API para eliminar
	@DeleteMapping("{id}")
    public ResponseEntity<String> deleteAlumno(@PathVariable("id") Long alumnoId) {
        alumnoService.deleteAlumno(alumnoId);
        //return new ResponseEntity<>(HttpStatus.NO_CONTENT);
        return ResponseEntity.ok("Alummno eliminado correctamente");
    }
	
	
	@GetMapping("/contar-por-sexo")
	public ResponseEntity<Map<String, Long>> contarPorSexo() {
	    Map<String, Long> conteo = alumnoService.contarPorSexo();
	    return ResponseEntity.ok(conteo);
	}
	
	@GetMapping("/alumno-info/{id}")
	public ResponseEntity<AlumnoInfoDto> getInfo(@PathVariable Long id) {
	    return ResponseEntity.ok(alumnoService.obtenerInfoAlumno(id));
	}


}