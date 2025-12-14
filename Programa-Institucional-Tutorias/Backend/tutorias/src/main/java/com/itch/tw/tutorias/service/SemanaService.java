package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.SemanaDto;

public interface SemanaService {
    SemanaDto createSemana(SemanaDto semanaDto);
    
    SemanaDto getSemanaById(Long semanaId);
    
    List<SemanaDto> getAllSemanas();
    
    SemanaDto updateSemana(Long semanaId, SemanaDto updateSemana);
    
    void deleteSemanaById(Long semanaId);
}

