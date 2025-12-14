package com.itch.tw.tutorias.entity;

import com.itch.tw.tutorias.compositeKey.ActividadResponsableId;

import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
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
@Table(name = "actividad_responsable")
public class ActividadResponsable {

    @EmbeddedId
    private ActividadResponsableId id;

    @ManyToOne
    @MapsId("idActividad")
    @JoinColumn(name = "id_actividad", nullable = false)
    private Actividad actividad;

    @ManyToOne
    @MapsId("idResponsable")
    @JoinColumn(name = "id_responsable", nullable = false)
    private Responsable responsable;
}

