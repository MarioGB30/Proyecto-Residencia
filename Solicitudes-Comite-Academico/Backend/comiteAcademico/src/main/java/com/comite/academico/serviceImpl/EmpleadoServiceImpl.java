package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.comite.academico.dto.EmpleadoDto;
import com.comite.academico.dto.EmpleadoListadoDto;
import com.comite.academico.dto.PuestoComiteDto;
import com.comite.academico.dto.RolDto;
import com.comite.academico.entity.Empleado;
import com.comite.academico.entity.PuestoComite;
import com.comite.academico.entity.Rol;
import com.comite.academico.entity.Usuario;
import com.comite.academico.mapper.EmpleadoMapper;
import com.comite.academico.repository.EmpleadoRepository;
import com.comite.academico.repository.UsuarioRepository;
import com.comite.academico.service.EmpleadoService;

import jakarta.transaction.Transactional;

@Service
public class EmpleadoServiceImpl implements EmpleadoService {

	@Autowired
	private EmpleadoRepository empleadoRepository;

	@Autowired
	private UsuarioRepository usuarioRepository;

	@Transactional
	@Override
	public EmpleadoDto crearEmpleado(EmpleadoDto empleadoDto) {
		// 1. Crear el empleado sin usuario
		Empleado empleado = EmpleadoMapper.toEntity(empleadoDto);
		Empleado empleadoGuardado = empleadoRepository.save(empleado);

		// 2. Crear el usuario y ligarlo al empleado
		Usuario usuario = new Usuario();
		usuario.setCorreo(empleadoDto.getCorreo());
		usuario.setContrasenia(empleadoDto.getContrasenia());
		usuario.setEmpleado(empleadoGuardado);

		Usuario usuarioGuardado = usuarioRepository.save(usuario);

		// 3. Ligar el usuario al empleado y actualizar
		empleadoGuardado.setUsuario(usuarioGuardado);
		empleadoRepository.save(empleadoGuardado);

		// 4. Retornar DTO sin contraseña
		EmpleadoDto respuesta = EmpleadoMapper.toDto(empleadoGuardado);
		respuesta.setCorreo(usuarioGuardado.getCorreo());
		respuesta.setContrasenia(null);

		return respuesta;
	}

	@Override
	public EmpleadoDto obtenerEmpleadoPorId(Long id) {
		Empleado empleado = empleadoRepository.findById(id).orElse(null);
		return EmpleadoMapper.toDto(empleado);
	}

	@Transactional
	@Override
	public EmpleadoDto actualizarEmpleado(Long id, EmpleadoDto empleadoDto) {
		Empleado empleadoExistente = empleadoRepository.findById(id).orElse(null);
		if (empleadoExistente == null)
			return null;

		empleadoExistente.setClaveEmpleado(empleadoDto.getClaveEmpleado());
		empleadoExistente.setNombreEmpleado(empleadoDto.getNombreEmpleado());
		empleadoExistente.setNumeroCelular(empleadoDto.getNumeroCelular());
		empleadoExistente.setTelefonoFijo(empleadoDto.getTelefonoFijo());

		Usuario usuario = empleadoExistente.getUsuario();
		if (usuario != null) {
			if (empleadoDto.getCorreo() != null) {
				usuario.setCorreo(empleadoDto.getCorreo());
			}
			if (empleadoDto.getContrasenia() != null) {
				usuario.setContrasenia(empleadoDto.getContrasenia());
			}
			usuarioRepository.save(usuario);
		}

		Empleado actualizado = empleadoRepository.save(empleadoExistente);
		return EmpleadoMapper.toDto(actualizado);
	}

	@Transactional
	@Override
	public void eliminarEmpleado(Long id) {
		empleadoRepository.deleteById(id);
	}

	@Override
	public List<EmpleadoDto> listarEmpleados() {
		return empleadoRepository.findAll().stream().map(EmpleadoMapper::toDto).collect(Collectors.toList());
	}

	@Override
	public EmpleadoDto buscarPorClaveEmpleado(String claveEmpleado) {
		Empleado empleado = empleadoRepository.findByClaveEmpleado(claveEmpleado);
		return EmpleadoMapper.toDto(empleado);
	}
	
	
	
	
	
	// Helper de mapeo
	private EmpleadoListadoDto toListadoDto(Empleado e) {
		EmpleadoListadoDto dto = new EmpleadoListadoDto();
		dto.setIdEmpleado(e.getIdEmpleado());
		dto.setClaveEmpleado(e.getClaveEmpleado());
		dto.setNombreEmpleado(e.getNombreEmpleado());
		dto.setNumeroCelular(e.getNumeroCelular());
		dto.setTelefonoFijo(e.getTelefonoFijo());
		dto.setCorreo(e.getUsuario() != null ? e.getUsuario().getCorreo() : null);

		// Puestos
		List<PuestoComiteDto> puestos = e.getEmpleadoPuestosC().stream().map(epc -> {
			if (epc.getPuestoComite() == null)
				return null;
			PuestoComite p = epc.getPuestoComite();
			return new PuestoComiteDto(p.getIdPuesto(), p.getNombre(), p.getDescripcion());
		}).filter(Objects::nonNull).collect(Collectors.toList());
		dto.setPuestos(puestos);

		// Roles
		List<RolDto> roles = e.getEmpleadoRoles().stream().map(er -> {
			Rol r = er.getRol();
			if (r == null)
				return null;
			return new RolDto(r.getIdRol(), r.getNombre());
		}).filter(Objects::nonNull).collect(Collectors.toList());
		dto.setRoles(roles);

		return dto;
	}
	/*
	private EmpleadoListadoDto toListadoDto(Empleado e) {
		EmpleadoListadoDto dto = new EmpleadoListadoDto();
		dto.setIdEmpleado(e.getIdEmpleado());
		dto.setClaveEmpleado(e.getClaveEmpleado());
		dto.setNombreEmpleado(e.getNombreEmpleado());
		dto.setNumeroCelular(e.getNumeroCelular());
		dto.setTelefonoFijo(e.getTelefonoFijo());
		dto.setCorreo(e.getUsuario() != null ? e.getUsuario().getCorreo() : null);

		List<PuestoComiteDto> puestos = e.getEmpleadoPuestosC().stream().map(epc -> {
			if (epc.getPuestoComite() == null)
				return null;
			PuestoComite p = epc.getPuestoComite();
			return new PuestoComiteDto(p.getIdPuesto(), p.getNombre(), p.getDescripcion());
		}).filter(Objects::nonNull).collect(Collectors.toList());

		dto.setPuestos(puestos);
		return dto;
	}
	*/
	

	// Listado para frontend
	public List<EmpleadoListadoDto> listarEmpleadosListado() {
		List<Empleado> empleados = empleadoRepository.findAllWithPuestosAndRoles(); // usa la query con JOIN FETCH
		return empleados.stream().map(this::toListadoDto).collect(Collectors.toList());
	}

	public EmpleadoListadoDto obtenerEmpleadoListadoPorId(Long id) {
		Optional<Empleado> opt = empleadoRepository.findByIdWithPuestosAndRoles(id);
		return opt.map(this::toListadoDto).orElse(null);
	}

}