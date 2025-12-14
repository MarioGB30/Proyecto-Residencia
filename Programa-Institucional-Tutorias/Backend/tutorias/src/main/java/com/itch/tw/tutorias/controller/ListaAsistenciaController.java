package com.itch.tw.tutorias.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.dto.ListaAsistenciaDto;
import com.itch.tw.tutorias.entity.ListaAsistencia;
import com.itch.tw.tutorias.service.ListaAsistenciaService;

@CrossOrigin("*")
@RestController
@RequestMapping("/api/listas-asistencia")
public class ListaAsistenciaController {

    @Autowired
    private ListaAsistenciaService listaAsistenciaService;


    @PostMapping
    public ResponseEntity<ListaAsistenciaDto> crearListaAsistencia(@RequestBody ListaAsistencia lista) {
        ListaAsistenciaDto dto = listaAsistenciaService.crearListaAsistencia(lista);
        return new ResponseEntity<>(dto, HttpStatus.CREATED);
    }

    /*
    @PostMapping
    public ResponseEntity<ListaAsistencia> crearListaAsistencia(@RequestBody ListaAsistencia lista) {
        ListaAsistencia nuevaLista = listaAsistenciaService.crearListaAsistencia(lista);
        return new ResponseEntity<>(nuevaLista, HttpStatus.CREATED);
    }*/

    @GetMapping
    public ResponseEntity<List<ListaAsistenciaDto>> obtenerTodas() {
        return ResponseEntity.ok(listaAsistenciaService.obtenerTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ListaAsistenciaDto> obtenerPorId(@PathVariable Long id) {
        return ResponseEntity.ok(listaAsistenciaService.obtenerPorId(id));
    }

    @GetMapping("/tutor/{tutorId}")
    public ResponseEntity<List<ListaAsistenciaDto>> obtenerPorTutor(@PathVariable Long tutorId) {
        return ResponseEntity.ok(listaAsistenciaService.obtenerPorTutor(tutorId));
    }

    
    @GetMapping("/actividad/{actividadId}")
    public ResponseEntity<List<ListaAsistenciaDto>> obtenerPorActividad(@PathVariable Long actividadId) {
        return ResponseEntity.ok(listaAsistenciaService.obtenerPorActividad(actividadId));
    }
    
    
    @GetMapping("/fecha/{fecha}")
    public ResponseEntity<List<ListaAsistenciaDto>> obtenerPorFecha(@PathVariable String fecha) {
        LocalDate fechaConsulta = LocalDate.parse(fecha);
        return ResponseEntity.ok(listaAsistenciaService.obtenerPorFecha(fechaConsulta));
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarLista(@PathVariable Long id) {
        listaAsistenciaService.eliminarListaAsistencia(id);
        return ResponseEntity.noContent().build();
    }
}