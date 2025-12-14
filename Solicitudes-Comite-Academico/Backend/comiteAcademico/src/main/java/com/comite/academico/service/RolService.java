package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.RolDto;

public interface RolService {
	
	RolDto crearRol(RolDto rolDto);
    RolDto obtenerRolPorId(Long id);
    RolDto actualizarRol(Long id, RolDto rolDto);
    void eliminarRol(Long id);
    List<RolDto> listarRoles();
    RolDto buscarPorNombre(String nombre);
}
