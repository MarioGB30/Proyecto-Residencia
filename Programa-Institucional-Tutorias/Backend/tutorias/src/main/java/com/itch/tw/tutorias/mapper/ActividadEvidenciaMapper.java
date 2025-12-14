package com.itch.tw.tutorias.mapper;

import org.springframework.stereotype.Component;

import com.itch.tw.tutorias.compositeKey.ActividadEvidenciaId;
import com.itch.tw.tutorias.dto.ActividadEvidenciaDto;
import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.ActividadEvidencia;
import com.itch.tw.tutorias.entity.Evidencia;

@Component
public class ActividadEvidenciaMapper {

	public ActividadEvidencia toEntity(ActividadEvidenciaDto dto) {
		ActividadEvidencia actividadEvidencia = new ActividadEvidencia();
		actividadEvidencia.setId(new ActividadEvidenciaId(dto.getIdActividad(), dto.getIdEvidencia()));
		
		actividadEvidencia.setActividad(new Actividad(dto.getIdActividad()));
		actividadEvidencia.setEvidencia(new Evidencia(dto.getIdEvidencia()));
		
		return actividadEvidencia;
	}
	
	public ActividadEvidenciaDto toDto(ActividadEvidencia entidad) {
		return new ActividadEvidenciaDto(
				entidad.getId().getIdActividad(),
				entidad.getId().getIdEvidencia()
				);
	}
	
	
}
