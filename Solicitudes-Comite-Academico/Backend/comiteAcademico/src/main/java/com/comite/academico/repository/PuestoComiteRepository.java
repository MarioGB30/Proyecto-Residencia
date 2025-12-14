package com.comite.academico.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.comite.academico.entity.PuestoComite;

public interface PuestoComiteRepository extends JpaRepository<PuestoComite, Long> {
	PuestoComite findByNombre(String nombre);
}
