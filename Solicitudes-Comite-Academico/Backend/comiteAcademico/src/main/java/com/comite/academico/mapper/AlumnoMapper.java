package com.comite.academico.mapper;

import com.comite.academico.dto.AlumnoDto;

import com.comite.academico.dto.AlumnoDto;
import com.comite.academico.entity.Alumno;
import com.comite.academico.entity.Carrera;
import com.comite.academico.entity.Usuario;

public class AlumnoMapper {
	
	public static AlumnoDto toDto(Alumno alumno) {
        if (alumno == null) {
            return null;
        }
        AlumnoDto dto = new AlumnoDto();
        dto.setIdAlumno(alumno.getIdAlumno());
        dto.setNumeroControl(alumno.getNumeroControl());
        dto.setNombreAlumno(alumno.getNombreAlumno());
        dto.setSemestre(alumno.getSemestre());
        dto.setNumeroCelular(alumno.getNumeroCelular());
        dto.setTelefonoFijo(alumno.getTelefonoFijo());
        dto.setCarreraId(alumno.getCarrera() != null ? alumno.getCarrera().getIdCarrera() : null);
        dto.setCarreraNom(alumno.getCarrera().getNombre());

        // Incluye el correo del usuario si existe, pero nunca la contraseña
        if (alumno.getUsuario() != null) {
            dto.setCorreo(alumno.getUsuario().getCorreo());
            dto.setContrasenia(null); // Nunca exponer la contraseña
        }
        return dto;
    }

    public static Alumno toEntity(AlumnoDto dto) {
        if (dto == null) {
            return null;
        }
        Alumno alumno = new Alumno();
        alumno.setIdAlumno(dto.getIdAlumno());
        alumno.setNumeroControl(dto.getNumeroControl());
        alumno.setNombreAlumno(dto.getNombreAlumno());
        
        alumno.setSemestre(dto.getSemestre());
        alumno.setNumeroCelular(dto.getNumeroCelular());
        alumno.setTelefonoFijo(dto.getTelefonoFijo());
        
        // La relación con carrera y usuario se asigna en el service
        return alumno;
    }

}
