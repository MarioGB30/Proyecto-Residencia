package com.itch.tw.tutorias.service;

import java.util.List;
import java.util.Map;

import com.itch.tw.tutorias.dto.AlumnoDto;
import com.itch.tw.tutorias.dto.AlumnoInfoDto;

public interface AlumnoService {

	AlumnoDto createAlumno(AlumnoDto alumnoDto);

	AlumnoDto getAlumnoById(Long alumnoid);

	List<AlumnoDto> getAllAlumno();

	List<AlumnoDto> getAllAlumnosById(List<Long> idsAlumnos);

	AlumnoDto updateAlumno(Long alumnoId, AlumnoDto updateAlumno);

	// boolean deleteAlumno(Long alumnoId);
	void deleteAlumno(Long alumnoId);
	
	Map<String, Long> contarPorSexo();
	
	AlumnoInfoDto obtenerInfoAlumno(Long idAlumno);


}
