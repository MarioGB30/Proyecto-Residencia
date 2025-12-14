package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.dto.EmpleadoDto;
import com.itch.tw.tutorias.dto.EmpleadoPuestoDto;
import com.itch.tw.tutorias.entity.Empleado;
import com.itch.tw.tutorias.entity.Puesto;
import com.itch.tw.tutorias.mapper.EmpleadoMapper;
import com.itch.tw.tutorias.repository.EmpleadoRepository;
import com.itch.tw.tutorias.repository.PuestoRepository;
import com.itch.tw.tutorias.service.EmpleadoService;

@Service
public class EmpleadoServiceImpl implements EmpleadoService {

    @Autowired
    private EmpleadoRepository empleadoRepository;

    @Autowired
    private PuestoRepository puestoRepository;

    @Override
    public EmpleadoDto crearEmpleado(EmpleadoDto dto) {

        if (empleadoRepository.existsByClaveEmpleado(dto.getClaveEmpleado())) {
            throw new RuntimeException("El empleado con clave '" + dto.getClaveEmpleado() + "' ya existe");
        }

        Puesto puesto = puestoRepository.findById(dto.getIdPuesto())
                .orElseThrow(() -> new RuntimeException("Puesto no encontrado: " + dto.getIdPuesto()));

        Empleado empleado = EmpleadoMapper.toEntity(dto, puesto);
        Empleado guardado = empleadoRepository.save(empleado);

        return EmpleadoMapper.toDto(guardado);
    }

    @Override
    public EmpleadoDto obtenerEmpleado(Long id) {
        Empleado empleado = empleadoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Empleado no encontrado: " + id));

        return EmpleadoMapper.toDto(empleado);
    }

    @Override
    public List<EmpleadoDto> listarEmpleados() {
        return empleadoRepository.findAll()
                .stream()
                .map(EmpleadoMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public EmpleadoDto actualizarEmpleado(Long id, EmpleadoDto dto) {

        Empleado empleado = empleadoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Empleado no encontrado: " + id));

        Puesto puesto = puestoRepository.findById(dto.getIdPuesto())
                .orElseThrow(() -> new RuntimeException("Puesto no encontrado: " + dto.getIdPuesto()));

        empleado.setClaveEmpleado(dto.getClaveEmpleado());
        empleado.setNombreEmpleado(dto.getNombreEmpleado());
        empleado.setNumeroCelular(dto.getNumeroCelular());
        empleado.setPuesto(puesto);

        return EmpleadoMapper.toDto(empleadoRepository.save(empleado));
    }

    @Override
    public void eliminarEmpleado(Long id) {

        if (!empleadoRepository.existsById(id)) {
            throw new RuntimeException("El empleado con id " + id + " no existe");
        }

        empleadoRepository.deleteById(id);
    }
    
    @Override
    public List<EmpleadoPuestoDto> obtenerEmpleadosConPuesto() {

        List<EmpleadoPuestoDto> lista = empleadoRepository.obtenerEmpleadosConPuesto();

        lista.forEach(e -> {
            String puesto = e.getPuesto().toUpperCase();

            puesto = puesto.replace("JEFA", "JEFE"); // normaliza
            // o puesto.replaceAll("JEF(A|E)", "JEFE");

            e.setPuesto(puesto);
        });

        return lista;
    }

}

