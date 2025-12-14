package com.comite.academico.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.comite.academico.entity.Foja;

public interface FojaRepository extends JpaRepository<Foja, Long> {
	
	Optional<Foja> findByNumeroFoja(String numeroFoja);
    Optional<Foja> findByMes(String mes);
    List<Foja> findByReunion_Id(Long reunionId);
    List<Foja> findByEsExtratemporal(boolean esExtratemporal);
    List<Foja> findByMesContaining(String mes);
    boolean existsByNumeroFoja(String numeroFoja);
    boolean existsByMes(String mes);
    long countByEsExtratemporal(boolean esExtratemporal);
    
    @Query("SELECT f FROM Foja f JOIN FETCH f.reunion JOIN FETCH f.libro")
    List<Foja> findAllWithRelations();
}
