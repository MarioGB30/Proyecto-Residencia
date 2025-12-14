package com.comite.academico.dto;

import java.util.List;

import com.comite.academico.entity.Foja;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class LibroDto {
    private Long id;
    private String anio;
    private String nombreLibro;
    private List<Foja> fojasLibros;
}