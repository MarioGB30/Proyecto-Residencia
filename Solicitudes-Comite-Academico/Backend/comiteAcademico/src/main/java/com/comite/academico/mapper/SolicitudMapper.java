package com.comite.academico.mapper;

import com.comite.academico.dto.AlumnoSimpleDto;
import com.comite.academico.dto.CarreraSimpleDto;
import com.comite.academico.dto.SolicitudDto;
import com.comite.academico.entity.Alumno;
import com.comite.academico.entity.Solicitud;


public class SolicitudMapper {
    public static SolicitudDto toDto(Solicitud solicitud) {
        if (solicitud == null)
            return null;

        AlumnoSimpleDto alumnoDto = null;
        if (solicitud.getAlumno() != null) {
            Alumno alumnoEntity = solicitud.getAlumno();
            CarreraSimpleDto carreraDto = null;
            if (alumnoEntity.getCarrera() != null) {
                carreraDto = new CarreraSimpleDto(
                    alumnoEntity.getCarrera().getIdCarrera(),
                    alumnoEntity.getCarrera().getNombre()
                );
            }

            alumnoDto = new AlumnoSimpleDto(
                alumnoEntity.getIdAlumno(),
                alumnoEntity.getNumeroControl(),
                alumnoEntity.getNombreAlumno(),
                alumnoEntity.getSemestre(),
                alumnoEntity.getNumeroCelular(),
                alumnoEntity.getTelefonoFijo(),
                alumnoEntity.getUsuario().getCorreo(),
                carreraDto // ¡Aquí se incluye la carrera!
            );
        }

        return new SolicitudDto(solicitud.getId(), solicitud.getFolio(), solicitud.getFecha_creacion(),
                solicitud.getAsunto(), solicitud.getDescripcion_sol(), solicitud.getMotivosAcademicos(),
                solicitud.getMotivosPersonales(), solicitud.getOtrosMotivos(), solicitud.getEstadoSol(), alumnoDto);
    }

    public static Solicitud toEntity(SolicitudDto dto) {
        if (dto == null)
            return null;

        Solicitud solicitud = new Solicitud();
        solicitud.setId(dto.getId());
        solicitud.setFolio(dto.getFolio());
        solicitud.setFecha_creacion(dto.getFecha_creacion());
        solicitud.setAsunto(dto.getAsunto());
        solicitud.setDescripcion_sol(dto.getDescripcion_sol());
        solicitud.setMotivosAcademicos(dto.getMotivosAcademicos());
        solicitud.setMotivosPersonales(dto.getMotivosPersonales());
        solicitud.setOtrosMotivos(dto.getOtrosMotivos());
        solicitud.setEstadoSol(dto.getEstadoSol());

        if (dto.getAlumno() != null) {
            Alumno alumno = new Alumno();
            alumno.setIdAlumno(dto.getAlumno().getIdAlumno());
            // No es necesario establecer la carrera aquí para toEntity si solo se necesita el ID del alumno
            // Pero si tu lógica de negocio lo requiere, deberías cargar la carrera o establecer solo su ID.
            solicitud.setAlumno(alumno);
        }

        return solicitud;
    }
}


/*
public class SolicitudMapper {
	public static SolicitudDto toDto(Solicitud solicitud) {
		if (solicitud == null)
			return null;

		// Convertir Alumno entity a AlumnoSimpleDto
		AlumnoSimpleDto alumnoDto = null;
		if (solicitud.getAlumno() != null) {
			alumnoDto = new AlumnoSimpleDto(solicitud.getAlumno().getIdAlumno(),
					solicitud.getAlumno().getNumeroControl(), // Asumiendo que existe
					solicitud.getAlumno().getNombreAlumno(), // O getNombreAlumno() según tu entidad
					solicitud.getAlumno().getSemestre(), // Asumiendo que existe
					solicitud.getAlumno().getNumeroCelular(), // Asumiendo que existe
					solicitud.getAlumno().getTelefonoFijo() // Asumiendo que existe
			);
		}

		return new SolicitudDto(solicitud.getId(), solicitud.getFolio(), solicitud.getFecha_creacion(),
				solicitud.getAsunto(), solicitud.getDescripcion_sol(), solicitud.getMotivosAcademicos(),
				solicitud.getMotivosPersonales(), solicitud.getOtrosMotivos(), solicitud.getEstadoSol(), alumnoDto);
	}

	public static Solicitud toEntity(SolicitudDto dto) {
		if (dto == null)
			return null;

		Solicitud solicitud = new Solicitud();
		solicitud.setId(dto.getId());
		solicitud.setFolio(dto.getFolio());
		solicitud.setFecha_creacion(dto.getFecha_creacion());
		solicitud.setAsunto(dto.getAsunto());
		solicitud.setDescripcion_sol(dto.getDescripcion_sol());
		solicitud.setMotivosAcademicos(dto.getMotivosAcademicos());
		solicitud.setMotivosPersonales(dto.getMotivosPersonales());
		solicitud.setOtrosMotivos(dto.getOtrosMotivos());
		solicitud.setEstadoSol(dto.getEstadoSol());

		// Solo establecer el ID del alumno para la relación
		if (dto.getAlumno() != null) {
			Alumno alumno = new Alumno();
			alumno.setIdAlumno(dto.getAlumno().getIdAlumno());
			solicitud.setAlumno(alumno);
		}

		return solicitud;
	}
}
*/















/*
package com.comite.academico.mapper;

import com.comite.academico.dto.AlumnoDto;
import com.comite.academico.dto.AlumnoSimpleDto;
import com.comite.academico.dto.SolicitudDto;
import com.comite.academico.entity.Alumno;
import com.comite.academico.entity.Solicitud;


public class SolicitudMapper {

    public static SolicitudDto toDto(Solicitud solicitud) {
        if (solicitud == null) return null;

        // Convertir Alumno entity a AlumnoSimpleDto
        AlumnoSimpleDto alumnoDto = null;
        if (solicitud.getAlumno() != null) {
            alumnoDto = new AlumnoSimpleDto(
                solicitud.getAlumno().getIdAlumno(),
                solicitud.getAlumno().getNumeroControl(), // Asumiendo que existe
                solicitud.getAlumno().getNombreAlumno(), // O getNombreAlumno() según tu entidad
                solicitud.getAlumno().getSemestre(), // Asumiendo que existe
                solicitud.getAlumno().getNumeroCelular(), // Asumiendo que existe
                solicitud.getAlumno().getTelefonoFijo() // Asumiendo que existe
            );
        }

        return new SolicitudDto(
            solicitud.getId(),
            solicitud.getFolio(),
            solicitud.getFecha_creacion(),
            solicitud.getAsunto(),
            solicitud.getDescripcion_sol(),
            solicitud.getMotivosGenerales(),
            solicitud.getEstadoSol(),
            alumnoDto
        );
    }

    public static Solicitud toEntity(SolicitudDto dto) {
        if (dto == null) return null;

        Solicitud solicitud = new Solicitud();
        solicitud.setId(dto.getId());
        solicitud.setFolio(dto.getFolio());
        solicitud.setFecha_creacion(dto.getFecha_creacion());
        solicitud.setAsunto(dto.getAsunto());
        solicitud.setDescripcion_sol(dto.getDescripcion_sol());
        solicitud.setMotivosGenerales(dto.getMotivosGenerales());
        solicitud.setEstadoSol(dto.getEstadoSol());

        // Solo establecer el ID del alumno para la relación
        if (dto.getAlumno() != null) {
            Alumno alumno = new Alumno();
            alumno.setIdAlumno(dto.getAlumno().getIdAlumno());
            solicitud.setAlumno(alumno);
        }

        return solicitud;
    }
}
*/











/*
public class SolicitudMapper {

    public static SolicitudDto toDto(Solicitud solicitud) {
        if (solicitud == null) return null;

        return new SolicitudDto(
            solicitud.getId(),
            solicitud.getFolio(),
            solicitud.getFecha_creacion(),
            solicitud.getAsunto(),
            solicitud.getDescripcion_sol(),
            solicitud.getMotivosGenerales(),
            solicitud.getEstadoSol(),
            solicitud.getAlumno()
        );
    }

    public static Solicitud toEntity(SolicitudDto dto) {
        if (dto == null) return null;

        Solicitud solicitud = new Solicitud();
        solicitud.setId(dto.getId());
        solicitud.setFolio(dto.getFolio());
        solicitud.setFecha_creacion(dto.getFecha_creacion());
        solicitud.setAsunto(dto.getAsunto());
        solicitud.setDescripcion_sol(dto.getDescripcion_sol());
        solicitud.setMotivosGenerales(dto.getMotivosGenerales());
        solicitud.setEstadoSol(dto.getEstadoSol());
        solicitud.setAlumno(dto.getAlumno());

        return solicitud;
    }
}
*/
