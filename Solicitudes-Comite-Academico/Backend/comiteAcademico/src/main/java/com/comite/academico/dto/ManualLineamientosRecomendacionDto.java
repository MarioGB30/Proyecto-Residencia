package com.comite.academico.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ManualLineamientosRecomendacionDto {
    private Long id;
    private Long recomendacionId;
    private Long manualLineamientoId;
    private String numCapitulo;
    private String subCapitulo;
    private String nombreCapitulo;
    
    // Opcional: nombres descriptivos para frontend
    private String descripcionLineamiento;
    private String folioRecomendacion;
    
    private String presidenteNombre;
    
}
