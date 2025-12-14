package com.comite.academico.dto;

import java.util.Date;

import com.comite.academico.entity.Empleado;
import com.comite.academico.entity.Recomendacion;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;



@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class DictamenDto {
    private Long id;
    private Date fechaDictamen;
    private String folio;
    private String desicionFinal;
    private String referencia;
    private Long directorAId; // CAMBIAR: usar ID en lugar de objeto completo
    private Long recomendacionId; // CAMBIAR: usar ID en lugar de objeto completo
    private String lugar; // AGREGAR si es necesario
    private String numeroDictamen; // AGREGAR si es necesario
}
/*
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class DictamenDto {
    private Long id;
    private Date fechaDictamen;
    private String folio;
    private String desicionFinal;
    private String referencia;
    private Empleado director_a;
    private Recomendacion recomendacion;
}
*/
