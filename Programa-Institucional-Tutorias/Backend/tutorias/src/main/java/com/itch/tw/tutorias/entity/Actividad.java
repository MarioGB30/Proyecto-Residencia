package com.itch.tw.tutorias.entity;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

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
@Table(name="actividad")
public class Actividad {
	

	@Id 
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long idActividad;
	
	
	@Column(name="nombreActividad")
	private String nombreActividad;
	
	@Column(name="descripcionActividad")
	private String descripcionActividad;
	
	
	@Column(name = "numero_semana")
	private int numeroSemana;

	@Column(name = "fecha")
	private LocalDate fecha;

	@OneToMany(mappedBy = "actividad", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ActividadMaterial> actividadMateriales = new ArrayList<>();
	
	@OneToMany(mappedBy = "actividad", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ActividadResponsable> actividadResponsables = new ArrayList<>();
	
	@OneToMany(mappedBy = "actividad", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ActividadEvidencia> actividadEvidencias = new ArrayList<>();
	

	@OneToMany(mappedBy = "actividad", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ActividadAlumno> actividadAlumnos = new ArrayList<>();
	
	@JsonIgnore
	@OneToMany(mappedBy = "actividad", cascade = CascadeType.ALL, orphanRemoval = true)
	private List<SemestreActividad> actividadSemestres = new ArrayList<>();
	
	@OneToMany(mappedBy = "actividad", cascade = CascadeType.ALL, orphanRemoval = true)
	private List<CarreraActividad> actividadCarreras = new ArrayList<>(); 
	
	public Actividad(Long idActividad) {
	    this.idActividad = idActividad;
	}
	
	// Métodos helper para manejar las relaciones
    public void addActividadAlumno(ActividadAlumno actividadAlumno) {
        actividadAlumnos.add(actividadAlumno);
        actividadAlumno.setActividad(this);
    }
    
    public void removeActividadAlumno(ActividadAlumno actividadAlumno) {
        actividadAlumnos.remove(actividadAlumno);
        actividadAlumno.setActividad(null);
    }
	

}
