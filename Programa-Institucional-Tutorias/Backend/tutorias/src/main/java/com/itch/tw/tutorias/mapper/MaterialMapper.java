package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.MaterialDto;
import com.itch.tw.tutorias.entity.Material;

public class MaterialMapper {

    public static MaterialDto mapToMaterialDto(Material material) {
        return new MaterialDto(
                material.getIdMaterial(),
                material.getDescripcion()
        );
    }

    public static Material mapToMaterial(MaterialDto materialDto) {
        Material material = new Material();
        material.setIdMaterial(materialDto.getIdMaterial());
        material.setDescripcion(materialDto.getDescripcion());
        return material;
    }

}
