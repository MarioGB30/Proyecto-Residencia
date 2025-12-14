package com.itch.tw.tutorias.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.entity.Actividad;

import feign.Param;

@Repository
public interface ActividadRepository extends JpaRepository<Actividad, Long> {
	
	@Query("""
	        SELECT a.idActividad
	        FROM Actividad a
	        JOIN CarreraActividad ca ON ca.actividad = a
	        JOIN ca.carrera c
	        WHERE c.idCarrera = :carreraId
	    """)
	    List<Long> findIdsByCarrera(@Param("carreraId") Integer carreraId);
	
	@Query("""
			  select distinct a
			  from Actividad a
			  join CarreraActividad ca on ca.actividad.id = a.id
			  join Carrera c on ca.carrera.id = c.id
			  join Alumno al on al.carrera.id = c.id
			  join TutorTutorado tt on tt.alumno.id = al.id
			  where tt.maestro.id = :tutorId
			""")
			List<Actividad> findByTutorId(Long tutorId);

}
