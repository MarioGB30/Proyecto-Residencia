package com.comite.academico.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
//@AllArgsConstructor
public class ManualLineamientosDictamenDto {
    
    private Long id;
    private Long dictamenId;
    private Long manualLineamientoId;
    private String subCapitulo;
    private String descripcionLineamiento;
    
    // Constructor para facilitar el mapeo
    public ManualLineamientosDictamenDto(Long id, Long dictamenId, Long manualLineamientoId, 
                                       String subCapitulo, String descripcionLineamiento) {
        this.id = id;
        this.dictamenId = dictamenId;
        this.manualLineamientoId = manualLineamientoId;
        this.subCapitulo = subCapitulo;
        this.descripcionLineamiento = descripcionLineamiento;
    }
}
