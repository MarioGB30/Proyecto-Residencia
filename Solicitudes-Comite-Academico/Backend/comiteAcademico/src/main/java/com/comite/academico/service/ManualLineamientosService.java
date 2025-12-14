package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.ManualLineamientosDto;

public interface ManualLineamientosService {
	
	ManualLineamientosDto crearManual(ManualLineamientosDto dto);
    ManualLineamientosDto actualizarManual(Long id, ManualLineamientosDto dto);
    void eliminarManual(Long id);
    List<ManualLineamientosDto> obtenerTodosLosManuales();
    ManualLineamientosDto obtenerManualPorId(Long id);
    List<ManualLineamientosDto> obtenerManualesPorSubCapitulo(String subCapitulo);
    List<ManualLineamientosDto> obtenerManualesPorCategoria(Long categoriaId);

}
