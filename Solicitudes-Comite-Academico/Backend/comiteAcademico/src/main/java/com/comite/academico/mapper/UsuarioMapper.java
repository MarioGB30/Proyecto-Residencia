package com.comite.academico.mapper;

import com.comite.academico.dto.UsuarioDto;
import com.comite.academico.entity.Alumno;
import com.comite.academico.entity.Usuario;

public class UsuarioMapper {

    public static UsuarioDto toDto(Usuario usuario) {
        if (usuario == null) {
            return null;
        }
        UsuarioDto dto = new UsuarioDto();
        dto.setIdUsuario(usuario.getIdUsuario());
        dto.setCorreo(usuario.getCorreo());
        dto.setContrasenia(usuario.getContrasenia());
        dto.setAlumnoId(usuario.getAlumno() != null ? usuario.getAlumno().getIdAlumno() : null);
        return dto;
    }

    public static Usuario toEntity(UsuarioDto dto, Alumno alumno) {
        if (dto == null) {
            return null;
        }
        Usuario usuario = new Usuario();
        usuario.setIdUsuario(dto.getIdUsuario());
        usuario.setCorreo(dto.getCorreo());
        usuario.setContrasenia(dto.getContrasenia());
        usuario.setAlumno(alumno); // Puedes buscar el alumno antes si es necesario
        return usuario;
    }
}
