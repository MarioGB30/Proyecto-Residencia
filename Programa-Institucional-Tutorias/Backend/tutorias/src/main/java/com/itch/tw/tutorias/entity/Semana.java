package com.itch.tw.tutorias.entity;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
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
@Table(name="semana")
public class Semana {
	
	@Id 
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long idSemana;
	
	
	@Column(name="numeroSemana")
	private int numeroSemana;
	
	@Column(name="fecha")
	private Date fecha;

}
