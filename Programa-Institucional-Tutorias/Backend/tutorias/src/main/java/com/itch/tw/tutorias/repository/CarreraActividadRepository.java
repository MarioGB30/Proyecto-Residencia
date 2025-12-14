package com.itch.tw.tutorias.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.itch.tw.tutorias.entity.CarreraActividad;

public interface CarreraActividadRepository extends JpaRepository<CarreraActividad, Long> {

    List<CarreraActividad> findByCarrera_IdCarrera(Long idCarrera);
    List<CarreraActividad> findByActividad_IdActividad(Long idActividad);
    
    void deleteByActividad_IdActividad(Long idActividad);

}
