package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.ManualLineamientosRecomendacionDto;

public interface ManualLineamientosRecomendacionService {
	ManualLineamientosRecomendacionDto agregarLineamientoARecomendacion(Long recomendacionId, Long lineamientoId);
    List<ManualLineamientosRecomendacionDto> obtenerLineamientosPorRecomendacion(Long recomendacionId);
    void eliminarRelacion(Long id);

}
