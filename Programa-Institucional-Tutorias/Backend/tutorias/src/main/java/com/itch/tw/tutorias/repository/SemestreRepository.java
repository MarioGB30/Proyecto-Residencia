package com.itch.tw.tutorias.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.entity.Semestre;

@Repository
public interface SemestreRepository extends JpaRepository<Semestre, Long> {
	
	// Busca el registro donde activo = true
    Optional<Semestre> findByActivoTrue();

}
