package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.PuestoComiteDto;

public interface PuestoComiteService {

	PuestoComiteDto crearPuesto(PuestoComiteDto dto);
    PuestoComiteDto obtenerPuestoPorId(Long id);
    PuestoComiteDto actualizarPuesto(Long id, PuestoComiteDto dto);
    void eliminarPuesto(Long id);
    List<PuestoComiteDto> listarPuestos();
    PuestoComiteDto buscarPorNombre(String nombre);
}
