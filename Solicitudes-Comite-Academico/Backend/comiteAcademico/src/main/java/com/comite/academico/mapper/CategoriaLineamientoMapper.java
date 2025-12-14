package com.comite.academico.mapper;

import com.comite.academico.dto.CategoriaLineamientoDto;
import com.comite.academico.entity.CategoriaLineamiento;

public class CategoriaLineamientoMapper {

    public static CategoriaLineamientoDto toDto(CategoriaLineamiento categoria) {
        if (categoria == null) return null;

        return new CategoriaLineamientoDto(
            categoria.getId(),
            categoria.getNumCapitulo(),
            categoria.getNombreCapitulo()
        );
    }

    public static CategoriaLineamiento toEntity(CategoriaLineamientoDto dto) {
        if (dto == null) return null;

        CategoriaLineamiento categoria = new CategoriaLineamiento();
        categoria.setId(dto.getId());
        categoria.setNumCapitulo(dto.getNumCapitulo());
        categoria.setNombreCapitulo(dto.getNombreCapitulo());

        return categoria;
    }
}
