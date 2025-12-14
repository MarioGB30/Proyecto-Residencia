package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.SemestreActividadDto;
import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.Semestre;
import com.itch.tw.tutorias.entity.SemestreActividad;

public class SemestreActividadMapper {

    public static SemestreActividadDto mapToDto(SemestreActividad semestreActividad) {
        return new SemestreActividadDto(
                semestreActividad.getIdSemestreActividad(),
                semestreActividad.getSemestre().getIdSemestre(),
                semestreActividad.getActividad().getIdActividad(),
                semestreActividad.getActividad().getNombreActividad(),
                semestreActividad.getSemestre().getPeriodo(),
                semestreActividad.getSemestre().getNumeroSemestre(),
                semestreActividad.getNumeroSemana(),
                semestreActividad.getFecha()
               
        );
    }

    public static SemestreActividad mapToEntity(SemestreActividadDto dto, Semestre semestre, Actividad actividad) {
        SemestreActividad sa = new SemestreActividad();
        sa.setSemestre(semestre);
        sa.setActividad(actividad);
        return sa;
    }
}
