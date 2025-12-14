package com.itch.tw.tutorias.controller;

import java.util.List;
import java.util.Map;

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

import com.itch.tw.tutorias.dto.DetalleAsistenciaDto;
import com.itch.tw.tutorias.dto.ReporteAsistenciaDto;
import com.itch.tw.tutorias.service.DetalleAsistenciaService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/detalles-asistencia")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DetalleAsistenciaController {

    private final DetalleAsistenciaService detalleAsistenciaService;

    @GetMapping
    public ResponseEntity<List<DetalleAsistenciaDto>> obtenerTodos() {
        return ResponseEntity.ok(detalleAsistenciaService.obtenerTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DetalleAsistenciaDto> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.ok(detalleAsistenciaService.obtenerPorId(id));
    }

    @GetMapping("/lista/{idLista}")
    public ResponseEntity<List<DetalleAsistenciaDto>> obtenerPorLista(@PathVariable Long idLista) {
        return ResponseEntity.ok(detalleAsistenciaService.obtenerPorListaAsistencia(idLista));
    }

    @GetMapping("/tutorado/{idTutorado}")
    public ResponseEntity<List<DetalleAsistenciaDto>> obtenerPorTutorado(@PathVariable Long idTutorado) {
        return ResponseEntity.ok(detalleAsistenciaService.obtenerPorTutorado(idTutorado));
    }

    @PostMapping
    public ResponseEntity<DetalleAsistenciaDto> guardar(@RequestBody DetalleAsistenciaDto dto) {
        return ResponseEntity.ok(detalleAsistenciaService.guardar(dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        detalleAsistenciaService.eliminar(id);
        return ResponseEntity.noContent().build();
    }
    /*
    @PutMapping("/{id}/asistencia")
    public ResponseEntity<Void> actualizarAsistencia(@PathVariable Long id, @RequestBody Map<String, Boolean> body) {
        boolean asistencia = body != null ? body.getOrDefault("asistencia", false) : false;
        detalleAsistenciaService.actualizarAsistencia(id, asistencia);
        return ResponseEntity.noContent().build();
    }
    */
    
    @PutMapping("/{id}/asistencia")
    public ResponseEntity<DetalleAsistenciaDto> actualizarAsistencia(@PathVariable Long id, @RequestBody Map<String, Boolean> body) {
        boolean asistencia = body.getOrDefault("asistencia", false);
        DetalleAsistenciaDto dto = detalleAsistenciaService.actualizarAsistencia(id, asistencia);
        return ResponseEntity.ok(dto);
    }
    
    
    
    
    @GetMapping("/reporte")
    public ResponseEntity<List<ReporteAsistenciaDto>> obtenerReporteAsistencias() {
        return ResponseEntity.ok(detalleAsistenciaService.obtenerReporteAsistencias());
    }
    
    @GetMapping("/reporteTutor/{idTutor}")
    public ResponseEntity<List<ReporteAsistenciaDto>> obtenerReporteAsistenciasPorTutor(@PathVariable Long idTutor) {
    	return ResponseEntity.ok(detalleAsistenciaService.obtenerReporteAsistenciaPorTutor(idTutor));
    	
    }
    

}
