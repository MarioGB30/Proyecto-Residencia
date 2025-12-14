package com.itch.tw.tutorias.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ResponsableDto {
    private Long idResponsable;
    private String nombreResponsable;
    private Long idCargo;
    private String nombreCargo;
    private String descripcion;
}

