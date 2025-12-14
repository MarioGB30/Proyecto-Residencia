package com.comite.academico.mapper;

import com.comite.academico.dto.ManualLineamientosRecomendacionDto;
import com.comite.academico.entity.ManualLineamientosRecomendacion;

public class ManualLineamientosRecomendacionMapper {

    public static ManualLineamientosRecomendacionDto toDto(ManualLineamientosRecomendacion entity) {
        if (entity == null) return null;

        ManualLineamientosRecomendacionDto dto = new ManualLineamientosRecomendacionDto();
        dto.setId(entity.getId());
        dto.setRecomendacionId(entity.getRecomendacion().getId());
        dto.setManualLineamientoId(entity.getManualLineamiento().getId());
        dto.setNumCapitulo(entity.getManualLineamiento().getCategoriaLineamiento().getNumCapitulo());
        dto.setSubCapitulo(entity.getManualLineamiento().getSubCapitulo());
        dto.setNombreCapitulo(entity.getManualLineamiento().getCategoriaLineamiento().getNombreCapitulo());
        

        // Descripciones extra
        dto.setDescripcionLineamiento(entity.getManualLineamiento().getDescripcion());
        dto.setFolioRecomendacion(entity.getRecomendacion().getFolio());
        
        dto.setPresidenteNombre(entity.getRecomendacion().getPresidenteComite().getNombreEmpleado());

        return dto;
    }
}
