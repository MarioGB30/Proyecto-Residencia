package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.comite.academico.dto.AlumnoDto;
import com.comite.academico.entity.Alumno;
import com.comite.academico.entity.Carrera;
import com.comite.academico.entity.Usuario;
import com.comite.academico.mapper.AlumnoMapper;
import com.comite.academico.repository.AlumnoRepository;
import com.comite.academico.repository.CarreraRepository;
import com.comite.academico.repository.UsuarioRepository;
import com.comite.academico.service.AlumnoService;

import jakarta.transaction.Transactional;

@Service
public class AlumnoServiceImpl implements AlumnoService{
	
	@Autowired
    private AlumnoRepository alumnoRepository;
	@Autowired
    private UsuarioRepository usuarioRepository;
    @Autowired
    private CarreraRepository carreraRepository;
	
	/*
	@Override
    public AlumnoDto crearAlumno(AlumnoDto alumnoDto) {
        Usuario usuario = alumnoDto.getUsuarioId() != null ? usuarioRepository.findById(alumnoDto.getUsuarioId()).orElse(null) : null;
        Carrera carrera = carreraRepository.findById(alumnoDto.getCarreraId()).orElse(null);
        Alumno alumno = AlumnoMapper.toEntity(alumnoDto, usuario, carrera);
        Alumno alumnoGuardado = alumnoRepository.save(alumno);
        return AlumnoMapper.toDto(alumnoGuardado);
    }*/
    
    @Transactional
    @Override
    public AlumnoDto crearAlumno(AlumnoDto alumnoDto) {
        Carrera carrera = carreraRepository.findById(alumnoDto.getCarreraId()).orElse(null);

        // 1. Crear el alumno (sin usuario aún)
        Alumno alumno = new Alumno();
        alumno.setNumeroControl(alumnoDto.getNumeroControl());
        alumno.setNombreAlumno(alumnoDto.getNombreAlumno());
        
        alumno.setSemestre(alumnoDto.getSemestre());
        alumno.setNumeroCelular(alumnoDto.getNumeroCelular());
        alumno.setTelefonoFijo(alumnoDto.getTelefonoFijo());
        alumno.setCarrera(carrera);

        Alumno alumnoGuardado = alumnoRepository.save(alumno);

        // 2. Crear el usuario y ligarlo al alumno
        Usuario usuario = new Usuario();
        usuario.setCorreo(alumnoDto.getCorreo());
        usuario.setContrasenia(alumnoDto.getContrasenia());
        usuario.setAlumno(alumnoGuardado);

        Usuario usuarioGuardado = usuarioRepository.save(usuario);

        // 3. Ligar el usuario al alumno y actualizar el alumno
        alumnoGuardado.setUsuario(usuarioGuardado);
        alumnoRepository.save(alumnoGuardado);

        // 4. Retornar el DTO sin la contraseña
        AlumnoDto respuesta = AlumnoMapper.toDto(alumnoGuardado);
        respuesta.setCorreo(usuarioGuardado.getCorreo());
        respuesta.setContrasenia(null); // No retornar contraseña nunca

        return respuesta;
        
    }


    @Override
    public AlumnoDto obtenerAlumnoPorId(Long id) {
        Alumno alumno = alumnoRepository.findById(id).orElse(null);
        return AlumnoMapper.toDto(alumno);
    }

    /*
    @Override
    public AlumnoDto actualizarAlumno(Long id, AlumnoDto alumnoDto) {
        Alumno alumnoExistente = alumnoRepository.findById(id).orElse(null);
        if (alumnoExistente == null) return null;
        Usuario usuario = alumnoDto.getUsuarioId() != null ? usuarioRepository.findById(alumnoDto.getUsuarioId()).orElse(null) : null;
        Carrera carrera = carreraRepository.findById(alumnoDto.getCarreraId()).orElse(null);

        alumnoExistente.setNumeroControl(alumnoDto.getNumeroControl());
        alumnoExistente.setNombreAlumno(alumnoDto.getNombreAlumno());
        alumnoExistente.setSemestre(alumnoDto.getSemestre());
        alumnoExistente.setNumeroCelular(alumnoDto.getNumeroCelular());
        alumnoExistente.setTelefonoFijo(alumnoDto.getTelefonoFijo());
        alumnoExistente.setUsuario(usuario);
        alumnoExistente.setCarrera(carrera);

        Alumno actualizado = alumnoRepository.save(alumnoExistente);
        return AlumnoMapper.toDto(actualizado);
    }
    */
    @Override
    public AlumnoDto actualizarAlumno(Long id, AlumnoDto alumnoDto) {
        Alumno alumnoExistente = alumnoRepository.findById(id).orElse(null);
        if (alumnoExistente == null) return null;

        Carrera carrera = carreraRepository.findById(alumnoDto.getCarreraId()).orElse(null);

        alumnoExistente.setNumeroControl(alumnoDto.getNumeroControl());
        alumnoExistente.setNombreAlumno(alumnoDto.getNombreAlumno());
        alumnoExistente.setSemestre(alumnoDto.getSemestre());
        alumnoExistente.setNumeroCelular(alumnoDto.getNumeroCelular());
        alumnoExistente.setTelefonoFijo(alumnoDto.getTelefonoFijo());
        alumnoExistente.setCarrera(carrera);

        // Si quieres actualizar el correo o contraseña, hazlo sobre el usuario ligado
        Usuario usuario = alumnoExistente.getUsuario();
        if (usuario != null) {
            if (alumnoDto.getCorreo() != null) {
                usuario.setCorreo(alumnoDto.getCorreo());
            }
            if (alumnoDto.getContrasenia() != null) {
                usuario.setContrasenia(alumnoDto.getContrasenia());
            }
            usuarioRepository.save(usuario);
        }

        Alumno actualizado = alumnoRepository.save(alumnoExistente);
        return AlumnoMapper.toDto(actualizado);
    }

    @Transactional
    @Override
    public void eliminarAlumno(Long id) {
        alumnoRepository.deleteById(id);
    }

    @Override
    public List<AlumnoDto> listarAlumnos() {
        List<Alumno> alumnos = alumnoRepository.findAll();
        return alumnos.stream()
                .map(AlumnoMapper::toDto)
                .collect(Collectors.toList());
    }
    
    
    @Override
    public AlumnoDto buscarPorNumeroControl(String numeroControl) {
        Alumno alumno = alumnoRepository.findByNumeroControl(numeroControl);
        return AlumnoMapper.toDto(alumno);
    }
    
    

}
