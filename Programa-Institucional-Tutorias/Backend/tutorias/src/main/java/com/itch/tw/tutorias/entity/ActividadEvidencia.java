package com.itch.tw.tutorias.entity;

import com.itch.tw.tutorias.compositeKey.ActividadEvidenciaId;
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
@Table(name = "actividad_evidencia")
public class ActividadEvidencia {

	@EmbeddedId
	private ActividadEvidenciaId id;

	@ManyToOne
	@MapsId("idActividad") // Enlaza con la clave compuesta
	@JoinColumn(name = "id_actividad", nullable = false)
	private Actividad actividad;

	@ManyToOne
	@MapsId("idEvidencia") // Enlaza con la clave compuesta
	@JoinColumn(name = "id_evidencia", nullable = false)
	private Evidencia evidencia;

}
