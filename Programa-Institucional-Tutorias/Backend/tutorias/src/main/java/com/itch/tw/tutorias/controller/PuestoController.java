package com.itch.tw.tutorias.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import com.itch.tw.tutorias.dto.PuestoDto;
import com.itch.tw.tutorias.service.PuestoService;

@RestController
@RequestMapping("/api/puesto")
@CrossOrigin("*")
public class PuestoController {

    @Autowired
    private PuestoService puestoService;

    @PostMapping
    public ResponseEntity<PuestoDto> crear(@RequestBody PuestoDto dto) {
        return ResponseEntity.ok(puestoService.crearPuesto(dto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<PuestoDto> obtener(@PathVariable Long id) {
        return ResponseEntity.ok(puestoService.obtenerPuesto(id));
    }

    @GetMapping
    public ResponseEntity<List<PuestoDto>> listar() {
        return ResponseEntity.ok(puestoService.listarPuestos());
    }

    @PutMapping("/{id}")
    public ResponseEntity<PuestoDto> actualizar(@PathVariable Long id, @RequestBody PuestoDto dto) {
        return ResponseEntity.ok(puestoService.actualizarPuesto(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> eliminar(@PathVariable Long id) {
        puestoService.eliminarPuesto(id);
        return ResponseEntity.ok("Puesto eliminado correctamente");
    }
}

