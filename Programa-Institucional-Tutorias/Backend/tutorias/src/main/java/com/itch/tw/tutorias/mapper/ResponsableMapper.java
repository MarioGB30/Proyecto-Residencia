package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.ResponsableDto;
import com.itch.tw.tutorias.entity.Cargo;
import com.itch.tw.tutorias.entity.Responsable;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.repository.CargoRepository;

public class ResponsableMapper {

    public static ResponsableDto mapToResponsableDto(Responsable responsable) {
        return new ResponsableDto(
                responsable.getIdResponsable(),
                responsable.getNombreResponsable(),
                responsable.getCargo().getIdCargo(),
                responsable.getCargo().getNombreCargo(), // Incluimos el nombre del cargo
                responsable.getCargo().getDescripcion()
        );
    }

    public static Responsable mapToResponsable(ResponsableDto responsableDto, CargoRepository cargoRepository) {
        Cargo cargo = cargoRepository.findById(responsableDto.getIdCargo()).orElseThrow(() ->
                new ResourceNotFoundException("El id del cargo no existe: " + responsableDto.getIdCargo()));
        
        Responsable responsable = new Responsable();
        responsable.setIdResponsable(responsableDto.getIdResponsable());
        responsable.setNombreResponsable(responsableDto.getNombreResponsable());
        responsable.setCargo(cargo);
        
        return responsable;
    }

    public static Responsable mapToResponsableForUpdate(ResponsableDto responsableDto, Responsable existingResponsable, CargoRepository cargoRepository) {
        Cargo cargo = cargoRepository.findById(responsableDto.getIdCargo()).orElseThrow(() ->
                new ResourceNotFoundException("El id del cargo no existe: " + responsableDto.getIdCargo()));
        
        existingResponsable.setNombreResponsable(responsableDto.getNombreResponsable());
        existingResponsable.setCargo(cargo);
        
        return existingResponsable;
    }
}