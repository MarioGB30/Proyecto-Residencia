package com.itch.tw.tutorias.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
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
@Table(name = "empleados")
public class Empleado {
	
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long idEmpleado;

    @Column(name = "clave_empleado", nullable = false, unique = true, length = 8)
    private String claveEmpleado;

    @Column(name = "nombre_completo", nullable = false, length = 150)
    private String nombreEmpleado;
    
    @Column(name = "celular", length = 10)
    private String numeroCelular;
    
 // 🔥 Relación: un empleado tiene un puesto
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "id_puesto", nullable = false)
    private Puesto puesto;
}