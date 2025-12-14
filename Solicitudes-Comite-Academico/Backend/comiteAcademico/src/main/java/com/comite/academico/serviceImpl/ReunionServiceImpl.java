package com.comite.academico.serviceImpl;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.comite.academico.dto.ReunionDto;
import com.comite.academico.entity.Reunion;
import com.comite.academico.exception.ResourceNotFoundException;
import com.comite.academico.mapper.ReunionMapper;
import com.comite.academico.repository.ReunionRepository;
import com.comite.academico.service.ReunionService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ReunionServiceImpl implements ReunionService {

    private final ReunionRepository reunionRepository;

    @Override
    @Transactional
    public ReunionDto crearReunion(ReunionDto dto) {
        // Validar que la fecha no exista
        if (reunionRepository.existsByFecha(dto.getFecha())) {
            throw new IllegalArgumentException("Ya existe una reunión programada para la fecha: " + dto.getFecha());
        }

        // Validar que el lugar no exista
        if (reunionRepository.existsByLugar(dto.getLugar())) {
            throw new IllegalArgumentException("Ya existe una reunión programada en el lugar: " + dto.getLugar());
        }

        Reunion reunion = ReunionMapper.toEntity(dto);
        return ReunionMapper.toDto(reunionRepository.save(reunion));
    }

    @Override
    @Transactional
    public ReunionDto actualizarReunion(Long id, ReunionDto dto) {
        Reunion reunionExistente = reunionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Reunión no encontrada con ID: " + id));

        // Validar que la nueva fecha no exista (si se está cambiando)
        if (!reunionExistente.getFecha().equals(dto.getFecha()) &&
            reunionRepository.existsByFecha(dto.getFecha())) {
            throw new IllegalArgumentException("Ya existe una reunión programada para la fecha: " + dto.getFecha());
        }

        // Validar que el nuevo lugar no exista (si se está cambiando)
        if (!reunionExistente.getLugar().equals(dto.getLugar()) &&
            reunionRepository.existsByLugar(dto.getLugar())) {
            throw new IllegalArgumentException("Ya existe una reunión programada en el lugar: " + dto.getLugar());
        }

        reunionExistente.setFecha(dto.getFecha());
        reunionExistente.setLugar(dto.getLugar());

        return ReunionMapper.toDto(reunionRepository.save(reunionExistente));
    }

    @Override
    @Transactional
    public void eliminarReunion(Long id) {
        if (!reunionRepository.existsById(id)) {
            throw new ResourceNotFoundException("Reunión no encontrada con ID: " + id);
        }
        reunionRepository.deleteById(id);
    }

    @Override
    @Transactional
    public List<ReunionDto> obtenerTodasLasReuniones() {
        return reunionRepository.findAll()
                .stream()
                .map(ReunionMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ReunionDto obtenerReunionPorId(Long id) {
        return reunionRepository.findById(id)
                .map(ReunionMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Reunión no encontrada con ID: " + id));
    }

    @Override
    @Transactional
    public ReunionDto obtenerReunionPorFecha(Date fecha) {
        return reunionRepository.findByFecha(fecha)
                .map(ReunionMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Reunión no encontrada para la fecha: " + fecha));
    }

    @Override
    @Transactional
    public ReunionDto obtenerReunionPorLugar(String lugar) {
        return reunionRepository.findByLugar(lugar)
                .map(ReunionMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Reunión no encontrada en el lugar: " + lugar));
    }

    @Override
    @Transactional
    public List<ReunionDto> obtenerReunionesPorRangoFechas(Date fechaInicio, Date fechaFin) {
        return reunionRepository.findByFechaBetween(fechaInicio, fechaFin)
                .stream()
                .map(ReunionMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<ReunionDto> buscarReunionesPorLugar(String lugar) {
        return reunionRepository.findByLugarContaining(lugar)
                .stream()
                .map(ReunionMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public long contarReunionesPorRangoFechas(Date fechaInicio, Date fechaFin) {
        return reunionRepository.countByFechaBetween(fechaInicio, fechaFin);
    }
}