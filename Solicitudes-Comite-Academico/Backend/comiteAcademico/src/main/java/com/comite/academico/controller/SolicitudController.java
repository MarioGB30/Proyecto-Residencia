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

import com.comite.academico.dto.SolicitudDto;
import com.comite.academico.pdfConfig.SolicitudPdfService;
import com.comite.academico.service.SolicitudService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/solicitudes")
@RequiredArgsConstructor
public class SolicitudController {

    private final SolicitudService solicitudService;

    @PostMapping
    public ResponseEntity<SolicitudDto> crearSolicitud(@RequestBody SolicitudDto dto) {
        return ResponseEntity.ok(solicitudService.crearSolicitud(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<SolicitudDto> actualizarSolicitud(
            @PathVariable Long id,
            @RequestBody SolicitudDto dto) {
        return ResponseEntity.ok(solicitudService.actualizarSolicitud(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarSolicitud(@PathVariable Long id) {
        solicitudService.eliminarSolicitud(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping
    public ResponseEntity<List<SolicitudDto>> obtenerTodasLasSolicitudes() {
        return ResponseEntity.ok(solicitudService.obtenerTodasLasSolicitudes());
    }

    @GetMapping("/{id}")
    public ResponseEntity<SolicitudDto> obtenerSolicitudPorId(@PathVariable Long id) {
        return ResponseEntity.ok(solicitudService.obtenerSolicitudPorId(id));
    }

    @GetMapping("/folio/{folio}")
    public ResponseEntity<SolicitudDto> obtenerSolicitudPorFolio(@PathVariable String folio) {
        return ResponseEntity.ok(solicitudService.obtenerSolicitudPorFolio(folio));
    }

    @GetMapping("/alumno/{alumnoId}")
    public ResponseEntity<List<SolicitudDto>> obtenerSolicitudesPorAlumno(@PathVariable Long alumnoId) {
        return ResponseEntity.ok(solicitudService.obtenerSolicitudesPorAlumno(alumnoId));
    }

    @GetMapping("/estado/{estadoSol}")
    public ResponseEntity<List<SolicitudDto>> obtenerSolicitudesPorEstado(@PathVariable String estadoSol) {
        return ResponseEntity.ok(solicitudService.obtenerSolicitudesPorEstado(estadoSol));
    }

    @GetMapping("/buscar")
    public ResponseEntity<List<SolicitudDto>> buscarSolicitudesPorAsunto(@RequestParam String asunto) {
        return ResponseEntity.ok(solicitudService.buscarSolicitudesPorAsunto(asunto));
    }

    @GetMapping("/contar/{estadoSol}")
    public ResponseEntity<Long> contarSolicitudesPorEstado(@PathVariable String estadoSol) {
        return ResponseEntity.ok(solicitudService.contarSolicitudesPorEstado(estadoSol));
    }

    @PutMapping("/{id}/cambiar-estado")
    public ResponseEntity<SolicitudDto> cambiarEstadoSolicitud(
            @PathVariable Long id,
            @RequestParam String nuevoEstado) {
        return ResponseEntity.ok(solicitudService.cambiarEstadoSolicitud(id, nuevoEstado));
    }
    
    
    private final SolicitudPdfService solicitudPdfService;
    
    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> generarPdf(@PathVariable Long id) {
        try {
            SolicitudDto solicitud = solicitudService.obtenerSolicitudPorId(id);
            byte[] pdfBytes = solicitudPdfService.generarPdfDesdePlantilla(solicitud);

            return ResponseEntity.ok()
                    .header("Content-Disposition", "attachment; filename=Solicitud-" + solicitud.getFolio() + ".pdf")
                    .contentType(org.springframework.http.MediaType.APPLICATION_PDF)
                    .body(pdfBytes);

        } catch (Exception e) {
            return ResponseEntity.status(500).build();
        }
    }
    
    @GetMapping("/{id}/tiene-recomendacion")
    public ResponseEntity<Boolean> tieneRecomendacion(@PathVariable Long id) {
        return ResponseEntity.ok(solicitudService.tieneRecomendacion(id));
    }
    
    @GetMapping("/{id}/tiene-dictamen")
    public ResponseEntity<Boolean> tieneDictamen(@PathVariable Long id) {
        return ResponseEntity.ok(solicitudService.tieneDictamen(id));
    }
}
