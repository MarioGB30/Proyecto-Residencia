package com.itch.tw.tutorias.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.itch.tw.tutorias.entity.Role;

public interface RoleRepository extends JpaRepository<Role, Long> {
    Optional<Role> findByName(String name);
}
