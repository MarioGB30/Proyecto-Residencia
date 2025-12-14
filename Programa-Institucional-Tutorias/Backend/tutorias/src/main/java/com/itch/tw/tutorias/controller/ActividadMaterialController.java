package com.itch.tw.tutorias.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.dto.ActividadMaterialDto;
import com.itch.tw.tutorias.dto.MaterialDto;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.service.ActividadMaterialService;

import lombok.AllArgsConstructor;
@CrossOrigin("*")
@RestController
@RequestMapping("/api/actividad-material")
@AllArgsConstructor
public class ActividadMaterialController {

    private final ActividadMaterialService actividadMaterialService;

    /*
    @PostMapping
    public ResponseEntity<ActividadMaterialDto> asignarMaterial(@RequestBody ActividadMaterialDto dto) {
        return ResponseEntity.ok(actividadMaterialService.asignarMaterialAActividad(dto));
    }
*/
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarAsignacion(@PathVariable Long id) {
        actividadMaterialService.eliminarAsignacion(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/actividad/{actividadId}")
    public ResponseEntity<List<ActividadMaterialDto>> obtenerMaterialesPorActividad(@PathVariable Long actividadId) {
        return ResponseEntity.ok(actividadMaterialService.obtenerMaterialesPorActividad(actividadId));
    }

    @GetMapping("/material/{materialId}")
    public ResponseEntity<List<ActividadMaterialDto>> obtenerActividadesPorMaterial(@PathVariable Long materialId) {
        return ResponseEntity.ok(actividadMaterialService.obtenerActividadesPorMaterial(materialId));
    }
    
    
    
    @DeleteMapping("/{idActividad}/{idMaterial}")
    public ResponseEntity<Void> eliminarMaterialDeActividad(
        @PathVariable Long idActividad,
        @PathVariable Long idMaterial
    ) {
        actividadMaterialService.eliminarMaterialDeActividad(idActividad, idMaterial);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/no-asignados/{idActividad}")
    public ResponseEntity<List<MaterialDto>> obtenerMaterialesNoAsignados(@PathVariable Long idActividad) {
        return ResponseEntity.ok(actividadMaterialService.obtenerMaterialesNoAsignados(idActividad));
    }
    
    
    @PostMapping
    public ResponseEntity<ActividadMaterialDto> asignarMaterial(@RequestBody ActividadMaterialDto dto) {
        try {
            ActividadMaterialDto resultado = actividadMaterialService.asignarMaterialAActividad(dto);
            return ResponseEntity.ok(resultado);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (ResourceNotFoundException e) {
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
