package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.comite.academico.dto.ManualLineamientosDictamenDto;
import com.comite.academico.entity.Dictamen;
import com.comite.academico.entity.ManualLineamientos;
import com.comite.academico.entity.ManualLineamientosDictamen;
import com.comite.academico.exception.ResourceNotFoundException;
import com.comite.academico.mapper.ManualLineamientosDictamenMapper;
import com.comite.academico.repository.DictamenRepository;
import com.comite.academico.repository.ManualLineamientosDictamenRepository;
import com.comite.academico.repository.ManualLineamientosRepository;
import com.comite.academico.service.ManualLineamientosDictamenService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ManualLineamientosDictamenServiceImpl implements ManualLineamientosDictamenService {

    private final ManualLineamientosDictamenRepository relacionRepo;
    private final DictamenRepository dictamenRepo;
    private final ManualLineamientosRepository lineamientosRepo;

    @Override
    @Transactional
    public ManualLineamientosDictamenDto agregarLineamientoADictamen(Long dictamenId, Long lineamientoId) {
        // Verificar si ya existe la relación
        if (relacionRepo.existsByDictamen_IdAndManualLineamiento_Id(dictamenId, lineamientoId)) {
            throw new IllegalArgumentException("Este lineamiento ya está asociado al dictamen");
        }

        Dictamen dictamen = dictamenRepo.findById(dictamenId)
                .orElseThrow(() -> new ResourceNotFoundException("Dictamen no encontrado con id: " + dictamenId));

        ManualLineamientos lineamiento = lineamientosRepo.findById(lineamientoId)
                .orElseThrow(() -> new ResourceNotFoundException("Lineamiento no encontrado con id: " + lineamientoId));

        ManualLineamientosDictamen relacion = new ManualLineamientosDictamen();
        relacion.setDictamen(dictamen);
        relacion.setManualLineamiento(lineamiento);

        ManualLineamientosDictamen relacionGuardada = relacionRepo.save(relacion);
        return ManualLineamientosDictamenMapper.toDto(relacionGuardada);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ManualLineamientosDictamenDto> obtenerLineamientosPorDictamen(Long dictamenId) {
        return relacionRepo.findByDictamen_Id(dictamenId)
                .stream()
                .map(ManualLineamientosDictamenMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ManualLineamientosDictamenDto obtenerRelacionPorId(Long id) {
        ManualLineamientosDictamen relacion = relacionRepo.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Relación no encontrada con id: " + id));
        return ManualLineamientosDictamenMapper.toDto(relacion);
    }

    @Override
    @Transactional(readOnly = true)
    public boolean existeRelacion(Long dictamenId, Long lineamientoId) {
        return relacionRepo.existsByDictamen_IdAndManualLineamiento_Id(dictamenId, lineamientoId);
    }

    @Override
    @Transactional
    public void eliminarRelacion(Long id) {
        if (!relacionRepo.existsById(id)) {
            throw new ResourceNotFoundException("Relación no encontrada con id: " + id);
        }
        relacionRepo.deleteById(id);
    }

    @Override
    @Transactional
    public void eliminarRelacionEspecifica(Long dictamenId, Long lineamientoId) {
        ManualLineamientosDictamen relacion = relacionRepo
                .findByDictamen_IdAndManualLineamiento_Id(dictamenId, lineamientoId)
                .orElseThrow(() -> new ResourceNotFoundException(
                    "Relación no encontrada para dictamen: " + dictamenId + " y lineamiento: " + lineamientoId));
        
        relacionRepo.delete(relacion);
    }

    @Override
    @Transactional(readOnly = true)
    public Long contarLineamientosPorDictamen(Long dictamenId) {
        return relacionRepo.countByDictamenId(dictamenId);
    }
}
