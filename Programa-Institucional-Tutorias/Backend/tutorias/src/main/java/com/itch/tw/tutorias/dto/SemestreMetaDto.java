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
public class SemestreMetaDto {
	private Long idSemestre;
    private Integer numeroSemana;
    private LocalDate fecha;

}
