package com.comite.academico.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.comite.academico.dto.AlumnoSimpleDto;
import com.comite.academico.dto.CarreraDto;
import com.comite.academico.entity.Alumno;
import com.comite.academico.entity.Carrera;
import com.comite.academico.mapper.CarreraMapper;
import com.comite.academico.repository.CarreraRepository;
import com.comite.academico.service.CarreraService;

import jakarta.transaction.Transactional;

@Service
public class CarreraServiceImpl implements CarreraService {

    @Autowired
    private CarreraRepository carreraRepository;

    @Override
    public CarreraDto crearCarrera(CarreraDto carreraDto) {
        Carrera carrera = CarreraMapper.toEntity(carreraDto);
        Carrera carreraGuardada = carreraRepository.save(carrera);
        return CarreraMapper.toDto(carreraGuardada);
    }

    @Transactional
    @Override
    public CarreraDto obtenerCarreraPorId(Long id) {
        Carrera carrera = carreraRepository.findById(id).orElse(null);
        return CarreraMapper.toDto(carrera);
    }

    @Override
    public CarreraDto actualizarCarrera(Long id, CarreraDto carreraDto) {
        Carrera carreraExistente = carreraRepository.findById(id).orElse(null);
        if (carreraExistente == null) return null;
        carreraExistente.setNombre(carreraDto.getNombre());
        Carrera actualizada = carreraRepository.save(carreraExistente);
        return CarreraMapper.toDto(actualizada);
    }

    @Override
    public void eliminarCarrera(Long id) {
        carreraRepository.deleteById(id);
    }

    @Transactional
    @Override
    public List<CarreraDto> listarCarreras() {
        List<Carrera> carreras = carreraRepository.findAll();
        return carreras.stream()
                .map(CarreraMapper::toDto)
                .collect(Collectors.toList());
    }
    
    @Transactional
    @Override
    public List<AlumnoSimpleDto> obtenerAlumnosPorCarrera(Long idCarrera) {
        Carrera carrera = carreraRepository.findByIdWithAlumnos(idCarrera).orElse(null);
        if (carrera == null || carrera.getAlumnos() == null) {
            return List.of(); // Retorna lista vacía si no hay carrera o alumnos
        }
        
        return carrera.getAlumnos().stream()
                .map(this::convertirAAlumnoSimpleDto)
                .collect(Collectors.toList());
    }

    private AlumnoSimpleDto convertirAAlumnoSimpleDto(Alumno alumno) {
        if (alumno == null) return null;
        
        AlumnoSimpleDto dto = new AlumnoSimpleDto();
        dto.setIdAlumno(alumno.getIdAlumno());
        dto.setNumeroControl(alumno.getNumeroControl());
        dto.setNombreAlumno(alumno.getNombreAlumno());
        dto.setSemestre(alumno.getSemestre());
        dto.setNumeroCelular(alumno.getNumeroCelular());
        dto.setTelefonoFijo(alumno.getTelefonoFijo());
        
        return dto;
    }
}
