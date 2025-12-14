package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.SemestreDto;

public interface SemestreService {

	List<SemestreDto> listarSemestres();

	SemestreDto buscarPorId(Long id);

	SemestreDto guardar(SemestreDto semestreDto);

	SemestreDto actualizar(Long id, SemestreDto semestreDto);

	void eliminar(Long id);
	
	SemestreDto actualizarActivo(Long id, boolean activo);

}
