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

import com.comite.academico.dto.CategoriaLineamientoDto;
import com.comite.academico.dto.ManualLineamientosDto;
import com.comite.academico.service.CategoriaLineamientoService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/categorias-lineamientos")
@RequiredArgsConstructor
public class CategoriaLineamientoController {

    private final CategoriaLineamientoService categoriaService;

    @PostMapping
    public ResponseEntity<CategoriaLineamientoDto> crearCategoria(@RequestBody CategoriaLineamientoDto dto) {
        return ResponseEntity.ok(categoriaService.crearCategoria(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CategoriaLineamientoDto> actualizarCategoria(
            @PathVariable Long id,
            @RequestBody CategoriaLineamientoDto dto) {
        return ResponseEntity.ok(categoriaService.actualizarCategoria(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarCategoria(@PathVariable Long id) {
        categoriaService.eliminarCategoria(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<List<CategoriaLineamientoDto>> obtenerTodasLasCategorias() {
        return ResponseEntity.ok(categoriaService.obtenerTodasLasCategorias());
    }

    @GetMapping("/{id}")
    public ResponseEntity<CategoriaLineamientoDto> obtenerCategoriaPorId(@PathVariable Long id) {
        return ResponseEntity.ok(categoriaService.obtenerCategoriaPorId(id));
    }

    @GetMapping("/numero/{numCapitulo}")
    public ResponseEntity<CategoriaLineamientoDto> obtenerCategoriaPorNumeroCapitulo(@PathVariable String numCapitulo) {
        return ResponseEntity.ok(categoriaService.obtenerCategoriaPorNumeroCapitulo(numCapitulo));
    }

    @GetMapping("/nombre/{nombreCapitulo}")
    public ResponseEntity<CategoriaLineamientoDto> obtenerCategoriaPorNombre(@PathVariable String nombreCapitulo) {
        return ResponseEntity.ok(categoriaService.obtenerCategoriaPorNombre(nombreCapitulo));
    }

    @GetMapping("/buscar")
    public ResponseEntity<List<CategoriaLineamientoDto>> buscarCategoriasPorNombre(@RequestParam String nombre) {
        return ResponseEntity.ok(categoriaService.buscarCategoriasPorNombre(nombre));
    }
    
    @GetMapping("/{id}/lineamientos")
    public ResponseEntity<List<ManualLineamientosDto>> obtenerLineamientosPorCategoria(@PathVariable Long id) {
        return ResponseEntity.ok(categoriaService.obtenerLineamientosPorCategoria(id));
    }

}
