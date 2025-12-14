package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.LibroDto;

public interface LibroService {
	LibroDto crearLibro(LibroDto dto);

	LibroDto actualizarLibro(Long id, LibroDto dto);

	void eliminarLibro(Long id);

	List<LibroDto> obtenerTodosLosLibros();

	LibroDto obtenerLibroPorId(Long id);

	LibroDto obtenerLibroPorAnio(String anio);

	LibroDto obtenerLibroPorNombre(String nombreLibro);

	List<LibroDto> buscarLibrosPorNombre(String nombre);

	List<LibroDto> buscarLibrosPorAnio(String anio);

	long contarLibrosPorAnio(String anio);
	
}
