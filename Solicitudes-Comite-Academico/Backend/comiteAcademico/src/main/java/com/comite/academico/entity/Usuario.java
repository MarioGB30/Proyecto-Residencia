package com.comite.academico.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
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
@Table(name="usuarios")
public class Usuario {
	
	@Id 
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	@Column(name = "id")
	private Long idUsuario;
	
	@Column(name = "correo", nullable = false, unique = true, length = 150)
	private String correo;
	
	@Column(name = "contrasenia", nullable = false, length = 255)
	private String contrasenia;
	
	@OneToOne(mappedBy = "usuario", cascade = CascadeType.ALL)
    private Alumno alumno;
	
	
	@OneToOne(mappedBy = "usuario", cascade = CascadeType.ALL)
    private Empleado empleado;
    
}
