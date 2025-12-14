package com.itch.tw.tutorias.entity;

import java.util.ArrayList;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


//ESTA CLASE SE REFIERE AL MATERIAL DE APOYO EN LAS ACTIVIDADES

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "material")
public class Material {
	
	@Id 
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long idMaterial;

	
	@Column(name="descripcionMaterial")
	private String descripcion;
	
	@OneToMany(mappedBy = "material", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ActividadMaterial> actividadMateriales = new ArrayList<>();

}
