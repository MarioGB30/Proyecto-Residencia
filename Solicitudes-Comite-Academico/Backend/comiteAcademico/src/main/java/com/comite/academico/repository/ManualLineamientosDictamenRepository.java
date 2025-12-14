package com.comite.academico.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.comite.academico.entity.ManualLineamientosDictamen;

public interface ManualLineamientosDictamenRepository extends JpaRepository<ManualLineamientosDictamen, Long> {
    
    // Encontrar todas las relaciones por dictamen
    List<ManualLineamientosDictamen> findByDictamen_Id(Long dictamenId);
    
    // Encontrar todas las relaciones por lineamiento
    List<ManualLineamientosDictamen> findByManualLineamiento_Id(Long manualLineamientoId);
    
    // Verificar si existe una relación específica
    boolean existsByDictamen_IdAndManualLineamiento_Id(Long dictamenId, Long manualLineamientoId);
    
    // Encontrar una relación específica
    Optional<ManualLineamientosDictamen> findByDictamen_IdAndManualLineamiento_Id(Long dictamenId, Long manualLineamientoId);
    
    // Contar lineamientos por dictamen
    @Query("SELECT COUNT(mld) FROM ManualLineamientosDictamen mld WHERE mld.dictamen.id = :dictamenId")
    Long countByDictamenId(@Param("dictamenId") Long dictamenId);
}
