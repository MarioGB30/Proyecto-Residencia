package com.itch.tw.tutorias.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.entity.ListaAsistencia;

@Repository
public interface ListaAsistenciaRepository extends JpaRepository<ListaAsistencia, Long> {
    
    List<ListaAsistencia> findByTutor_IdMaestro(Long tutorId);

    //List<ListaAsistencia> findByActividad_IdActividad(Long actividadId);
    List<ListaAsistencia> findBySemestreActividad_Actividad_IdActividad(Long idActividad);
    
    List<ListaAsistencia> findByFecha(LocalDate fecha); // 🔹 Nuevo método
}
