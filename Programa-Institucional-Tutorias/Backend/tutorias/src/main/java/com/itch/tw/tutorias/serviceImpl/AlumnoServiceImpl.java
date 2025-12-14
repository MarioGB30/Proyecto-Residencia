package com.itch.tw.tutorias.serviceImpl;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.dto.AlumnoDto;
import com.itch.tw.tutorias.dto.AlumnoInfoDto;
import com.itch.tw.tutorias.entity.Alumno;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.AlumnoMapper;
import com.itch.tw.tutorias.repository.AlumnoRepository;
import com.itch.tw.tutorias.service.AlumnoService;


@Service
public class AlumnoServiceImpl implements AlumnoService {
	
	@Autowired
	private AlumnoRepository alumnoRepository;
	
	@Override
	public AlumnoDto createAlumno (AlumnoDto alumnoDto) {
		
		alumnoDto.setNombreAlumno(alumnoDto.getNombreAlumno().toUpperCase());
		alumnoDto.setApellidosAlumno(alumnoDto.getApellidosAlumno().toUpperCase());
		
		Alumno alumno=AlumnoMapper.mapToAlumno(alumnoDto);
		Alumno savedAlumno=alumnoRepository.save(alumno);
		
		return AlumnoMapper.mapToAlumnoDto(savedAlumno);
	}

	@Override
	public AlumnoDto getAlumnoById(Long alumnoid) {
		Alumno alumno = alumnoRepository.findById(alumnoid).orElseThrow(()->new ResourceNotFoundException("El alumno con ese id no existe: " + alumnoid));
		return AlumnoMapper.mapToAlumnoDto(alumno);
	}
	
	public List<AlumnoDto> getAllAlumno(){
		List<Alumno> alumnos = alumnoRepository.findAll();
		return alumnos.stream().map((alumno) -> AlumnoMapper.mapToAlumnoDto(alumno)).collect(Collectors.toList());
		
	}
	
	@Override
	public List<AlumnoDto> getAllAlumnosById(List<Long> idsAlumnos) {
		List<Alumno> alumnos = alumnoRepository.findAllById(idsAlumnos);
		return alumnos.stream().map((alumno) -> AlumnoMapper.mapToAlumnoDto(alumno)).collect(Collectors.toList());
	}

	@Override
	public AlumnoDto updateAlumno(Long alumnoId, AlumnoDto updateAlumno) {
	    Alumno alumno = alumnoRepository.findById(alumnoId)
	            .orElseThrow(() -> new ResourceNotFoundException("El alumno con ese id no existe: " + alumnoId));
	    
	    // Actualizar los campos del alumno con los datos del DTO
	    alumno.setNombreAlumno(updateAlumno.getNombreAlumno().toUpperCase());
	    alumno.setApellidosAlumno(updateAlumno.getApellidosAlumno().toUpperCase());
	    alumno.setEmail(updateAlumno.getEmail());
	    alumno.setSemestre(updateAlumno.getSemestre());
	    alumno.setNumeroControl(updateAlumno.getNumeroControl());
	    alumno.getCarrera().setIdCarrera(updateAlumno.getIdCarrera());
	    alumno.setSexo(updateAlumno.getSexo()); // ✅ Nuevo campo agregado
	    // Agregar más atributos si es necesario
	    
	    Alumno updatedAlumno = alumnoRepository.save(alumno);
	    return AlumnoMapper.mapToAlumnoDto(updatedAlumno);
	}

	@Override
    public void deleteAlumno(Long alumnoId) {
        Alumno alumno = alumnoRepository.findById(alumnoId)
                .orElseThrow(() -> new ResourceNotFoundException("El alumno con ese id no existe: " + alumnoId));
        alumnoRepository.delete(alumno);
    }

	
	
	@Override
	public Map<String, Long> contarPorSexo() {
	    long masculinos = alumnoRepository.contarMasculinos();
	    long femeninos = alumnoRepository.contarFemeninos();
	    long totales = alumnoRepository.contarTotales();

	    Map<String, Long> conteo = new HashMap<>();
	    conteo.put("MASCULINO", masculinos);
	    conteo.put("FEMENINO", femeninos);
	    conteo.put("TOTALES", totales);

	    return conteo;
	}


	
	@Override
	public AlumnoInfoDto obtenerInfoAlumno(Long idAlumno) {
	    return alumnoRepository.obtenerInfoAlumno(idAlumno);
	}

		

	/*
	@Override
	public boolean deleteAlumno(Long alumnoId) {
		// TODO Auto-generated method stub
		//boolean existe;
		Alumno alumno = alumnoRepository.findById(alumnoId)
	            .orElseThrow(() -> new ResourceNotFoundException( "El alumno con ese id no existe: " + alumnoId ));
		alumnoRepository.delete(alumno);
		return true;
	}*/
	
}