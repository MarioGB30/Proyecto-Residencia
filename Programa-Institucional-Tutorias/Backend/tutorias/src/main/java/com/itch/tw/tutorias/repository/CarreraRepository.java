package com.itch.tw.tutorias.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.itch.tw.tutorias.entity.Carrera;

public interface CarreraRepository extends JpaRepository<Carrera, Long> {
	boolean existsByNombre(String nombre);

	Carrera findByNombre(String nombre);

	// Método para obtener carrera con alumnos usando JOIN FETCH
	@Query("SELECT c FROM Carrera c LEFT JOIN FETCH c.alumnos WHERE c.idCarrera = :id")
	Optional<Carrera> findByIdWithAlumnos(@Param("id") Long id);
}
