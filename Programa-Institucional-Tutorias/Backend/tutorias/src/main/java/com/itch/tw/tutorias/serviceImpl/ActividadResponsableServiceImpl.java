package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.compositeKey.ActividadResponsableId;
import com.itch.tw.tutorias.dto.ActividadResponsableDto;
import com.itch.tw.tutorias.dto.ResponsableDto;
import com.itch.tw.tutorias.entity.ActividadResponsable;
import com.itch.tw.tutorias.entity.Responsable;
import com.itch.tw.tutorias.mapper.ActividadResponsableMapper;
import com.itch.tw.tutorias.repository.ActividadResponsableRepository;
import com.itch.tw.tutorias.repository.ResponsableRepository;
import com.itch.tw.tutorias.service.ActividadResponsableService;

@Service
public class ActividadResponsableServiceImpl implements ActividadResponsableService {

    @Autowired
    private ActividadResponsableRepository actividadResponsableRepository;

    @Autowired
    private ActividadResponsableMapper mapper;
    
    @Autowired 
    private ResponsableRepository responsableRepository;

    @Override
    public List<ActividadResponsableDto> listarTodos() {
        List<ActividadResponsable> entidades = actividadResponsableRepository.findAll();
        return entidades.stream().map(mapper::toDto).collect(Collectors.toList());
    }

    @Override
    public ActividadResponsableDto obtenerPorId(Long idActividad, Long idResponsable) {
        Optional<ActividadResponsable> entidad = actividadResponsableRepository.findById(new ActividadResponsableId(idActividad, idResponsable));
        return entidad.map(mapper::toDto).orElse(null);
    }

    @Override
    public ActividadResponsableDto guardar(ActividadResponsableDto dto) {
        ActividadResponsable entidad = mapper.toEntity(dto);
        return mapper.toDto(actividadResponsableRepository.save(entidad));
    }

    @Override
    public void eliminar(Long idActividad, Long idResponsable) {
    	actividadResponsableRepository.deleteById(new ActividadResponsableId(idActividad, idResponsable));
    }
    
    
    
    
    @Override
    public List<ResponsableDto> obtenerResponsablesNoAsignados(Long idActividad) {
        // Obtener todos los responsables
        List<Responsable> todosLosResponsables = responsableRepository.findAll();
        
        // Obtener los IDs de los responsables ya asignados a la actividad
        List<Long> responsablesAsignados = actividadResponsableRepository.findByActividadId(idActividad)
            .stream()
            .map(ar -> ar.getResponsable().getIdResponsable())
            .collect(Collectors.toList());

        // Filtrar los responsables no asignados y convertirlos a DTO
        return todosLosResponsables.stream()
            .filter(r -> !responsablesAsignados.contains(r.getIdResponsable()))
            .map(this::toResponsableDto)
            .collect(Collectors.toList());
    }

	private ResponsableDto toResponsableDto(Responsable responsable) {
		return new ResponsableDto(responsable.getIdResponsable(), responsable.getNombreResponsable(),
				responsable.getCargo().getIdCargo(), responsable.getCargo().getNombreCargo(),
				responsable.getCargo().getDescripcion()

		);
	}
}
