package com.comite.academico.mapper;

import com.comite.academico.dto.CategoriaLineamientoSimpleDto;
import com.comite.academico.dto.ManualLineamientosDto;
import com.comite.academico.entity.ManualLineamientos;

public class ManualLineamientosMapper {

    public static ManualLineamientosDto toDto(ManualLineamientos manual) {
        if (manual == null) return null;

        // Crear DTO simple para la categoría
        CategoriaLineamientoSimpleDto categoriaDto = null;
        if (manual.getCategoriaLineamiento() != null) {
            categoriaDto = new CategoriaLineamientoSimpleDto(
                manual.getCategoriaLineamiento().getId(),
                manual.getCategoriaLineamiento().getNumCapitulo(),
                manual.getCategoriaLineamiento().getNombreCapitulo()
            );
        }

        return new ManualLineamientosDto(
            manual.getId(),
            manual.getSubCapitulo(),
            manual.getDescripcion(),
            categoriaDto
        );
    }

    public static ManualLineamientos toEntity(ManualLineamientosDto dto) {
        if (dto == null) return null;

        ManualLineamientos manual = new ManualLineamientos();
        manual.setId(dto.getId());
        manual.setSubCapitulo(dto.getSubCapitulo());
        manual.setDescripcion(dto.getDescripcion());
        
        // Para convertir de vuelta, necesitarías cargar la categoría desde la base de datos
        // Esto se manejará en el servicio
        
        return manual;
    }
}



/*
public class ManualLineamientosMapper {

    public static ManualLineamientosDto toDto(ManualLineamientos manual) {
        if (manual == null) return null;

        return new ManualLineamientosDto(
            manual.getId(),
            manual.getSubCapitulo(),
            manual.getDescripcion(),
            manual.getCategoriaLineamiento()
        );
    }

    public static ManualLineamientos toEntity(ManualLineamientosDto dto) {
        if (dto == null) return null;

        ManualLineamientos manual = new ManualLineamientos();
        manual.setId(dto.getId());
        manual.setSubCapitulo(dto.getSubCapitulo());
        manual.setDescripcion(dto.getDescripcion());
        manual.setCategoriaLineamiento(dto.getCategoriaLineamiento());

        return manual;
    }
}
*/