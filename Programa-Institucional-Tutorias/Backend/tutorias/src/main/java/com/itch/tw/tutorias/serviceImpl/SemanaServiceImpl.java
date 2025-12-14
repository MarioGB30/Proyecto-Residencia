package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.dto.SemanaDto;
import com.itch.tw.tutorias.entity.Semana;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.SemanaMapper;
import com.itch.tw.tutorias.repository.SemanaRepository;
import com.itch.tw.tutorias.service.SemanaService;

@Service
public class SemanaServiceImpl implements SemanaService {

    @Autowired
    private SemanaRepository semanaRepository;

    @Override
    public SemanaDto createSemana(SemanaDto semanaDto) {
        Semana semana = SemanaMapper.mapToSemana(semanaDto);
        Semana savedSemana = semanaRepository.save(semana);
        return SemanaMapper.mapToSemanaDto(savedSemana);
    }

    @Override
    public SemanaDto getSemanaById(Long semanaId) {
        Semana semana = semanaRepository.findById(semanaId).orElseThrow(() ->
                new ResourceNotFoundException("El id de la semana no existe: " + semanaId));
        return SemanaMapper.mapToSemanaDto(semana);
    }

    @Override
    public List<SemanaDto> getAllSemanas() {
        List<Semana> semanas = semanaRepository.findAll();
        return semanas.stream().map(SemanaMapper::mapToSemanaDto).collect(Collectors.toList());
    }

    @Override
    public SemanaDto updateSemana(Long semanaId, SemanaDto updateSemana) {
        Semana semana = semanaRepository.findById(semanaId).orElseThrow(() ->
                new ResourceNotFoundException("El id de la semana no existe: " + semanaId));

        semana.setNumeroSemana(updateSemana.getNumeroSemana());
        semana.setFecha(updateSemana.getFecha());

        Semana updatedSemana = semanaRepository.save(semana);
        return SemanaMapper.mapToSemanaDto(updatedSemana);
    }

    @Override
    public void deleteSemanaById(Long semanaId) {
        Semana semana = semanaRepository.findById(semanaId).orElseThrow(() ->
                new ResourceNotFoundException("El id de la semana no existe: " + semanaId));
        semanaRepository.delete(semana);
    }
}
