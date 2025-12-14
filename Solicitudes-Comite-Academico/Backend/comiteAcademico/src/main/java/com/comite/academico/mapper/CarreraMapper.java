package com.comite.academico.mapper;

import java.util.List;

import java.util.stream.Collectors;

import com.comite.academico.dto.AlumnoDto;
import com.comite.academico.dto.CarreraDto;
import com.comite.academico.entity.Carrera;

public class CarreraMapper {

    public static CarreraDto toDto(Carrera carrera) {
        if (carrera == null) return null;

        CarreraDto dto = new CarreraDto();
        dto.setIdCarrera(carrera.getIdCarrera());
        dto.setNombre(carrera.getNombre());
        
        // Incluir información básica de alumnos si existe
        if (carrera.getAlumnos() != null) {
            dto.setCantidadAlumnos(carrera.getAlumnos().size());
        } else {
            dto.setCantidadAlumnos(0);
        }
        
        return dto;
    }

    public static Carrera toEntity(CarreraDto dto) {
        if (dto == null) return null;

        Carrera carrera = new Carrera();
        carrera.setIdCarrera(dto.getIdCarrera());
        carrera.setNombre(dto.getNombre());
        // Los alumnos se manejan por separado, no se asignan desde el DTO
        
        return carrera;
    }
}
/*
public class CarreraMapper {

    public static CarreraDto toDto(Carrera carrera) {
        if (carrera == null) {
            return null;
        }
        List<AlumnoDto> alumnosDto = carrera.getAlumnos() != null
                ? carrera.getAlumnos().stream().map(AlumnoMapper::toDto).collect(Collectors.toList())
                : null;

        CarreraDto dto = new CarreraDto();
        dto.setIdCarrera(carrera.getIdCarrera());
        dto.setNombre(carrera.getNombre());
        dto.setAlumnos(alumnosDto);
        return dto;
    }

    public static Carrera toEntity(CarreraDto dto) {
        if (dto == null) {
            return null;
        }
        Carrera carrera = new Carrera();
        carrera.setIdCarrera(dto.getIdCarrera());
        carrera.setNombre(dto.getNombre());
        // No seteamos alumnos aquí para evitar ciclos y por simplicidad
        return carrera;
    }
}
*/