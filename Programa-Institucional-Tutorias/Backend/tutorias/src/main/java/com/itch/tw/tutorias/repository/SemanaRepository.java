package com.itch.tw.tutorias.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.entity.Semana;

@Repository
public interface SemanaRepository extends JpaRepository<Semana, Long> {

}
