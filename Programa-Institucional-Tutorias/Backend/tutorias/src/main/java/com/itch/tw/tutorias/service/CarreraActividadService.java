package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.CarreraActividadDto;

public interface CarreraActividadService {
    CarreraActividadDto createRelacion(Long idCarrera, Long idActividad);
    List<CarreraActividadDto> getActividadesByCarrera(Long idCarrera);
    List<CarreraActividadDto> getCarrerasByActividad(Long idActividad);
    void deleteRelacion(Long idCarreraActividad);
}