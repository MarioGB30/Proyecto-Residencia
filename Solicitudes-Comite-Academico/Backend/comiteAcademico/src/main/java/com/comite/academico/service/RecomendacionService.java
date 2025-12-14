package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.RecomendacionCompletaDto;
import com.comite.academico.dto.RecomendacionDto;
import com.comite.academico.dto.RecomendacionResponseDto;
import com.comite.academico.dto.RecomendacionSolicitudDto;
import com.comite.academico.entity.Recomendacion;

public interface RecomendacionService {
	
	//Recomendacion crearRecomendacion(RecomendacionDto dto);
    RecomendacionResponseDto actualizarRecomendacion(Long id, RecomendacionDto dto);
    void eliminarRecomendacion(Long id);
    List<RecomendacionResponseDto> obtenerTodasLasRecomendaciones();
    RecomendacionResponseDto obtenerRecomendacionPorId(Long id);
    RecomendacionSolicitudDto obtenerRecomendacionCompletaPorId(Long id);
    RecomendacionResponseDto obtenerRecomendacionPorFolio(String folio);
    RecomendacionResponseDto obtenerRecomendacionPorNumero(int numeroRecomendacion);
    List<RecomendacionResponseDto> obtenerRecomendacionesPorSolicitud(Long solicitudId);
    List<RecomendacionResponseDto> obtenerRecomendacionesPorPresidente(Long presidenteId);
    List<RecomendacionResponseDto> obtenerRecomendacionesPorReunion(Long reunionId);
    List<RecomendacionResponseDto> obtenerRecomendacionesPorDecision(boolean seRecomienda);
    List<RecomendacionSolicitudDto> obtenerRecomendacionesPorAlumno(Long alumnoId);
    List<RecomendacionSolicitudDto> obtenerRecomendacionesPorNumeroControl(String numeroControl);
    List<RecomendacionSolicitudDto> obtenerRecomendacionesPorCarrera(Long carreraId);
    RecomendacionSolicitudDto obtenerDatosSolicitudParaRecomendacion(Long solicitudId);
    
    RecomendacionResponseDto crearRecomendacionCompleta(RecomendacionCompletaDto dto);
    
    RecomendacionResponseDto crearRecomendacion(RecomendacionDto dto);

}
