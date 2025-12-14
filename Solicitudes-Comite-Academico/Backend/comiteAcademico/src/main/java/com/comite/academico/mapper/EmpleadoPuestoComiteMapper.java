package com.comite.academico.mapper;

import com.comite.academico.dto.EmpleadoPuestoComiteDto;
import com.comite.academico.entity.Empleado;
import com.comite.academico.entity.EmpleadoPuestoComite;
import com.comite.academico.entity.PuestoComite;

public class EmpleadoPuestoComiteMapper {

    public static EmpleadoPuestoComiteDto toDto(EmpleadoPuestoComite empleadoPuestoComite) {
        if (empleadoPuestoComite == null) return null;

        Long idEmpleado = empleadoPuestoComite.getEmpleado() != null 
                ? empleadoPuestoComite.getEmpleado().getIdEmpleado() 
                : null;

        Long idPuesto = empleadoPuestoComite.getPuestoComite() != null 
                ? empleadoPuestoComite.getPuestoComite().getIdPuesto() 
                : null;

        return new EmpleadoPuestoComiteDto(idEmpleado, idPuesto);
    }

    public static EmpleadoPuestoComite toEntity(EmpleadoPuestoComiteDto dto) {
        if (dto == null) return null;

        EmpleadoPuestoComite empleadoPuestoComite = new EmpleadoPuestoComite();

        // Crear placeholders con solo el id (el Service idealmente reemplaza con entidades gestionadas)
        if (dto.getIdEmpleado() != null) {
            Empleado empleado = new Empleado();
            empleado.setIdEmpleado(dto.getIdEmpleado());
            empleadoPuestoComite.setEmpleado(empleado);
        }

        if (dto.getIdPuesto() != null) {
            PuestoComite puestoComite = new PuestoComite();
            puestoComite.setIdPuesto(dto.getIdPuesto());
            empleadoPuestoComite.setPuestoComite(puestoComite);
        }

        return empleadoPuestoComite;
    }
}
