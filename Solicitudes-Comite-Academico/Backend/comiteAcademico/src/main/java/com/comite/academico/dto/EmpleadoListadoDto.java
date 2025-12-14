package com.comite.academico.dto;

import java.util.List;

import com.comite.academico.entity.Rol;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter @NoArgsConstructor @AllArgsConstructor
public class EmpleadoListadoDto {
    private Long idEmpleado;
    private String claveEmpleado;
    private String nombreEmpleado;
    private String numeroCelular;
    private String telefonoFijo;
    private String correo;               // desde Usuario
    private List<PuestoComiteDto> puestos;
    private List<RolDto> roles;
}
