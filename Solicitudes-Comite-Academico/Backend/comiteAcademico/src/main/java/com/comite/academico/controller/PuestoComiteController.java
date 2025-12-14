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

import com.comite.academico.dto.PuestoComiteDto;
import com.comite.academico.service.PuestoComiteService;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/puestos-comite")
public class PuestoComiteController {

    @Autowired
    private PuestoComiteService puestoComiteService;

    @PostMapping
    public ResponseEntity<PuestoComiteDto> crearPuesto(@RequestBody PuestoComiteDto dto) {
        PuestoComiteDto creado = puestoComiteService.crearPuesto(dto);
        return ResponseEntity.ok(creado);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PuestoComiteDto> obtenerPuestoPorId(@PathVariable Long id) {
        PuestoComiteDto puesto = puestoComiteService.obtenerPuestoPorId(id);
        if (puesto != null) {
            return ResponseEntity.ok(puesto);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<PuestoComiteDto> actualizarPuesto(@PathVariable Long id, @RequestBody PuestoComiteDto dto) {
        PuestoComiteDto actualizado = puestoComiteService.actualizarPuesto(id, dto);
        if (actualizado != null) {
            return ResponseEntity.ok(actualizado);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarPuesto(@PathVariable Long id) {
        puestoComiteService.eliminarPuesto(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<List<PuestoComiteDto>> listarPuestos() {
        List<PuestoComiteDto> lista = puestoComiteService.listarPuestos();
        return ResponseEntity.ok(lista);
    }

    @GetMapping("/buscar")
    public ResponseEntity<PuestoComiteDto> buscarPorNombre(@RequestParam String nombre) {
        PuestoComiteDto puesto = puestoComiteService.buscarPorNombre(nombre);
        if (puesto != null) {
            return ResponseEntity.ok(puesto);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}