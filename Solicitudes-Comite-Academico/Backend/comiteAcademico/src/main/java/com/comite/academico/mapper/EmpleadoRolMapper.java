package com.comite.academico.mapper;

import com.comite.academico.dto.EmpleadoRolDto;
import com.comite.academico.entity.Empleado;
import com.comite.academico.entity.EmpleadoRol;
import com.comite.academico.entity.Rol;

public class EmpleadoRolMapper {

    public static EmpleadoRolDto toDto(EmpleadoRol empleadoRol) {
        if (empleadoRol == null) return null;

        Long idEmpleado = empleadoRol.getEmpleado() != null ? empleadoRol.getEmpleado().getIdEmpleado() : null;
        Long idRol = empleadoRol.getRol() != null ? empleadoRol.getRol().getIdRol() : null;

        return new EmpleadoRolDto(idEmpleado, idRol);
    }

    public static EmpleadoRol toEntity(EmpleadoRolDto dto) {
        if (dto == null) return null;

        EmpleadoRol empleadoRol = new EmpleadoRol();

        // Crear placeholders con solo el id (el Service idealmente reemplaza con entidades gestionadas)
        if (dto.getIdEmpleado() != null) {
            Empleado empleado = new Empleado();
            empleado.setIdEmpleado(dto.getIdEmpleado());
            empleadoRol.setEmpleado(empleado);
        }

        if (dto.getIdRol() != null) {
            Rol rol = new Rol();
            rol.setIdRol(dto.getIdRol());
            empleadoRol.setRol(rol);
        }

        return empleadoRol;
    }
}
