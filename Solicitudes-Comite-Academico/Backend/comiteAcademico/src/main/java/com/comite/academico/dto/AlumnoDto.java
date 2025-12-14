package com.comite.academico.dto;

import com.comite.academico.entity.Carrera;

import com.comite.academico.entity.Carrera;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AlumnoDto {
	/*
	private Long idAlumno;
	private String numeroControl;
	private String nombreAlumno;
	private String apellidosAlumno;
	private int semestre;
	private String numeroCelular;
	private String telefonoFijo;
	
	 private Long usuarioId;  // Solo el id del usuario relacionado
	 private Long carreraId;  // Solo el id de la carrera relacionada
	*/
	
	private Long idAlumno;
    private String numeroControl;
    private String nombreAlumno;
    private int semestre;
    private String numeroCelular;
    private String telefonoFijo;
    private Long carreraId; // id de la carrera a la que pertenece
    private String carreraNom;

    // Datos para crear el usuario automáticamente
    private String correo;
    private String contrasenia;

}
