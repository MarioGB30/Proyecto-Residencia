package com.comite.academico.repository;

import java.util.Date;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.comite.academico.entity.Reunion;

public interface ReunionRepository extends JpaRepository<Reunion, Long> {
	Optional<Reunion> findByFecha(Date fecha);
    Optional<Reunion> findByLugar(String lugar);
    List<Reunion> findByFechaBetween(Date fechaInicio, Date fechaFin);
    List<Reunion> findByLugarContaining(String lugar);
    boolean existsByFecha(Date fecha);
    boolean existsByLugar(String lugar);
    long countByFechaBetween(Date fechaInicio, Date fechaFin);

}
