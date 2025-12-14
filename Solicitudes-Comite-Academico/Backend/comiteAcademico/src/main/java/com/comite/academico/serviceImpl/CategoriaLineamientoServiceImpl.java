package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.comite.academico.dto.CategoriaLineamientoDto;
import com.comite.academico.dto.ManualLineamientosDto;
import com.comite.academico.entity.CategoriaLineamiento;
import com.comite.academico.exception.ResourceNotFoundException;
import com.comite.academico.mapper.CategoriaLineamientoMapper;
import com.comite.academico.mapper.ManualLineamientosMapper;
import com.comite.academico.repository.CategoriaLineamientoRepository;
import com.comite.academico.service.CategoriaLineamientoService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CategoriaLineamientoServiceImpl implements CategoriaLineamientoService {

    private final CategoriaLineamientoRepository categoriaRepository;

    @Override
    public CategoriaLineamientoDto crearCategoria(CategoriaLineamientoDto dto) {
        // Validar que el número de capítulo no exista
        if (categoriaRepository.existsByNumCapitulo(dto.getNumCapitulo())) {
            throw new IllegalArgumentException("Ya existe una categoría con el número de capítulo: " + dto.getNumCapitulo());
        }

        // Validar que el nombre de capítulo no exista
        if (categoriaRepository.existsByNombreCapitulo(dto.getNombreCapitulo())) {
            throw new IllegalArgumentException("Ya existe una categoría con el nombre: " + dto.getNombreCapitulo());
        }

        CategoriaLineamiento categoria = CategoriaLineamientoMapper.toEntity(dto);
        return CategoriaLineamientoMapper.toDto(categoriaRepository.save(categoria));
    }

    @Override
    public CategoriaLineamientoDto actualizarCategoria(Long id, CategoriaLineamientoDto dto) {
        CategoriaLineamiento categoriaExistente = categoriaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con ID: " + id));

        // Validar que el nuevo número de capítulo no exista (si se está cambiando)
        if (categoriaExistente.getNumCapitulo() != dto.getNumCapitulo() &&
            categoriaRepository.existsByNumCapitulo(dto.getNumCapitulo())) {
            throw new IllegalArgumentException("Ya existe una categoría con el número de capítulo: " + dto.getNumCapitulo());
        }

        // Validar que el nuevo nombre de capítulo no exista (si se está cambiando)
        if (!categoriaExistente.getNombreCapitulo().equals(dto.getNombreCapitulo()) &&
            categoriaRepository.existsByNombreCapitulo(dto.getNombreCapitulo())) {
            throw new IllegalArgumentException("Ya existe una categoría con el nombre: " + dto.getNombreCapitulo());
        }

        categoriaExistente.setNumCapitulo(dto.getNumCapitulo());
        categoriaExistente.setNombreCapitulo(dto.getNombreCapitulo());

        return CategoriaLineamientoMapper.toDto(categoriaRepository.save(categoriaExistente));
    }

    @Transactional
    @Override
    public void eliminarCategoria(Long id) {
        CategoriaLineamiento categoria = categoriaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con ID: " + id));
        
        // Verificar si tiene lineamientos asociados
        if (!categoria.getLineamientos().isEmpty()) {
            throw new IllegalStateException("No se puede eliminar la categoría porque tiene lineamientos asociados");
        }
        
        categoriaRepository.delete(categoria);
    }

    @Override
    public List<CategoriaLineamientoDto> obtenerTodasLasCategorias() {
        return categoriaRepository.findAll()
                .stream()
                .map(CategoriaLineamientoMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public CategoriaLineamientoDto obtenerCategoriaPorId(Long id) {
        return categoriaRepository.findById(id)
                .map(CategoriaLineamientoMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con ID: " + id));
    }

    @Override
    public CategoriaLineamientoDto obtenerCategoriaPorNumeroCapitulo(String numCapitulo) {
        return categoriaRepository.findByNumCapitulo(numCapitulo)
                .map(CategoriaLineamientoMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con número de capítulo: " + numCapitulo));
    }

    @Override
    public CategoriaLineamientoDto obtenerCategoriaPorNombre(String nombreCapitulo) {
        return categoriaRepository.findByNombreCapitulo(nombreCapitulo)
                .map(CategoriaLineamientoMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con nombre: " + nombreCapitulo));
    }

    @Override
    public List<CategoriaLineamientoDto> buscarCategoriasPorNombre(String nombre) {
        return categoriaRepository.findByNombreCapituloContaining(nombre)
                .stream()
                .map(CategoriaLineamientoMapper::toDto)
                .collect(Collectors.toList());
    }
    
    @Override
    public CategoriaLineamiento obtenerCategoriaEntity(Long id) {
        return categoriaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada con ID: " + id));
    }
    
    
    @Override
    @Transactional
    public List<ManualLineamientosDto> obtenerLineamientosPorCategoria(Long categoriaId) {
        CategoriaLineamiento categoria = categoriaRepository.findById(categoriaId)
                .orElseThrow(() -> new ResourceNotFoundException(
                    "Categoría no encontrada con ID: " + categoriaId));

        return categoria.getLineamientos()
                .stream()
                .map(ManualLineamientosMapper::toDto)
                .collect(Collectors.toList());
    }

}
