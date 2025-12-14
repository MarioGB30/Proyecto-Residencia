package com.itch.tw.tutorias.mapper;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import com.itch.tw.tutorias.dto.CarreraDto;
import com.itch.tw.tutorias.entity.Alumno;
import com.itch.tw.tutorias.entity.Carrera;

public class CarreraMapper {

    /**
     * Convierte una entidad Carrera a un DTO sin provocar bucles infinitos.
     * Solo mapea los IDs de los alumnos para evitar recursividad.
     */
    public static CarreraDto toDto(Carrera carrera) {
        if (carrera == null) {
            return null;
        }

        CarreraDto dto = new CarreraDto();
        dto.setIdCarrera(carrera.getIdCarrera());
        dto.setNombre(carrera.getNombre());
        dto.setAbreviatura(carrera.getAbreviatura());

        // Evitamos NullPointer y bucles
        List<Long> alumnosIds = (carrera.getAlumnos() != null)
                ? carrera.getAlumnos().stream()
                        .map(Alumno::getId)
                        .collect(Collectors.toList())
                : Collections.emptyList();

        dto.setAlumnosIds(alumnosIds);
        return dto;
    }

    /**
     * Convierte un DTO a una entidad Carrera.
     * No carga los objetos Alumno completos (solo prepara la relación por ID si se necesita después).
     */
    public static Carrera toEntity(CarreraDto dto) {
        if (dto == null) {
            return null;
        }

        Carrera carrera = new Carrera();
        carrera.setIdCarrera(dto.getIdCarrera());
        carrera.setNombre(dto.getNombre());
        carrera.setAbreviatura(dto.getAbreviatura());

        // Por seguridad, no asignamos los alumnos aquí,
        // ya que se gestionan mediante el servicio o repositorio
        carrera.setAlumnos(Collections.emptyList());

        return carrera;
    }
}
