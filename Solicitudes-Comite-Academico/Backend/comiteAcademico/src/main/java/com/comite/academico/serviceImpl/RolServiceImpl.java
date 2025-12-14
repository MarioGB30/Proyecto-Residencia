package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.comite.academico.dto.RolDto;
import com.comite.academico.entity.Rol;
import com.comite.academico.mapper.RolMapper;
import com.comite.academico.repository.RolRepository;
import com.comite.academico.service.RolService;

@Service
public class RolServiceImpl implements RolService {

    @Autowired
    private RolRepository rolRepository;

    @Override
    public RolDto crearRol(RolDto rolDto) {
        Rol existente = rolRepository.findByNombre(rolDto.getNombre());
        if (existente != null) {
            throw new RuntimeException("El nombre de rol ya está registrado.");
        }
        Rol rol = RolMapper.toEntity(rolDto);
        Rol guardado = rolRepository.save(rol);
        return RolMapper.toDto(guardado);
    }

    @Override
    public RolDto obtenerRolPorId(Long id) {
        Rol rol = rolRepository.findById(id).orElse(null);
        return RolMapper.toDto(rol);
    }

    @Override
    public RolDto actualizarRol(Long id, RolDto rolDto) {
        Rol rolExistente = rolRepository.findById(id).orElse(null);
        if (rolExistente == null) return null;
        rolExistente.setNombre(rolDto.getNombre());
        Rol actualizado = rolRepository.save(rolExistente);
        return RolMapper.toDto(actualizado);
    }

    @Override
    public void eliminarRol(Long id) {
        rolRepository.deleteById(id);
    }

    @Override
    public List<RolDto> listarRoles() {
        List<Rol> roles = rolRepository.findAll();
        return roles.stream().map(RolMapper::toDto).collect(Collectors.toList());
    }

    @Override
    public RolDto buscarPorNombre(String nombre) {
        Rol rol = rolRepository.findByNombre(nombre);
        return RolMapper.toDto(rol);
    }
}