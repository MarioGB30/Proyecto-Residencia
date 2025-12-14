package com.comite.academico.entity;

import java.util.ArrayList;
import java.util.List;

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

@Getter
@Setter

@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "fojas")
public class Foja {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Long id;
	
	@Column(name = "numero_foja", nullable = false, unique = true)
	private String numeroFoja;
	
	@Column(name = "mes", nullable = false, unique = true)
	private String mes;
	
	@Column(name = "es_extratemporal", nullable = false, unique = true)
	private boolean esExtratemporal;
	
	@ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "reunion_id", referencedColumnName = "id", nullable = false)
	private Reunion reunion;
	
	@ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "libro_id", referencedColumnName = "id", nullable = false)
	Libro libro;
	
	/*
	@OneToMany(mappedBy = "fojasLibros", cascade = CascadeType.ALL)
	private List<Libro> libroF = new ArrayList<>();
	*/

}
