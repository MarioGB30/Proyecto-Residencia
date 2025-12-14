package com.comite.academico.entity;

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

@Getter
@Setter

@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "categoria_lineamientos")
public class CategoriaLineamiento {
	

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Long id;
	
	@Column(name = "numero_capitulo", nullable = false)
	private String numCapitulo;
	
	@Column(name = "nombre_capitulo", nullable = false)
	private String nombreCapitulo;
	
	 @OneToMany(mappedBy = "categoriaLineamiento", cascade = CascadeType.ALL, orphanRemoval = true)
	 private List<ManualLineamientos> lineamientos = new ArrayList<>();

}
