package com.itch.tw.tutorias.service;

import java.time.LocalDate;
import java.util.List;

import com.itch.tw.tutorias.dto.AlumnoTutoriaCountDto;
import com.itch.tw.tutorias.dto.TutoriaIndividualDto;

public interface TutoriaIndividualService {

    List<TutoriaIndividualDto> listarTodas();

    TutoriaIndividualDto buscarPorId(Long id);

    TutoriaIndividualDto guardar(TutoriaIndividualDto dto);

    void eliminar(Long id);

    List<TutoriaIndividualDto> buscarPorFecha(LocalDate fecha);

    List<TutoriaIndividualDto> buscarPorRangoFechas(LocalDate inicio, LocalDate fin);

    List<TutoriaIndividualDto> buscarPorAlumno(Long idAlumno);

    List<TutoriaIndividualDto> buscarPorTutor(Long idTutor);
    
    
    List<AlumnoTutoriaCountDto> conteoTutoriaPorAlumno();
    
    List<AlumnoTutoriaCountDto> conteoTutoriaPorAlumnoPorMaestro(Long maestroId);
}
