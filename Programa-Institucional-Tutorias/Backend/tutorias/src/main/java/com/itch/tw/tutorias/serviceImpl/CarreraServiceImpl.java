package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.AlumnoDto;
import com.itch.tw.tutorias.dto.CarreraDto;
import com.itch.tw.tutorias.entity.Alumno;
import com.itch.tw.tutorias.entity.Carrera;
import com.itch.tw.tutorias.mapper.CarreraMapper;
import com.itch.tw.tutorias.repository.AlumnoRepository;
import com.itch.tw.tutorias.repository.CarreraRepository;
import com.itch.tw.tutorias.service.CarreraService;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CarreraServiceImpl implements CarreraService {

    private final CarreraRepository carreraRepository;
    private final AlumnoRepository alumnoRepository;

    @Override
    @Transactional(readOnly = true)
    public List<CarreraDto> listarTodas() {
        return carreraRepository.findAll()
                .stream()
                .map(CarreraMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public CarreraDto buscarPorId(Long id) {
        Carrera carrera = carreraRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Carrera no encontrada"));
        return CarreraMapper.toDto(carrera);
    }

    @Override
    public CarreraDto guardar(CarreraDto carreraDto) {
        Carrera carrera = CarreraMapper.toEntity(carreraDto);
        return CarreraMapper.toDto(carreraRepository.save(carrera));
    }

    @Override
    public CarreraDto actualizar(Long id, CarreraDto carreraDto) {
        Carrera carrera = carreraRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Carrera no encontrada"));
        carrera.setNombre(carreraDto.getNombre());
        carrera.setAbreviatura(carreraDto.getAbreviatura());
        return CarreraMapper.toDto(carreraRepository.save(carrera));
    }

    @Override
    public void eliminar(Long id) {
        carreraRepository.deleteById(id);
    }

    @Override
    public CarreraDto agregarAlumno(Long idCarrera, Long idAlumno) {
        Carrera carrera = carreraRepository.findById(idCarrera)
                .orElseThrow(() -> new EntityNotFoundException("Carrera no encontrada"));
        Alumno alumno = alumnoRepository.findById(idAlumno)
                .orElseThrow(() -> new EntityNotFoundException("Alumno no encontrado"));

        alumno.setCarrera(carrera);
        alumnoRepository.save(alumno);

        return CarreraMapper.toDto(carreraRepository.findById(idCarrera).get());
    }

    @Override
    public CarreraDto quitarAlumno(Long idCarrera, Long idAlumno) {
        Alumno alumno = alumnoRepository.findById(idAlumno)
                .orElseThrow(() -> new EntityNotFoundException("Alumno no encontrado"));

        if (alumno.getCarrera() != null && alumno.getCarrera().getIdCarrera().equals(idCarrera)) {
            alumno.setCarrera(null);
            alumnoRepository.save(alumno);
        }

        Carrera carrera = carreraRepository.findById(idCarrera)
                .orElseThrow(() -> new EntityNotFoundException("Carrera no encontrada"));
        return CarreraMapper.toDto(carrera);
    }
    
    @Override
    @Transactional(readOnly = true)
    public List<AlumnoDto> obtenerAlumnosPorCarrera(Long idCarrera) {
        Carrera carrera = carreraRepository.findById(idCarrera)
                .orElseThrow(() -> new EntityNotFoundException("Carrera no encontrada"));

        List<Alumno> alumnos = carrera.getAlumnos(); // si usas lazy, asegúrate de acceder dentro de la transacción

        return alumnos.stream()
                .map(this::convertirAAlumnoDto)
                .collect(Collectors.toList());
    }
    
    private AlumnoDto convertirAAlumnoDto(Alumno alumno) {
        AlumnoDto dto = new AlumnoDto();
        dto.setId(alumno.getId());
        dto.setNombreAlumno(alumno.getNombreAlumno());
        dto.setApellidosAlumno(alumno.getApellidosAlumno());
        dto.setEmail(alumno.getEmail());
        dto.setSemestre(alumno.getSemestre());
        dto.setNumeroControl(alumno.getNumeroControl());
        dto.setIdCarrera(alumno.getCarrera() != null ? alumno.getCarrera().getIdCarrera() : null);
        dto.setNombreCarrera(alumno.getCarrera().getNombre());
        dto.setAbreviaturaCarrera(alumno.getCarrera().getAbreviatura());
        dto.setSexo(alumno.getSexo());
        return dto;
    }


}