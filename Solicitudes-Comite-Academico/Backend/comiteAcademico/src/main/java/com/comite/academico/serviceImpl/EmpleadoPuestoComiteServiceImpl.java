package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.comite.academico.dto.EmpleadoPuestoComiteDto;
import com.comite.academico.entity.Empleado;
import com.comite.academico.entity.EmpleadoPuestoComite;
import com.comite.academico.entity.PuestoComite;
import com.comite.academico.mapper.EmpleadoPuestoComiteMapper;
import com.comite.academico.repository.EmpleadoPuestoComiteRepository;
import com.comite.academico.repository.EmpleadoRepository;
import com.comite.academico.repository.PuestoComiteRepository;
import com.comite.academico.service.EmpleadoPuestoComiteService;

@Service
public class EmpleadoPuestoComiteServiceImpl implements EmpleadoPuestoComiteService {

    @Autowired
    private EmpleadoPuestoComiteRepository repository;

    @Autowired
    private EmpleadoRepository empleadoRepository;

    @Autowired
    private PuestoComiteRepository puestoRepository;

    @Override
    public EmpleadoPuestoComiteDto asignarPuestoAEmpleado(EmpleadoPuestoComiteDto dto) {
        Optional<Empleado> empleadoOpt = empleadoRepository.findById(dto.getIdEmpleado());
        Optional<PuestoComite> puestoOpt = puestoRepository.findById(dto.getIdPuesto());

        if (empleadoOpt.isPresent() && puestoOpt.isPresent()) {
            EmpleadoPuestoComite epc = new EmpleadoPuestoComite();
            epc.setEmpleado(empleadoOpt.get());
            epc.setPuestoComite(puestoOpt.get());

            EmpleadoPuestoComite guardado = repository.save(epc);
            return EmpleadoPuestoComiteMapper.toDto(guardado);
        } else {
            throw new RuntimeException("Empleado o Puesto no encontrado");
        }
    }

    @Override
    public void eliminarAsignacion(Long id) {
        repository.deleteById(id);
    }

    @Override
    public List<EmpleadoPuestoComiteDto> obtenerPuestosPorEmpleado(Long idEmpleado) {
        return repository.findByEmpleado_IdEmpleado(idEmpleado)
                         .stream()
                         .map(EmpleadoPuestoComiteMapper::toDto)
                         .collect(Collectors.toList());
    }

    @Override
    public List<EmpleadoPuestoComiteDto> obtenerEmpleadosPorPuesto(Long idPuesto) {
        return repository.findByPuestoComite_IdPuesto(idPuesto)
                         .stream()
                         .map(EmpleadoPuestoComiteMapper::toDto)
                         .collect(Collectors.toList());
    }

    @Override
    public void eliminarPuestoDeEmpleado(Long idEmpleado, Long idPuesto) {
        Optional<EmpleadoPuestoComite> epcOpt = repository.findByEmpleado_IdEmpleadoAndPuestoComite_IdPuesto(idEmpleado, idPuesto);
        if (epcOpt.isPresent()) {
            repository.delete(epcOpt.get());
        } else {
            throw new RuntimeException("La relación empleado-puesto no existe");
        }
    }
}