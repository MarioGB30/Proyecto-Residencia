package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.ActividadDetallesDto;
import com.itch.tw.tutorias.dto.ActividadDto;

public interface ActividadService {
    ActividadDto createActividad(ActividadDto actividadDto);
    
    ActividadDto getActividadById(Long actividadId);
    
    List<ActividadDto> getAllActividades();
    
    ActividadDto updateActividad(Long actividadId, ActividadDto updateActividad);
    
    void deleteActividadById(Long actividadId);
    
    //METODOS PARA OBTENER LOS DETALLES TANTO DE UNA ACTIVIDAD COMO DE TODAS LAS ACTIVIDADES EXISTENTES
    ActividadDetallesDto getDetallesDeActividad(Long idActividad);
    List<ActividadDetallesDto> getDetallesDeTodasLasActividades();
    
    List<Long> getIdsActividadesPorCarrera(Integer carreraId);
    
    List<ActividadDto> getActividadesPorTutor(Long tutorId);
}

