package com.comite.academico.dto;

import java.util.Date;

import com.comite.academico.entity.Alumno;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SolicitudDto {
    private Long id;
    private String folio;
    private Date fecha_creacion;
    private String asunto;
    private String descripcion_sol;
    private String motivosAcademicos;
    private String motivosPersonales;
    private String otrosMotivos;
    private String estadoSol;
    private AlumnoSimpleDto alumno;
}