package com.itch.tw.tutorias.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.itch.tw.tutorias.entity.Material;

@Repository
public interface MaterialRepository extends JpaRepository<Material, Long> {

}
