package com.comite.academico.mapper;

import com.comite.academico.dto.ReunionDto;
import com.comite.academico.entity.Reunion;

public class ReunionMapper {

    public static ReunionDto toDto(Reunion reunion) {
        if (reunion == null) return null;

        return new ReunionDto(
            reunion.getId(),
            reunion.getFecha(),
            reunion.getLugar()
        );
    }

    public static Reunion toEntity(ReunionDto dto) {
        if (dto == null) return null;

        Reunion reunion = new Reunion();
        reunion.setId(dto.getId());
        reunion.setFecha(dto.getFecha());
        reunion.setLugar(dto.getLugar());

        return reunion;
    }
}