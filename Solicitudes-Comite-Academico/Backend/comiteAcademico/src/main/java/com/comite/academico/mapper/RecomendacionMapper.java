package com.comite.academico.mapper;

import com.comite.academico.dto.RecomendacionDto;
import com.comite.academico.dto.RecomendacionResponseDto;
import com.comite.academico.dto.RecomendacionSolicitudDto;
import com.comite.academico.entity.Recomendacion;

public class RecomendacionMapper {

    public static Recomendacion toEntity(RecomendacionDto dto) {
        if (dto == null) return null;
        Recomendacion entity = new Recomendacion();
        entity.setSeRecomienda(dto.isSeRecomienda());
        entity.setMotivosRecomendacion(dto.getMotivosRecomendacion());
        return entity;
    }

    public static RecomendacionResponseDto toResponseDto(Recomendacion entity) {
        if (entity == null) return null;

        RecomendacionResponseDto dto = new RecomendacionResponseDto();
        dto.setId(entity.getId());
        dto.setFolio(entity.getFolio());
        dto.setNumeroRecomendacion(entity.getNumeroRecomendacion());
        dto.setSeRecomienda(entity.isSeRecomienda());
        dto.setMotivosRecomendacion(entity.getMotivosRecomendacion());
        
        dto.setNumeroControl(entity.getSolicitud().getAlumno().getNumeroControl());
        dto.setNombreAlumno(entity.getSolicitud().getAlumno().getNombreAlumno());
        dto.setCarrera(entity.getSolicitud().getAlumno().getCarrera().getNombre());

        if (entity.getSolicitud() != null) {
            dto.setSolicitudId(entity.getSolicitud().getId());
            dto.setSolicitudFolio(entity.getSolicitud().getFolio());
            dto.setAsunto(entity.getSolicitud().getAsunto());
            dto.setDescripcionSol(entity.getSolicitud().getDescripcion_sol());
        }

        if (entity.getPresidenteComite() != null) {
            dto.setPresidenteId(entity.getPresidenteComite().getIdEmpleado());
            dto.setPresidenteNombre(entity.getPresidenteComite().getNombreEmpleado());
        }

        if (entity.getReunion() != null) {
            dto.setReunionId(entity.getReunion().getId());
            dto.setReunionLugar(entity.getReunion().getLugar());
            dto.setReunionFecha(entity.getReunion().getFecha().toString());
        }

        return dto;
    }
    
    public static RecomendacionSolicitudDto toDtoConSolicitud(Recomendacion entity) {
        if (entity == null) return null;

        RecomendacionSolicitudDto dto = new RecomendacionSolicitudDto();
        dto.setId(entity.getId());
        dto.setFolio(entity.getFolio());
        dto.setNumeroRecomendacion(entity.getNumeroRecomendacion());
        dto.setSeRecomienda(entity.isSeRecomienda());
        dto.setMotivosRecomendacion(entity.getMotivosRecomendacion());

        if (entity.getSolicitud() != null) {
            dto.setSolicitudId(entity.getSolicitud().getId());
            dto.setSolicitudFolio(entity.getSolicitud().getFolio());
            dto.setAsunto(entity.getSolicitud().getAsunto());
            dto.setDescripcionSol(entity.getSolicitud().getDescripcion_sol());

            if (entity.getSolicitud().getAlumno() != null) {
                dto.setAlumnoId(entity.getSolicitud().getAlumno().getIdAlumno());
                dto.setAlumnoNombre(entity.getSolicitud().getAlumno().getNombreAlumno());
                dto.setAlumnoNumeroControl(entity.getSolicitud().getAlumno().getNumeroControl());

                if (entity.getSolicitud().getAlumno().getCarrera() != null) {
                    dto.setCarreraNombre(entity.getSolicitud().getAlumno().getCarrera().getNombre());
                }
            }
        }

        if (entity.getPresidenteComite() != null) {
            dto.setPresidenteId(entity.getPresidenteComite().getIdEmpleado());
            dto.setPresidenteNombre(entity.getPresidenteComite().getNombreEmpleado());
        }

        if (entity.getReunion() != null) {
            dto.setReunionId(entity.getReunion().getId());
            dto.setReunionLugar(entity.getReunion().getLugar());
            dto.setReunionFecha(entity.getReunion().getFecha().toString());
        }

        return dto;
    }

}






/*
package com.comite.academico.mapper;

import com.comite.academico.dto.RecomendacionDto;
import com.comite.academico.dto.RecomendacionSolicitudDto;
import com.comite.academico.entity.Recomendacion;

public class RecomendacionMapper {
	         
    public static RecomendacionDto toDto(Recomendacion recomendacion) {
        if (recomendacion == null) return null;

        return new RecomendacionDto(
            recomendacion.getId(),
            recomendacion.getNumeroRecomendacion(),
            recomendacion.getFolio(),
            //recomendacion.getMotivosRec(),
            recomendacion.isSeRecomienda(),
            recomendacion.getMotivosRecomendacion(),
            recomendacion.getSolicitud(),
            recomendacion.getPresidenteComite(),
            recomendacion.getReunion()
        );
    }

    public static RecomendacionSolicitudDto toDtoConSolicitud(Recomendacion recomendacion) {
        if (recomendacion == null) return null;

        RecomendacionSolicitudDto dto = new RecomendacionSolicitudDto();
        dto.setId(recomendacion.getId());
        dto.setNumeroRecomendacion(recomendacion.getNumeroRecomendacion());
        dto.setFolio(recomendacion.getFolio());
        //dto.setMotivosRec(recomendacion.getMotivosRec());
        dto.setSeRecomienda(recomendacion.isSeRecomienda());
        dto.setMotivosRecomendacion(recomendacion.getMotivosRecomendacion());
        
        // Datos de la solicitud
        if (recomendacion.getSolicitud() != null) {
            dto.setSolicitudId(recomendacion.getSolicitud().getId());
            dto.setSolicitudFolio(recomendacion.getSolicitud().getFolio());
            dto.setDescripcionSol(recomendacion.getSolicitud().getDescripcion_sol());
            
            // Datos del alumno desde la solicitud
            if (recomendacion.getSolicitud().getAlumno() != null) {
                dto.setAlumnoId(recomendacion.getSolicitud().getAlumno().getIdAlumno());
                dto.setAlumnoNombre(recomendacion.getSolicitud().getAlumno().getNombreAlumno());
                dto.setAlumnoNumeroControl(recomendacion.getSolicitud().getAlumno().getNumeroControl());
                
                // Datos de la carrera del alumno
                if (recomendacion.getSolicitud().getAlumno().getCarrera() != null) {
                    dto.setCarreraNombre(recomendacion.getSolicitud().getAlumno().getCarrera().getNombre());
                }
            }
        }
        
        // Datos del presidente del comité
        if (recomendacion.getPresidenteComite() != null) {
            dto.setPresidenteId(recomendacion.getPresidenteComite().getIdEmpleado());
            dto.setPresidenteNombre(recomendacion.getPresidenteComite().getNombreEmpleado());
        }
        
        // Datos de la reunión
        if (recomendacion.getReunion() != null) {
            dto.setReunionId(recomendacion.getReunion().getId());
            dto.setReunionLugar(recomendacion.getReunion().getLugar());
        }
        
        return dto;
    }

    public static Recomendacion toEntity(RecomendacionDto dto) {
        if (dto == null) return null;

        Recomendacion recomendacion = new Recomendacion();
        recomendacion.setId(dto.getId());
        recomendacion.setNumeroRecomendacion(dto.getNumeroRecomendacion());
        recomendacion.setFolio(dto.getFolio());
        //recomendacion.setMotivosRec(dto.getMotivosRec());
        recomendacion.setSeRecomienda(dto.isSeRecomienda());
        recomendacion.setMotivosRecomendacion(dto.getMotivosRecomendacion());
        recomendacion.setSolicitud(dto.getSolicitud());
        recomendacion.setPresidenteComite(dto.getPresidenteComite());
        recomendacion.setReunion(dto.getReunion());

        return recomendacion;
    }
}
*/
