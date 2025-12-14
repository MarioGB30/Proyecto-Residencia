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
@Table(name="maestro")
public class Maestro {
	
	@Id 
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long idMaestro;
	
	
	@Column(name="clave_maestro", unique = true, length = 10)
	private String claveMaestro;
	
	
	@Column(name="nombre")
	private String nombre;
	
	// 🔹 Nuevo campo sexo (Enum)
    @Enumerated(EnumType.STRING)
    @Column(length = 15)
    private Sexo sexo;
	
	@Column(name="rfc", unique = true, length = 15)
	private String rfc;
	
	@Column(name="es_tutor", columnDefinition = "TINYINT(1)")
	private boolean esTutor;
	
	@ManyToOne
	@JoinColumn(name = "idEspecialidad")
	private Especialidad especialidad;
	
	@ManyToOne
	@JoinColumn(name = "id_aulaHorario")
	private AulaHorario aulaHorario;
	
	@OneToOne
    @JoinColumn(name = "id_user", unique = true)
    private User user;   // nuevo ❗
	
	
}
