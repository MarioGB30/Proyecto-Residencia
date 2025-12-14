package com.comite.academico.controller;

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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.comite.academico.dto.LibroDto;
import com.comite.academico.service.LibroService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/libros")
@RequiredArgsConstructor
public class LibroController {

    private final LibroService libroService;

    @PostMapping
    public ResponseEntity<LibroDto> crearLibro(@RequestBody LibroDto dto) {
        return ResponseEntity.ok(libroService.crearLibro(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<LibroDto> actualizarLibro(
            @PathVariable Long id,
            @RequestBody LibroDto dto) {
        return ResponseEntity.ok(libroService.actualizarLibro(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarLibro(@PathVariable Long id) {
        libroService.eliminarLibro(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<List<LibroDto>> obtenerTodosLosLibros() {
        return ResponseEntity.ok(libroService.obtenerTodosLosLibros());
    }

    @GetMapping("/{id}")
    public ResponseEntity<LibroDto> obtenerLibroPorId(@PathVariable Long id) {
        return ResponseEntity.ok(libroService.obtenerLibroPorId(id));
    }

    @GetMapping("/anio/{anio}")
    public ResponseEntity<LibroDto> obtenerLibroPorAnio(@PathVariable String anio) {
        return ResponseEntity.ok(libroService.obtenerLibroPorAnio(anio));
    }

    @GetMapping("/nombre/{nombreLibro}")
    public ResponseEntity<LibroDto> obtenerLibroPorNombre(@PathVariable String nombreLibro) {
        return ResponseEntity.ok(libroService.obtenerLibroPorNombre(nombreLibro));
    }

    @GetMapping("/buscar/nombre")
    public ResponseEntity<List<LibroDto>> buscarLibrosPorNombre(@RequestParam String nombre) {
        return ResponseEntity.ok(libroService.buscarLibrosPorNombre(nombre));
    }

    @GetMapping("/buscar/anio")
    public ResponseEntity<List<LibroDto>> buscarLibrosPorAnio(@RequestParam String anio) {
        return ResponseEntity.ok(libroService.buscarLibrosPorAnio(anio));
    }

    @GetMapping("/contar/{anio}")
    public ResponseEntity<Long> contarLibrosPorAnio(@PathVariable String anio) {
        return ResponseEntity.ok(libroService.contarLibrosPorAnio(anio));
    }
}