package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.EspecialidadDto;
import com.itch.tw.tutorias.entity.Especialidad;

public class EspecialidadMapper {

	public static EspecialidadDto mapToEspecialidadDto(Especialidad especialidad) {
		return new EspecialidadDto(
				especialidad.getIdEspecialidad(),
				especialidad.getNombre(),
				especialidad.getDescripcion()
				);
	}
	
	public static Especialidad mapToEspecialidad(EspecialidadDto especialidadDto) {
		return new Especialidad(
				especialidadDto.getIdEspecialidad(),
				especialidadDto.getNombre(),
				especialidadDto.getDescripcion()
				);
	}
}
