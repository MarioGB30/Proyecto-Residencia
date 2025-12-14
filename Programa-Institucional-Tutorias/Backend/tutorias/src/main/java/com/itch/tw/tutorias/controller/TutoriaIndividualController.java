package com.itch.tw.tutorias.controller;


import java.time.LocalDate;
import java.util.List;

import org.springframework.format.annotation.DateTimeFormat;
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

import com.itch.tw.tutorias.dto.AlumnoTutoriaCountDto;
import com.itch.tw.tutorias.dto.TutoriaIndividualDto;
import com.itch.tw.tutorias.service.TutoriaIndividualService;

import lombok.RequiredArgsConstructor;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/tutorias-individuales")
@RequiredArgsConstructor
public class TutoriaIndividualController {

    private final TutoriaIndividualService service;

    @GetMapping
    public List<TutoriaIndividualDto> listarTodas() {
        return service.listarTodas();
    }

    @GetMapping("/{id}")
    public ResponseEntity<TutoriaIndividualDto> buscarPorId(@PathVariable Long id) {
        TutoriaIndividualDto dto = service.buscarPorId(id);
        return dto != null ? ResponseEntity.ok(dto) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public TutoriaIndividualDto crear(@RequestBody TutoriaIndividualDto dto) {
        return service.guardar(dto);
    }

    @PutMapping("/{id}")
    public TutoriaIndividualDto actualizar(@PathVariable Long id, @RequestBody TutoriaIndividualDto dto) {
        dto.setIdTutoriaIndividual(id);
        return service.guardar(dto);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable Long id) {
        service.eliminar(id);
    }

    @GetMapping("/fecha/{fecha}")
    public List<TutoriaIndividualDto> buscarPorFecha(@PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fecha) {
        return service.buscarPorFecha(fecha);
    }

    @GetMapping("/rango")
    public List<TutoriaIndividualDto> buscarPorRangoFechas(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fin) {
        return service.buscarPorRangoFechas(inicio, fin);
    }

    @GetMapping("/alumno/{idAlumno}")
    public List<TutoriaIndividualDto> buscarPorAlumno(@PathVariable Long idAlumno) {
        return service.buscarPorAlumno(idAlumno);
    }

    @GetMapping("/tutor/{idTutor}")
    public List<TutoriaIndividualDto> buscarPorTutor(@PathVariable Long idTutor) {
        return service.buscarPorTutor(idTutor);
    }
    
    @GetMapping("/conteo-por-alumno")
    public ResponseEntity<List<AlumnoTutoriaCountDto>> conteoPorAlumno() {
        List<AlumnoTutoriaCountDto> lista = service.conteoTutoriaPorAlumno();
        return ResponseEntity.ok(lista);
    }
    
    
    @GetMapping("/conteo-por-maestro/{idMaestro}")
    public ResponseEntity<List<AlumnoTutoriaCountDto>> conteoPorAlumnoPorMaestro(@PathVariable Long idMaestro) {
        List<AlumnoTutoriaCountDto> lista = service.conteoTutoriaPorAlumnoPorMaestro(idMaestro);
        return ResponseEntity.ok(lista);
    }
    
}

/*
@RestController
@RequestMapping("/api/tutorias-individuales")
@CrossOrigin(origins = "*")
public class TutoriaIndividualController {

    @Autowired
    private TutoriaIndividualService service;

    @GetMapping
    public List<TutoriaIndividualDto> listarTodas() {
        return service.listarTodas();
    }

    @GetMapping("/{id}")
    public ResponseEntity<TutoriaIndividualDto> obtenerPorId(@PathVariable Long id) {
        TutoriaIndividualDto dto = service.buscarPorId(id);
        return dto != null ? ResponseEntity.ok(dto) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public TutoriaIndividualDto crear(@RequestBody TutoriaIndividualDto dto) {
        return service.guardar(dto);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TutoriaIndividualDto> actualizar(@PathVariable Long id, @RequestBody TutoriaIndividualDto dto) {
        dto.setIdTutoriaIndividual(id);
        return ResponseEntity.ok(service.guardar(dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        service.eliminar(id);
        return ResponseEntity.noContent().build();
    }

    // 🔹 Buscar por fecha exacta
    @GetMapping("/fecha/{fecha}")
    public List<TutoriaIndividualDto> buscarPorFecha(
            @PathVariable @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fecha) {
        return service.buscarPorFecha(fecha);
    }

    // 🔹 Buscar por rango de fechas
    @GetMapping("/rango")
    public List<TutoriaIndividualDto> buscarPorRango(
            @RequestParam("inicio") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate inicio,
            @RequestParam("fin") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fin) {
        return service.buscarPorRangoFechas(inicio, fin);
    }

    // 🔹 Buscar por alumno
    @GetMapping("/alumno/{idAlumno}")
    public List<TutoriaIndividualDto> buscarPorAlumno(@PathVariable Long idAlumno) {
        return service.buscarPorAlumno(idAlumno);
    }

    // 🔹 Buscar por tutor
    @GetMapping("/tutor/{idTutor}")
    public List<TutoriaIndividualDto> buscarPorTutor(@PathVariable Long idTutor) {
        return service.buscarPorTutor(idTutor);
    }
}
*/