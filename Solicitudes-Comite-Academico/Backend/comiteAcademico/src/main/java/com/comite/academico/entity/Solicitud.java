package com.comite.academico.entity;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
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
@Table(name = "solicitudes")
public class Solicitud {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Long id;
	
	@Column(name = "folio", nullable = false, unique = true)
	private String folio;
	
	@Column(name = "fecha_creacion", nullable = false)
	private Date fecha_creacion; 
	
	@Column(name = "asunto", nullable = false)
	private String asunto;
	
	//LO QUE SOLICITA EL ALUMNO:
	@Column(name = "descripcion_sol", nullable = false)
	private String descripcion_sol;
	/*
	@Column(name = "motivos_generales", nullable = false)
	private String motivosGenerales;
	*/
	
	@Column(name = "motivos_academicos")
	private String motivosAcademicos;

	@Column(name = "motivos_personales")
	private String motivosPersonales;

	@Column(name = "otros_motivos")
	private String otrosMotivos = "n/a";
	
	
	//ENUM
	@Column(name = "estado_sol", nullable = false)
	private String estadoSol;
	
	@ManyToOne
    @JoinColumn(name = "alumno_id", referencedColumnName = "id", nullable = false)
	private Alumno alumno;
	//alumnos_id;

	
	@OneToOne(mappedBy = "solicitud")
	private Recomendacion recomendacion;

}
