package com.comite.academico.mapper;

import com.comite.academico.dto.ManualLineamientosDictamenDto;
import com.comite.academico.entity.ManualLineamientos;
import com.comite.academico.entity.ManualLineamientosDictamen;

public class ManualLineamientosDictamenMapper {

    public static ManualLineamientosDictamenDto toDto(ManualLineamientosDictamen entity) {
        if (entity == null) {
            return null;
        }

        ManualLineamientosDictamenDto dto = new ManualLineamientosDictamenDto();
        dto.setId(entity.getId());
        dto.setDictamenId(entity.getDictamen() != null ? entity.getDictamen().getId() : null);
        dto.setManualLineamientoId(entity.getManualLineamiento() != null ? entity.getManualLineamiento().getId() : null);
        
        // Incluir información del lineamiento para facilitar el frontend
        ManualLineamientos lineamiento = entity.getManualLineamiento();
        if (lineamiento != null) {
            dto.setSubCapitulo(lineamiento.getSubCapitulo());
            dto.setDescripcionLineamiento(lineamiento.getDescripcion());
        }
        
        return dto;
    }

    public static ManualLineamientosDictamen toEntity(ManualLineamientosDictamenDto dto) {
        if (dto == null) {
            return null;
        }

        ManualLineamientosDictamen entity = new ManualLineamientosDictamen();
        entity.setId(dto.getId());
        
        // Nota: Las entidades Dictamen y ManualLineamientos deben ser establecidas en el servicio
        // ya que aquí solo tenemos los IDs
        
        return entity;
    }
}
