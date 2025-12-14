package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.UsuarioDto;

public interface UsuarioService {
    UsuarioDto crearUsuario(UsuarioDto usuarioDto);
    UsuarioDto obtenerUsuarioPorId(Long id);
    UsuarioDto actualizarUsuario(Long id, UsuarioDto usuarioDto);
    void eliminarUsuario(Long id);
    List<UsuarioDto> listarUsuarios();
}
