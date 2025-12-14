package com.itch.tw.tutorias.dto;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
public class TutoriaIndividualDto {
    private Long idTutoriaIndividual;
    private LocalDate fecha;
    private String motivoTutoria;

    // Relación indirecta
    private Long idTutorTutorado;
    private Long idAlumno;
    private String nombreAlumno;
    private Long idTutor;
    private String nombreTutor;
}