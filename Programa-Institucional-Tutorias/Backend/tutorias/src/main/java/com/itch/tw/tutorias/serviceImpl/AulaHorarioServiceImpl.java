package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.AulaHorarioDto;
import com.itch.tw.tutorias.entity.AulaHorario;
import com.itch.tw.tutorias.mapper.AulaHorarioMapper;
import com.itch.tw.tutorias.repository.AulaHorarioRepository;
import com.itch.tw.tutorias.service.AulaHorarioService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class AulaHorarioServiceImpl implements AulaHorarioService {

    private final AulaHorarioRepository aulaHorarioRepository;
    private final AulaHorarioMapper aulaHorarioMapper;

    @Override
    public List<AulaHorarioDto> listarTodos() {
        return aulaHorarioRepository.findAll()
                .stream()
                .map(aulaHorarioMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public AulaHorarioDto buscarPorId(Long id) {
        AulaHorario entidad = aulaHorarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("AulaHorario no encontrado con id " + id));
        return aulaHorarioMapper.toDto(entidad);
    }

    @Override
    public AulaHorarioDto crear(AulaHorarioDto dto) {
        AulaHorario entidad = aulaHorarioMapper.toEntity(dto);
        return aulaHorarioMapper.toDto(aulaHorarioRepository.save(entidad));
    }

    @Override
    public AulaHorarioDto actualizar(Long id, AulaHorarioDto dto) {
        AulaHorario existente = aulaHorarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("AulaHorario no encontrado con id " + id));
        existente.setNombreAula(dto.getNombreAula());
        existente.setDiaSemana(dto.getDiaSemana());
        existente.setHoraInicio(dto.getHoraInicio());
        existente.setHoraFin(dto.getHoraFin());
        existente.setDisponible(dto.getDisponible());
        return aulaHorarioMapper.toDto(aulaHorarioRepository.save(existente));
    }

    @Override
    public void eliminar(Long id) {
        if (!aulaHorarioRepository.existsById(id)) {
            throw new RuntimeException("AulaHorario no encontrado con id " + id);
        }
        aulaHorarioRepository.deleteById(id);
    }
    
    @Override
    public List<AulaHorarioDto> listar() {
        return aulaHorarioRepository.findAllWithMaestros()
                .stream()
                .map(aulaHorarioMapper::toDto)
                .collect(Collectors.toList());
    }
}