package com.itch.tw.tutorias.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ListaAsistenciaDto {

    private Long idListaAsistencia;
    private LocalDate fecha;
    private String semana;
    private String periodo;
    
 // nuevo
    private LocalDateTime createdAt;

    private Long tutorId;
    private String nombreTutor;

    private Long actividadId;
    private String nombreActividad;
    
    
    private Long semestreActividadId;
    private Integer numeroSemana;
    //private Long actividadId;
    //private String nombreActividad;
}
