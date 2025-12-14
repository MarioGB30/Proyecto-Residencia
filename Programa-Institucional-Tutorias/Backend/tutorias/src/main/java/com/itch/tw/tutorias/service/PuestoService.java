package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.PuestoDto;

public interface PuestoService {
	
	PuestoDto crearPuesto(PuestoDto dto);

    PuestoDto obtenerPuesto(Long id);

    List<PuestoDto> listarPuestos();

    PuestoDto actualizarPuesto(Long id, PuestoDto dto);

    void eliminarPuesto(Long id);

}
