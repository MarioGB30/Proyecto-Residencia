package com.itch.tw.tutorias.entity;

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
@Table(name="Especialidad")
public class Especialidad {
	
	
	@Id 
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long idEspecialidad;
	
	@Column(name="nombreEspecialidad")
	private String nombre;
	
	@Column(name="descripcion")
	private String descripcion;

}
