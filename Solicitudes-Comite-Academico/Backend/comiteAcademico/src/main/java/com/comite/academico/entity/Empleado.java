package com.comite.academico.entity;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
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

    @Column(name = "telefono_fijo", length = 10)
    private String telefonoFijo;
    
    @OneToOne(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "usuario_id", referencedColumnName = "id", unique = true)
    private Usuario usuario;
    
    @OneToMany(mappedBy = "empleado", cascade = CascadeType.ALL, orphanRemoval = true)
    //@Fetch(FetchMode.SUBSELECT)
    private Set<EmpleadoRol> empleadoRoles;
    
    @OneToMany(mappedBy = "empleado", cascade = CascadeType.ALL, orphanRemoval = true)
    //@Fetch(FetchMode.SUBSELECT)
    private Set<EmpleadoPuestoComite> empleadoPuestosC ;
    
    @OneToMany(mappedBy = "presidenteComite", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Recomendacion> recomendacionesPresiente = new ArrayList<>();
    
    @OneToOne(mappedBy = "empleado")
    private FirmaQR firmaQR;
    
    @OneToMany(mappedBy = "directorA")
    private List<Dictamen> directDictamenes = new ArrayList<>();
    
}
