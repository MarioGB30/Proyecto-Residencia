package com.itch.tw.tutorias.entity;

import java.time.LocalDate;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "actividad_alumno")
public class ActividadAlumno {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "actividad_id", nullable = false)
    private Actividad actividad;
    
    @Column(name = "alumno_id", nullable = false)
    private Long alumnoId;  // ID del alumno (viene del microservicio de Alumnos)
    
   
    
    @Transient
    private AlumnoDto alumnoData;
    
    // Constructor para crear una nueva actividad de alumno
    public ActividadAlumno(Long alumnoId, Actividad actividad, int numeroSemana) {
        this.alumnoId = alumnoId;
        this.actividad = actividad;
        
    }
}
