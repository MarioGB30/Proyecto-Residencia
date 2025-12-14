package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.ActividadAlumnoDto;
import com.itch.tw.tutorias.entity.AlumnoDto;

public interface ActividadAlumnoService {
    
    ActividadAlumnoDto createActividadAlumno(Long alumnoId, Long actividadId);
    
    ActividadAlumnoDto getActividadAlumnoById(Long id);
    
    List<ActividadAlumnoDto> getActividadesByAlumnoId(Long alumnoId);
    
    //List<ActividadAlumnoDto> getActividadesByAlumnoIdAndSemana(Long alumnoId, int semana);
    
    List<ActividadAlumnoDto> getActividadesByActividadId(Long actividadId);
    
    void deleteActividadAlumno(Long id);
    
    ActividadAlumnoDto updateActividadAlumno(Long id, int nuevaSemana);
    
    
    List<AlumnoDto> obtenerAlumnosNoAsignados(Long actividadId);
    
    
    void eliminarAlumnoDeActividad(Long actividadId, Long alumnoId);
}