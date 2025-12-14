package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.dto.EvidenciaDto;
import com.itch.tw.tutorias.entity.Evidencia;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.EvidenciaMapper;
import com.itch.tw.tutorias.repository.EvidenciaRepository;
import com.itch.tw.tutorias.service.EvidenciaService;

@Service
public class EvidenciaServiceImpl implements EvidenciaService {

    @Autowired
    private EvidenciaRepository evidenciaRepository;

    @Override
    public EvidenciaDto createEvidencia(EvidenciaDto evidenciaDto) {
        Evidencia evidencia = EvidenciaMapper.mapToEvidencia(evidenciaDto);
        Evidencia savedEvidencia = evidenciaRepository.save(evidencia);
        return EvidenciaMapper.mapToEvidenciaDto(savedEvidencia);
    }

    @Override
    public EvidenciaDto getEvidenciaById(Long evidenciaId) {
        Evidencia evidencia = evidenciaRepository.findById(evidenciaId).orElseThrow(() ->
                new ResourceNotFoundException("El id de la evidencia no existe: " + evidenciaId));
        return EvidenciaMapper.mapToEvidenciaDto(evidencia);
    }

    @Override
    public List<EvidenciaDto> getAllEvidencias() {
        List<Evidencia> evidencias = evidenciaRepository.findAll();
        return evidencias.stream().map(EvidenciaMapper::mapToEvidenciaDto).collect(Collectors.toList());
    }

    @Override
    public EvidenciaDto updateEvidencia(Long evidenciaId, EvidenciaDto updateEvidencia) {
        Evidencia evidencia = evidenciaRepository.findById(evidenciaId).orElseThrow(() ->
                new ResourceNotFoundException("El id de la evidencia no existe: " + evidenciaId));

        evidencia.setDescripcion(updateEvidencia.getDescripcion());

        Evidencia updatedEvidencia = evidenciaRepository.save(evidencia);
        return EvidenciaMapper.mapToEvidenciaDto(updatedEvidencia);
    }

    @Override
    public void deleteEvidenciaById(Long evidenciaId) {
        Evidencia evidencia = evidenciaRepository.findById(evidenciaId).orElseThrow(() ->
                new ResourceNotFoundException("El id de la evidencia no existe: " + evidenciaId));
        evidenciaRepository.delete(evidencia);
    }

	@Override
	public Long totalEvidencias() {
		Long contador = evidenciaRepository.count();
		return contador;
	}
}
