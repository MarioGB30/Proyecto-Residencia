package com.comite.academico.mapper;

import com.comite.academico.dto.LibroDto;
import com.comite.academico.entity.Libro;

public class LibroMapper {

    public static LibroDto toDto(Libro libro) {
        if (libro == null) return null;

        return new LibroDto(
            libro.getId(),
            libro.getAnio(),
            libro.getNombreLibro(),
            null
        );
    }

    public static Libro toEntity(LibroDto dto) {
        if (dto == null) return null;

        Libro libro = new Libro();
        libro.setId(dto.getId());
        libro.setAnio(dto.getAnio());
        libro.setNombreLibro(dto.getNombreLibro());
        libro.setFojasLibros(dto.getFojasLibros());

        return libro;
    }
}