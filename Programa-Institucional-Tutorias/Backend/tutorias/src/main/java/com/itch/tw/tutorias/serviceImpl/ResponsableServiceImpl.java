package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.dto.ResponsableDto;
import com.itch.tw.tutorias.entity.Cargo;
import com.itch.tw.tutorias.entity.Responsable;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.ResponsableMapper;
import com.itch.tw.tutorias.repository.CargoRepository;
import com.itch.tw.tutorias.repository.ResponsableRepository;
import com.itch.tw.tutorias.service.ResponsableService;

@Service
public class ResponsableServiceImpl implements ResponsableService {

    @Autowired
    private ResponsableRepository responsableRepository;

    @Autowired
    private CargoRepository cargoRepository;

    @Override
    public ResponsableDto createResponsable(ResponsableDto responsableDto) {
    	responsableDto.setNombreResponsable(responsableDto.getNombreResponsable().toUpperCase());
        Responsable responsable = ResponsableMapper.mapToResponsable(responsableDto, cargoRepository);
        Responsable savedResponsable = responsableRepository.save(responsable);
        return ResponsableMapper.mapToResponsableDto(savedResponsable);
    }

    @Override
    public ResponsableDto getResponsableById(Long responsableId) {
        Responsable responsable = responsableRepository.findById(responsableId).orElseThrow(() ->
                new ResourceNotFoundException("El id del responsable no existe: " + responsableId));
        return ResponsableMapper.mapToResponsableDto(responsable);
    }

    @Override
    public List<ResponsableDto> getAllResponsables() {
        List<Responsable> responsables = responsableRepository.findAll();
        return responsables.stream().map(ResponsableMapper::mapToResponsableDto).collect(Collectors.toList());
    }

    @Override
    public ResponsableDto updateResponsable(Long responsableId, ResponsableDto updateResponsable) {
    	
    	// Primero, buscar el responsable existente
        Responsable responsable = responsableRepository.findById(responsableId).orElseThrow(() ->
                new ResourceNotFoundException("El id del responsable no existe: " + responsableId));

        // Usar el nuevo método del mapper para actualizar el responsable
        Responsable updatedResponsable = ResponsableMapper.mapToResponsableForUpdate(updateResponsable, responsable, cargoRepository);

        // Guardar los cambios
        Responsable savedResponsable = responsableRepository.save(updatedResponsable);

        // Convertir y devolver el DTO actualizado
        return ResponsableMapper.mapToResponsableDto(savedResponsable);
    	
    	/*
        Responsable responsable = responsableRepository.findById(responsableId).orElseThrow(() ->
                new ResourceNotFoundException("El id del responsable no existe: " + responsableId));

        responsable.setNombreResponsable(updateResponsable.getNombreResponsable());
        Cargo cargo = cargoRepository.findById(updateResponsable.getIdCargo()).orElseThrow(() ->
                new ResourceNotFoundException("El id del cargo no existe: " + updateResponsable.getIdCargo()));
        responsable.setCargo(cargo);

        Responsable updatedResponsable = responsableRepository.save(responsable);
        return ResponsableMapper.mapToResponsableDto(updatedResponsable);*/
    }

    @Override
    public void deleteResponsableById(Long responsableId) {
        Responsable responsable = responsableRepository.findById(responsableId).orElseThrow(() ->
                new ResourceNotFoundException("El id del responsable no existe: " + responsableId));
        responsableRepository.delete(responsable);
    }

	@Override
	public Long totalResponsables() {
		Long contador = responsableRepository.count();
		return contador;
	}
    
    
}

