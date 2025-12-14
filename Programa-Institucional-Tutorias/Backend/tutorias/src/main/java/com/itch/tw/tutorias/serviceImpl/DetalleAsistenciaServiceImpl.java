package com.itch.tw.tutorias.serviceImpl;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.DetalleAsistenciaDto;
import com.itch.tw.tutorias.dto.ReporteAsistenciaDto;
import com.itch.tw.tutorias.entity.Alumno;
import com.itch.tw.tutorias.entity.DetalleAsistencia;
import com.itch.tw.tutorias.entity.ListaAsistencia;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.DetalleAsistenciaMapper;
import com.itch.tw.tutorias.repository.AlumnoRepository;
import com.itch.tw.tutorias.repository.DetalleAsistenciaRepository;
import com.itch.tw.tutorias.repository.ListaAsistenciaRepository;
import com.itch.tw.tutorias.service.DetalleAsistenciaService;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DetalleAsistenciaServiceImpl implements DetalleAsistenciaService {

    private final DetalleAsistenciaRepository detalleAsistenciaRepository;
    private final ListaAsistenciaRepository listaAsistenciaRepository;
    private final AlumnoRepository alumnoRepository;

    @Override
    @Transactional
    public List<DetalleAsistenciaDto> obtenerTodos() {
        return detalleAsistenciaRepository.findAll()
                .stream()
                .map(DetalleAsistenciaMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public DetalleAsistenciaDto obtenerPorId(Long id) {
        return detalleAsistenciaRepository.findById(id)
                .map(DetalleAsistenciaMapper::toDto)
                .orElse(null);
    }

    @Override
    @Transactional(readOnly = true)
    public List<DetalleAsistenciaDto> obtenerPorListaAsistencia(Long idListaAsistencia) {
        return detalleAsistenciaRepository.findByListaAsistencia_IdListaAsistencia(idListaAsistencia)
                .stream()
                .map(DetalleAsistenciaMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<DetalleAsistenciaDto> obtenerPorTutorado(Long idTutorado) {
        return detalleAsistenciaRepository.findByTutorado_Id(idTutorado)
                .stream()
                .map(DetalleAsistenciaMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public DetalleAsistenciaDto guardar(DetalleAsistenciaDto dto) {
        DetalleAsistencia detalle = DetalleAsistenciaMapper.toEntity(dto);

        if (dto.getIdListaAsistencia() != null) {
            ListaAsistencia lista = listaAsistenciaRepository.findById(dto.getIdListaAsistencia()).orElse(null);
            detalle.setListaAsistencia(lista);
        }

        if (dto.getIdTutorado() != null) {
            Alumno tutorado = alumnoRepository.findById(dto.getIdTutorado()).orElse(null);
            detalle.setTutorado(tutorado);
        }

        return DetalleAsistenciaMapper.toDto(detalleAsistenciaRepository.save(detalle));
    }

    @Override
    @Transactional
    public void eliminar(Long id) {
        detalleAsistenciaRepository.deleteById(id);
    }
    
    /*
    @Override
    @Transactional
    public void actualizarAsistencia(Long detalleId, boolean nuevoValor) {
        DetalleAsistencia detalle = detalleAsistenciaRepository.findById(detalleId)
                .orElseThrow(() -> new ResourceNotFoundException("Detalle de asistencia no encontrado: " + detalleId));

        ListaAsistencia lista = detalle.getListaAsistencia();
        if (lista != null && lista.getCreatedAt() != null) {
            LocalDateTime expiry = lista.getCreatedAt().plusHours(1);
            if (LocalDateTime.now().isAfter(expiry)) {
                throw new IllegalStateException("Período de edición (1 hora) expirado para esta lista.");
            }
        }

        detalle.setAsistencia(nuevoValor);
        detalleAsistenciaRepository.save(detalle);
    }
    */
    
    @Override
    @Transactional
    public DetalleAsistenciaDto actualizarAsistencia(Long id, boolean asistencia) {
        DetalleAsistencia detalle = detalleAsistenciaRepository.findById(id)
            .orElseThrow(() -> new EntityNotFoundException("DetalleAsistencia no encontrado con id " + id));
        detalle.setAsistencia(asistencia);
        DetalleAsistencia saved = detalleAsistenciaRepository.save(detalle);
        return DetalleAsistenciaMapper.toDto(saved);
    }
    
    
    
    
    @Override
    @Transactional
    public List<ReporteAsistenciaDto> obtenerReporteAsistencias() {
        return detalleAsistenciaRepository.obtenerReporteAsistencias();
    }

	@Override
	@Transactional
	public List<ReporteAsistenciaDto> obtenerReporteAsistenciaPorTutor(Long idTutor) {
		return detalleAsistenciaRepository.obtenerReporteAsistenciasPorTutor(idTutor);
	}

}