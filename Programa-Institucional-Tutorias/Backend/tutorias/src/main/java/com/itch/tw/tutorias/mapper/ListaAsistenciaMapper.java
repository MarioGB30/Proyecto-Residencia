package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.ListaAsistenciaDto;

import com.itch.tw.tutorias.entity.ListaAsistencia;
public class ListaAsistenciaMapper {

    public static ListaAsistenciaDto toDto(ListaAsistencia entity) {
        if (entity == null) return null;

        ListaAsistenciaDto dto = new ListaAsistenciaDto();

        dto.setIdListaAsistencia(entity.getIdListaAsistencia());
        dto.setFecha(entity.getFecha());
        dto.setSemana(entity.getSemana());
        dto.setPeriodo(entity.getPeriodo());
        dto.setCreatedAt(entity.getCreatedAt());

        // Tutor
        if (entity.getTutor() != null) {
            dto.setTutorId(entity.getTutor().getIdMaestro());
            dto.setNombreTutor(entity.getTutor().getNombre());
        }

        // SemestreActividad
        if (entity.getSemestreActividad() != null) {
            dto.setSemestreActividadId(entity.getSemestreActividad().getIdSemestreActividad());
            dto.setNumeroSemana(entity.getSemestreActividad().getNumeroSemana());

            // Actividad desde SemestreActividad
            if (entity.getSemestreActividad().getActividad() != null) {
                dto.setActividadId(entity.getSemestreActividad().getActividad().getIdActividad());
                dto.setNombreActividad(entity.getSemestreActividad().getActividad().getNombreActividad());
            }
        }

        return dto;
    }
}



/*
public class ListaAsistenciaMapper {

	public static ListaAsistenciaDto toDto(ListaAsistencia entity) {
	    if (entity == null) return null;

	    ListaAsistenciaDto dto = new ListaAsistenciaDto();
	    dto.setIdListaAsistencia(entity.getIdListaAsistencia());
	    dto.setFecha(entity.getFecha());
	    dto.setSemana(entity.getSemana());
	    dto.setPeriodo(entity.getPeriodo());
	    dto.setCreatedAt(entity.getCreatedAt()); // <- nuevo

	    if (entity.getTutor() != null) {
	        dto.setTutorId(entity.getTutor().getIdMaestro());
	        dto.setNombreTutor(entity.getTutor().getNombre());
	    }
	    /*
	    if (entity.getActividad() != null) {
	        dto.setActividadId(entity.getActividad().getIdActividad());
	        dto.setNombreActividad(entity.getActividad().getNombreActividad());
	    }
	    *
	    
	    // Datos procedentes de SemestreActividad
        if (entity.getSemestreActividad() != null) {
            dto.setSemestreActividadId(entity.getSemestreActividad().getIdSemestreActividad());
            dto.setNumeroSemana(entity.getSemestreActividad().getNumeroSemana());

            *
            if (entity.getSemestreActividad().getActividad() != null) {
                dto.setActividadId(entity.getSemestreActividad().getActividad().getIdActividad());
                dto.setNombreActividad(entity.getSemestreActividad().getActividad().getNombreActividad());
            }
            *
            
        }
	    
	    return dto;
	}
	*/
	

