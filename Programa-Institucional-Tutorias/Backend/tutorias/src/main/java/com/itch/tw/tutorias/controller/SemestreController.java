package com.itch.tw.tutorias.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.dto.SemestreDto;
import com.itch.tw.tutorias.service.SemestreService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/semestres")
@RequiredArgsConstructor
public class SemestreController {

	private final SemestreService semestreService;

	@GetMapping
	public ResponseEntity<List<SemestreDto>> listarSemestres() {
		return ResponseEntity.ok(semestreService.listarSemestres());
	}

	@GetMapping("/{id}")
	public ResponseEntity<SemestreDto> obtenerSemestrePorId(@PathVariable Long id) {
		return ResponseEntity.ok(semestreService.buscarPorId(id));
	}

	@PostMapping
	public ResponseEntity<SemestreDto> guardarSemestre(@RequestBody SemestreDto semestreDto) {
		return ResponseEntity.ok(semestreService.guardar(semestreDto));
	}

	@PutMapping("/{id}")
	public ResponseEntity<SemestreDto> actualizarSemestre(@PathVariable Long id, @RequestBody SemestreDto semestreDto) {
		return ResponseEntity.ok(semestreService.actualizar(id, semestreDto));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<String> eliminarSemestre(@PathVariable Long id) {
		semestreService.eliminar(id);
		return ResponseEntity.ok("Semestre eliminado correctamente");
	}
	
	@PatchMapping("/{id}/activo")
	public ResponseEntity<SemestreDto> actualizarActivo(@PathVariable Long id, @RequestBody Map<String, Boolean> body) {
	    Boolean activo = body.get("activo");
	    if (activo == null) {
	        return ResponseEntity.badRequest().build();
	    }
	    SemestreDto updated = semestreService.actualizarActivo(id, activo);
	    return ResponseEntity.ok(updated);
	}
}