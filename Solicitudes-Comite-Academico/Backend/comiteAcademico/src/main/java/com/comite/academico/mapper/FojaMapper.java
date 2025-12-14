package com.comite.academico.mapper;

import com.comite.academico.dto.FojaDto;
import com.comite.academico.entity.Foja;

public class FojaMapper {

    public static FojaDto toDto(Foja foja) {
        if (foja == null) return null;

        return new FojaDto(
            foja.getId(),
            foja.getNumeroFoja(),
            foja.getMes(),
            foja.isEsExtratemporal(),
            foja.getReunion(),
            foja.getLibro()
        );
    }

    public static Foja toEntity(FojaDto dto) {
        if (dto == null) return null;

        Foja foja = new Foja();
        foja.setId(dto.getId());
        foja.setNumeroFoja(dto.getNumeroFoja());
        foja.setMes(dto.getMes());
        foja.setEsExtratemporal(dto.isEsExtratemporal());
        foja.setReunion(dto.getReunion());

        return foja;
    }
}
