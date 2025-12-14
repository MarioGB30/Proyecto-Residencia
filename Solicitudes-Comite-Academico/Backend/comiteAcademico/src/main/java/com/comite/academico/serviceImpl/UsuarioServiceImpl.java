package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.comite.academico.dto.UsuarioDto;
import com.comite.academico.entity.Alumno;
import com.comite.academico.entity.Usuario;
import com.comite.academico.mapper.UsuarioMapper;
import com.comite.academico.repository.AlumnoRepository;
import com.comite.academico.repository.UsuarioRepository;
import com.comite.academico.service.UsuarioService;

@Service
public class UsuarioServiceImpl implements UsuarioService {

    @Autowired
    private UsuarioRepository usuarioRepository;
    @Autowired
    private AlumnoRepository alumnoRepository;

    @Override
    public UsuarioDto crearUsuario(UsuarioDto usuarioDto) {
        Alumno alumno = usuarioDto.getAlumnoId() != null ? alumnoRepository.findById(usuarioDto.getAlumnoId()).orElse(null) : null;
        Usuario usuario = UsuarioMapper.toEntity(usuarioDto, alumno);
        Usuario usuarioGuardado = usuarioRepository.save(usuario);
        return UsuarioMapper.toDto(usuarioGuardado);
    }

    @Override
    public UsuarioDto obtenerUsuarioPorId(Long id) {
        Usuario usuario = usuarioRepository.findById(id).orElse(null);
        return UsuarioMapper.toDto(usuario);
    }

    @Override
    public UsuarioDto actualizarUsuario(Long id, UsuarioDto usuarioDto) {
        Usuario usuarioExistente = usuarioRepository.findById(id).orElse(null);
        if (usuarioExistente == null) return null;
        Alumno alumno = usuarioDto.getAlumnoId() != null ? alumnoRepository.findById(usuarioDto.getAlumnoId()).orElse(null) : null;
        usuarioExistente.setCorreo(usuarioDto.getCorreo());
        usuarioExistente.setContrasenia(usuarioDto.getContrasenia());
        usuarioExistente.setAlumno(alumno);
        Usuario actualizado = usuarioRepository.save(usuarioExistente);
        return UsuarioMapper.toDto(actualizado);
    }

    @Override
    public void eliminarUsuario(Long id) {
        usuarioRepository.deleteById(id);
    }

    @Override
    public List<UsuarioDto> listarUsuarios() {
        List<Usuario> usuarios = usuarioRepository.findAll();
        return usuarios.stream()
                .map(UsuarioMapper::toDto)
                .collect(Collectors.toList());
    }
}