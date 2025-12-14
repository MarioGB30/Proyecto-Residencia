package com.itch.tw.tutorias.dto;

import java.time.LocalDate;
import java.util.List;

import com.itch.tw.tutorias.entity.AlumnoDto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ActividadDetallesDto {
    private Long idActividad;
    private String nombreActividad;
    private String descripcionActividad;
    private int numeroSemana;
    private LocalDate fecha;
    private List<MaterialDto> materiales;
    private List<ResponsableDetalleDto> responsables;
    private List<EvidenciaDto> evidencias;
    private List<SemestreDto> semestres;
    
    //private List<AlumnoDto> alumnos;
}
