package com.itch.tw.tutorias.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@AllArgsConstructor
@Setter
@Getter
public class AlumnoTutoriaCountDto {
	
	private Long idAlumno;
    private String nombreAlumno;
    //private String numeroControl;
    private Long cantidadTutoria;


}
