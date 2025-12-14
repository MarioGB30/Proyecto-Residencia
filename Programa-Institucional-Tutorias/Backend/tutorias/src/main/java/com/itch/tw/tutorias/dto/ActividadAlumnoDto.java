package com.itch.tw.tutorias.dto;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonFormat;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ActividadAlumnoDto {
    private Long id;
    private Long actividadId;
    private String nombreActividad;
    private Long alumnoId;
    private String nombreCompletoAlumno;
}