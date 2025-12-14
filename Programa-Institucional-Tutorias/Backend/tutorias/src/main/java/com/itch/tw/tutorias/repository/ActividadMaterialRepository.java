package com.itch.tw.tutorias.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.ActividadMaterial;
import com.itch.tw.tutorias.entity.Material;

@Repository
public interface ActividadMaterialRepository extends JpaRepository<ActividadMaterial, Long> {

	//List<ActividadMaterial> findByActividadId(Long actividadId);
	List<ActividadMaterial> findByActividad_IdActividad(Long idActividad);

    //List<ActividadMaterial> findByMaterialId(Long materialId);
	List<ActividadMaterial> findByMaterial_IdMaterial(Long idMaterial);
	
	List<ActividadMaterial> findByActividad(Actividad actividad);
	Optional<ActividadMaterial> findByActividadAndMaterial(Actividad actividad, Material material);
}
