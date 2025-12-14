package com.itch.tw.tutorias.dto;

import com.itch.tw.tutorias.entity.Especialidad;
import com.itch.tw.tutorias.entity.Sexo;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MaestroDto {
    private Long idMaestro;
    private String claveMaestro;
    private String nombre;
    private String sexo; // 🔹 Cambiado de Sexo → String
    private String rfc;
    private boolean esTutor;
    private Long idEspecialidad;
    private String nombreEspecialidad;
    
    
 // 🔹 Campos del AulaHorario
    
    private Long idAulaHorario;
    private String nombreAula;
    private String diaSemana;
    private String horaInicio;
    private String horaFin;
    private Boolean disponible;
    
    private Long idUser;
    
}
