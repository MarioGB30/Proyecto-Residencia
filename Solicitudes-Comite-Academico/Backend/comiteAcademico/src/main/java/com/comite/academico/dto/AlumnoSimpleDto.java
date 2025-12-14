package com.comite.academico.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AlumnoSimpleDto {
	private Long idAlumno;
    private String numeroControl;
    private String nombreAlumno;
    private int semestre;
    private String numeroCelular;
    private String telefonoFijo;
    private String correo;
    
 // Nuevo campo para la carrera
    private CarreraSimpleDto carrera; // Usar un DTO simple para Carrera

}
