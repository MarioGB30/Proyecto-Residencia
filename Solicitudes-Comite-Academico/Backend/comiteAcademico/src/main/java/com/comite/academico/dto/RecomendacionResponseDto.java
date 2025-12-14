package com.comite.academico.dto;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RecomendacionResponseDto {
    private Long id;
    private String folio;
    private int numeroRecomendacion;
    private boolean seRecomienda;
    private String motivosRecomendacion;

    private Long solicitudId;
    private String solicitudFolio;
    private String asunto;
    private String descripcionSol;

    private Long presidenteId;
    private String presidenteNombre;

    private Long reunionId;
    private String reunionLugar;
    private String reunionFecha;
    
    private String numeroControl;
    private String nombreAlumno;
    private String carrera;
    
}
