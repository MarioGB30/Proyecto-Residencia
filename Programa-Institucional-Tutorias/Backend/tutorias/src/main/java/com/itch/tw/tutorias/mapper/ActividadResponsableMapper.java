package com.itch.tw.tutorias.mapper;

import org.springframework.stereotype.Component;

import com.itch.tw.tutorias.compositeKey.ActividadResponsableId;
import com.itch.tw.tutorias.dto.ActividadResponsableDto;
import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.ActividadResponsable;
import com.itch.tw.tutorias.entity.Responsable;

@Component
public class ActividadResponsableMapper {

    public ActividadResponsable toEntity(ActividadResponsableDto dto) {
        ActividadResponsable actividadResponsable = new ActividadResponsable();
        actividadResponsable.setId(new ActividadResponsableId(dto.getIdActividad(), dto.getIdResponsable()));

        // Solo se asignan los IDs de las entidades para evitar consultas innecesarias
        actividadResponsable.setActividad(new Actividad(dto.getIdActividad()));
        actividadResponsable.setResponsable(new Responsable(dto.getIdResponsable()));

        return actividadResponsable;
    }

    public ActividadResponsableDto toDto(ActividadResponsable entidad) {
        return new ActividadResponsableDto(
                entidad.getId().getIdActividad(),
                entidad.getId().getIdResponsable()
        );
    }
}

