package com.comite.academico.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.comite.academico.entity.EmpleadoPuestoComite;

public interface EmpleadoPuestoComiteRepository extends JpaRepository<EmpleadoPuestoComite, Long> {
	/*
	List<EmpleadoPuestoComite> findByEmpleadoId(Long empleadoId);
    //List<EmpleadoPuestoComite> findByPuestoComiteId(Long puestoId);
	List<EmpleadoPuestoComite> findByPuestoComite_Id(Long id);
    Optional<EmpleadoPuestoComite> findByEmpleadoIdAndPuestoComiteId(Long empleadoId, Long puestoId);
    */
	
	List<EmpleadoPuestoComite> findByEmpleado_IdEmpleado(Long empleadoId);

    List<EmpleadoPuestoComite> findByPuestoComite_IdPuesto(Long puestoId);

    Optional<EmpleadoPuestoComite> findByEmpleado_IdEmpleadoAndPuestoComite_IdPuesto(Long empleadoId, Long puestoId);
}
