package com.comite.academico.dto;

import java.util.Date;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class DictamenRecomendacionDto {
    private Long id;
    private Date fechaDictamen;
    private String folio;
    private String desicionFinal;
    private String referencia;
    
    // Datos del director
    private Long directorId;
    private String directorNombre;
    private String directorClave;
    
    // Datos de la recomendación
    private Long recomendacionId;
    private String recomendacionFolio;
    private boolean seRecomienda;
    private String motivosRecomendacion;
    
    // Datos de la solicitud (a través de recomendación)
    private Long solicitudId;
    private String solicitudFolio;
    
    // Datos del alumno (a través de solicitud -> recomendación)
    private Long alumnoId;
    private String alumnoNombre;
    private String alumnoNumeroControl;
    private String carreraNombre;
}
