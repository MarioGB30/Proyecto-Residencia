package com.comite.academico.dto;

import com.comite.academico.entity.Empleado;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class FirmaQRDto {
    private Long idFirma;
    private String rutaFirma;
    //private Empleado empleado; // Incluye todos los datos del empleado
    private EmpleadoSimpleDto empleado; // ← Usar DTO simple, no la entidad completa
}

