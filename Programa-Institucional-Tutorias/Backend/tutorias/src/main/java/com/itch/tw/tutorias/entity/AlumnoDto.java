package com.itch.tw.tutorias.entity;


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
	private Long id;
	private String NombreAlumno;
	private String ApellidoAlumno;
	private String email;
	*/
	
	private Long id;
	private String nombreAlumno;
	private String apellidosAlumno;
	private String email;
	private int semestre;
	private String numeroControl;

}
