package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.CarreraActividadDto;
import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.Carrera;
import com.itch.tw.tutorias.entity.CarreraActividad;

public class CarreraActividadMapper {

    public static CarreraActividadDto mapToDto(CarreraActividad entity) {
        CarreraActividadDto dto = new CarreraActividadDto();
        dto.setIdCarreraActividad(entity.getIdCarreraActividad());
        dto.setIdCarrera(entity.getCarrera().getIdCarrera());
        dto.setNombreCarrera(entity.getCarrera().getNombre());
        dto.setAbreviatura(entity.getCarrera().getAbreviatura());
        dto.setIdActividad(entity.getActividad().getIdActividad());
        dto.setNombreActividad(entity.getActividad().getNombreActividad());
        dto.setDescripcionActividad(entity.getActividad().getDescripcionActividad());
        dto.setNumeroSemana(entity.getActividad().getNumeroSemana());
        return dto;
    }

    public static CarreraActividad mapToEntity(Carrera carrera, Actividad actividad) {
        CarreraActividad ca = new CarreraActividad();
        ca.setCarrera(carrera);
        ca.setActividad(actividad);
        return ca;
    }
}
