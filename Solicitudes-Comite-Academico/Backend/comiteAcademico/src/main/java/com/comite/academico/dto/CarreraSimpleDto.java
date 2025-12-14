package com.comite.academico.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CarreraSimpleDto {
    private Long id;
    private String nombreCarrera;
    // Podrías añadir más campos si los necesitas, pero para el nombre es suficiente
}