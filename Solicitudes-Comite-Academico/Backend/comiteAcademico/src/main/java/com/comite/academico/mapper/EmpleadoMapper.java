package com.comite.academico.mapper;

import com.comite.academico.dto.EmpleadoDto;
import com.comite.academico.entity.Empleado;

public class EmpleadoMapper {

    public static EmpleadoDto toDto(Empleado empleado) {
        if (empleado == null) {
            return null;
        }
        EmpleadoDto dto = new EmpleadoDto();
        dto.setIdEmpleado(empleado.getIdEmpleado());
        dto.setClaveEmpleado(empleado.getClaveEmpleado());
        dto.setNombreEmpleado(empleado.getNombreEmpleado());
        dto.setNumeroCelular(empleado.getNumeroCelular());
        dto.setTelefonoFijo(empleado.getTelefonoFijo());

        if (empleado.getUsuario() != null) {
            dto.setCorreo(empleado.getUsuario().getCorreo());
            dto.setContrasenia(null); // Nunca exponer contraseña
        }
        return dto;
    }

    public static Empleado toEntity(EmpleadoDto dto) {
        if (dto == null) {
            return null;
        }
        Empleado empleado = new Empleado();
        empleado.setIdEmpleado(dto.getIdEmpleado());
        empleado.setClaveEmpleado(dto.getClaveEmpleado());
        empleado.setNombreEmpleado(dto.getNombreEmpleado());
        empleado.setNumeroCelular(dto.getNumeroCelular());
        empleado.setTelefonoFijo(dto.getTelefonoFijo());
        // El usuario se crea en el Service
        return empleado;
    }

}