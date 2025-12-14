package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.comite.academico.dto.EmpleadoRolDto;
import com.comite.academico.dto.RolDto;
import com.comite.academico.entity.Empleado;
import com.comite.academico.entity.EmpleadoRol;
import com.comite.academico.entity.Rol;
import com.comite.academico.mapper.EmpleadoRolMapper;
import com.comite.academico.repository.EmpleadoRepository;
import com.comite.academico.repository.EmpleadoRolRepository;
import com.comite.academico.repository.RolRepository;
import com.comite.academico.service.EmpleadoRolService;

@Service
public class EmpleadoRolServiceImpl implements EmpleadoRolService {

    @Autowired
    private EmpleadoRolRepository empleadoRolRepository;

    @Autowired
    private EmpleadoRepository empleadoRepository;

    @Autowired
    private RolRepository rolRepository;

    @Override
    public EmpleadoRolDto asignarRolAEmpleado(EmpleadoRolDto dto) {
        EmpleadoRol empleadoRol = EmpleadoRolMapper.toEntity(dto);

        Optional<Empleado> empleadoOpt = empleadoRepository.findById(dto.getIdEmpleado());
        Optional<Rol> rolOpt = rolRepository.findById(dto.getIdRol());

        if (empleadoOpt.isPresent() && rolOpt.isPresent()) {
            empleadoRol.setEmpleado(empleadoOpt.get());
            empleadoRol.setRol(rolOpt.get());

            EmpleadoRol guardado = empleadoRolRepository.save(empleadoRol);
            return EmpleadoRolMapper.toDto(guardado);
        } else {
            throw new RuntimeException("Empleado o Rol no encontrado");
        }
    }

    @Override
    public void eliminarAsignacion(Long id) {
        Optional<EmpleadoRol> empleadoRolOpt = empleadoRolRepository.findById(id);

        if (empleadoRolOpt.isPresent()) {
            empleadoRolRepository.deleteById(id);
        } else {
            throw new RuntimeException("La asignación con id " + id + " no existe");
        }
    }

    @Override
    public List<EmpleadoRolDto> obtenerRolesPorEmpleado(Long idEmpleado) {
        List<EmpleadoRol> relaciones = empleadoRolRepository.findByEmpleadoId(idEmpleado);
        return relaciones.stream()
                .map(EmpleadoRolMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<EmpleadoRolDto> obtenerEmpleadosPorRol(Long idRol) {
        List<EmpleadoRol> relaciones = empleadoRolRepository.findByRolId(idRol);
        return relaciones.stream()
                .map(EmpleadoRolMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public void eliminarRolDeEmpleado(Long empleadoId, Long rolId) {
        Optional<EmpleadoRol> empleadoRolOpt = empleadoRolRepository.findByEmpleadoIdAndRolId(empleadoId, rolId);

        if (empleadoRolOpt.isPresent()) {
            empleadoRolRepository.delete(empleadoRolOpt.get());
        } else {
            throw new RuntimeException("La relación empleado-rol no existe");
        }
    }
    
    
    @Override
    public List<RolDto> obtenerRolesNoAsignados(Long idEmpleado) {
        // Obtener todos los roles
        List<Rol> todosRoles = rolRepository.findAll();

        // Obtener los IDs de los roles ya asignados al empleado
        List<Long> rolesAsignadosIds = empleadoRolRepository.findByEmpleadoId(idEmpleado)
                .stream()
                .map(er -> er.getRol().getIdRol())
                .collect(Collectors.toList());

        // Filtrar roles no asignados y mapear a DTO
        return todosRoles.stream()
                .filter(rol -> !rolesAsignadosIds.contains(rol.getIdRol()))
                .map(rol -> new RolDto(rol.getIdRol(), rol.getNombre()))
                .collect(Collectors.toList());
    }
}