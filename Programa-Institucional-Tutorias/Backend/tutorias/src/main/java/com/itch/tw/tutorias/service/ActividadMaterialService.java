package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.ActividadMaterialDto;
import com.itch.tw.tutorias.dto.MaterialDto;

public interface ActividadMaterialService {
    ActividadMaterialDto asignarMaterialAActividad(ActividadMaterialDto dto);
    void eliminarAsignacion(Long id);
    List<ActividadMaterialDto> obtenerMaterialesPorActividad(Long actividadId);
    List<ActividadMaterialDto> obtenerActividadesPorMaterial(Long materialId);
    
    
    // Nuevos métodos
    void eliminarMaterialDeActividad(Long idActividad, Long idMaterial);
    List<MaterialDto> obtenerMaterialesNoAsignados(Long idActividad);
}
