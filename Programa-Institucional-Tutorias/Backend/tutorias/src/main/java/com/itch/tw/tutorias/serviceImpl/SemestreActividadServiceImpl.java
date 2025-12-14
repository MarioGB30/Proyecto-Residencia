package com.itch.tw.tutorias.serviceImpl;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.SemestreActividadDto;
import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.Semestre;
import com.itch.tw.tutorias.entity.SemestreActividad;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.SemestreActividadMapper;
import com.itch.tw.tutorias.repository.ActividadRepository;
import com.itch.tw.tutorias.repository.SemestreActividadRepository;
import com.itch.tw.tutorias.repository.SemestreRepository;
import com.itch.tw.tutorias.service.SemestreActividadService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SemestreActividadServiceImpl implements SemestreActividadService {

    private final SemestreActividadRepository semestreActividadRepository;
    private final SemestreRepository semestreRepository;
    private final ActividadRepository actividadRepository;

    @Override
    @Transactional
    public SemestreActividadDto asignarActividadASemestre(Long idSemestre, Long idActividad) {
        Semestre semestre = semestreRepository.findById(idSemestre)
                .orElseThrow(() -> new ResourceNotFoundException("Semestre no encontrado con ID: " + idSemestre));
        Actividad actividad = actividadRepository.findById(idActividad)
                .orElseThrow(() -> new ResourceNotFoundException("Actividad no encontrada con ID: " + idActividad));

        SemestreActividad semestreActividad = new SemestreActividad();
        semestreActividad.setSemestre(semestre);
        semestreActividad.setActividad(actividad);

        SemestreActividad saved = semestreActividadRepository.save(semestreActividad);
        return SemestreActividadMapper.mapToDto(saved);
    }

    @Override
    @Transactional
    public List<SemestreActividadDto> getAll() {
        return semestreActividadRepository.findAll()
                .stream().map(SemestreActividadMapper::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public SemestreActividadDto getById(Long id) {
        SemestreActividad sa = semestreActividadRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Relación no encontrada con ID: " + id));
        return SemestreActividadMapper.mapToDto(sa);
    }

    @Override
    @Transactional
    public void eliminarRelacion(Long id) {
        semestreActividadRepository.deleteById(id);
    }

    // Relacionales
    @Override
    @Transactional
    public List<SemestreActividadDto> getBySemestreId(Long idSemestre) {
        return semestreActividadRepository.findBySemestre_IdSemestre(idSemestre)
                .stream().map(SemestreActividadMapper::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<SemestreActividadDto> getByNumeroSemestre(int numeroSemestre) {
        return semestreActividadRepository.findBySemestre_NumeroSemestre(numeroSemestre)
                .stream().map(SemestreActividadMapper::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<SemestreActividadDto> getByPeriodo(String periodo) {
        return semestreActividadRepository.findBySemestre_PeriodoContainingIgnoreCase(periodo)
                .stream().map(SemestreActividadMapper::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<SemestreActividadDto> getByFechas(LocalDate inicio, LocalDate fin) {
        return semestreActividadRepository.findBySemestreBetweenFechas(inicio, fin)
                .stream().map(SemestreActividadMapper::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<SemestreActividadDto> getByActividadId(Long idActividad) {
        return semestreActividadRepository.findByActividad_IdActividad(idActividad)
                .stream().map(SemestreActividadMapper::mapToDto)
                .collect(Collectors.toList());
    }
}
