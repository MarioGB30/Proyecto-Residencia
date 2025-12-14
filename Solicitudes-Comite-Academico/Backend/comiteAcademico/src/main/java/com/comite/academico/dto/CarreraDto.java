package com.comite.academico.dto;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CarreraDto {
    private Long idCarrera;
    private String nombre;
    private List<AlumnoDto> alumnos; // Incluimos la lista de alumnos
    private int cantidadAlumnos; // Nuevo campo para contar alumnos
}
