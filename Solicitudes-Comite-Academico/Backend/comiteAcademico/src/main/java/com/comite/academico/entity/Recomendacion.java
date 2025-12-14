package com.comite.academico.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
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
@Table(name = "recomendaciones")

public class Recomendacion {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Long id;
	
	@Column(name ="numero_rec", nullable = false, unique = true)
	private int numeroRecomendacion;
	
	@Column(name = "folio", nullable = false, unique = true)
	private String folio;
	/*
	@Column(name = "motivos", nullable = false)
	private String motivosRec;
	*/
	@Column(name = "se_recomienda", nullable = false)
	private boolean seRecomienda;
	
	@Column(name = "motivos", nullable = false)
	private String motivosRecomendacion;
	
	@OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "solicitud_id", referencedColumnName = "id", nullable = false)
	private Solicitud solicitud;
	
	@OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "presidenteComite_id", referencedColumnName = "id", nullable = false)
	private Empleado presidenteComite;
	
	@ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "reunion_id", referencedColumnName = "id", nullable = false)
	private Reunion reunion;
	
	@OneToOne(mappedBy = "recomendacion")
	private Dictamen dictamen;
}
