package com.comite.academico.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.comite.academico.entity.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
	Usuario findByCorreo(String correo);
}
