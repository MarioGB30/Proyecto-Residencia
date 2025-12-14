package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.AlumnoDto;
import com.itch.tw.tutorias.dto.CarreraDto;


public interface CarreraService {
    List<CarreraDto> listarTodas();
    CarreraDto buscarPorId(Long id);
    CarreraDto guardar(CarreraDto carreraDto);
    CarreraDto actualizar(Long id, CarreraDto carreraDto);
    void eliminar(Long id);

    // Endpoints relacionales
    CarreraDto agregarAlumno(Long idCarrera, Long idAlumno);
    CarreraDto quitarAlumno(Long idCarrera, Long idAlumno);
    
 // **Nuevo**: obtener alumnos por carrera
    List<AlumnoDto> obtenerAlumnosPorCarrera(Long idCarrera);
}
