package com.comite.academico.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.comite.academico.dto.FojaDto;
import com.comite.academico.service.FojaService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/fojas")
@RequiredArgsConstructor
public class FojaController {

    private final FojaService fojaService;

    @PostMapping
    public ResponseEntity<FojaDto> crearFoja(@RequestBody FojaDto dto) {
        return ResponseEntity.ok(fojaService.crearFoja(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<FojaDto> actualizarFoja(
            @PathVariable Long id,
            @RequestBody FojaDto dto) {
        return ResponseEntity.ok(fojaService.actualizarFoja(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarFoja(@PathVariable Long id) {
        fojaService.eliminarFoja(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<List<FojaDto>> obtenerTodasLasFojas() {
        return ResponseEntity.ok(fojaService.obtenerTodasLasFojas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<FojaDto> obtenerFojaPorId(@PathVariable Long id) {
        return ResponseEntity.ok(fojaService.obtenerFojaPorId(id));
    }

    @GetMapping("/numero/{numeroFoja}")
    public ResponseEntity<FojaDto> obtenerFojaPorNumero(@PathVariable String numeroFoja) {
        return ResponseEntity.ok(fojaService.obtenerFojaPorNumero(numeroFoja));
    }

    @GetMapping("/mes/{mes}")
    public ResponseEntity<FojaDto> obtenerFojaPorMes(@PathVariable String mes) {
        return ResponseEntity.ok(fojaService.obtenerFojaPorMes(mes));
    }

    @GetMapping("/reunion/{reunionId}")
    public ResponseEntity<List<FojaDto>> obtenerFojasPorReunion(@PathVariable Long reunionId) {
        return ResponseEntity.ok(fojaService.obtenerFojasPorReunion(reunionId));
    }

    @GetMapping("/temporalidad/{esExtratemporal}")
    public ResponseEntity<List<FojaDto>> obtenerFojasPorTemporalidad(@PathVariable boolean esExtratemporal) {
        return ResponseEntity.ok(fojaService.obtenerFojasPorTemporalidad(esExtratemporal));
    }

    @GetMapping("/buscar")
    public ResponseEntity<List<FojaDto>> buscarFojasPorMes(@RequestParam String mes) {
        return ResponseEntity.ok(fojaService.buscarFojasPorMes(mes));
    }

    @GetMapping("/contar/{esExtratemporal}")
    public ResponseEntity<Long> contarFojasPorTemporalidad(@PathVariable boolean esExtratemporal) {
        return ResponseEntity.ok(fojaService.contarFojasPorTemporalidad(esExtratemporal));
    }
}