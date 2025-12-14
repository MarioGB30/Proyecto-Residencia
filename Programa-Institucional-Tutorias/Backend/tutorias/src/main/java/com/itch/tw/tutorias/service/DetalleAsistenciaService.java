package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.DetalleAsistenciaDto;
import com.itch.tw.tutorias.dto.ReporteAsistenciaDto;

public interface DetalleAsistenciaService {
	
	List<DetalleAsistenciaDto> obtenerTodos();

    DetalleAsistenciaDto obtenerPorId(Long id);

    List<DetalleAsistenciaDto> obtenerPorListaAsistencia(Long idListaAsistencia);

    List<DetalleAsistenciaDto> obtenerPorTutorado(Long idTutorado);

    DetalleAsistenciaDto guardar(DetalleAsistenciaDto detalleDto);

    void eliminar(Long id);
    
    
    DetalleAsistenciaDto actualizarAsistencia(Long id, boolean asistencia);
    //void  actualizarAsistencia(Long id, boolean asistencia);
    
    
    List<ReporteAsistenciaDto> obtenerReporteAsistencias();
    
    List<ReporteAsistenciaDto> obtenerReporteAsistenciaPorTutor(Long idTutor);

}
