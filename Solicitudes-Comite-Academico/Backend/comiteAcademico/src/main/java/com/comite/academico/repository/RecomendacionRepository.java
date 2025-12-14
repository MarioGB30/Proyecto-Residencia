package com.comite.academico.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.comite.academico.entity.Recomendacion;

public interface RecomendacionRepository extends JpaRepository<Recomendacion, Long> {

	Optional<Recomendacion> findByFolio(String folio);

	Optional<Recomendacion> findByNumeroRecomendacion(int numeroRecomendacion);

	List<Recomendacion> findBySolicitud_Id(Long solicitudId);

	List<Recomendacion> findByPresidenteComite_IdEmpleado(Long presidenteId);

	List<Recomendacion> findByReunion_Id(Long reunionId);

	List<Recomendacion> findBySeRecomienda(boolean seRecomienda);

	boolean existsByFolio(String folio);

	boolean existsByNumeroRecomendacion(int numeroRecomendacion);

	@Query("SELECT r FROM Recomendacion r WHERE r.solicitud.alumno.idAlumno = :alumnoId")
	List<Recomendacion> findByAlumnoId(@Param("alumnoId") Long alumnoId);

	@Query("SELECT r FROM Recomendacion r WHERE r.solicitud.alumno.numeroControl = :numeroControl")
	List<Recomendacion> findByAlumnoNumeroControl(@Param("numeroControl") String numeroControl);

	@Query("SELECT r FROM Recomendacion r WHERE r.solicitud.alumno.carrera.id = :carreraId")
	List<Recomendacion> findByCarreraId(@Param("carreraId") Long carreraId);
	
	@Query("SELECT MAX(r.numeroRecomendacion) FROM Recomendacion r")
	Integer findMaxNumeroRecomendacion();


}
