package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.PuestoDto;
import com.itch.tw.tutorias.entity.Puesto;
import com.itch.tw.tutorias.mapper.PuestoMapper;
import com.itch.tw.tutorias.repository.PuestoRepository;
import com.itch.tw.tutorias.service.PuestoService;

@Service
public class PuestoServiceImpl implements PuestoService {

    @Autowired
    private PuestoRepository puestoRepository;

    @Override
    @Transactional
    public PuestoDto crearPuesto(PuestoDto dto) {

        if (puestoRepository.existsByNombre(dto.getNombre())) {
            throw new RuntimeException("El puesto '" + dto.getNombre() + "' ya existe");
        }

        Puesto puesto = PuestoMapper.toEntity(dto);
        Puesto guardado = puestoRepository.save(puesto);

        return PuestoMapper.toDto(guardado);
    }

    @Override
    @Transactional
    public PuestoDto obtenerPuesto(Long id) {
        Puesto puesto = puestoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Puesto no encontrado: " + id));

        return PuestoMapper.toDto(puesto);
    }

    @Override
    @Transactional
    public List<PuestoDto> listarPuestos() {
        return puestoRepository.findAll()
                .stream()
                .map(PuestoMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public PuestoDto actualizarPuesto(Long id, PuestoDto dto) {

        Puesto puesto = puestoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Puesto no encontrado: " + id));

        puesto.setNombre(dto.getNombre());
        puesto.setDescripcion(dto.getDescripcion());

        return PuestoMapper.toDto(puestoRepository.save(puesto));
    }

    @Override
    @Transactional
    public void eliminarPuesto(Long id) {
        if (!puestoRepository.existsById(id)) {
            throw new RuntimeException("No existe el puesto con id " + id);
        }

        puestoRepository.deleteById(id);
    }
}

