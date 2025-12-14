package com.itch.tw.tutorias.serviceImpl;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.alumnoClient.AlumnoClient;
import com.itch.tw.tutorias.dto.ActividadAlumnoDto;
import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.ActividadAlumno;
import com.itch.tw.tutorias.entity.AlumnoDto;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.ActividadAlumnoMapper;
import com.itch.tw.tutorias.repository.ActividadAlumnoRepository;
import com.itch.tw.tutorias.repository.ActividadRepository;
import com.itch.tw.tutorias.service.ActividadAlumnoService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ActividadAlumnoServiceImpl implements ActividadAlumnoService {

    private final ActividadAlumnoRepository actividadAlumnoRepository;
    private final ActividadRepository actividadRepository;
    private final AlumnoClient alumnoClient;

    @Override
    @Transactional
    public ActividadAlumnoDto createActividadAlumno(Long alumnoId, Long actividadId) {
        // Verificar si el alumno existe
        AlumnoDto alumno = alumnoClient.getAlumnoById(alumnoId);
        if (alumno == null) {
            throw new ResourceNotFoundException("Alumno no encontrado con ID: " + alumnoId);
        }

        // Verificar si la actividad existe
        Actividad actividad = actividadRepository.findById(actividadId)
            .orElseThrow(() -> new ResourceNotFoundException("Actividad no encontrada con ID: " + actividadId));

        // Verificar si ya existe la asignación
        if (actividadAlumnoRepository.existsByAlumnoIdAndActividad_IdActividad(alumnoId, actividadId)) {
            throw new IllegalStateException("El alumno ya tiene asignada esta actividad");
        }

        // Crear nueva actividad alumno
        ActividadAlumno actividadAlumno = new ActividadAlumno();
        actividadAlumno.setAlumnoId(alumnoId);
        actividadAlumno.setActividad(actividad);
        //actividadAlumno.setNumeroSemana(numeroSemana);
        //actividadAlumno.setFecha(LocalDate.now());
        actividadAlumno.setAlumnoData(alumno);

        ActividadAlumno savedActividadAlumno = actividadAlumnoRepository.save(actividadAlumno);
        return ActividadAlumnoMapper.mapToDto(savedActividadAlumno);
    }

    @Override
    @Transactional(readOnly = true)
    public ActividadAlumnoDto getActividadAlumnoById(Long id) {
        ActividadAlumno actividadAlumno = actividadAlumnoRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Actividad Alumno no encontrada con ID: " + id));
            
        actividadAlumno.setAlumnoData(alumnoClient.getAlumnoById(actividadAlumno.getAlumnoId()));
        return ActividadAlumnoMapper.mapToDto(actividadAlumno);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ActividadAlumnoDto> getActividadesByAlumnoId(Long alumnoId) {
        List<ActividadAlumno> actividades = actividadAlumnoRepository.findByAlumnoId(alumnoId);
        AlumnoDto alumno = alumnoClient.getAlumnoById(alumnoId);
        
        return actividades.stream()
            .map(actividad -> {
                actividad.setAlumnoData(alumno);
                return ActividadAlumnoMapper.mapToDto(actividad);
            })
            .collect(Collectors.toList());
    }

    /*
    @Override
    @Transactional(readOnly = true)
    public List<ActividadAlumnoDto> getActividadesByAlumnoIdAndSemana(Long alumnoId, int semana) {
        List<ActividadAlumno> actividades = actividadAlumnoRepository.findByAlumnoIdAndSemana(alumnoId, semana);
        AlumnoDto alumno = alumnoClient.getAlumnoById(alumnoId);
        
        return actividades.stream()
            .map(actividad -> {
                actividad.setAlumnoData(alumno);
                return ActividadAlumnoMapper.mapToDto(actividad);
            })
            .collect(Collectors.toList());
    }
    */

    @Override
    @Transactional(readOnly = true)
    public List<ActividadAlumnoDto> getActividadesByActividadId(Long actividadId) {
        Actividad actividad = actividadRepository.findById(actividadId)
            .orElseThrow(() -> new ResourceNotFoundException("Actividad no encontrada con ID: " + actividadId));
            
        List<ActividadAlumno> actividades = actividadAlumnoRepository.findByActividad(actividad);
        
        return actividades.stream()
            .map(actividadAlumno -> {
                actividadAlumno.setAlumnoData(alumnoClient.getAlumnoById(actividadAlumno.getAlumnoId()));
                return ActividadAlumnoMapper.mapToDto(actividadAlumno);
            })
            .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void deleteActividadAlumno(Long id) {
        if (!actividadAlumnoRepository.existsById(id)) {
            throw new ResourceNotFoundException("Actividad Alumno no encontrada con ID: " + id);
        }
        actividadAlumnoRepository.deleteById(id);
    }

    @Override
    @Transactional
    public ActividadAlumnoDto updateActividadAlumno(Long id, int nuevaSemana) {
        ActividadAlumno actividadAlumno = actividadAlumnoRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Actividad Alumno no encontrada con ID: " + id));
            
        //actividadAlumno.setNumeroSemana(nuevaSemana);
        //actividadAlumno.setFecha(LocalDate.now());
        
        ActividadAlumno updatedActividadAlumno = actividadAlumnoRepository.save(actividadAlumno);
        updatedActividadAlumno.setAlumnoData(alumnoClient.getAlumnoById(updatedActividadAlumno.getAlumnoId()));
        
        return ActividadAlumnoMapper.mapToDto(updatedActividadAlumno);
    }
    
    
    
    
    @Override
    @Transactional(readOnly = true)
    public List<AlumnoDto> obtenerAlumnosNoAsignados(Long actividadId) {
        // Obtener todos los alumnos a través del cliente Feign
        List<AlumnoDto> todosLosAlumnos = alumnoClient.getAllAlumnos();
        
        // Obtener los IDs de los alumnos ya asignados a la actividad
        List<Long> alumnosAsignados = actividadAlumnoRepository.findByActividad_IdActividad(actividadId)
            .stream()
            .map(ActividadAlumno::getAlumnoId)
            .collect(Collectors.toList());
        
        // Filtrar los alumnos que no están asignados
        return todosLosAlumnos.stream()
            .filter(alumno -> !alumnosAsignados.contains(alumno.getId()))
            .collect(Collectors.toList());
    }
    
    
    
    
    @Override
    @Transactional
    public void eliminarAlumnoDeActividad(Long actividadId, Long alumnoId) {
        // Buscar la relación específica
        ActividadAlumno actividadAlumno = actividadAlumnoRepository
            .findByActividad_IdActividadAndAlumnoId(actividadId, alumnoId)
            .orElseThrow(() -> new ResourceNotFoundException(
                "No se encontró la relación entre la actividad " + actividadId + 
                " y el alumno " + alumnoId));

        // Eliminar la relación
        actividadAlumnoRepository.delete(actividadAlumno);
    }
}
