package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.ActividadEvidenciaDto;
import com.itch.tw.tutorias.dto.EvidenciaDto;

public interface ActividadEvidenciaService {
	List<ActividadEvidenciaDto> listarTodos();
	
	ActividadEvidenciaDto obtenerPorId(Long idActividad, Long idEvidencia);
	
	ActividadEvidenciaDto guardar(ActividadEvidenciaDto dto);
	
	void eliminar(Long idActividad, Long idEvidencia);
	
	List<EvidenciaDto> obtenerEvidenciasNoAsignadas(Long idActividad);

}
