package com.itch.tw.tutorias.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.compositeKey.ActividadResponsableId;
import com.itch.tw.tutorias.entity.ActividadResponsable;

import feign.Param;

@Repository
public interface ActividadResponsableRepository extends JpaRepository<ActividadResponsable, ActividadResponsableId> {
	
	// Método para encontrar todas las relaciones por ID de actividad
    @Query("SELECT ar FROM ActividadResponsable ar WHERE ar.actividad.idActividad = :idActividad")
    List<ActividadResponsable> findByActividadId(@Param("idActividad") Long idActividad);
    
    // O alternativamente, usando el método derivado de Spring Data JPA
    List<ActividadResponsable> findByActividad_IdActividad(Long idActividad);

}
