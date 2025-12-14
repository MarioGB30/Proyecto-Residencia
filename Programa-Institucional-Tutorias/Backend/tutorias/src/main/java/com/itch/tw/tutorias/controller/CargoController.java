package com.itch.tw.tutorias.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.dto.CargoDto;
import com.itch.tw.tutorias.service.CargoService;

import lombok.AllArgsConstructor;

//import lombok.AllArgsConstructor;

@CrossOrigin("*")
@AllArgsConstructor
@RestController
@RequestMapping("/api/cargo")
public class CargoController {

    private final CargoService cargoService;

    @PostMapping
    public ResponseEntity<CargoDto> createCargo(@RequestBody CargoDto cargoDto) {
        CargoDto savedCargo = cargoService.createCargo(cargoDto);
        return new ResponseEntity<>(savedCargo, HttpStatus.CREATED);
    }

    // BUSCAR POR ID:
    @GetMapping("/findById/{id}")
    public ResponseEntity<CargoDto> getCargoById(@PathVariable("id") Long id) {
        CargoDto cargoDto = cargoService.getCargoById(id);
        return ResponseEntity.ok(cargoDto);
    }

    @GetMapping
    public ResponseEntity<List<CargoDto>> getAllCargos() {
        List<CargoDto> cargos = cargoService.getAllCargos();
        return ResponseEntity.ok(cargos);
    }

    @PutMapping("{id}")
    public ResponseEntity<CargoDto> updateCargo(@PathVariable("id") Long cargoId, @RequestBody CargoDto updateCargo) {
        CargoDto updatedCargo = cargoService.updateCargo(cargoId, updateCargo);
        return ResponseEntity.ok(updatedCargo);
    }

    // REST API para eliminar por ID
    @DeleteMapping("/deleteById/{id}")
    public ResponseEntity<String> deleteCargo(@PathVariable("id") Long idCargo) {
        cargoService.deleteCargo(idCargo);
        return ResponseEntity.ok("Cargo eliminado correctamente");
    }
    
    @GetMapping("/count")
    public ResponseEntity<Long> getCount() {
        long count = cargoService.totalCargos();
        return ResponseEntity.ok(count);
    }
}

