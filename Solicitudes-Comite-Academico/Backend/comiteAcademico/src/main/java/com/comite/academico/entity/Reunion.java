package com.comite.academico.entity;

import java.util.ArrayList;
import java.util.Date;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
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
@Entity
@Table(name = "reuniones")
public class Reunion {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Long id;
	
	@Column(name = "fecha", nullable = false, unique = true)
	private Date fecha;
	
	@Column(name = "lugar", nullable = false, unique = true)
	private String lugar;
	
	@OneToMany(mappedBy = "reunion", orphanRemoval = true, fetch = FetchType.EAGER)
	@JsonIgnore // Evita la serialización de esta relación
	private List<Foja> fojasR = new ArrayList<>();
	
	@OneToMany(mappedBy = "reunion", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
	@JsonIgnore // Evita la serialización de esta relación
	private List<Recomendacion> recomendacionesReunion = new ArrayList<>();
	

}
