package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.EmpleadoDto;
import com.comite.academico.dto.EmpleadoListadoDto;

public interface EmpleadoService {

    EmpleadoDto crearEmpleado(EmpleadoDto empleadoDto);
    EmpleadoDto obtenerEmpleadoPorId(Long id);
    EmpleadoDto actualizarEmpleado(Long id, EmpleadoDto empleadoDto);
    void eliminarEmpleado(Long id);
    List<EmpleadoDto> listarEmpleados();

    EmpleadoDto buscarPorClaveEmpleado(String claveEmpleado);
    
    List<EmpleadoListadoDto> listarEmpleadosListado();
    EmpleadoListadoDto obtenerEmpleadoListadoPorId(Long id);
    //listarEmpleadosListado()
    //obtenerEmpleadoListadoPorId(id)

}
