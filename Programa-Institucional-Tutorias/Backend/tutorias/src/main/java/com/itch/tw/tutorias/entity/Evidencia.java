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

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "evidencia")
public class Evidencia {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idEvidencia;

    @Column(name = "descripcionEvidencia")
    private String descripcion;

    @OneToMany(mappedBy = "evidencia", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ActividadEvidencia> actividadEvidencias = new ArrayList<>();

    public Evidencia(Long idEvidencia) {
        this.idEvidencia = idEvidencia;
    }

    public Evidencia(Long idEvidencia, String descripcion) {
        this.idEvidencia = idEvidencia;
        this.descripcion = descripcion;
    }
}
