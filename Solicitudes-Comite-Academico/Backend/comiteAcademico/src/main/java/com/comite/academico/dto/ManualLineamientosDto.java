package com.comite.academico.dto;

import com.comite.academico.entity.CategoriaLineamiento;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ManualLineamientosDto {
    private Long id;
    private String subCapitulo;
    private String descripcion;
    //private CategoriaLineamiento categoriaLineamiento;
    private CategoriaLineamientoSimpleDto categoriaLineamiento; // Corregido el nombre
}