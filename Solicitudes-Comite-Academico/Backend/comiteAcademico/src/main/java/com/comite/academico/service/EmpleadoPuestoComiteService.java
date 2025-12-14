package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.EmpleadoPuestoComiteDto;

public interface EmpleadoPuestoComiteService {
	EmpleadoPuestoComiteDto asignarPuestoAEmpleado(EmpleadoPuestoComiteDto dto);
    void eliminarAsignacion(Long id);
    List<EmpleadoPuestoComiteDto> obtenerPuestosPorEmpleado(Long idEmpleado);
    List<EmpleadoPuestoComiteDto> obtenerEmpleadosPorPuesto(Long idPuesto);
    void eliminarPuestoDeEmpleado(Long idEmpleado, Long idPuesto);
}
