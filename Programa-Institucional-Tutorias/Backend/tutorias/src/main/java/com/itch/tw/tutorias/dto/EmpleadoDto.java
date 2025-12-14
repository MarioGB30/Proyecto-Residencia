package com.itch.tw.tutorias.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class EmpleadoDto {

    private Long idEmpleado;
    private String claveEmpleado;
    private String nombreEmpleado;
    private String numeroCelular;

    private Long idPuesto;         // FK
    private String nombrePuesto;   // opcional, para mostrar información
}
