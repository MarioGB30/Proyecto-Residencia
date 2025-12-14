package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.CargoDto;

public interface CargoService {
	
	CargoDto createCargo (CargoDto cargoDto);
	
	CargoDto getCargoById(Long idCargo);
	
	List<CargoDto> getAllCargos();
	
	CargoDto updateCargo(Long idCargo, CargoDto updateCargo);

	void deleteCargo(Long idCargo);
	
	Long totalCargos();
}
