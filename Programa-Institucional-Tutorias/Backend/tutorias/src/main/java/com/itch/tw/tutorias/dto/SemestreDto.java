package com.itch.tw.tutorias.dto;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SemestreDto {
	private Long idSemestre;
	private int numeroSemestre;
	private String periodo;
	private LocalDate fechaInicio;
	private LocalDate fechaFin;
	private boolean activo;

}
