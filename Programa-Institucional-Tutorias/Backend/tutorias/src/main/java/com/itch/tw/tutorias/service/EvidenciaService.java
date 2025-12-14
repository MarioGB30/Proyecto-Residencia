package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.EvidenciaDto;

public interface EvidenciaService {

	EvidenciaDto createEvidencia(EvidenciaDto evidenciaDto);
	
    EvidenciaDto getEvidenciaById(Long evidenciaId);
    
    List<EvidenciaDto> getAllEvidencias();
    
    EvidenciaDto updateEvidencia(Long evidenciaId, EvidenciaDto updateEvidencia);
    
    void deleteEvidenciaById(Long evidenciaId);
    
    Long totalEvidencias();

}
