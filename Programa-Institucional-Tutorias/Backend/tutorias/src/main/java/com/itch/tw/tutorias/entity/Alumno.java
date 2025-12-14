package com.itch.tw.tutorias.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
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
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "alumno")
public class Alumno {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	// CREAR LAS COLUMNAS DE LA BASE DE DATOS
	@Column(name = "nombre_alumno")
	private String nombreAlumno;

	@Column(name = "apellido_alumno")
	private String apellidosAlumno;

	@Column(name = "email")
	private String email;

	@Column(name = "semestre")
	private Integer semestre;

	@Column(name = "numeroControl")
	private String numeroControl;
	
	// 🔹 Nuevo campo sexo (Enum)
    @Enumerated(EnumType.STRING)
    @Column(length = 15)
    private Sexo sexo;
	
	// Relación con Carrera (foránea)
    @ManyToOne
    @JoinColumn(name = "id_carrera")
    private Carrera carrera;
	

	private int getYearOfRegistration(String numeroControl) {

		int yearOfRegistration = Integer.parseInt(numeroControl.substring(0, 2));

		return yearOfRegistration;
	}
}

