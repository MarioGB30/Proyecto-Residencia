package com.itch.tw.tutorias.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.itch.tw.tutorias.dto.EmpleadoPuestoDto;
import com.itch.tw.tutorias.entity.Empleado;

public interface EmpleadoRepository extends JpaRepository<Empleado, Long> {
	
	boolean existsByClaveEmpleado(String claveEmpleado);
	
	@Query("""
		    SELECT new com.itch.tw.tutorias.dto.EmpleadoPuestoDto(
		        e.nombreEmpleado,
		        p.nombre
		    )
		    FROM Empleado e
		    JOIN e.puesto p
		""")
		List<EmpleadoPuestoDto> obtenerEmpleadosConPuesto();
	
	@Query("""
		    SELECT e 
		    FROM Empleado e
		    JOIN e.puesto p
		    WHERE LOWER(p.nombre) LIKE LOWER('%departamento de desarrollo académico%')
		""")
		Empleado obtenerFirmanteDepartamentoDesarrollo();

	@Query("""
		    SELECT e FROM Empleado e
		    JOIN e.puesto p
		    WHERE LOWER(p.nombre) LIKE '%subdirector académico%'
		""")
		Empleado obtenerSubdirector();
	
	@Query("""
		    SELECT e FROM Empleado e
		    JOIN e.puesto p
		    WHERE LOWER(p.nombre) LIKE '%coordinador de tutoría%'
		""")
		Empleado obtenerCoordinadorTutorias();



}
