package com.comite.academico.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.comite.academico.entity.ManualLineamientosRecomendacion;

public interface ManualLineamientosRecomendacionRepository extends JpaRepository<ManualLineamientosRecomendacion, Long> {
    List<ManualLineamientosRecomendacion> findByRecomendacion_Id(Long recomendacionId);
    List<ManualLineamientosRecomendacion> findByManualLineamiento_Id(Long manualLineamientoId);
}