package com.comite.academico.repository;

import java.util.Date;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.comite.academico.entity.Dictamen;

public interface DictamenRepository extends JpaRepository<Dictamen, Long>{
	
	Optional<Dictamen> findByFolio(String folio);
    //List<Dictamen> findByDirector_a_IdEmpleado(Long directorId);
    //List<Dictamen> findByDirector_a_Id(Long id);
	List<Dictamen> findByDirectorA_IdEmpleado(Long id);

    List<Dictamen> findByRecomendacion_Id(Long recomendacionId);
    List<Dictamen> findByDesicionFinal(String desicionFinal);
    List<Dictamen> findByFechaDictamenBetween(Date fechaInicio, Date fechaFin);
    boolean existsByFolio(String folio);
    
    @Query("SELECT d FROM Dictamen d WHERE d.recomendacion.solicitud.alumno.idAlumno = :alumnoId")
    List<Dictamen> findByAlumnoId(@Param("alumnoId") Long alumnoId);
    
    @Query("SELECT d FROM Dictamen d WHERE d.recomendacion.solicitud.alumno.numeroControl = :numeroControl")
    List<Dictamen> findByAlumnoNumeroControl(@Param("numeroControl") String numeroControl);
    
    @Query("SELECT d FROM Dictamen d WHERE d.recomendacion.solicitud.alumno.carrera.id = :carreraId")
    List<Dictamen> findByCarreraId(@Param("carreraId") Long carreraId);
    
    @Query("SELECT COUNT(d) FROM Dictamen d WHERE d.desicionFinal = :desicionFinal")
    long countByDesicionFinal(@Param("desicionFinal") String desicionFinal);

}
