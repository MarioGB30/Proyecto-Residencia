package com.itch.tw.tutorias.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CarreraActividadDto {
    private Long idCarreraActividad;
    private Long idCarrera;
    private String nombreCarrera;
    private String abreviatura;
    private Long idActividad;
    private String nombreActividad;
    private String descripcionActividad;
    private int numeroSemana;
}
