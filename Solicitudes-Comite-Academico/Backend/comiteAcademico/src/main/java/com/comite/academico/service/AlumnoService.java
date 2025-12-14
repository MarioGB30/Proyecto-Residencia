package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.AlumnoDto;

public interface AlumnoService {
	
	AlumnoDto crearAlumno(AlumnoDto alumnoDto);
    AlumnoDto obtenerAlumnoPorId(Long id);
    AlumnoDto actualizarAlumno(Long id, AlumnoDto alumnoDto);
    void eliminarAlumno(Long id);
    List<AlumnoDto> listarAlumnos();
    
    AlumnoDto buscarPorNumeroControl(String numeroControl);

}
