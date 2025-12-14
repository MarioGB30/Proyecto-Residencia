package com.comite.academico.service;

import java.util.Date;
import java.util.List;

import com.comite.academico.dto.DictamenDto;
import com.comite.academico.dto.DictamenRecomendacionDto;

public interface DictamenService {
	
	DictamenDto crearDictamen(DictamenDto dto);
    DictamenDto actualizarDictamen(Long id, DictamenDto dto);
    void eliminarDictamen(Long id);
    List<DictamenDto> obtenerTodosLosDictamenes();
    DictamenDto obtenerDictamenPorId(Long id);
    DictamenRecomendacionDto obtenerDictamenCompletoPorId(Long id);
    DictamenDto obtenerDictamenPorFolio(String folio);
    List<DictamenDto> obtenerDictamenesPorDirector(Long directorId);
    List<DictamenDto> obtenerDictamenesPorRecomendacion(Long recomendacionId);
    List<DictamenDto> obtenerDictamenesPorDecision(String desicionFinal);
    List<DictamenDto> obtenerDictamenesPorRangoFechas(Date fechaInicio, Date fechaFin);
    List<DictamenRecomendacionDto> obtenerDictamenesPorAlumno(Long alumnoId);
    List<DictamenRecomendacionDto> obtenerDictamenesPorNumeroControl(String numeroControl);
    List<DictamenRecomendacionDto> obtenerDictamenesPorCarrera(Long carreraId);
    long contarDictamenesPorDecision(String desicionFinal);
    DictamenRecomendacionDto obtenerDatosRecomendacionParaDictamen(Long recomendacionId);
    
    DictamenDto obtenerDictamenPorRecomendacion(Long recomendacionId);

}
