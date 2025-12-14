package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.AlumnoDto;
import com.itch.tw.tutorias.dto.TutorTutoradoDto;
import com.itch.tw.tutorias.entity.TutorTutorado;

public interface TutorTutoradoService {

	List<TutorTutorado> obtenerTutoriasPorAlumno(Long alumnoId);

	boolean existeTutoria(Long maestroId, Long alumnoId);

	TutorTutorado crearTutoria(TutorTutorado tutoria);

	void eliminarTutoria(Long tutoriaId);

	TutorTutorado obtenerTutoriaPorId(Long tutoriaId);

	List<AlumnoDto> obtenerAlumnosPorMaestro(Long maestroId);

	void asignarTutorados(Long tutorId, List<Long> alumnosIds);

	List<AlumnoDto> obtenerAlumnosNoAsignados();

	void eliminarTutoriaPorTutorYAlumno(Long tutorId, Long alumnoId);
	
	TutorTutoradoDto findByMaestroAndAlumno(Long maestroId, Long alumnoId);
	
	void actualizarEstadoPorAlumno(Long alumnoId, String estado);


}
