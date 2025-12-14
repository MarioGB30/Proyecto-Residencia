package com.comite.academico.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.comite.academico.entity.Solicitud;

public interface SolicitudRepository extends JpaRepository<Solicitud, Long> {
	
	Optional<Solicitud> findByFolio(String folio);
    List<Solicitud> findByAlumno_IdAlumno(Long alumnoId);
    List<Solicitud> findByEstadoSol(String estadoSol);
    List<Solicitud> findByAsuntoContaining(String asunto);
    boolean existsByFolio(String folio);
    long countByEstadoSol(String estadoSol);
    
 // Nuevo método para verificar si una solicitud tiene recomendación
    @Query("SELECT CASE WHEN COUNT(r) > 0 THEN true ELSE false END " +
           "FROM Recomendacion r WHERE r.solicitud.id = :solicitudId")
    boolean existsRecomendacionBySolicitudId(@Param("solicitudId") Long solicitudId);


    @Query("""
    	    SELECT CASE WHEN COUNT(d) > 0 THEN true ELSE false END
    	    FROM Dictamen d
    	    JOIN d.recomendacion r
    	    WHERE r.solicitud.id = :solicitudId
    	""")
    	boolean existsDictamenBySolicitudId(@Param("solicitudId") Long solicitudId);


}
