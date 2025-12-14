package com.comite.academico.mapper;

import com.comite.academico.dto.PuestoComiteDto;
import com.comite.academico.entity.PuestoComite;

public class PuestoComiteMapper {

    public static PuestoComiteDto toDto(PuestoComite puestoComite) {
        if (puestoComite == null) {
            return null;
        }
        PuestoComiteDto dto = new PuestoComiteDto();
        dto.setIdPuesto(puestoComite.getIdPuesto());
        dto.setNombre(puestoComite.getNombre());
        dto.setDescripcion(puestoComite.getDescripcion());
        return dto;
    }

    public static PuestoComite toEntity(PuestoComiteDto dto) {
        if (dto == null) {
            return null;
        }
        PuestoComite entity = new PuestoComite();
        entity.setIdPuesto(dto.getIdPuesto());
        entity.setNombre(dto.getNombre());
        entity.setDescripcion(dto.getDescripcion());
        return entity;
    }
}