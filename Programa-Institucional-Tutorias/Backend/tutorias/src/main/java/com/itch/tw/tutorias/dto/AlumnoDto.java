package com.itch.tw.tutorias.dto;

import com.itch.tw.tutorias.entity.Sexo;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AlumnoDto {
	private Long id;
	private String nombreAlumno;
	private String apellidosAlumno;
	private String email;
	private int semestre;
	private String numeroControl;
	private Long idCarrera; // opcional: id de la carrera asociada
	private String nombreCarrera;
	private String abreviaturaCarrera;
	
	// 🔹 Nuevo campo
    private Sexo sexo;
    
 // Nuevo campo
    private String estado;
    
	               

	private int getYearOfRegistration(String numeroControl) {

		int yearOfRegistration = Integer.parseInt(numeroControl.substring(0, 2));

		return yearOfRegistration;
	}

}
