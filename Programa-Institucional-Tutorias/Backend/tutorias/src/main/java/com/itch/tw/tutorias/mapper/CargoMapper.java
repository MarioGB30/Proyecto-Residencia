package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.CargoDto;
import com.itch.tw.tutorias.entity.Cargo;

public class CargoMapper {

	
	public static CargoDto mapToCargoDto(Cargo cargo) {
		
        return new CargoDto(
                cargo.getIdCargo(),
                cargo.getNombreCargo(),
                cargo.getDescripcion()
        );
        
    }

    public static Cargo mapToCargo(CargoDto cargoDto) {
    	
        return new Cargo(
                cargoDto.getIdCargo(),
                cargoDto.getNombreCargo(),
                cargoDto.getDescripcion()
        );
        
    }
	
}
