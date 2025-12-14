package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.ActividadAlumnoDto;
import com.itch.tw.tutorias.entity.ActividadAlumno;
import com.itch.tw.tutorias.entity.AlumnoDto;

public class ActividadAlumnoMapper {
    
    public static ActividadAlumnoDto mapToDto(ActividadAlumno actividadAlumno) {
        ActividadAlumnoDto dto = new ActividadAlumnoDto();
        dto.setId(actividadAlumno.getId());
        dto.setActividadId(actividadAlumno.getActividad().getIdActividad());
        dto.setNombreActividad(actividadAlumno.getActividad().getNombreActividad());
        dto.setAlumnoId(actividadAlumno.getAlumnoId());

        
        // Si hay datos del alumno disponibles, agregar el nombre completo
        AlumnoDto alumnoData = actividadAlumno.getAlumnoData();
        if (alumnoData != null) {
            dto.setNombreCompletoAlumno(alumnoData.getNombreAlumno() + " " + alumnoData.getApellidosAlumno());
        }
        
        return dto;
    }
}