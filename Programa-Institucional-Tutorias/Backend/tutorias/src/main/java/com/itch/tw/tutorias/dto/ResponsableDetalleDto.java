package com.itch.tw.tutorias.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResponsableDetalleDto {
	private Long idResponsable;
    private String nombreResponsable;
    private String nombreCargo;
    private String descripcionCargo;
}
