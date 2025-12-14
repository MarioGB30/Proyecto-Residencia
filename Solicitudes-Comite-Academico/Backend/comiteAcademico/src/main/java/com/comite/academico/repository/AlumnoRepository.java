package com.comite.academico.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.comite.academico.entity.Alumno;

public interface AlumnoRepository extends JpaRepository<Alumno, Long> {
	
	
    Alumno findByNumeroControl(String numeroControl);

}
