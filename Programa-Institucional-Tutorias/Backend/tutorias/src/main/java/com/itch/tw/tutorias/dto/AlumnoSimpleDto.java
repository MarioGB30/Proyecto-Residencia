package com.itch.tw.tutorias.dto;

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
    
    private String nombreAlumno;
    private String email;
    private int semestre;
    private String numeroControl;
    private String carrera;
   //private String telefonoFijo;
    
    
    // Nuevo campo para la carrera
    //private CarreraSimpleDto carrera; // Usar un DTO simple para Carrera

}
