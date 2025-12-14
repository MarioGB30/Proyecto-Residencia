package com.itch.tw.tutorias.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EspecialidadDto {
	private Long idEspecialidad;
	private String nombre;
	private String descripcion;

}
