package com.itch.tw.tutorias.dto;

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
    private String abreviatura;
    private List<Long> alumnosIds; // Lista de IDs de alumnos asociados
}