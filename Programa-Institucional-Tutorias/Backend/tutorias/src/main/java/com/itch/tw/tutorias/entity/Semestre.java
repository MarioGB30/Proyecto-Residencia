package com.itch.tw.tutorias.entity;

import java.time.LocalDate;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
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
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
@Entity
@Table(name="semestre")
public class Semestre {
	
	@Id 
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long idSemestre;
	
	
	@Column(name="numeroSemestre")
	private int numeroSemestre;
	
	@Column(name="periodo")
	private String periodo;
	
	@Column(name="fecha_inicio")
	private LocalDate fechaInicio;
	
	@Column(name="fecha_fin")
	private LocalDate fechaFin;
	
	@Column(name="activo")
    private boolean activo;
	
	
	@JsonIgnore
	@OneToMany(mappedBy="semestre", fetch=FetchType.LAZY)
	private List<SemestreActividad> actividades;
	
	

	
}
