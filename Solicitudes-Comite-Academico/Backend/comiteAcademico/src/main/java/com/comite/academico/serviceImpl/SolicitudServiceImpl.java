package com.comite.academico.serviceImpl;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.comite.academico.dto.SolicitudDto;
import com.comite.academico.entity.Alumno;
import com.comite.academico.entity.Solicitud;
import com.comite.academico.exception.ResourceNotFoundException;
import com.comite.academico.mapper.SolicitudMapper;
import com.comite.academico.repository.AlumnoRepository;
import com.comite.academico.repository.SolicitudRepository;
import com.comite.academico.service.SolicitudService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SolicitudServiceImpl implements SolicitudService {

    private final SolicitudRepository solicitudRepository;
    private final AlumnoRepository alumnoRepository;

    @Override
    @Transactional
    public SolicitudDto crearSolicitud(SolicitudDto dto) {
        // Validar que el folio no exista
        if (solicitudRepository.existsByFolio(dto.getFolio())) {
            throw new IllegalArgumentException("Ya existe una solicitud con el folio: " + dto.getFolio());
        }

        // Validar que el alumno exista
        Alumno alumno = alumnoRepository.findById(dto.getAlumno().getIdAlumno())
                .orElseThrow(() -> new ResourceNotFoundException("Alumno no encontrado con ID: " + dto.getAlumno().getIdAlumno()));

        Solicitud solicitud = SolicitudMapper.toEntity(dto);
        solicitud.setFecha_creacion(new Date()); // Establecer fecha actual
        solicitud.setAlumno(alumno);
        solicitud.setEstadoSol("PENDIENTE"); // Estado inicial por defecto

        return SolicitudMapper.toDto(solicitudRepository.save(solicitud));
    }

    @Override
    @Transactional
    public SolicitudDto actualizarSolicitud(Long id, SolicitudDto dto) {
        Solicitud solicitudExistente = solicitudRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Solicitud no encontrada con ID: " + id));

        // Validar que el nuevo folio no exista (si se está cambiando)
        if (!solicitudExistente.getFolio().equals(dto.getFolio()) &&
            solicitudRepository.existsByFolio(dto.getFolio())) {
            throw new IllegalArgumentException("Ya existe una solicitud con el folio: " + dto.getFolio());
        }

        // Validar que el alumno exista (si se está cambiando)
        if (dto.getAlumno() != null && !solicitudExistente.getAlumno().getIdAlumno().equals(dto.getAlumno().getIdAlumno())) {
            Alumno alumno = alumnoRepository.findById(dto.getAlumno().getIdAlumno())
                    .orElseThrow(() -> new ResourceNotFoundException("Alumno no encontrado con ID: " + dto.getAlumno().getIdAlumno()));
            solicitudExistente.setAlumno(alumno);
        }

        solicitudExistente.setFolio(dto.getFolio());
        solicitudExistente.setAsunto(dto.getAsunto());
        solicitudExistente.setDescripcion_sol(dto.getDescripcion_sol());
        solicitudExistente.setMotivosAcademicos(dto.getMotivosAcademicos());
        solicitudExistente.setMotivosPersonales(dto.getMotivosPersonales());
        solicitudExistente.setOtrosMotivos(dto.getOtrosMotivos());
        solicitudExistente.setEstadoSol(dto.getEstadoSol());

        return SolicitudMapper.toDto(solicitudRepository.save(solicitudExistente));
    }

    @Override
    @Transactional
    public void eliminarSolicitud(Long id) {
        if (!solicitudRepository.existsById(id)) {
            throw new ResourceNotFoundException("Solicitud no encontrada con ID: " + id);
        }
        solicitudRepository.deleteById(id);
    }

    @Override
    @Transactional
    public List<SolicitudDto> obtenerTodasLasSolicitudes() {
        return solicitudRepository.findAll()
                .stream()
                .map(SolicitudMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public SolicitudDto obtenerSolicitudPorId(Long id) {
        return solicitudRepository.findById(id)
                .map(SolicitudMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Solicitud no encontrada con ID: " + id));
    }

    @Override
    @Transactional
    public SolicitudDto obtenerSolicitudPorFolio(String folio) {
        return solicitudRepository.findByFolio(folio)
                .map(SolicitudMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Solicitud no encontrada con folio: " + folio));
    }

    @Override
    @Transactional
    public List<SolicitudDto> obtenerSolicitudesPorAlumno(Long alumnoId) {
        return solicitudRepository.findByAlumno_IdAlumno(alumnoId)
                .stream()
                .map(SolicitudMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<SolicitudDto> obtenerSolicitudesPorEstado(String estadoSol) {
        return solicitudRepository.findByEstadoSol(estadoSol)
                .stream()
                .map(SolicitudMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<SolicitudDto> buscarSolicitudesPorAsunto(String asunto) {
        return solicitudRepository.findByAsuntoContaining(asunto)
                .stream()
                .map(SolicitudMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public long contarSolicitudesPorEstado(String estadoSol) {
        return solicitudRepository.countByEstadoSol(estadoSol);
    }

    @Override
    @Transactional
    public SolicitudDto cambiarEstadoSolicitud(Long id, String nuevoEstado) {
        Solicitud solicitud = solicitudRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Solicitud no encontrada con ID: " + id));

        solicitud.setEstadoSol(nuevoEstado);

        return SolicitudMapper.toDto(solicitudRepository.save(solicitud));
    }
    
    
    
    @Override
    @Transactional(readOnly = true)
    public boolean tieneRecomendacion(Long solicitudId) {
        if (!solicitudRepository.existsById(solicitudId)) {
            throw new ResourceNotFoundException("Solicitud no encontrada con ID: " + solicitudId);
        }
        return solicitudRepository.existsRecomendacionBySolicitudId(solicitudId);
    }
    
    
    @Override
    @Transactional(readOnly = true)
    public boolean tieneDictamen(Long solicitudId) {
        if (!solicitudRepository.existsById(solicitudId)) {
            throw new ResourceNotFoundException("Solicitud no encontrada con ID: " + solicitudId);
        }
        return solicitudRepository.existsDictamenBySolicitudId(solicitudId);
    }
    
}
