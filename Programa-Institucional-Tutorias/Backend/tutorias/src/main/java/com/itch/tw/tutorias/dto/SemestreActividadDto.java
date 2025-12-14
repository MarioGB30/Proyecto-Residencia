package com.itch.tw.tutorias.dto;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SemestreActividadDto {
    private Long idSemestreActividad;
    private Long idSemestre;
    private Long idActividad;
    private String nombreActividad;
    private String periodo;
    private int numeroSemestre;
    private int numeroSemana;
    private LocalDate fecha;
    
}