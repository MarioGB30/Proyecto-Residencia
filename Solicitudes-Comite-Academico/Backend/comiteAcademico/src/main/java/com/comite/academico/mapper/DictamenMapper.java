package com.comite.academico.mapper;

import com.comite.academico.dto.DictamenDto;
import com.comite.academico.dto.DictamenRecomendacionDto;
import com.comite.academico.entity.Dictamen;
import com.comite.academico.entity.Empleado;
import com.comite.academico.entity.Recomendacion;


public class DictamenMapper {

    public static DictamenDto toDto(Dictamen dictamen) {
        if (dictamen == null) return null;

        DictamenDto dto = new DictamenDto();
        dto.setId(dictamen.getId());
        dto.setFechaDictamen(dictamen.getFechaDictamen());
        dto.setFolio(dictamen.getFolio());
        dto.setDesicionFinal(dictamen.getDesicionFinal());
        dto.setReferencia(dictamen.getReferencia());
        
        // Solo IDs para las relaciones
        if (dictamen.getDirectorA() != null) {
            dto.setDirectorAId(dictamen.getDirectorA().getIdEmpleado());
        }
        
        if (dictamen.getRecomendacion() != null) {
            dto.setRecomendacionId(dictamen.getRecomendacion().getId());
        }
        
        return dto;
    }

    public static Dictamen toEntity(DictamenDto dto) {
        if (dto == null) return null;

        Dictamen dictamen = new Dictamen();
        dictamen.setId(dto.getId());
        dictamen.setFechaDictamen(dto.getFechaDictamen());
        dictamen.setFolio(dto.getFolio());
        dictamen.setDesicionFinal(dto.getDesicionFinal());
        dictamen.setReferencia(dto.getReferencia());
        
        // Crear objetos con solo el ID para las relaciones
        if (dto.getDirectorAId() != null) {
            Empleado director = new Empleado();
            director.setIdEmpleado(dto.getDirectorAId());
            dictamen.setDirectorA(director);
        }
        
        if (dto.getRecomendacionId() != null) {
            Recomendacion recomendacion = new Recomendacion();
            recomendacion.setId(dto.getRecomendacionId());
            dictamen.setRecomendacion(recomendacion);
        }

        return dictamen;
    }

    // Mantén el método toDtoConRecomendacion igual...
    public static DictamenRecomendacionDto toDtoConRecomendacion(Dictamen dictamen) {
        if (dictamen == null) return null;

        DictamenRecomendacionDto dto = new DictamenRecomendacionDto();
        dto.setId(dictamen.getId());
        dto.setFechaDictamen(dictamen.getFechaDictamen());
        dto.setFolio(dictamen.getFolio());
        dto.setDesicionFinal(dictamen.getDesicionFinal());
        dto.setReferencia(dictamen.getReferencia());
        
        // Datos del director
        if (dictamen.getDirectorA() != null) {
            dto.setDirectorId(dictamen.getDirectorA().getIdEmpleado());
            dto.setDirectorNombre(dictamen.getDirectorA().getNombreEmpleado());
            dto.setDirectorClave(dictamen.getDirectorA().getClaveEmpleado());
        }
        
        // Datos de la recomendación
        if (dictamen.getRecomendacion() != null) {
            dto.setRecomendacionId(dictamen.getRecomendacion().getId());
            dto.setRecomendacionFolio(dictamen.getRecomendacion().getFolio());
            dto.setSeRecomienda(dictamen.getRecomendacion().isSeRecomienda());
            dto.setMotivosRecomendacion(dictamen.getRecomendacion().getMotivosRecomendacion());
            
            // Datos de la solicitud (a través de recomendación)
            if (dictamen.getRecomendacion().getSolicitud() != null) {
                dto.setSolicitudId(dictamen.getRecomendacion().getSolicitud().getId());
                dto.setSolicitudFolio(dictamen.getRecomendacion().getSolicitud().getFolio());
                
                // Datos del alumno (a través de solicitud)
                if (dictamen.getRecomendacion().getSolicitud().getAlumno() != null) {
                    dto.setAlumnoId(dictamen.getRecomendacion().getSolicitud().getAlumno().getIdAlumno());
                    dto.setAlumnoNombre(dictamen.getRecomendacion().getSolicitud().getAlumno().getNombreAlumno());
                    dto.setAlumnoNumeroControl(dictamen.getRecomendacion().getSolicitud().getAlumno().getNumeroControl());
                    
                    // Datos de la carrera del alumno
                    if (dictamen.getRecomendacion().getSolicitud().getAlumno().getCarrera() != null) {
                        dto.setCarreraNombre(dictamen.getRecomendacion().getSolicitud().getAlumno().getCarrera().getNombre());
                    }
                }
            }
        }
        
        return dto;
    }
}
/*
public class DictamenMapper {

    public static DictamenDto toDto(Dictamen dictamen) {
        if (dictamen == null) return null;

        return new DictamenDto(
            dictamen.getId(),
            dictamen.getFechaDictamen(),
            dictamen.getFolio(),
            dictamen.getDesicionFinal(),
            dictamen.getReferencia(),
            dictamen.getDirectorA(),
            dictamen.getRecomendacion()
        );
    }

    public static DictamenRecomendacionDto toDtoConRecomendacion(Dictamen dictamen) {
        if (dictamen == null) return null;

        DictamenRecomendacionDto dto = new DictamenRecomendacionDto();
        dto.setId(dictamen.getId());
        dto.setFechaDictamen(dictamen.getFechaDictamen());
        dto.setFolio(dictamen.getFolio());
        dto.setDesicionFinal(dictamen.getDesicionFinal());
        dto.setReferencia(dictamen.getReferencia());
        
        // Datos del director
        if (dictamen.getDirectorA() != null) {
            dto.setDirectorId(dictamen.getDirectorA().getIdEmpleado());
            dto.setDirectorNombre(dictamen.getDirectorA().getNombreEmpleado());
            dto.setDirectorClave(dictamen.getDirectorA().getClaveEmpleado());
        }
        
        // Datos de la recomendación
        if (dictamen.getRecomendacion() != null) {
            dto.setRecomendacionId(dictamen.getRecomendacion().getId());
            dto.setRecomendacionFolio(dictamen.getRecomendacion().getFolio());
            dto.setSeRecomienda(dictamen.getRecomendacion().isSeRecomienda());
            dto.setMotivosRecomendacion(dictamen.getRecomendacion().getMotivosRecomendacion());
            
            // Datos de la solicitud (a través de recomendación)
            if (dictamen.getRecomendacion().getSolicitud() != null) {
                dto.setSolicitudId(dictamen.getRecomendacion().getSolicitud().getId());
                dto.setSolicitudFolio(dictamen.getRecomendacion().getSolicitud().getFolio());
                
                // Datos del alumno (a través de solicitud)
                if (dictamen.getRecomendacion().getSolicitud().getAlumno() != null) {
                    dto.setAlumnoId(dictamen.getRecomendacion().getSolicitud().getAlumno().getIdAlumno());
                    dto.setAlumnoNombre(dictamen.getRecomendacion().getSolicitud().getAlumno().getNombreAlumno());
                    dto.setAlumnoNumeroControl(dictamen.getRecomendacion().getSolicitud().getAlumno().getNumeroControl());
                    
                    // Datos de la carrera del alumno
                    if (dictamen.getRecomendacion().getSolicitud().getAlumno().getCarrera() != null) {
                        dto.setCarreraNombre(dictamen.getRecomendacion().getSolicitud().getAlumno().getCarrera().getNombre());
                    }
                }
            }
        }
        
        return dto;
    }

    public static Dictamen toEntity(DictamenDto dto) {
        if (dto == null) return null;

        Dictamen dictamen = new Dictamen();
        dictamen.setId(dto.getId());
        dictamen.setFechaDictamen(dto.getFechaDictamen());
        dictamen.setFolio(dto.getFolio());
        dictamen.setDesicionFinal(dto.getDesicionFinal());
        dictamen.setReferencia(dto.getReferencia());
        dictamen.setDirectorA(dto.getDirector_a());
        dictamen.setRecomendacion(dto.getRecomendacion());

        return dictamen;
    }
}
*/