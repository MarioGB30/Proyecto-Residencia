package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.comite.academico.dto.PuestoComiteDto;
import com.comite.academico.entity.PuestoComite;
import com.comite.academico.mapper.PuestoComiteMapper;
import com.comite.academico.repository.PuestoComiteRepository;
import com.comite.academico.service.PuestoComiteService;

@Service
public class PuestoComiteServiceImpl implements PuestoComiteService {

    @Autowired
    private PuestoComiteRepository puestoComiteRepository;

    @Override
    public PuestoComiteDto crearPuesto(PuestoComiteDto dto) {
        PuestoComite existente = puestoComiteRepository.findByNombre(dto.getNombre());
        if (existente != null) {
            throw new RuntimeException("El nombre del puesto ya está registrado.");
        }
        PuestoComite entity = PuestoComiteMapper.toEntity(dto);
        PuestoComite guardado = puestoComiteRepository.save(entity);
        return PuestoComiteMapper.toDto(guardado);
    }

    @Override
    public PuestoComiteDto obtenerPuestoPorId(Long id) {
        PuestoComite entity = puestoComiteRepository.findById(id).orElse(null);
        return PuestoComiteMapper.toDto(entity);
    }

    @Override
    public PuestoComiteDto actualizarPuesto(Long id, PuestoComiteDto dto) {
        PuestoComite existente = puestoComiteRepository.findById(id).orElse(null);
        if (existente == null) return null;
        existente.setNombre(dto.getNombre());
        existente.setDescripcion(dto.getDescripcion());
        PuestoComite actualizado = puestoComiteRepository.save(existente);
        return PuestoComiteMapper.toDto(actualizado);
    }

    @Override
    public void eliminarPuesto(Long id) {
        puestoComiteRepository.deleteById(id);
    }

    @Override
    public List<PuestoComiteDto> listarPuestos() {
        List<PuestoComite> lista = puestoComiteRepository.findAll();
        return lista.stream().map(PuestoComiteMapper::toDto).collect(Collectors.toList());
    }

    @Override
    public PuestoComiteDto buscarPorNombre(String nombre) {
        PuestoComite entity = puestoComiteRepository.findByNombre(nombre);
        return PuestoComiteMapper.toDto(entity);
    }
}