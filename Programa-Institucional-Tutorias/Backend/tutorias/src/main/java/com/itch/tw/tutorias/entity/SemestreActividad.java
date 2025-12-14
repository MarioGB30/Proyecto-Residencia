package com.itch.tw.tutorias.entity;

import java.time.LocalDate;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "semestre_actividad")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SemestreActividad {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idSemestreActividad;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_semestre")
    private Semestre semestre;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_actividad")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Actividad actividad;
    
    
    @Column(name = "numero_semana")
    private int numeroSemana;
    
    @Column(name = "fecha")
	private LocalDate fecha;
    
    
    @OneToMany(mappedBy="semestreActividad", cascade=CascadeType.ALL)
    private List<ListaAsistencia> listasAsistencia;
	
}