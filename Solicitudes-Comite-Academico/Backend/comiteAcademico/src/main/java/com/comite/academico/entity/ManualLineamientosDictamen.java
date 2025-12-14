package com.comite.academico.entity;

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
@Table(name = "manual_lineamientos_dictamenes")
public class ManualLineamientosDictamen {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Relación con Dictamen
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "dictamen_id", nullable = false)
    private Dictamen dictamen;

    // Relación con ManualLineamientos
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "manual_lineamiento_id", nullable = false)
    private ManualLineamientos manualLineamiento;
}
