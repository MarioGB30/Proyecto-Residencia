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
@Table(name = "tutor_tutorado")
public class TutorTutorado {
	
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_tutoria")
    private Long idTutoria;

    // Relación con el maestro (muchas tutorías pueden tener un mismo maestro)
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "maestro_id", nullable = false)
    private Maestro maestro;

    // Relación con el alumno (un alumno puede tener varias tutorías a lo largo del tiempo)
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "alumno_id", nullable = false)
    private Alumno alumno;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "semestre_id"/*nullable = false*/)
    private Semestre semestre;
    
    @Column(name = "estado"/*nullable = false*/)
    private String estado;
    


}
