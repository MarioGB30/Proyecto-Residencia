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
@Table(name = "dictamenes")
public class Dictamen {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Long id;
	
	@Column(name = "fecha")
	private Date fechaDictamen;
	
	@Column(name = "folio", nullable = false, unique = true)
	private String folio;
	
	//ENUM('SE AUTORIZA', 'No SE AUTORIZA', 'SE AUTORIZA POR UNICA OCASIÓN')
	@Column(name = "desicion_final")
	private String desicionFinal;
	
	@Column(name = "refrencia_a", nullable = false)
	private String referencia;
	
	//AGREGAR LUGAR, NUMERO_DICTAMEN
	
	@OneToOne
    @JoinColumn(name = "director_a_id", referencedColumnName = "id", nullable = false)
	//Empleado director_a;
	private Empleado directorA;
	
	
	@OneToOne
    @JoinColumn(name = "recomendacion_id", referencedColumnName = "id", nullable = false)
	Recomendacion recomendacion;
	
}
