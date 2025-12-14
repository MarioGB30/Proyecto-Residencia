package com.comite.academico.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.comite.academico.dto.EmpleadoPuestoComiteDto;
import com.comite.academico.dto.PuestoComiteDto;
import com.comite.academico.exception.ResourceNotFoundException;
import com.comite.academico.service.EmpleadoPuestoComiteService;

import lombok.AllArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/empleado-puesto-comite")
@AllArgsConstructor
public class EmpleadoPuestoComiteController {

    private final EmpleadoPuestoComiteService empleadoPuestoComiteService;

    // Asignar un puesto de comité a un empleado
    @PostMapping
    public ResponseEntity<EmpleadoPuestoComiteDto> asignarPuesto(@RequestBody EmpleadoPuestoComiteDto dto) {
        try {
            EmpleadoPuestoComiteDto resultado = empleadoPuestoComiteService.asignarPuestoAEmpleado(dto);
            return ResponseEntity.ok(resultado);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (ResourceNotFoundException e) {
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    // Eliminar una relación por id
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarAsignacion(@PathVariable Long id) {
        empleadoPuestoComiteService.eliminarAsignacion(id);
        return ResponseEntity.noContent().build();
    }

    // Obtener todos los puestos de comité de un empleado
    @GetMapping("/empleado/{empleadoId}")
    public ResponseEntity<List<EmpleadoPuestoComiteDto>> obtenerPuestosPorEmpleado(@PathVariable Long empleadoId) {
        return ResponseEntity.ok(empleadoPuestoComiteService.obtenerPuestosPorEmpleado(empleadoId));
    }

    // Obtener todos los empleados que tienen un puesto de comité
    @GetMapping("/puesto/{puestoId}")
    public ResponseEntity<List<EmpleadoPuestoComiteDto>> obtenerEmpleadosPorPuesto(@PathVariable Long puestoId) {
        return ResponseEntity.ok(empleadoPuestoComiteService.obtenerEmpleadosPorPuesto(puestoId));
    }

    // Eliminar un puesto específico de un empleado
    @DeleteMapping("/{empleadoId}/{puestoId}")
    public ResponseEntity<Void> eliminarPuestoDeEmpleado(
            @PathVariable Long empleadoId,
            @PathVariable Long puestoId
    ) {
        empleadoPuestoComiteService.eliminarPuestoDeEmpleado(empleadoId, puestoId);
        return ResponseEntity.noContent().build();
    }

    /*
    // Obtener puestos que NO tiene asignados un empleado
    @GetMapping("/no-asignados/{empleadoId}")
    public ResponseEntity<List<PuestoComiteDto>> obtenerPuestosNoAsignados(@PathVariable Long empleadoId) {
        return ResponseEntity.ok(empleadoPuestoComiteService.obtenerPuestosNoAsignados(empleadoId));
    }
    */
}
