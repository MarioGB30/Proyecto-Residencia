package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.CarreraActividadDto;
import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.Carrera;
import com.itch.tw.tutorias.entity.CarreraActividad;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.CarreraActividadMapper;
import com.itch.tw.tutorias.repository.ActividadRepository;
import com.itch.tw.tutorias.repository.CarreraActividadRepository;
import com.itch.tw.tutorias.repository.CarreraRepository;
import com.itch.tw.tutorias.service.CarreraActividadService;

@Service
public class CarreraActividadServiceImpl implements CarreraActividadService {

    @Autowired
    private CarreraRepository carreraRepository;

    @Autowired
    private ActividadRepository actividadRepository;

    @Autowired
    private CarreraActividadRepository carreraActividadRepository;

    @Override
    public CarreraActividadDto createRelacion(Long idCarrera, Long idActividad) {
        Carrera carrera = carreraRepository.findById(idCarrera)
                .orElseThrow(() -> new ResourceNotFoundException("Carrera no encontrada: " + idCarrera));
        Actividad actividad = actividadRepository.findById(idActividad)
                .orElseThrow(() -> new ResourceNotFoundException("Actividad no encontrada: " + idActividad));

        CarreraActividad relacion = CarreraActividadMapper.mapToEntity(carrera, actividad);
        CarreraActividad saved = carreraActividadRepository.save(relacion);
        return CarreraActividadMapper.mapToDto(saved);
    }

    @Override
    @Transactional
    public List<CarreraActividadDto> getActividadesByCarrera(Long idCarrera) {
        List<CarreraActividad> relaciones = carreraActividadRepository.findByCarrera_IdCarrera(idCarrera);
        return relaciones.stream()
                .map(CarreraActividadMapper::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<CarreraActividadDto> getCarrerasByActividad(Long idActividad) {
        List<CarreraActividad> relaciones = carreraActividadRepository.findByActividad_IdActividad(idActividad);
        return relaciones.stream()
                .map(CarreraActividadMapper::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void deleteRelacion(Long idCarreraActividad) {
        carreraActividadRepository.deleteById(idCarreraActividad);
    }
}
