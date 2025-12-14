package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.dto.MaterialDto;
import com.itch.tw.tutorias.entity.Material;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.MaterialMapper;
import com.itch.tw.tutorias.repository.MaterialRepository;
import com.itch.tw.tutorias.service.MaterialService;

@Service
public class MaterialServiceImpl implements MaterialService {

    @Autowired
    private MaterialRepository materialRepository;

    @Override
    public MaterialDto createMaterial(MaterialDto materialDto) {
        Material material = MaterialMapper.mapToMaterial(materialDto);
        Material savedMaterial = materialRepository.save(material);
        return MaterialMapper.mapToMaterialDto(savedMaterial);
    }

    @Override
    public MaterialDto getMaterialById(Long materialId) {
        Material material = materialRepository.findById(materialId).orElseThrow(() ->
                new ResourceNotFoundException("El id del material no existe: " + materialId));
        return MaterialMapper.mapToMaterialDto(material);
    }

    @Override
    public List<MaterialDto> getAllMaterials() {
        List<Material> materials = materialRepository.findAll();
        return materials.stream().map(MaterialMapper::mapToMaterialDto).collect(Collectors.toList());
    }

    @Override
    public MaterialDto updateMaterial(Long materialId, MaterialDto updateMaterial) {
        Material material = materialRepository.findById(materialId).orElseThrow(() ->
                new ResourceNotFoundException("El id del material no existe: " + materialId));

        material.setDescripcion(updateMaterial.getDescripcion());

        Material updatedMaterial = materialRepository.save(material);
        return MaterialMapper.mapToMaterialDto(updatedMaterial);
    }

    @Override
    public void deleteMaterialById(Long materialId) {
        Material material = materialRepository.findById(materialId).orElseThrow(() ->
                new ResourceNotFoundException("El id del material no existe: " + materialId));
        materialRepository.delete(material);
    }

	@Override
	public Long totalMateriales() {
		Long contador = materialRepository.count();
		return contador;
	}
}
