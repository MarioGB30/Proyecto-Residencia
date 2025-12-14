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

import com.comite.academico.dto.EmpleadoRolDto;
import com.comite.academico.dto.RolDto;
import com.comite.academico.exception.ResourceNotFoundException;
import com.comite.academico.service.EmpleadoRolService;

import lombok.AllArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/empleado-rol")
@AllArgsConstructor
public class EmpleadoRolController {

    private final EmpleadoRolService empleadoRolService;

    // Asignar un rol a un empleado
    @PostMapping
    public ResponseEntity<EmpleadoRolDto> asignarRol(@RequestBody EmpleadoRolDto dto) {
        try {
            EmpleadoRolDto resultado = empleadoRolService.asignarRolAEmpleado(dto);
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
        empleadoRolService.eliminarAsignacion(id);
        return ResponseEntity.noContent().build();
    }

    // Obtener todos los roles de un empleado
    @GetMapping("/empleado/{empleadoId}")
    public ResponseEntity<List<EmpleadoRolDto>> obtenerRolesPorEmpleado(@PathVariable Long empleadoId) {
        return ResponseEntity.ok(empleadoRolService.obtenerRolesPorEmpleado(empleadoId));
    }

    // Obtener todos los empleados que tienen un rol
    @GetMapping("/rol/{rolId}")
    public ResponseEntity<List<EmpleadoRolDto>> obtenerEmpleadosPorRol(@PathVariable Long rolId) {
        return ResponseEntity.ok(empleadoRolService.obtenerEmpleadosPorRol(rolId));
    }

    // Eliminar rol específico de un empleado
    @DeleteMapping("/{empleadoId}/{rolId}")
    public ResponseEntity<Void> eliminarRolDeEmpleado(
            @PathVariable Long empleadoId,
            @PathVariable Long rolId
    ) {
        empleadoRolService.eliminarRolDeEmpleado(empleadoId, rolId);
        return ResponseEntity.noContent().build();
    }

    
    // Obtener roles que NO tiene asignados un empleado
    @GetMapping("/no-asignados/{empleadoId}")
    public ResponseEntity<List<RolDto>> obtenerRolesNoAsignados(@PathVariable Long empleadoId) {
        return ResponseEntity.ok(empleadoRolService.obtenerRolesNoAsignados(empleadoId));
    }
    
}
