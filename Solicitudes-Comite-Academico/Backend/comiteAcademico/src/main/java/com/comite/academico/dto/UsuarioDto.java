package com.comite.academico.dto;

import com.comite.academico.entity.Alumno;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class UsuarioDto {
    private Long idUsuario;
    private String correo;
    private String contrasenia;
    private Long alumnoId; // Solo el id del alumno relacionado, puede ser null
}
