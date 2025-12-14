package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.ActividadMaterialDto;
import com.itch.tw.tutorias.dto.MaterialDto;
import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.ActividadMaterial;
import com.itch.tw.tutorias.entity.Material;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.ActividadMaterialMapper;
import com.itch.tw.tutorias.repository.ActividadMaterialRepository;
import com.itch.tw.tutorias.repository.ActividadRepository;
import com.itch.tw.tutorias.repository.MaterialRepository;
import com.itch.tw.tutorias.service.ActividadMaterialService;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class ActividadMaterialServiceImpl implements ActividadMaterialService {

	@Autowired
    private final ActividadMaterialRepository actividadMaterialRepository;
	@Autowired
    private final ActividadRepository actividadRepository;
	@Autowired
    private final MaterialRepository materialRepository;

	/*
    @Override
    @Transactional
    public ActividadMaterialDto asignarMaterialAActividad(ActividadMaterialDto dto) {
        Actividad actividad = actividadRepository.findById(dto.getActividadId())
                .orElseThrow(() -> new RuntimeException("Actividad no encontrada"));

        Material material = materialRepository.findById(dto.getMaterialId())
                .orElseThrow(() -> new RuntimeException("Material no encontrado"));

        ActividadMaterial actividadMaterial = new ActividadMaterial();
        actividadMaterial.setActividad(actividad);
        actividadMaterial.setMaterial(material);

        return ActividadMaterialMapper.toDto(actividadMaterialRepository.save(actividadMaterial));
    }*/
	
	@Override
    @Transactional
    public ActividadMaterialDto asignarMaterialAActividad(ActividadMaterialDto dto) {
        // Validación de entrada
        if (dto.getIdActividad() == null || dto.getIdMaterial() == null) {
            throw new IllegalArgumentException("Los IDs de actividad y material son requeridos");
        }

        // Buscar la actividad
        Actividad actividad = actividadRepository.findById(dto.getIdActividad())
            .orElseThrow(() -> new ResourceNotFoundException(
                "No se encontró la actividad con ID: " + dto.getIdActividad()));

        // Buscar el material
        Material material = materialRepository.findById(dto.getIdMaterial())
            .orElseThrow(() -> new ResourceNotFoundException(
                "No se encontró el material con ID: " + dto.getIdMaterial()));

        // Verificar si ya existe la relación
        boolean existeRelacion = actividadMaterialRepository
            .findByActividadAndMaterial(actividad, material)
            .isPresent();

        if (existeRelacion) {
            throw new IllegalStateException(
                "El material ya está asignado a esta actividad");
        }

        // Crear nueva relación
        ActividadMaterial actividadMaterial = new ActividadMaterial();
        actividadMaterial.setActividad(actividad);
        actividadMaterial.setMaterial(material);

        // Guardar la relación
        actividadMaterialRepository.save(actividadMaterial);

        // Devolver el DTO con los IDs
        return new ActividadMaterialDto(
            dto.getIdActividad(),
            dto.getIdMaterial()
        );
    }

    @Override
    @Transactional
    public void eliminarAsignacion(Long id) {
        actividadMaterialRepository.deleteById(id);
    }

    @Override
    public List<ActividadMaterialDto> obtenerMaterialesPorActividad(Long actividadId) {
        return actividadMaterialRepository.findByActividad_IdActividad(actividadId)
                .stream()
                .map(ActividadMaterialMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<ActividadMaterialDto> obtenerActividadesPorMaterial(Long materialId) {
        return actividadMaterialRepository.findByMaterial_IdMaterial(materialId)
                .stream()
                .map(ActividadMaterialMapper::toDto)
                .collect(Collectors.toList());
    }
    
    
    
    
    @Override
    @Transactional
    public void eliminarMaterialDeActividad(Long idActividad, Long idMaterial) {
        // Verificar que la actividad existe
        Actividad actividad = actividadRepository.findById(idActividad)
            .orElseThrow(() -> new ResourceNotFoundException(
                "No se encontró la actividad con ID: " + idActividad));

        // Verificar que el material existe
        Material material = materialRepository.findById(idMaterial)
            .orElseThrow(() -> new ResourceNotFoundException(
                "No se encontró el material con ID: " + idMaterial));

        // Buscar y eliminar la relación
        ActividadMaterial actividadMaterial = actividadMaterialRepository
            .findByActividadAndMaterial(actividad, material)
            .orElseThrow(() -> new ResourceNotFoundException(
                "No se encontró la relación entre la actividad " + idActividad + 
                " y el material " + idMaterial));

        actividadMaterialRepository.delete(actividadMaterial);
    }

    @Override
    @Transactional(readOnly = true)
    public List<MaterialDto> obtenerMaterialesNoAsignados(Long idActividad) {
        // Verificar que la actividad existe
        Actividad actividad = actividadRepository.findById(idActividad)
            .orElseThrow(() -> new ResourceNotFoundException(
                "No se encontró la actividad con ID: " + idActividad));

        // Obtener todos los materiales
        List<Material> todosMateriales = materialRepository.findAll();

        // Obtener los IDs de los materiales ya asignados a la actividad
        List<Long> materialesAsignadosIds = actividadMaterialRepository
            .findByActividad(actividad)
            .stream()
            .map(am -> am.getMaterial().getIdMaterial())
            .collect(Collectors.toList());

        // Filtrar y convertir a DTO los materiales no asignados
        return todosMateriales.stream()
            .filter(material -> !materialesAsignadosIds.contains(material.getIdMaterial()))
            .map(material -> new MaterialDto(
                material.getIdMaterial(),
                material.getDescripcion()
            ))
            .collect(Collectors.toList());
    }
}

