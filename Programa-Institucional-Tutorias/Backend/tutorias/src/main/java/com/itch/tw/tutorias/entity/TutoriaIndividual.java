package com.itch.tw.tutorias.entity;

import java.time.LocalDate;
import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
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
@Table(name="tutoria_individual")
public class TutoriaIndividual {
	
	@Id 
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long idTutoriaIndividual;
	
	@Column(name="fecha")
	private LocalDate fecha;
	
	@Column(name="motivo_tutoria")
	private String motivoTutoria;
	
	@ManyToOne
    @JoinColumn(name = "id_tutorT")
    private TutorTutorado tutorTutorado;

}
