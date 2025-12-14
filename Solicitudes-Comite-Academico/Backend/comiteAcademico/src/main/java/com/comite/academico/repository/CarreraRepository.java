package com.comite.academico.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.comite.academico.entity.Carrera;

public interface CarreraRepository extends JpaRepository<Carrera, Long> {
    Carrera findByNombre(String nombre);
 // Método para obtener carrera con alumnos usando JOIN FETCH
    @Query("SELECT c FROM Carrera c LEFT JOIN FETCH c.alumnos WHERE c.idCarrera = :id")
    Optional<Carrera> findByIdWithAlumnos(@Param("id") Long id);
}
