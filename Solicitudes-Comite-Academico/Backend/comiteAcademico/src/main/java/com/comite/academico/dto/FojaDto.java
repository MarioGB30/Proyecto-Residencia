package com.comite.academico.dto;

import com.comite.academico.entity.Libro;
import com.comite.academico.entity.Reunion;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class FojaDto {
    private Long id;
    private String numeroFoja;
    private String mes;
    private boolean esExtratemporal;
    private Reunion reunion;
    private Libro libro;  // Este campo es obligatorio
}
