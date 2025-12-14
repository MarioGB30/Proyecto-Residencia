package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.DetalleAsistenciaDto;
import com.itch.tw.tutorias.entity.DetalleAsistencia;

public class DetalleAsistenciaMapper {

    public static DetalleAsistenciaDto toDto(DetalleAsistencia detalle) {
        if (detalle == null) {
            return null;
        }

        Long idActividad = null;
        String nombreActividad = null;

        // 🔥 Nuevo acceso correcto según la nueva relación 1:N
        if (detalle.getListaAsistencia() != null &&
            detalle.getListaAsistencia().getSemestreActividad() != null &&
            detalle.getListaAsistencia().getSemestreActividad().getActividad() != null) {

            idActividad = detalle.getListaAsistencia()
                                 .getSemestreActividad()
                                 .getActividad()
                                 .getIdActividad();

            nombreActividad = detalle.getListaAsistencia()
                                     .getSemestreActividad()
                                     .getActividad()
                                     .getNombreActividad();
        }

        return new DetalleAsistenciaDto(
                detalle.getId(),
                detalle.getListaAsistencia() != null ? detalle.getListaAsistencia().getIdListaAsistencia() : null,
                detalle.getTutorado() != null ? detalle.getTutorado().getId() : null,
                detalle.getTutorado() != null ? detalle.getTutorado().getNombreAlumno() + " " + detalle.getTutorado().getApellidosAlumno(): null,
                detalle.getTutorado() != null ? detalle.getTutorado().getNumeroControl() : null,
                detalle.isAsistencia(),
                idActividad,         // <<< YA NO CAUSA ERROR
                nombreActividad,     // <<< YA NO CAUSA ERROR
                detalle.getListaAsistencia() != null ? detalle.getListaAsistencia().getFecha() : null
        );
    }

    public static DetalleAsistencia toEntity(DetalleAsistenciaDto dto) {
        if (dto == null) {
            return null;
        }
        DetalleAsistencia detalle = new DetalleAsistencia();
        detalle.setId(dto.getId());
        detalle.setAsistencia(dto.isAsistencia());
        return detalle;
    }
}

