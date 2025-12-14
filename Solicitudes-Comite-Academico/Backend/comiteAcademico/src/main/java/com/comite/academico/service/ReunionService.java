package com.comite.academico.service;

import java.util.Date;
import java.util.List;

import com.comite.academico.dto.ReunionDto;

public interface ReunionService {
	ReunionDto crearReunion(ReunionDto dto);
    ReunionDto actualizarReunion(Long id, ReunionDto dto);
    void eliminarReunion(Long id);
    List<ReunionDto> obtenerTodasLasReuniones();
    ReunionDto obtenerReunionPorId(Long id);
    ReunionDto obtenerReunionPorFecha(Date fecha);
    ReunionDto obtenerReunionPorLugar(String lugar);
    List<ReunionDto> obtenerReunionesPorRangoFechas(Date fechaInicio, Date fechaFin);
    List<ReunionDto> buscarReunionesPorLugar(String lugar);
    long contarReunionesPorRangoFechas(Date fechaInicio, Date fechaFin);
}
