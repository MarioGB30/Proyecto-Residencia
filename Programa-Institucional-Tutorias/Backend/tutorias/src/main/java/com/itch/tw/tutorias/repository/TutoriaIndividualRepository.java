package com.itch.tw.tutorias.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.entity.TutoriaIndividual;

import feign.Param;

@Repository
public interface TutoriaIndividualRepository extends JpaRepository<TutoriaIndividual, Long> {

    // 🔹 Buscar tutorías por fecha exacta
    List<TutoriaIndividual> findByFecha(LocalDate fecha);

    // 🔹 Buscar tutorías dentro de un rango de fechas
    List<TutoriaIndividual> findByFechaBetween(LocalDate inicio, LocalDate fin);

    // 🔹 Buscar tutorías por alumno (vía TutorTutorado)
    List<TutoriaIndividual> findByTutorTutorado_Alumno_Id(Long idAlumno);

    // 🔹 Buscar tutorías por maestro/tutor (vía TutorTutorado)
    List<TutoriaIndividual> findByTutorTutorado_Maestro_IdMaestro(Long idTutor);
    
    
	@Query(value = "SELECT a.id AS idAlumno, a.nombre_alumno AS nombreAlumno, COUNT(ti.id_tutort) AS cantidadTutoria "
			+ "FROM alumno a " + "JOIN tutor_tutorado tt ON a.id = tt.alumno_id "
			+ "JOIN tutoria_individual ti ON tt.id_tutoria = ti.id_tutort "
			+ "GROUP BY a.id, a.nombre_alumno", nativeQuery = true)
	List<Object[]> countTutoriaPorAlumnoNative();
	
	@Query(value = "SELECT a.id AS idAlumno, a.nombre_alumno AS nombreAlumno, "
			+ "COALESCE(COUNT(ti.id_tutort), 0) AS cantidadTutoria " + "FROM alumno a "
			+ "JOIN tutor_tutorado tt ON a.id = tt.alumno_id AND tt.maestro_id = :maestroId "
			+ "LEFT JOIN tutoria_individual ti ON tt.id_tutoria = ti.id_tutort "
			+ "GROUP BY a.id, a.nombre_alumno", nativeQuery = true)
	List<Object[]> countTutoriaPorAlumnoByMaestro(@Param("maestroId") Long maestroId);
}