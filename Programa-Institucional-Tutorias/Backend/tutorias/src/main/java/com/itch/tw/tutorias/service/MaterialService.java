package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.MaterialDto;

public interface MaterialService {
    MaterialDto createMaterial(MaterialDto materialDto);
    
    MaterialDto getMaterialById(Long materialId);
    
    List<MaterialDto> getAllMaterials();
    
    MaterialDto updateMaterial(Long materialId, MaterialDto updateMaterial);
    
    void deleteMaterialById(Long materialId);
    
    Long totalMateriales();
}

