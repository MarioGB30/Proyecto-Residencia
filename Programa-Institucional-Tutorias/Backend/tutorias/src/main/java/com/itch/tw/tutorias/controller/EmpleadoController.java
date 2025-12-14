package com.itch.tw.tutorias.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import com.itch.tw.tutorias.dto.EmpleadoDto;
import com.itch.tw.tutorias.service.EmpleadoService;

@RestController
@RequestMapping("/api/empleado")
@CrossOrigin("*")
public class EmpleadoController {

    @Autowired
    private EmpleadoService empleadoService;

    @PostMapping
    public ResponseEntity<EmpleadoDto> crear(@RequestBody EmpleadoDto dto) {
        return ResponseEntity.ok(empleadoService.crearEmpleado(dto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<EmpleadoDto> obtener(@PathVariable Long id) {
        return ResponseEntity.ok(empleadoService.obtenerEmpleado(id));
    }

    @GetMapping
    public ResponseEntity<List<EmpleadoDto>> listar() {
        return ResponseEntity.ok(empleadoService.listarEmpleados());
    }

    @PutMapping("/{id}")
    public ResponseEntity<EmpleadoDto> actualizar(@PathVariable Long id, @RequestBody EmpleadoDto dto) {
        return ResponseEntity.ok(empleadoService.actualizarEmpleado(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> eliminar(@PathVariable Long id) {
        empleadoService.eliminarEmpleado(id);
        return ResponseEntity.ok("Empleado eliminado correctamente");
    }
}
