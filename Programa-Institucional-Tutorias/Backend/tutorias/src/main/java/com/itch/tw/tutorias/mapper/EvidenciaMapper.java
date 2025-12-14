package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.EvidenciaDto;
import com.itch.tw.tutorias.entity.Evidencia;

public class EvidenciaMapper {

    public static EvidenciaDto mapToEvidenciaDto(Evidencia evidencia) {
        return new EvidenciaDto(
                evidencia.getIdEvidencia(),
                evidencia.getDescripcion()
        );
    }

    public static Evidencia mapToEvidencia(EvidenciaDto evidenciaDto) {
        return new Evidencia(
                evidenciaDto.getIdEvidencia(),
                evidenciaDto.getDescripcion()
        );
    }
}

