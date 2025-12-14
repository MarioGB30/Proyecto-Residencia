package com.comite.academico.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.comite.academico.entity.Rol;

public interface RolRepository extends JpaRepository<Rol, Long> {
	Rol findByNombre(String nombre);

}
