package com.itch.tw.tutorias.repository;


import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.entity.Maestro;

import feign.Param;


@Repository
public interface MaestroRepository extends JpaRepository<Maestro, Long > {
	
	Optional<Maestro> findByClaveMaestro(String claveMaestro);
	void deleteMaestroByClaveMaestro(String claveMaestro);


	@Query("SELECT m FROM Maestro m WHERE m.idMaestro IN :ids")
	List<Maestro> findAllById(@Param("ids") List<Long> ids);
	
	@Query("SELECT COUNT(m) FROM Maestro m WHERE m.sexo='MASCULINO'")
	long contarMasculinos();
	
	@Query("SELECT COUNT(m) FROM Maestro m WHERE m.sexo='FEMENINO'")
	long contarFemeninos();
	
	@Query("SELECT COUNT(m) FROM Maestro m WHERE m.esTutor=true")
	long contarTutores();
	
	
	@Query("SELECT COUNT(*) FROM Maestro")
	long contarTotales();
	
	// Agregar esta línea en MaestroRepository
	Optional<Maestro> findByUserId(Long userId);
}
