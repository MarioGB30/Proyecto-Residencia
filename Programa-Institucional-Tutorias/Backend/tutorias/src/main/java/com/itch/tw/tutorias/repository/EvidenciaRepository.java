package com.itch.tw.tutorias.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.dto.EvidenciaDto;
import com.itch.tw.tutorias.entity.Evidencia;

import feign.Param;

@Repository
public interface EvidenciaRepository extends JpaRepository<Evidencia, Long> {
	
	@Query("SELECT new com.itch.tw.tutorias.dto.EvidenciaDto(e.idEvidencia, e.descripcion) " +
	           "FROM Evidencia e WHERE e.idEvidencia NOT IN " +
	           "(SELECT ae.evidencia.idEvidencia FROM ActividadEvidencia ae WHERE ae.actividad.idActividad = :idActividad)")
	    List<EvidenciaDto> findEvidenciasNoAsignadasAActividad(@Param("idActividad") Long idActividad);

}
