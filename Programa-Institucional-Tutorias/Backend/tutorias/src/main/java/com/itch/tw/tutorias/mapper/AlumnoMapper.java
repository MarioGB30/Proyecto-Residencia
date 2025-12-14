package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.AlumnoDto;
import com.itch.tw.tutorias.entity.Alumno;
import com.itch.tw.tutorias.entity.Carrera;

public class AlumnoMapper {
    
    // Convierte de Entidad → DTO
    public static AlumnoDto mapToAlumnoDto(Alumno alumno) {
        Long idCarrera = (alumno.getCarrera() != null)
                ? alumno.getCarrera().getIdCarrera()
                : null;

        String nombreCarrera = (alumno.getCarrera() != null)
                ? alumno.getCarrera().getNombre()
                : null;

        return new AlumnoDto(
                alumno.getId(),
                alumno.getNombreAlumno(),
                alumno.getApellidosAlumno(),
                alumno.getEmail(),
                alumno.getSemestre(),
                alumno.getNumeroControl(),
                idCarrera,
                nombreCarrera,
                alumno.getCarrera().getAbreviatura(),
                alumno.getSexo(),
                null // estadoTutoria no se mapea aquí
        );
    }

    // Convierte de DTO → Entidad
    public static Alumno mapToAlumno(AlumnoDto alumnoDto) {
        Alumno alumno = new Alumno();
        alumno.setId(alumnoDto.getId());
        alumno.setNombreAlumno(alumnoDto.getNombreAlumno());
        alumno.setApellidosAlumno(alumnoDto.getApellidosAlumno());
        alumno.setEmail(alumnoDto.getEmail());
        alumno.setSemestre(alumnoDto.getSemestre());
        alumno.setNumeroControl(alumnoDto.getNumeroControl());
        alumno.setSexo(alumnoDto.getSexo());

        // Solo crea el objeto Carrera si el idCarrera no es nulo
        if (alumnoDto.getIdCarrera() != null) {
            Carrera carrera = new Carrera();
            carrera.setIdCarrera(alumnoDto.getIdCarrera());
            alumno.setCarrera(carrera);
        }

        return alumno;
    }
}