package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.AulaHorarioDto;

public interface AulaHorarioService {
	
	List<AulaHorarioDto> listarTodos();

    AulaHorarioDto buscarPorId(Long id);

    AulaHorarioDto crear(AulaHorarioDto dto);

    AulaHorarioDto actualizar(Long id, AulaHorarioDto dto);

    void eliminar(Long id);
    
    public List<AulaHorarioDto> listar();

}
