package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.comite.academico.dto.FojaDto;
import com.comite.academico.entity.Foja;
import com.comite.academico.entity.Libro;
import com.comite.academico.entity.Reunion;
import com.comite.academico.exception.ResourceNotFoundException;
import com.comite.academico.mapper.FojaMapper;
import com.comite.academico.repository.FojaRepository;
import com.comite.academico.repository.LibroRepository;
import com.comite.academico.repository.ReunionRepository;
import com.comite.academico.service.FojaService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class FojaServiceImpl implements FojaService {

    private final FojaRepository fojaRepository;
    private final ReunionRepository reunionRepository;
    private final LibroRepository libroRepository;

    @Override
    @Transactional
    public FojaDto crearFoja(FojaDto dto) {
        // Validar que el número de foja no exista
        if (fojaRepository.existsByNumeroFoja(dto.getNumeroFoja())) {
            throw new IllegalArgumentException("Ya existe una foja con el número: " + dto.getNumeroFoja());
        }

        // Validar que el mes no exista
        if (fojaRepository.existsByMes(dto.getMes())) {
            throw new IllegalArgumentException("Ya existe una foja para el mes: " + dto.getMes());
        }

        // Validar que la reunión exista
        Reunion reunion = reunionRepository.findById(dto.getReunion().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Reunión no encontrada con ID: " + dto.getReunion().getId()));

     // Validar que el libro exista (ES OBLIGATORIO)
        if (dto.getLibro() == null || dto.getLibro().getId() == null) {
            throw new IllegalArgumentException("El libro es obligatorio");
        }
        
        Libro libro = libroRepository.findById(dto.getLibro().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Libro no encontrado con ID: " + dto.getLibro().getId()));
        
        
        Foja foja = FojaMapper.toEntity(dto);
        foja.setReunion(reunion);
        foja.setLibro(libro);  // Esto es obligatorio

        return FojaMapper.toDto(fojaRepository.save(foja));
    }

    @Override
    @Transactional
    public FojaDto actualizarFoja(Long id, FojaDto dto) {
        Foja fojaExistente = fojaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Foja no encontrada con ID: " + id));

        // Validar que el nuevo número de foja no exista (si se está cambiando)
        if (!fojaExistente.getNumeroFoja().equals(dto.getNumeroFoja()) &&
            fojaRepository.existsByNumeroFoja(dto.getNumeroFoja())) {
            throw new IllegalArgumentException("Ya existe una foja con el número: " + dto.getNumeroFoja());
        }

        // Validar que el nuevo mes no exista (si se está cambiando)
        if (!fojaExistente.getMes().equals(dto.getMes()) &&
            fojaRepository.existsByMes(dto.getMes())) {
            throw new IllegalArgumentException("Ya existe una foja para el mes: " + dto.getMes());
        }

        // Validar que la reunión exista (si se está cambiando)
        if (dto.getReunion() != null && !fojaExistente.getReunion().getId().equals(dto.getReunion().getId())) {
            Reunion reunion = reunionRepository.findById(dto.getReunion().getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Reunión no encontrada con ID: " + dto.getReunion().getId()));
            fojaExistente.setReunion(reunion);
        }

        fojaExistente.setNumeroFoja(dto.getNumeroFoja());
        fojaExistente.setMes(dto.getMes());
        fojaExistente.setEsExtratemporal(dto.isEsExtratemporal());

        return FojaMapper.toDto(fojaRepository.save(fojaExistente));
    }

    @Override
    @Transactional
    public void eliminarFoja(Long id) {
        if (!fojaRepository.existsById(id)) {
            throw new ResourceNotFoundException("Foja no encontrada con ID: " + id);
        }
        fojaRepository.deleteById(id);
    }

    @Override
    @Transactional
    public List<FojaDto> obtenerTodasLasFojas() {
        return fojaRepository.findAllWithRelations()
                .stream()
                .map(FojaMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public FojaDto obtenerFojaPorId(Long id) {
        return fojaRepository.findById(id)
                .map(FojaMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Foja no encontrada con ID: " + id));
    }

    @Override
    @Transactional
    public FojaDto obtenerFojaPorNumero(String numeroFoja) {
        return fojaRepository.findByNumeroFoja(numeroFoja)
                .map(FojaMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Foja no encontrada con número: " + numeroFoja));
    }

    @Override
    @Transactional
    public FojaDto obtenerFojaPorMes(String mes) {
        return fojaRepository.findByMes(mes)
                .map(FojaMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Foja no encontrada para el mes: " + mes));
    }

    @Override
    @Transactional
    public List<FojaDto> obtenerFojasPorReunion(Long reunionId) {
        return fojaRepository.findByReunion_Id(reunionId)
                .stream()
                .map(FojaMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<FojaDto> obtenerFojasPorTemporalidad(boolean esExtratemporal) {
        return fojaRepository.findByEsExtratemporal(esExtratemporal)
                .stream()
                .map(FojaMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<FojaDto> buscarFojasPorMes(String mes) {
        return fojaRepository.findByMesContaining(mes)
                .stream()
                .map(FojaMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public long contarFojasPorTemporalidad(boolean esExtratemporal) {
        return fojaRepository.countByEsExtratemporal(esExtratemporal);
    }
}