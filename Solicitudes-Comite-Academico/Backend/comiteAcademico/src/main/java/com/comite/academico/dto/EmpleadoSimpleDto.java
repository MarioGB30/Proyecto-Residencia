package com.comite.academico.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EmpleadoSimpleDto {

	private Long idEmpleado;
    private String claveEmpleado;
    private String nombreEmpleado;
    private String numeroCelular;
    private String telefonoFijo;
}
