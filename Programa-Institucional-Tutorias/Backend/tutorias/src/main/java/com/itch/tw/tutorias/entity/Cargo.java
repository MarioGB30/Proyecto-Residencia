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
@Table(name="cargo")
public class Cargo {
	
	@Id 
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long idCargo;
	
	
	@Column(name="nombreCargo")
	private String nombreCargo;
	
	@Column(name="descripcionCargo")
	private String descripcion;

}
