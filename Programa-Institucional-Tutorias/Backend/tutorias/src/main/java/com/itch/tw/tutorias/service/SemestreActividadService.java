package com.itch.tw.tutorias.service;

import java.time.LocalDate;
import java.util.List;

import com.itch.tw.tutorias.dto.SemestreActividadDto;

public interface SemestreActividadService {
	
	SemestreActividadDto asignarActividadASemestre(Long idSemestre, Long idActividad);
    List<SemestreActividadDto> getAll();
    SemestreActividadDto getById(Long id);
    void eliminarRelacion(Long id);

    // Consultas relacionales
    List<SemestreActividadDto> getBySemestreId(Long idSemestre);
    List<SemestreActividadDto> getByNumeroSemestre(int numeroSemestre);
    List<SemestreActividadDto> getByPeriodo(String periodo);
    List<SemestreActividadDto> getByFechas(LocalDate inicio, LocalDate fin);

    List<SemestreActividadDto> getByActividadId(Long idActividad);

}
