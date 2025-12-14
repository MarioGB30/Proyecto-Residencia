package com.itch.tw.tutorias.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import com.itch.tw.tutorias.entity.TutorTutorado;

import feign.Param;

public interface TutorTutoradoRepository extends JpaRepository<TutorTutorado, Long> {
	
	// Obtener todos los alumnos asociados a un maestro
    @Query("SELECT t.alumno FROM TutorTutorado t WHERE t.maestro.id = :maestroId")
    List<Object> findAlumnosByMaestroIdMaestro(@Param("maestroId") Long maestroId);

    // Obtener todas las tutorías por alumno
    @Query("SELECT t FROM TutorTutorado t WHERE t.alumno.id = :alumnoId")
    List<TutorTutorado> findTutoriasByAlumnoId(@Param("alumnoId") Long alumnoId);

    // Verificar si ya existe una tutoría entre un maestro y un alumno
    //boolean existsByMaestro_IdAndAlumno_Id(Long maestroId, Long alumnoId);
    boolean existsByMaestro_IdMaestroAndAlumno_Id(Long idMaestro, Long idAlumno);


    // Obtener alumnos que ya tienen tutor
    @Query("SELECT DISTINCT t.alumno.id FROM TutorTutorado t")
    List<Long> findAlumnosConTutor();

    // Buscar por maestro//////////////////////////////////////
    List<TutorTutorado> findByMaestro_IdMaestro(Long maestroId);

    // Buscar una relación específica
    Optional<TutorTutorado> findByMaestro_IdMaestroAndAlumno_Id(Long maestroId, Long alumnoId);
    
    
    
    
    
    // Buscar relaciones tutor-tutorado por alumno id (puede haber varias si hubo cambios de tutor)
    List<TutorTutorado> findByAlumno_Id(Long alumnoId);

    // Actualizar estado por alumno id (actualiza todas las relaciones encontradas)
    @Modifying
    @Query("UPDATE TutorTutorado tt SET tt.estado = :estado WHERE tt.alumno.id = :alumnoId")
    int updateEstadoByAlumnoId(@Param("alumnoId") Long alumnoId, @Param("estado") String estado);


}
