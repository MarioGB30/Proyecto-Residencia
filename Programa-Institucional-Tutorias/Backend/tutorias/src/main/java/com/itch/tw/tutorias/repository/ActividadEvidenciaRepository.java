package com.itch.tw.tutorias.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.compositeKey.ActividadEvidenciaId;
import com.itch.tw.tutorias.entity.ActividadEvidencia;

@Repository
public interface ActividadEvidenciaRepository extends JpaRepository<ActividadEvidencia, ActividadEvidenciaId> {

}
