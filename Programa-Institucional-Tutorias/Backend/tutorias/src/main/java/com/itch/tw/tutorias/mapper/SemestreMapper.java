package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.SemestreDto;
import com.itch.tw.tutorias.entity.Semestre;

public class SemestreMapper {
	
	public static SemestreDto mapToSemestreDto(Semestre semestre) {
		return new SemestreDto(
				semestre.getIdSemestre(),
				semestre.getNumeroSemestre(),
				semestre.getPeriodo(),
				semestre.getFechaInicio(),
				semestre.getFechaFin(),
				semestre.isActivo()
				);
		
	}
	
	public static Semestre mapToSemestre(SemestreDto semestreDto) {
		Semestre semestre = new Semestre();
		semestre.setIdSemestre(semestreDto.getIdSemestre());
		semestre.setNumeroSemestre(semestreDto.getNumeroSemestre());
		semestre.setPeriodo(semestreDto.getPeriodo());
		semestre.setFechaInicio(semestreDto.getFechaInicio());
		semestre.setFechaFin(semestreDto.getFechaFin());
		semestre.setActivo(semestreDto.isActivo());
		return semestre;
		
	}

}
