package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.PuestoDto;
import com.itch.tw.tutorias.entity.Puesto;

public class PuestoMapper {

    public static PuestoDto toDto(Puesto puesto) {
        return new PuestoDto(
                puesto.getIdPuesto(),
                puesto.getNombre(),
                puesto.getDescripcion()
        );
    }

    public static Puesto toEntity(PuestoDto dto) {
        Puesto puesto = new Puesto();
        puesto.setIdPuesto(dto.getIdPuesto());
        puesto.setNombre(dto.getNombre());
        puesto.setDescripcion(dto.getDescripcion());
        return puesto;
    }
}