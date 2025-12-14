package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.EmpleadoDto;
import com.itch.tw.tutorias.dto.EmpleadoPuestoDto;

public interface EmpleadoService {
	
	EmpleadoDto crearEmpleado(EmpleadoDto dto);

    EmpleadoDto obtenerEmpleado(Long id);

    List<EmpleadoDto> listarEmpleados();

    EmpleadoDto actualizarEmpleado(Long id, EmpleadoDto dto);

    void eliminarEmpleado(Long id);
    
    public List<EmpleadoPuestoDto> obtenerEmpleadosConPuesto();

}
