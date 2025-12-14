package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.ActividadResponsableDto;
import com.itch.tw.tutorias.dto.ResponsableDto;

public interface ActividadResponsableService {
    List<ActividadResponsableDto> listarTodos();
    
    ActividadResponsableDto obtenerPorId(Long idActividad, Long idResponsable);
    
    ActividadResponsableDto guardar(ActividadResponsableDto dto);
    
    void eliminar(Long idActividad, Long idResponsable);
    
    
    List<ResponsableDto> obtenerResponsablesNoAsignados(Long idActividad);
}

