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

import com.comite.academico.dto.EmpleadoDto;
import com.comite.academico.dto.EmpleadoListadoDto;
import com.comite.academico.service.EmpleadoService;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/empleados")
public class EmpleadoController {

    @Autowired
    private EmpleadoService empleadoService;
    
    
    
    @GetMapping
    public ResponseEntity<List<EmpleadoListadoDto>> listarEmpleados() {
        List<EmpleadoListadoDto> list = empleadoService.listarEmpleadosListado();
        return ResponseEntity.ok(list);
    }

    @GetMapping("/{id}")
    public ResponseEntity<EmpleadoListadoDto> obtenerEmpleadoPorId(@PathVariable Long id) {
        EmpleadoListadoDto dto = empleadoService.obtenerEmpleadoListadoPorId(id);
        if (dto != null) return ResponseEntity.ok(dto);
        return ResponseEntity.notFound().build();
    }

    
    // Crear empleado (y su usuario)
    @PostMapping
    public ResponseEntity<EmpleadoDto> crearEmpleado(@RequestBody EmpleadoDto empleadoDto) {
        EmpleadoDto creado = empleadoService.crearEmpleado(empleadoDto);
        return ResponseEntity.ok(creado);
    }

    /*
    // Obtener empleado por ID
    @GetMapping("/{id}")
    public ResponseEntity<EmpleadoDto> obtenerEmpleadoPorId(@PathVariable Long id) {
        EmpleadoDto empleado = empleadoService.obtenerEmpleadoPorId(id);
        if (empleado != null) {
            return ResponseEntity.ok(empleado);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    */
    // Actualizar empleado
    @PutMapping("/{id}")
    public ResponseEntity<EmpleadoDto> actualizarEmpleado(@PathVariable Long id, @RequestBody EmpleadoDto empleadoDto) {
        EmpleadoDto actualizado = empleadoService.actualizarEmpleado(id, empleadoDto);
        if (actualizado != null) {
            return ResponseEntity.ok(actualizado);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // Eliminar empleado
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarEmpleado(@PathVariable Long id) {
        empleadoService.eliminarEmpleado(id);
        return ResponseEntity.noContent().build();
    }

    /*
    // Listar todos los empleados
    @GetMapping
    public ResponseEntity<List<EmpleadoDto>> listarEmpleados() {
        List<EmpleadoDto> empleados = empleadoService.listarEmpleados();
        return ResponseEntity.ok(empleados);
    }
    */

    // Buscar empleado por claveEmpleado
    @GetMapping("/buscar")
    public ResponseEntity<EmpleadoDto> buscarPorClaveEmpleado(@RequestParam String claveEmpleado) {
        EmpleadoDto empleado = empleadoService.buscarPorClaveEmpleado(claveEmpleado);
        if (empleado != null) {
            return ResponseEntity.ok(empleado);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}