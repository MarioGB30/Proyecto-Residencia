package com.itch.tw.tutorias.dto;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DetalleAsistenciaDto {

    private Long id;
    private Long idListaAsistencia;
    private Long idTutorado;
    private String nombreTutorado;
    private String numControlTutorado;
    private boolean asistencia;
    private Long idActividad;
    private String nombreActividad;
    private LocalDate fechaAsistencia;
}
