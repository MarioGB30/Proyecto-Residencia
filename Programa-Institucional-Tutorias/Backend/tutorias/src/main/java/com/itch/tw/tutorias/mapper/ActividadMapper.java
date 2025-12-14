package com.itch.tw.tutorias.mapper;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import com.itch.tw.tutorias.dto.ActividadDto;
import com.itch.tw.tutorias.dto.SemestreMetaDto;
import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.CarreraActividad;
import com.itch.tw.tutorias.entity.SemestreActividad;

public class ActividadMapper {
	public static ActividadDto mapToActividadDto(Actividad actividad) {

	    // Mapear IDs de semestres desde actividadSemestres (List<SemestreActividad>)
	    List<Long> semestresIds = Collections.emptyList();
	    if (actividad.getActividadSemestres() != null) {
	        semestresIds = actividad.getActividadSemestres()
	                .stream()
	                .map(SemestreActividad::getSemestre)       // obtiene la entidad Semestre
	                .filter(s -> s != null && s.getIdSemestre() != null)
	                .map(s -> s.getIdSemestre())
	                .distinct()
	                .collect(Collectors.toList());
	    }

	    // Mapear IDs de carreras desde la relación correspondiente.
	    List<Long> carrerasIds = Collections.emptyList();
	    if (actividad.getActividadCarreras() != null) {
	        carrerasIds = actividad.getActividadCarreras()
	                .stream()
	                .map(CarreraActividad::getCarrera)       // obtiene la entidad Carrera
	                .filter(c -> c != null && c.getIdCarrera() != null)
	                .map(c -> c.getIdCarrera())
	                .distinct()
	                .collect(Collectors.toList());
	    }

	    // Construir semestresMeta a partir de cada SemestreActividad
	    List<SemestreMetaDto> semestresMeta = Collections.emptyList();
	    if (actividad.getActividadSemestres() != null) {
	        semestresMeta = actividad.getActividadSemestres()
	                .stream()
	                .filter(sa -> sa.getSemestre() != null && sa.getSemestre().getIdSemestre() != null)
	                .map(sa -> {
	                    SemestreMetaDto sm = new SemestreMetaDto();
	                    sm.setIdSemestre(sa.getSemestre().getIdSemestre());
	                    sm.setNumeroSemana(sa.getNumeroSemana());
	                    sm.setFecha(sa.getFecha());
	                    return sm;
	                })
	                .distinct()
	                .collect(Collectors.toList());
	    }

	    return new ActividadDto(
	            actividad.getIdActividad(),
	            actividad.getNombreActividad(),
	            actividad.getDescripcionActividad(),
	            actividad.getNumeroSemana(),
	            actividad.getFecha(),
	            carrerasIds,
	            semestresIds,
	            semestresMeta
	    );
	}

	public static Actividad mapToActividad(ActividadDto actividadDto) {
	    Actividad actividad = new Actividad();
	    actividad.setIdActividad(actividadDto.getIdActividad());
	    actividad.setNombreActividad(actividadDto.getNombreActividad());
	    actividad.setDescripcionActividad(actividadDto.getDescripcionActividad());
	    actividad.setNumeroSemana(actividadDto.getNumeroSemana());
	    actividad.setFecha(actividadDto.getFecha()); // Mapea la fecha
	    return actividad;
	}
	
	
	
	
	
	
	/*

    public static ActividadDto mapToActividadDto(Actividad actividad) {
    	
    	// Mapear IDs de semestres desde actividadSemestres (List<SemestreActividad>)
        List<Long> semestresIds = Collections.emptyList();
        if (actividad.getActividadSemestres() != null) {
            semestresIds = actividad.getActividadSemestres()
                    .stream()
                    .map(SemestreActividad::getSemestre)       // obtiene la entidad Semestre
                    .filter(s -> s != null && s.getIdSemestre() != null)
                    .map(s -> s.getIdSemestre())
                    .distinct()
                    .collect(Collectors.toList());
        }
        
     // Mapear IDs de carreras desde la relación correspondiente.
        // En tu modelo arriba la lista que aparenta enlazar a carrera parece ser actividadResponsables o actividadAlumnos.
        // Ajusta la extracción según la entidad que realmente referencie Carrera en tu proyecto.
        List<Long> carrerasIds = Collections.emptyList();
        if (actividad.getActividadCarreras() != null) {
            carrerasIds = actividad.getActividadCarreras()
                    .stream()
                    .map(ar -> ar.getCarrera())               // obtiene la entidad Carrera desde ActividadResponsable
                    .filter(c -> c != null && c.getIdCarrera() != null)
                    .map(c -> c.getIdCarrera())
                    .distinct()
                    .collect(Collectors.toList());
        }
        
        return new ActividadDto(
                actividad.getIdActividad(),
                actividad.getNombreActividad(),
                actividad.getDescripcionActividad(),
                actividad.getNumeroSemana(),
                actividad.getFecha(),
                carrerasIds,
                semestresIds
                

        );
    }

    public static Actividad mapToActividad(ActividadDto actividadDto) {
        Actividad actividad = new Actividad();
        actividad.setIdActividad(actividadDto.getIdActividad());
        actividad.setNombreActividad(actividadDto.getNombreActividad());
        actividad.setDescripcionActividad(actividadDto.getDescripcionActividad());
        actividad.setNumeroSemana(actividadDto.getNumeroSemana());
        actividad.setFecha(actividadDto.getFecha()); // Mapea la fecha
        return actividad;
    }*/
}

