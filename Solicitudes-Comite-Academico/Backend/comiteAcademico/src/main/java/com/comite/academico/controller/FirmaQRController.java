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
import org.springframework.web.bind.annotation.RestController;

import com.comite.academico.dto.FirmaQRDto;
import com.comite.academico.service.FirmaQRService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/firmas")
@RequiredArgsConstructor
public class FirmaQRController {

    private final FirmaQRService firmaQRService;

    // ✅ Crear una firma y asignar un empleado
    @PostMapping
    public ResponseEntity<FirmaQRDto> crearFirma(@RequestBody FirmaQRDto dto) {
        return ResponseEntity.ok(firmaQRService.crearFirma(dto));
    }

    // ✅ Actualizar una firma
    @PutMapping("/{idFirma}")
    public ResponseEntity<FirmaQRDto> actualizarFirma(
            @PathVariable Long idFirma,
            @RequestBody FirmaQRDto dto) {
        return ResponseEntity.ok(firmaQRService.actualizarFirma(idFirma, dto));
    }

    // ✅ Eliminar una firma (NO elimina al empleado)
    @DeleteMapping("/{idFirma}")
    public ResponseEntity<Void> eliminarFirma(@PathVariable Long idFirma) {
        firmaQRService.eliminarFirma(idFirma);
        return ResponseEntity.noContent().build();
    }

    // ✅ Obtener todas las firmas
    @GetMapping
    public ResponseEntity<List<FirmaQRDto>> obtenerTodasLasFirmas() {
        return ResponseEntity.ok(firmaQRService.obtenerTodasLasFirmas());
    }

    // ✅ Obtener una firma por ID
    @GetMapping("/{idFirma}")
    public ResponseEntity<FirmaQRDto> obtenerFirmaPorId(@PathVariable Long idFirma) {
        return ResponseEntity.ok(firmaQRService.obtenerFirmaPorId(idFirma));
    }

    // ✅ Obtener firma por empleado
    @GetMapping("/empleado/{idEmpleado}")
    public ResponseEntity<FirmaQRDto> obtenerFirmaPorEmpleado(@PathVariable Long idEmpleado) {
        return ResponseEntity.ok(firmaQRService.obtenerFirmaPorEmpleado(idEmpleado));
    }
}