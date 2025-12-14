package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.dto.CargoDto;
import com.itch.tw.tutorias.entity.Cargo;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.CargoMapper;
import com.itch.tw.tutorias.repository.CargoRepository;
import com.itch.tw.tutorias.service.CargoService;

@Service
public class CargoServiceImpl implements CargoService{
	
	@Autowired
	private CargoRepository cargoRepository;
	
	@Override
    public CargoDto createCargo(CargoDto cargoDto) {
        Cargo cargo = CargoMapper.mapToCargo(cargoDto);
        Cargo savedCargo = cargoRepository.save(cargo);
        return CargoMapper.mapToCargoDto(savedCargo);
    }

    @Override
    public CargoDto getCargoById(Long cargoId) {
        Cargo cargo = cargoRepository.findById(cargoId).orElseThrow(() ->
                new ResourceNotFoundException("El id del cargo no existe: " + cargoId));
        return CargoMapper.mapToCargoDto(cargo);
    }

    @Override
    public List<CargoDto> getAllCargos() {
        List<Cargo> cargos = cargoRepository.findAll();
        return cargos.stream().map(CargoMapper::mapToCargoDto).collect(Collectors.toList());
    }

    @Override
    public CargoDto updateCargo(Long idCargo, CargoDto updateCargo) {
        Cargo cargo = cargoRepository.findById(idCargo).orElseThrow(() ->
                new ResourceNotFoundException("El id del cargo no existe: " + idCargo));

        cargo.setNombreCargo(updateCargo.getNombreCargo());
        cargo.setDescripcion(updateCargo.getDescripcion());

        Cargo updatedCargo = cargoRepository.save(cargo);
        return CargoMapper.mapToCargoDto(updatedCargo);
    }

    @Override
    public void deleteCargo(Long cargoId) {
        Cargo cargo = cargoRepository.findById(cargoId).orElseThrow(() ->
                new ResourceNotFoundException("El id del cargo no existe: " + cargoId));
        cargoRepository.delete(cargo);
    }

	@Override
	public Long totalCargos() {
		Long contador = cargoRepository.count();
		return contador;
	}

}
