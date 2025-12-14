package com.itch.tw.tutorias.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Mappings;

import com.itch.tw.tutorias.dto.TutoriaIndividualDto;
import com.itch.tw.tutorias.entity.TutoriaIndividual;

@Mapper(componentModel = "spring")
public interface TutoriaIndividualMapper {

    // ---------- ENTIDAD → DTO ----------
    @Mappings({
        @Mapping(source = "tutorTutorado.idTutoria", target = "idTutorTutorado"),
        @Mapping(source = "tutorTutorado.alumno.id", target = "idAlumno"),
        @Mapping(expression = "java(getNombreCompletoAlumno(entity))", target = "nombreAlumno"),
        @Mapping(source = "tutorTutorado.maestro.idMaestro", target = "idTutor"),
        @Mapping(source = "tutorTutorado.maestro.nombre", target = "nombreTutor")
    })
    TutoriaIndividualDto toDto(TutoriaIndividual entity);

    // ---------- DTO → ENTIDAD ----------
    @Mappings({
        @Mapping(target = "tutorTutorado", ignore = true)
    })
    TutoriaIndividual toEntity(TutoriaIndividualDto dto);


    default String getNombreCompletoAlumno(TutoriaIndividual entity) {
        if (entity.getTutorTutorado() != null && entity.getTutorTutorado().getAlumno() != null) {
            var a = entity.getTutorTutorado().getAlumno();
            return a.getNombreAlumno() + " " + a.getApellidosAlumno();
        }
        return null;
    }
}
