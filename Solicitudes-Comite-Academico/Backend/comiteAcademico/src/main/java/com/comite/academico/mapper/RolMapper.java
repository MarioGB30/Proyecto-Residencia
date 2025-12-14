package com.comite.academico.mapper;

import com.comite.academico.dto.RolDto;
import com.comite.academico.entity.Rol;

public class RolMapper {

    public static RolDto toDto(Rol rol) {
        if (rol == null) {
            return null;
        }
        RolDto dto = new RolDto();
        dto.setIdRol(rol.getIdRol());
        dto.setNombre(rol.getNombre());
        return dto;
    }

    public static Rol toEntity(RolDto dto) {
        if (dto == null) {
            return null;
        }
        Rol rol = new Rol();
        rol.setIdRol(dto.getIdRol());
        rol.setNombre(dto.getNombre());
        return rol;
    }
}