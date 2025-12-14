package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.SemanaDto;
import com.itch.tw.tutorias.entity.Semana;

public class SemanaMapper {

    public static SemanaDto mapToSemanaDto(Semana semana) {
        return new SemanaDto(
                semana.getIdSemana(),
                semana.getNumeroSemana(),
                semana.getFecha()
        );
    }

    public static Semana mapToSemana(SemanaDto semanaDto) {
        return new Semana(
                semanaDto.getIdSemana(),
                semanaDto.getNumeroSemana(),
                semanaDto.getFecha()
        );
    }
}

