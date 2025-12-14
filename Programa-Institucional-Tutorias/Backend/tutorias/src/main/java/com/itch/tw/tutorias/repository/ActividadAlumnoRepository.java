package com.itch.tw.tutorias.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.ActividadAlumno;

import feign.Param;

@Repository
public interface ActividadAlumnoRepository extends JpaRepository<ActividadAlumno, Long> {

	List<ActividadAlumno> findByAlumnoId(Long alumnoId);

	List<ActividadAlumno> findByActividad(Actividad actividad);

	//@Query("SELECT aa FROM ActividadAlumno aa WHERE aa.alumnoId = :alumnoId AND aa.numeroSemana = :semana")
	//List<ActividadAlumno> findByAlumnoIdAndSemana(@Param("alumnoId") Long alumnoId, @Param("semana") int semana);

	boolean existsByAlumnoIdAndActividad_IdActividad(Long alumnoId, Long actividadId);
	
	
	
	List<ActividadAlumno> findByActividad_IdActividad(Long actividadId);
	
	
	Optional<ActividadAlumno> findByActividad_IdActividadAndAlumnoId(Long actividadId, Long alumnoId);
}
