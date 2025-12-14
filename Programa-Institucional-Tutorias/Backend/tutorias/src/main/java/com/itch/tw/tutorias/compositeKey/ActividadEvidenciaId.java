package com.itch.tw.tutorias.compositeKey;

import java.io.Serializable;

import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Embeddable
public class ActividadEvidenciaId implements Serializable{
	private Long idActividad;
	private Long idEvidencia;
}
