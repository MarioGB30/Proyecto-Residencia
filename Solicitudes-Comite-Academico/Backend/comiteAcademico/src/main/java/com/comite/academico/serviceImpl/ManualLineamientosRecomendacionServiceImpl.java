package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.comite.academico.dto.ManualLineamientosRecomendacionDto;
import com.comite.academico.entity.ManualLineamientos;
import com.comite.academico.entity.ManualLineamientosRecomendacion;
import com.comite.academico.entity.Recomendacion;
import com.comite.academico.exception.ResourceNotFoundException;
import com.comite.academico.mapper.ManualLineamientosRecomendacionMapper;
import com.comite.academico.repository.ManualLineamientosRecomendacionRepository;
import com.comite.academico.repository.ManualLineamientosRepository;
import com.comite.academico.repository.RecomendacionRepository;
import com.comite.academico.service.ManualLineamientosRecomendacionService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ManualLineamientosRecomendacionServiceImpl implements ManualLineamientosRecomendacionService {

    private final ManualLineamientosRecomendacionRepository relacionRepo;
    private final RecomendacionRepository recomendacionRepo;
    private final ManualLineamientosRepository lineamientosRepo;

    @Override
    public ManualLineamientosRecomendacionDto agregarLineamientoARecomendacion(Long recomendacionId, Long lineamientoId) {
        Recomendacion recomendacion = recomendacionRepo.findById(recomendacionId)
                .orElseThrow(() -> new ResourceNotFoundException("Recomendación no encontrada"));

        ManualLineamientos lineamiento = lineamientosRepo.findById(lineamientoId)
                .orElseThrow(() -> new ResourceNotFoundException("Lineamiento no encontrado"));

        ManualLineamientosRecomendacion relacion = new ManualLineamientosRecomendacion();
        relacion.setRecomendacion(recomendacion);
        relacion.setManualLineamiento(lineamiento);

        return ManualLineamientosRecomendacionMapper.toDto(relacionRepo.save(relacion));
    }

    @Override
    public List<ManualLineamientosRecomendacionDto> obtenerLineamientosPorRecomendacion(Long recomendacionId) {
        return relacionRepo.findByRecomendacion_Id(recomendacionId)
                .stream()
                .map(ManualLineamientosRecomendacionMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public void eliminarRelacion(Long id) {
        if (!relacionRepo.existsById(id)) {
            throw new ResourceNotFoundException("Relación no encontrada");
        }
        relacionRepo.deleteById(id);
    }
}