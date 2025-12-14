package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.SolicitudDto;

public interface SolicitudService {

	SolicitudDto crearSolicitud(SolicitudDto dto);
    SolicitudDto actualizarSolicitud(Long id, SolicitudDto dto);
    void eliminarSolicitud(Long id);
    List<SolicitudDto> obtenerTodasLasSolicitudes();
    SolicitudDto obtenerSolicitudPorId(Long id);
    SolicitudDto obtenerSolicitudPorFolio(String folio);
    List<SolicitudDto> obtenerSolicitudesPorAlumno(Long alumnoId);
    List<SolicitudDto> obtenerSolicitudesPorEstado(String estadoSol);
    List<SolicitudDto> buscarSolicitudesPorAsunto(String asunto);
    long contarSolicitudesPorEstado(String estadoSol);
    SolicitudDto cambiarEstadoSolicitud(Long id, String nuevoEstado);
    
 // Nuevo método para verificar si una solicitud tiene recomendación
    boolean tieneRecomendacion(Long solicitudId);
    

    boolean tieneDictamen(Long solicitudId);

}
