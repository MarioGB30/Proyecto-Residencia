package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.EmpleadoDto;
import com.itch.tw.tutorias.entity.Empleado;
import com.itch.tw.tutorias.entity.Puesto;

public class EmpleadoMapper {

    public static EmpleadoDto toDto(Empleado empleado) {
        return new EmpleadoDto(
                empleado.getIdEmpleado(),
                empleado.getClaveEmpleado(),
                empleado.getNombreEmpleado(),
                empleado.getNumeroCelular(),
                empleado.getPuesto() != null ? empleado.getPuesto().getIdPuesto() : null,
                empleado.getPuesto() != null ? empleado.getPuesto().getNombre() : null
        );
    }

    public static Empleado toEntity(EmpleadoDto dto, Puesto puesto) {
        Empleado emp = new Empleado();

        emp.setIdEmpleado(dto.getIdEmpleado());
        emp.setClaveEmpleado(dto.getClaveEmpleado());
        emp.setNombreEmpleado(dto.getNombreEmpleado());
        emp.setNumeroCelular(dto.getNumeroCelular());
        emp.setPuesto(puesto);

        return emp;
    }
}