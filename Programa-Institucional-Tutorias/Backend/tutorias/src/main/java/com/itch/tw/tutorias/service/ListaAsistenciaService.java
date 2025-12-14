package com.itch.tw.tutorias.service;

import java.time.LocalDate;
import java.util.List;

import com.itch.tw.tutorias.dto.ListaAsistenciaDto;
import com.itch.tw.tutorias.entity.ListaAsistencia;

public interface ListaAsistenciaService {

    //ListaAsistencia crearListaAsistencia(ListaAsistencia listaAsistencia);
    ListaAsistenciaDto crearListaAsistencia(ListaAsistencia listaAsistencia);


    List<ListaAsistenciaDto> obtenerTodas();

    ListaAsistenciaDto obtenerPorId(Long id);

    List<ListaAsistenciaDto> obtenerPorTutor(Long tutorId);

    List<ListaAsistenciaDto> obtenerPorActividad(Long actividadId);

    void eliminarListaAsistencia(Long id);
    
    List<ListaAsistenciaDto> obtenerPorFecha(LocalDate fecha);
    
    //ListaAsistenciaDto crearListaAsistencia(ListaAsistencia listaAsistencia);


}

