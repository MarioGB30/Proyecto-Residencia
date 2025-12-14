package com.itch.tw.tutorias.repository;

import java.util.Collection;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.itch.tw.tutorias.dto.AlumnoInfoDto;
import com.itch.tw.tutorias.entity.Alumno;

import feign.Param;

public interface AlumnoRepository extends JpaRepository<Alumno, Long> {
	
	//List<Alumno> findByIdNotIn(List<Long> ids);
	
		// Método para encontrar alumnos que no están en la lista de IDs
	    @Query("SELECT a FROM Alumno a WHERE a.id NOT IN :ids")
	    List<Alumno> findByIdNotIn(@Param("ids") List<Long> ids);
	    
	    
	    //CONTEOS
	    @Query("SELECT COUNT(a) FROM Alumno a WHERE a.sexo = 'MASCULINO'")
	    long contarMasculinos();

	    @Query("SELECT COUNT(a) FROM Alumno a WHERE a.sexo = 'FEMENINO'")
	    long contarFemeninos();

	    @Query("SELECT COUNT(*) FROM Alumno")
	    long contarTotales();
	    
	    List<Alumno> findByNumeroControlIn(Collection<String> numeros);
	    
	    
	    @Query("""
	    	    SELECT new com.itch.tw.tutorias.dto.AlumnoInfoDto(
	    	        a.nombreAlumno,
	    	        a.apellidosAlumno,
	    	        a.numeroControl,
	    	        c.nombre,
	    	        s.periodo
	    	    )
	    	    FROM Alumno a
	    	    JOIN a.carrera c
	    	    JOIN TutorTutorado tt ON tt.alumno.id = a.id
	    	    JOIN tt.semestre s
	    	    WHERE s.activo = true
	    	    AND a.id = :idAlumno
	    	""")
	    	AlumnoInfoDto obtenerInfoAlumno(Long idAlumno);

}
