package com.comite.academico.dto;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RecomendacionDto {
    private Long solicitudId;
    private Long presidenteId; // si no se manda, backend busca el presidente automáticamente
    private Long reunionId;    // para asociar a reunión existente
    private boolean seRecomienda;
    private String motivosRecomendacion;
    private List<Long> lineamientoIds;
}


/*
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RecomendacionDto {
    private Long id;
    private int numeroRecomendacion;
    private String folio;
    private boolean seRecomienda;
    private String motivosRecomendacion;

    // Solo IDs y nombres, no toda la entidad
    private Long solicitudId;
    private String solicitudFolio;

    private Long presidenteId;
    private String presidenteNombre;

    private Long reunionId;
    private String reunionLugar;
}
*/

/*
package com.comite.academico.dto;

import com.comite.academico.entity.Empleado;
import com.comite.academico.entity.Reunion;
import com.comite.academico.entity.Solicitud;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class RecomendacionDto {
    private Long id;
    private int numeroRecomendacion;
    private String folio;
    //private String motivosRec;
    private boolean seRecomienda;
    private String motivosRecomendacion;
    private Solicitud solicitud;
    private Empleado presidenteComite;
    private Reunion reunion;
}
*/
