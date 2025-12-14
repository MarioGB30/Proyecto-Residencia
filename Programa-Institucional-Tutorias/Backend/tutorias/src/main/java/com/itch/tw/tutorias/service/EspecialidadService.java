package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.EspecialidadDto;

public interface EspecialidadService {
	
	EspecialidadDto createEspecialidad(EspecialidadDto especialidadDto);
	
	EspecialidadDto getEspecialidadById(Long especialidadId);
	
	List<EspecialidadDto> getAllEspecialidades();
	
	EspecialidadDto updateEspecialidad(Long idEspecialidad, EspecialidadDto updateEspecialidad);
	
	void deleteEspecialidadById(Long especialidadId);
	
	Long totalEspecialidades();

}
