package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.FojaDto;

public interface FojaService {
	
	FojaDto crearFoja(FojaDto dto);
    FojaDto actualizarFoja(Long id, FojaDto dto);
    void eliminarFoja(Long id);
    List<FojaDto> obtenerTodasLasFojas();
    FojaDto obtenerFojaPorId(Long id);
    FojaDto obtenerFojaPorNumero(String numeroFoja);
    FojaDto obtenerFojaPorMes(String mes);
    List<FojaDto> obtenerFojasPorReunion(Long reunionId);
    List<FojaDto> obtenerFojasPorTemporalidad(boolean esExtratemporal);
    List<FojaDto> buscarFojasPorMes(String mes);
    long contarFojasPorTemporalidad(boolean esExtratemporal);

}
