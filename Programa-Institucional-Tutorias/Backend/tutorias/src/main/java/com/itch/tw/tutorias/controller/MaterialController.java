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

import com.itch.tw.tutorias.dto.MaterialDto;
import com.itch.tw.tutorias.service.MaterialService;

import lombok.AllArgsConstructor;



@CrossOrigin("*")
@AllArgsConstructor
@RestController
@RequestMapping("/api/material")
public class MaterialController {

    private final MaterialService materialService;

    @PostMapping
    public ResponseEntity<MaterialDto> createMaterial(@RequestBody MaterialDto materialDto) {
        MaterialDto savedMaterial = materialService.createMaterial(materialDto);
        return new ResponseEntity<>(savedMaterial, HttpStatus.CREATED);
    }

    // BUSCAR POR ID:
    @GetMapping("/findById/{id}")
    public ResponseEntity<MaterialDto> getMaterialById(@PathVariable("id") Long id) {
        MaterialDto materialDto = materialService.getMaterialById(id);
        return ResponseEntity.ok(materialDto);
    }

    @GetMapping
    public ResponseEntity<List<MaterialDto>> getAllMaterials() {
        List<MaterialDto> materials = materialService.getAllMaterials();
        return ResponseEntity.ok(materials);
    }

    @PutMapping("{id}")
    public ResponseEntity<MaterialDto> updateMaterial(@PathVariable("id") Long materialId, @RequestBody MaterialDto updateMaterial) {
        MaterialDto updatedMaterial = materialService.updateMaterial(materialId, updateMaterial);
        return ResponseEntity.ok(updatedMaterial);
    }

    // REST API para eliminar por ID
    @DeleteMapping("/deleteById/{id}")
    public ResponseEntity<String> deleteMaterial(@PathVariable("id") Long idMaterial) {
        materialService.deleteMaterialById(idMaterial);
        return ResponseEntity.ok("Material eliminado correctamente");
    }
    
    @GetMapping("/count")
    public ResponseEntity<Long> getCount() {
    	long count  = materialService.totalMateriales();
    	return ResponseEntity.ok(count);
    }
}

