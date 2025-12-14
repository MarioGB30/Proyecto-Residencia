package com.comite.academico.entity;


import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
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
@Table(name = "manual_lineamientos")
public class ManualLineamientos {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "id")
	private Long id;
	/*
	@Column(name = "codigo_lineamiento", nullable = false, unique = true)
	private String codigoLineamiento;
	*/
	@Column(name = "sub_capitulo", nullable = false)
	private String subCapitulo;
	//private String numlineamiento;
	
	@Column(name = "descripcion", nullable = false, columnDefinition = "TEXT")
	private String descripcion;
	
	/*
	@ManyToOne
	@JoinColumn(name = "categoria_id", referencedColumnName = "id",  nullable = false)
	private CategoriaLineamiento catgeoriaLineamiento;
	*/
	@ManyToOne(cascade = CascadeType.ALL)
	@JoinColumn(name = "categoria_id", referencedColumnName = "id")
	private CategoriaLineamiento categoriaLineamiento;
	
	

}
