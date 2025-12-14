package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.EmpleadoRolDto;
import com.comite.academico.dto.RolDto;

public interface EmpleadoRolService {
    EmpleadoRolDto asignarRolAEmpleado(EmpleadoRolDto dto);
    void eliminarAsignacion(Long id);
    List<EmpleadoRolDto> obtenerRolesPorEmpleado(Long idEmpleado);
    List<EmpleadoRolDto> obtenerEmpleadosPorRol(Long idRol);
    void eliminarRolDeEmpleado(Long idEmpleado, Long idRol);
    
    // Nuevo método para roles no asignados
    List<RolDto> obtenerRolesNoAsignados(Long idEmpleado);
}