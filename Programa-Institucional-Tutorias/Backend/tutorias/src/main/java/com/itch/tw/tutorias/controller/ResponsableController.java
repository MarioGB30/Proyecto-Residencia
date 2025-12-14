package com.itch.tw.tutorias.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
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

import com.itch.tw.tutorias.dto.ResponsableDto;
import com.itch.tw.tutorias.service.ResponsableService;

import lombok.AllArgsConstructor;

@CrossOrigin("*")
@AllArgsConstructor
@RestController
@RequestMapping("/api/responsable")
public class ResponsableController {

    private final ResponsableService responsableService;

    @PostMapping
    public ResponseEntity<ResponsableDto> createResponsable(@RequestBody ResponsableDto responsableDto) {
        ResponsableDto savedResponsable = responsableService.createResponsable(responsableDto);
        return new ResponseEntity<>(savedResponsable, HttpStatus.CREATED);
    }

    // BUSCAR POR ID:
    @GetMapping("/findById/{id}")
    public ResponseEntity<ResponsableDto> getResponsableById(@PathVariable("id") Long id) {
        ResponsableDto responsableDto = responsableService.getResponsableById(id);
        return ResponseEntity.ok(responsableDto);
    }

    @GetMapping
    public ResponseEntity<List<ResponsableDto>> getAllResponsables() {
        List<ResponsableDto> responsables = responsableService.getAllResponsables();
        return ResponseEntity.ok(responsables);
    }

    @PutMapping("{id}")
    public ResponseEntity<ResponsableDto> updateResponsable(@PathVariable("id") Long responsableId, @RequestBody ResponsableDto updateResponsable) {
        ResponsableDto updatedResponsable = responsableService.updateResponsable(responsableId, updateResponsable);
        return ResponseEntity.ok(updatedResponsable);
    }

    // REST API para eliminar por ID
    @DeleteMapping("/deleteById/{id}")
    public ResponseEntity<String> deleteResponsable(@PathVariable("id") Long idResponsable) {
        responsableService.deleteResponsableById(idResponsable);
        return ResponseEntity.ok("Responsable eliminado correctamente");
    }
    
    @GetMapping("/count")
    public ResponseEntity<Long> getCount() {
        long count = responsableService.totalResponsables();
        return ResponseEntity.ok(count);
    }

}


