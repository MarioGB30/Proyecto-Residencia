package com.itch.tw.tutorias.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.entity.AulaHorario;

@Repository
public interface AulaHorarioRepository extends JpaRepository<AulaHorario, Long> {
	
	@Query("select ah from AulaHorario ah left join fetch ah.maestros")
    List<AulaHorario> findAllWithMaestros();

}
