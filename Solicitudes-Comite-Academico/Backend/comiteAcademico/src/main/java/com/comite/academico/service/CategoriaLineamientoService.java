package com.comite.academico.service;

import java.util.List;

import com.comite.academico.dto.CategoriaLineamientoDto;
import com.comite.academico.dto.ManualLineamientosDto;
import com.comite.academico.entity.CategoriaLineamiento;

public interface CategoriaLineamientoService {
	/*
	CategoriaLineamientoDto crearCategoria(CategoriaLineamientoDto dto);
    CategoriaLineamientoDto actualizarCategoria(Long id, CategoriaLineamientoDto dto);
    void eliminarCategoria(Long id);
    List<CategoriaLineamientoDto> obtenerTodasLasCategorias();
    CategoriaLineamientoDto obtenerCategoriaPorId(Long id);
    CategoriaLineamientoDto obtenerCategoriaPorNumeroCapitulo(float numCapitulo);
    CategoriaLineamientoDto obtenerCategoriaPorNombre(String nombreCapitulo);
    List<CategoriaLineamientoDto> buscarCategoriasPorNombre(String nombre);
    */
	CategoriaLineamientoDto crearCategoria(CategoriaLineamientoDto dto);
    CategoriaLineamientoDto actualizarCategoria(Long id, CategoriaLineamientoDto dto);
    void eliminarCategoria(Long id);
    List<CategoriaLineamientoDto> obtenerTodasLasCategorias();
    CategoriaLineamientoDto obtenerCategoriaPorId(Long id);
    CategoriaLineamientoDto obtenerCategoriaPorNumeroCapitulo(String numCapitulo); // Cambiado de float a String
    CategoriaLineamientoDto obtenerCategoriaPorNombre(String nombreCapitulo);
    List<CategoriaLineamientoDto> buscarCategoriasPorNombre(String nombre);
    
 // 🔹 Nuevo método para devolver entidad con sus lineamientos
    CategoriaLineamiento obtenerCategoriaEntity(Long id);
    
    List<ManualLineamientosDto> obtenerLineamientosPorCategoria(Long categoriaId);
    
    

}
