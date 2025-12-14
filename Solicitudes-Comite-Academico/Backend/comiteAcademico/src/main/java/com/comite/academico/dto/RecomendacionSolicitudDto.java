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
public class RecomendacionSolicitudDto {
    private Long id;
    private int numeroRecomendacion;
    private String folio;
    private boolean seRecomienda;
    private String motivosRecomendacion;

    // Datos de la solicitud
    private Long solicitudId;
    private String solicitudFolio;
    private String asunto;
    private String descripcionSol;

    // Alumno
    private Long alumnoId;
    private String alumnoNombre;
    private String alumnoNumeroControl;
    private String carreraNombre;

    // Presidente
    private Long presidenteId;
    private String presidenteNombre;

    // Reunión
    private Long reunionId;
    private String reunionLugar;
    private String reunionFecha;

    // Actas (fojas)
    private List<String> numerosFoja;
    private List<String> libros;
}



/*
package com.comite.academico.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RecomendacionSolicitudDto {
	
	private Long id;
    private int numeroRecomendacion;
    private String folio;
    private String motivosRec;
    private boolean seRecomienda;
    private String motivosRecomendacion;
    
    // Datos de la solicitud
    private Long solicitudId;
    private String solicitudFolio;
    private String asunto;
    private String descripcionSol;
    
    // Datos del alumno desde la solicitud
    private Long alumnoId;
    private String alumnoNombre;
    private String alumnoNumeroControl;
    private String carreraNombre;
    
    // Datos del presidente del comité
    private Long presidenteId;
    private String presidenteNombre;
    
    // Datos de la reunión
    private Long reunionId;
    private String reunionLugar;
}

*/
