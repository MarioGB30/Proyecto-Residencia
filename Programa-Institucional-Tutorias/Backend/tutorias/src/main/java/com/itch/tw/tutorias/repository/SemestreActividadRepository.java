package com.itch.tw.tutorias.repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.itch.tw.tutorias.entity.SemestreActividad;

public interface SemestreActividadRepository extends JpaRepository<SemestreActividad, Long> {

    // Buscar actividades por atributos del semestre
    List<SemestreActividad> findBySemestre_IdSemestre(Long idSemestre);
    List<SemestreActividad> findBySemestre_NumeroSemestre(int numeroSemestre);
    List<SemestreActividad> findBySemestre_PeriodoContainingIgnoreCase(String periodo);

    @Query("SELECT sa FROM SemestreActividad sa WHERE sa.semestre.fechaInicio >= :inicio AND sa.semestre.fechaFin <= :fin")
    List<SemestreActividad> findBySemestreBetweenFechas(LocalDate inicio, LocalDate fin);

    // Desde Actividad hacia Semestre
    List<SemestreActividad> findByActividad_IdActividad(Long idActividad);
    
    void deleteByActividad_IdActividad(Long idActividad);
    
    Optional<SemestreActividad> findBySemestre_IdSemestreAndActividad_IdActividad(Long idSemestre, Long idActividad);

}