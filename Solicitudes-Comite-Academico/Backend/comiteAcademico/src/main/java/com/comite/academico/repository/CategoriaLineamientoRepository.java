package com.comite.academico.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.comite.academico.entity.CategoriaLineamiento;

public interface CategoriaLineamientoRepository extends JpaRepository<CategoriaLineamiento, Long> {
	/*
	Optional<CategoriaLineamiento> findByNumCapitulo(float numCapitulo);
    Optional<CategoriaLineamiento> findByNombreCapitulo(String nombreCapitulo);
    List<CategoriaLineamiento> findByNombreCapituloContaining(String nombre);
    boolean existsByNumCapitulo(float numCapitulo);
    boolean existsByNombreCapitulo(String nombreCapitulo);
    */
	Optional<CategoriaLineamiento> findByNumCapitulo(String numCapitulo); // Cambiado de float a String
    Optional<CategoriaLineamiento> findByNombreCapitulo(String nombreCapitulo);
    List<CategoriaLineamiento> findByNombreCapituloContaining(String nombre);
    boolean existsByNumCapitulo(String numCapitulo); // Cambiado de float a String
    boolean existsByNombreCapitulo(String nombreCapitulo);

}
