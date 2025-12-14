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
@Table(name = "puestos_comite")
public class PuestoComite {
	
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long idPuesto;
	
	 @Column(name = "nombre_puesto", nullable = false, unique = true)
	 private String nombre;
	 
	 @Column(name = "descripcion")
	 private String descripcion;
	 
	 @OneToMany(mappedBy = "puestoComite", cascade = CascadeType.ALL, orphanRemoval = true)
	 private List<EmpleadoPuestoComite> puestosCEmpleados = new ArrayList<>();

}
