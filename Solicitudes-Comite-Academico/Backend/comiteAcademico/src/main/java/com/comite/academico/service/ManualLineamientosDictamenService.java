package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.ManualLineamientosDictamenDto;

public interface ManualLineamientosDictamenService {
    
    // Agregar un lineamiento a un dictamen
    ManualLineamientosDictamenDto agregarLineamientoADictamen(Long dictamenId, Long lineamientoId);
    
    // Obtener todos los lineamientos de un dictamen
    List<ManualLineamientosDictamenDto> obtenerLineamientosPorDictamen(Long dictamenId);
    
    // Obtener una relación específica
    ManualLineamientosDictamenDto obtenerRelacionPorId(Long id);
    
    // Verificar si existe una relación
    boolean existeRelacion(Long dictamenId, Long lineamientoId);
    
    // Eliminar una relación
    void eliminarRelacion(Long id);
    
    // Eliminar una relación específica por dictamen y lineamiento
    void eliminarRelacionEspecifica(Long dictamenId, Long lineamientoId);
    
    // Contar lineamientos por dictamen
    Long contarLineamientosPorDictamen(Long dictamenId);
}
