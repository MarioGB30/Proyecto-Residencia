package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.comite.academico.dto.ManualLineamientosDto;
import com.comite.academico.entity.CategoriaLineamiento;
import com.comite.academico.entity.ManualLineamientos;
import com.comite.academico.exception.ResourceNotFoundException;
import com.comite.academico.mapper.ManualLineamientosMapper;
import com.comite.academico.repository.CategoriaLineamientoRepository;
import com.comite.academico.repository.ManualLineamientosRepository;
import com.comite.academico.service.ManualLineamientosService;

import org.springframework.transaction.annotation.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ManualLineamientosServiceImpl implements ManualLineamientosService {

    private final ManualLineamientosRepository manualRepository;
    private final CategoriaLineamientoRepository categoriaRepository;

    @Override
    @Transactional
    public ManualLineamientosDto crearManual(ManualLineamientosDto dto) {
        if (manualRepository.existsBySubCapituloAndDescripcion(dto.getSubCapitulo(), dto.getDescripcion())) {
            throw new IllegalArgumentException("Ya existe un manual con el mismo subcapítulo y descripción");
        }

        // Cargar la categoría desde la base de datos
        CategoriaLineamiento categoria = null;
        if (dto.getCategoriaLineamiento() != null && dto.getCategoriaLineamiento().getId() != null) {
            categoria = categoriaRepository.findById(dto.getCategoriaLineamiento().getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Categoría no encont rada"));
        }

        ManualLineamientos manual = new ManualLineamientos();
        manual.setSubCapitulo(dto.getSubCapitulo());
        manual.setDescripcion(dto.getDescripcion());
        manual.setCategoriaLineamiento(categoria); // ← OJO: setCatgeoriaLineamiento() (con 'e')

        return ManualLineamientosMapper.toDto(manualRepository.save(manual));
    }

    @Override
    @Transactional
    public ManualLineamientosDto actualizarManual(Long id, ManualLineamientosDto dto) {
        ManualLineamientos manualExistente = manualRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Manual no encontrado con ID: " + id));

        // Validar que el nuevo subcapítulo y descripción no existan (si se están cambiando)
        if (!manualExistente.getSubCapitulo().equals(dto.getSubCapitulo()) || 
            !manualExistente.getDescripcion().equals(dto.getDescripcion())) {
            if (manualRepository.existsBySubCapituloAndDescripcion(dto.getSubCapitulo(), dto.getDescripcion())) {
                throw new IllegalArgumentException("Ya existe un manual con el mismo subcapítulo y descripción");
            }
        }

        // Cargar la categoría si se está cambiando
        if (dto.getCategoriaLineamiento() != null && dto.getCategoriaLineamiento().getId() != null) {
            CategoriaLineamiento categoria = categoriaRepository.findById(dto.getCategoriaLineamiento().getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Categoría no encontrada"));
            manualExistente.setCategoriaLineamiento(categoria); // ← OJO: setCatgeoriaLineamiento() (con 'e')
        }

        manualExistente.setSubCapitulo(dto.getSubCapitulo());
        manualExistente.setDescripcion(dto.getDescripcion());

        return ManualLineamientosMapper.toDto(manualRepository.save(manualExistente));
    }

    @Transactional
    @Override
    public void eliminarManual(Long id) {
        if (!manualRepository.existsById(id)) {
            throw new ResourceNotFoundException("Manual no encontrado con ID: " + id);
        }
        manualRepository.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ManualLineamientosDto> obtenerTodosLosManuales() {
        return manualRepository.findAll()
                .stream()
                .map(ManualLineamientosMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ManualLineamientosDto obtenerManualPorId(Long id) {
        return manualRepository.findById(id)
                .map(ManualLineamientosMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Manual no encontrado con ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<ManualLineamientosDto> obtenerManualesPorSubCapitulo(String subCapitulo) {
        return manualRepository.findBySubCapitulo(subCapitulo)
                .stream()
                .map(ManualLineamientosMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<ManualLineamientosDto> obtenerManualesPorCategoria(Long categoriaId) {
        return manualRepository.findByCategoriaLineamiento_Id(categoriaId) // ← OJO: findByCatgeoriaLineamiento_Id (con 'e')
                .stream()
                .map(ManualLineamientosMapper::toDto)
                .collect(Collectors.toList());
    }
}




/*
@Service
@RequiredArgsConstructor
public class ManualLineamientosServiceImpl implements ManualLineamientosService {

    private final ManualLineamientosRepository manualRepository;

    @Override
    public ManualLineamientosDto crearManual(ManualLineamientosDto dto) {
        // Validar que no exista un manual con el mismo subcapítulo y descripción
        if (manualRepository.existsBySubCapituloAndDescripcion(dto.getSubCapitulo(), dto.getDescripcion())) {
            throw new IllegalArgumentException("Ya existe un manual con el mismo subcapítulo y descripción");
        }

        ManualLineamientos manual = ManualLineamientosMapper.toEntity(dto);
        return ManualLineamientosMapper.toDto(manualRepository.save(manual));
    }

    @Override
    public ManualLineamientosDto actualizarManual(Long id, ManualLineamientosDto dto) {
        ManualLineamientos manualExistente = manualRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Manual no encontrado con ID: " + id));

        // Validar que el nuevo subcapítulo y descripción no existan (si se están cambiando)
        if (!manualExistente.getSubCapitulo().equals(dto.getSubCapitulo()) || 
            !manualExistente.getDescripcion().equals(dto.getDescripcion())) {
            if (manualRepository.existsBySubCapituloAndDescripcion(dto.getSubCapitulo(), dto.getDescripcion())) {
                throw new IllegalArgumentException("Ya existe un manual con el mismo subcapítulo y descripción");
            }
        }

        manualExistente.setSubCapitulo(dto.getSubCapitulo());
        manualExistente.setDescripcion(dto.getDescripcion());
        manualExistente.setCategoriaLineamiento(dto.getCategoriaLineamiento());

        return ManualLineamientosMapper.toDto(manualRepository.save(manualExistente));
    }

    @Transactional
    @Override
    public void eliminarManual(Long id) {
        if (!manualRepository.existsById(id)) {
            throw new ResourceNotFoundException("Manual no encontrado con ID: " + id);
        }
        manualRepository.deleteById(id);
    }


    @Transactional
    @Override
    public List<ManualLineamientosDto> obtenerTodosLosManuales() {
        return manualRepository.findAll()
                .stream()
                .map(ManualLineamientosMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public ManualLineamientosDto obtenerManualPorId(Long id) {
        return manualRepository.findById(id)
                .map(ManualLineamientosMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Manual no encontrado con ID: " + id));
    }

    @Override
    public List<ManualLineamientosDto> obtenerManualesPorSubCapitulo(String subCapitulo) {
        return manualRepository.findBySubCapitulo(subCapitulo)
                .stream()
                .map(ManualLineamientosMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<ManualLineamientosDto> obtenerManualesPorCategoria(Long categoriaId) {
        return manualRepository.findByCategoriaLineamiento_Id(categoriaId)
                .stream()
                .map(ManualLineamientosMapper::toDto)
                .collect(Collectors.toList());
    }
}

*/