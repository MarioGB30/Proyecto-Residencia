package com.comite.academico.dto;

import java.util.Date;
import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RecomendacionCompletaDto {

    // --- Recomendación ---
    private Integer numeroRecomendacion;       // se puede generar automático si es null
    private String folio;                      // también se puede generar en backend
    private boolean seRecomienda;
    private String motivosRecomendacion;

    // --- Solicitud ---
    private Long solicitudId;

    // --- Presidente del comité ---
    private Long presidenteId;                 // opcional: si no viene, se selecciona el que tenga puesto = "PRESIDENTE"

    // --- Reunión ---
    private String reunionLugar;
    private Date reunionFecha;

    // --- Foja ---
    private String numeroFoja;
    private String mes;
    private boolean esExtratemporal;

    // --- Libro ---
    private String nombreLibro;
    private String anio;

    // --- Lineamientos seleccionados ---
    private List<Long> lineamientoIds;         // para relacionar motivos con lineamientos
}
