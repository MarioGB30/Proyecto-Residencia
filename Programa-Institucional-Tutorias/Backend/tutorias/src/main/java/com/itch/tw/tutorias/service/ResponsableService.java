package com.itch.tw.tutorias.service;

import java.util.List;

import com.itch.tw.tutorias.dto.ResponsableDto;

public interface ResponsableService {
	
    ResponsableDto createResponsable(ResponsableDto responsableDto);
    
    ResponsableDto getResponsableById(Long responsableId);
    
    List<ResponsableDto> getAllResponsables();
    
    ResponsableDto updateResponsable(Long responsableId, ResponsableDto updateResponsable);
    
    void deleteResponsableById(Long responsableId);
    
    Long totalResponsables();
}
