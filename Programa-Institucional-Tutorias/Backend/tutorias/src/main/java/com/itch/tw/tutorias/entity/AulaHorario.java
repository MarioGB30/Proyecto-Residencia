package com.itch.tw.tutorias.entity;

import java.time.DayOfWeek;
import java.time.LocalTime;
import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name="aula_horario")
public class AulaHorario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name="nombre_aula")
    private String nombreAula; // en lugar de una relación con Aula

    @Enumerated(EnumType.STRING)
    @Column(name="dia_semana")
    private DayOfWeek diaSemana;

    @Column(name="hora_inicio")
    private LocalTime horaInicio;
    
    @Column(name="hora_fin")
    private LocalTime horaFin;

    @Column(name="disponible")
    private Boolean disponible;
    
    @OneToMany(mappedBy = "aulaHorario", fetch = FetchType.LAZY)
    private List<Maestro> maestros;

}

