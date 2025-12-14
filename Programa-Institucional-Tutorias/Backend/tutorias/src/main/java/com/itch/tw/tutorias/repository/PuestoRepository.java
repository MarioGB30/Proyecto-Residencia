package com.itch.tw.tutorias.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.itch.tw.tutorias.entity.Puesto;

public interface PuestoRepository extends JpaRepository<Puesto, Long> {
	
	boolean existsByNombre(String nombre);

}
