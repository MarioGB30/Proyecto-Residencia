package com.itch.tw.tutorias.compositeKey;

import java.io.Serializable;
import java.util.Objects;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Embeddable
public class ActividadResponsableId implements Serializable {
	
	@Column(name = "id_actividad")
    private Long idActividad;
    
    @Column(name = "id_responsable")
    private Long idResponsable;

    // Getters y setters
    
    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        ActividadResponsableId that = (ActividadResponsableId) o;
        return Objects.equals(idActividad, that.idActividad) &&
               Objects.equals(idResponsable, that.idResponsable);
    }

    @Override
    public int hashCode() {
        return Objects.hash(idActividad, idResponsable);
    }
}
