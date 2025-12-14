package com.comite.academico.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.comite.academico.entity.Libro;

public interface LibroRepository extends JpaRepository<Libro, Long> {
	Optional<Libro> findByAnio(String anio);
    Optional<Libro> findByNombreLibro(String nombreLibro);
    List<Libro> findByNombreLibroContaining(String nombre);
    List<Libro> findByAnioContaining(String anio);
    boolean existsByAnio(String anio);
    boolean existsByNombreLibro(String nombreLibro);
    long countByAnio(String anio);

}
