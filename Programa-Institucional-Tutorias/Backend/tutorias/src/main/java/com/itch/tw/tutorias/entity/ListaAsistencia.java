package com.itch.tw.tutorias.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrePersist;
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
@Table(name="lista_asistencia")
public class ListaAsistencia {
	
	@Id 
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	private Long idListaAsistencia;
	
	@Column(name = "fecha")
	private LocalDate fecha;
	
	@Column(name = "semana")
	private String semana;
	
	@Column(name = "periodo")
	private String periodo;
	
	// nuevo campo
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;
	
	@PrePersist
    public void prePersist() {
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
    }
	
	
	@ManyToOne
	@JoinColumn(name = "id_Semestre_Actividad")
	private SemestreActividad semestreActividad;
	
	
	
	@ManyToOne
	@JoinColumn(name = "idTutor")
	private Maestro tutor;
	
	/*
	@ManyToOne
	@JoinColumn(name = "idActividad")
	private Actividad actividad;
	*/
	
	@OneToMany(mappedBy = "listaAsistencia", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<DetalleAsistencia> detallesAsistencia;

}
