package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.dto.EspecialidadDto;
import com.itch.tw.tutorias.entity.Especialidad;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.EspecialidadMapper;
import com.itch.tw.tutorias.repository.EspecialidadRepository;
import com.itch.tw.tutorias.service.EspecialidadService;

@Service
public class EspecialidadServiceImpl implements EspecialidadService {

	@Autowired
	private EspecialidadRepository especialidadRepository;

	@Override
	public EspecialidadDto createEspecialidad(EspecialidadDto especialidadDto) {
		Especialidad especialidad = EspecialidadMapper.mapToEspecialidad(especialidadDto);
		Especialidad savedEspecialidad = especialidadRepository.save(especialidad);
		return EspecialidadMapper.mapToEspecialidadDto(savedEspecialidad);

	}

	@Override
	public EspecialidadDto getEspecialidadById(Long especialidadId) {
		Especialidad especialidad = especialidadRepository.findById(especialidadId).orElseThrow(
				() -> new ResourceNotFoundException("El id de la especialidad no existe: " + especialidadId));
		return EspecialidadMapper.mapToEspecialidadDto(especialidad);

	}

	@Override
	public List<EspecialidadDto> getAllEspecialidades() {
		List<Especialidad> especialidades = especialidadRepository.findAll();
		return especialidades.stream().map(EspecialidadMapper::mapToEspecialidadDto).collect(Collectors.toList());
	}

	@Override
	public EspecialidadDto updateEspecialidad(Long idEspecialidad, EspecialidadDto updateEspecialidad) {
		Especialidad especialidad = especialidadRepository.findById(idEspecialidad).orElseThrow(
				() -> new ResourceNotFoundException("El id de la especialidad no existe: " + idEspecialidad));

		especialidad.setNombre(updateEspecialidad.getNombre());
		especialidad.setDescripcion(updateEspecialidad.getDescripcion());

		Especialidad updatedEspecialidad = especialidadRepository.save(especialidad);
		return EspecialidadMapper.mapToEspecialidadDto(updatedEspecialidad);

	}

	@Override
	public void deleteEspecialidadById(Long especialidadId) {
		Especialidad especialidad = especialidadRepository.findById(especialidadId).orElseThrow(
				() -> new ResourceNotFoundException("El id de la especialidad no existe: " + especialidadId));
		especialidadRepository.delete(especialidad);

	}

	@Override
	public Long totalEspecialidades() {
		Long contador = especialidadRepository.count();
		return contador;
	}

}
