package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.ActividadMaterialDto;
import com.itch.tw.tutorias.entity.ActividadMaterial;

public class ActividadMaterialMapper {

    public static ActividadMaterialDto toDto(ActividadMaterial actividadMaterial) {
        return new ActividadMaterialDto(
                //actividadMaterial.getId(),
                actividadMaterial.getActividad().getIdActividad(),
                actividadMaterial.getMaterial().getIdMaterial()
        );
    }

    public static ActividadMaterial toEntity(ActividadMaterialDto dto) {
        ActividadMaterial actividadMaterial = new ActividadMaterial();
        //actividadMaterial.setId(dto.getId());
        return actividadMaterial;
    }
}
