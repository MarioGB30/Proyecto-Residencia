package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.AlumnoSimpleDto;
import com.comite.academico.dto.CarreraDto;

public interface CarreraService {
    CarreraDto crearCarrera(CarreraDto carreraDto);
    CarreraDto obtenerCarreraPorId(Long id);
    CarreraDto actualizarCarrera(Long id, CarreraDto carreraDto);
    void eliminarCarrera(Long id);
    List<CarreraDto> listarCarreras();
    
    List<AlumnoSimpleDto> obtenerAlumnosPorCarrera(Long idCarrera); // Nuevo método
}