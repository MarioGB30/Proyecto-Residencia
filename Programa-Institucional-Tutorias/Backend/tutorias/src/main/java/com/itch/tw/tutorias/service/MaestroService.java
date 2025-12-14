package com.itch.tw.tutorias.service;

import java.util.List;
import java.util.Map;

import com.itch.tw.tutorias.dto.MaestroDto;

public interface MaestroService {
	
	MaestroDto createMaestro(MaestroDto maestroDto);
	
	MaestroDto getMaestroById(Long maestroId);
	MaestroDto getMaestroByClaveMaestro(String claveMaestro);
	
	List<MaestroDto> getAllMaestros();
	
	MaestroDto updateMaestro(Long maestroId, MaestroDto updateMaestro);
	MaestroDto updateMaestroByClaveMaestro(String claveMaestro, MaestroDto updateMaestro);
	

	void deleteMAestroById(Long maestroId);
	void deleteMAestroByClaveMaestro(String claveMaestro);
	
	MaestroDto getMaestroConAulaHorario(Long idMaestro);
	
	
	Map<String, Long> contarPorSexo();

	
}
