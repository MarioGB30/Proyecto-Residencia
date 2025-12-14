package com.itch.tw.tutorias.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class AlumnoInfoDto {

    private String nombreAlumno;
    private String apellidosAlumno;
    private String numeroControl;
    private String carrera;
    private String periodo;

}
