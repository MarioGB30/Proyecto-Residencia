package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.comite.academico.dto.LibroDto;
import com.comite.academico.entity.Libro;
import com.comite.academico.exception.ResourceNotFoundException;
import com.comite.academico.mapper.LibroMapper;
import com.comite.academico.repository.LibroRepository;
import com.comite.academico.service.LibroService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class LibroServiceImpl implements LibroService {

    private final LibroRepository libroRepository;

    @Override
    @Transactional
    public LibroDto crearLibro(LibroDto dto) {
        // Validar que el año no exista
        if (libroRepository.existsByAnio(dto.getAnio())) {
            throw new IllegalArgumentException("Ya existe un libro para el año: " + dto.getAnio());
        }

        // Validar que el nombre no exista
        if (libroRepository.existsByNombreLibro(dto.getNombreLibro())) {
            throw new IllegalArgumentException("Ya existe un libro con el nombre: " + dto.getNombreLibro());
        }

        Libro libro = LibroMapper.toEntity(dto);
        return LibroMapper.toDto(libroRepository.save(libro));
    }

    @Override
    @Transactional
    public LibroDto actualizarLibro(Long id, LibroDto dto) {
        Libro libroExistente = libroRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Libro no encontrado con ID: " + id));

        // Validar que el nuevo año no exista (si se está cambiando)
        if (!libroExistente.getAnio().equals(dto.getAnio()) &&
            libroRepository.existsByAnio(dto.getAnio())) {
            throw new IllegalArgumentException("Ya existe un libro para el año: " + dto.getAnio());
        }

        // Validar que el nuevo nombre no exista (si se está cambiando)
        if (!libroExistente.getNombreLibro().equals(dto.getNombreLibro()) &&
            libroRepository.existsByNombreLibro(dto.getNombreLibro())) {
            throw new IllegalArgumentException("Ya existe un libro con el nombre: " + dto.getNombreLibro());
        }

        libroExistente.setAnio(dto.getAnio());
        libroExistente.setNombreLibro(dto.getNombreLibro());

        return LibroMapper.toDto(libroRepository.save(libroExistente));
    }

    @Override
    @Transactional
    public void eliminarLibro(Long id) {
        Libro libro = libroRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Libro no encontrado con ID: " + id));
        
        // Verificar si tiene fojas asociadas
        if (!libro.getFojasLibros().isEmpty()) {
            throw new IllegalStateException("No se puede eliminar el libro porque tiene fojas asociadas");
        }
        
        libroRepository.delete(libro);
    }

    @Override
    @Transactional
    public List<LibroDto> obtenerTodosLosLibros() {
        return libroRepository.findAll()
                .stream()
                .map(LibroMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public LibroDto obtenerLibroPorId(Long id) {
        return libroRepository.findById(id)
                .map(LibroMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Libro no encontrado con ID: " + id));
    }

    @Override
    @Transactional
    public LibroDto obtenerLibroPorAnio(String anio) {
        return libroRepository.findByAnio(anio)
                .map(LibroMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Libro no encontrado para el año: " + anio));
    }

    @Override
    @Transactional
    public LibroDto obtenerLibroPorNombre(String nombreLibro) {
        return libroRepository.findByNombreLibro(nombreLibro)
                .map(LibroMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Libro no encontrado con nombre: " + nombreLibro));
    }

    @Override
    @Transactional
    public List<LibroDto> buscarLibrosPorNombre(String nombre) {
        return libroRepository.findByNombreLibroContaining(nombre)
                .stream()
                .map(LibroMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<LibroDto> buscarLibrosPorAnio(String anio) {
        return libroRepository.findByAnioContaining(anio)
                .stream()
                .map(LibroMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public long contarLibrosPorAnio(String anio) {
        return libroRepository.countByAnio(anio);
    }
}