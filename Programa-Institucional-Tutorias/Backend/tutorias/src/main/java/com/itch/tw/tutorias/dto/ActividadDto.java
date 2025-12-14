package com.itch.tw.tutorias.dto;

import java.time.LocalDate;
import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ActividadDto {
    private Long idActividad;
    private String nombreActividad;
    private String descripcionActividad;
    private int numeroSemana;
    private LocalDate fecha; // Añade el campo fecha
    
    
    private List<Long> carrerasIds;
    private List<Long> semestresIds;
    
    private List<SemestreMetaDto> semestresMeta;


}

