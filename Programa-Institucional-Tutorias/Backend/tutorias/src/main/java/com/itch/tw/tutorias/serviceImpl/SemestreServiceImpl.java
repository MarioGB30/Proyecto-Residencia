package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.SemestreDto;
import com.itch.tw.tutorias.entity.Semestre;
import com.itch.tw.tutorias.mapper.SemestreMapper;
import com.itch.tw.tutorias.repository.SemestreRepository;
import com.itch.tw.tutorias.service.SemestreService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class SemestreServiceImpl implements SemestreService {

	private final SemestreRepository semestreRepository;

	@Override
	@Transactional
	public List<SemestreDto> listarSemestres() {
		List<Semestre> semestres = semestreRepository.findAll();
		return semestres.stream()
				.map(SemestreMapper::mapToSemestreDto)
				.collect(Collectors.toList());
	}

	@Override
	@Transactional
	public SemestreDto buscarPorId(Long id) {
		Semestre semestre = semestreRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Semestre no encontrado con id: " + id));
		return SemestreMapper.mapToSemestreDto(semestre);
	}

	@Override
	@Transactional
	public SemestreDto guardar(SemestreDto semestreDto) {
		Semestre semestre = SemestreMapper.mapToSemestre(semestreDto);
		Semestre guardado = semestreRepository.save(semestre);
		return SemestreMapper.mapToSemestreDto(guardado);
	}

	@Override
	@Transactional
	public SemestreDto actualizar(Long id, SemestreDto semestreDto) {
		Semestre existente = semestreRepository.findById(id)
				.orElseThrow(() -> new RuntimeException("Semestre no encontrado con id: " + id));

		existente.setNumeroSemestre(semestreDto.getNumeroSemestre());
		existente.setPeriodo(semestreDto.getPeriodo());
		existente.setFechaInicio(semestreDto.getFechaInicio());
		existente.setFechaFin(semestreDto.getFechaFin());

		Semestre actualizado = semestreRepository.save(existente);
		return SemestreMapper.mapToSemestreDto(actualizado);
	}

	@Override
	@Transactional
	public void eliminar(Long id) {
		if (!semestreRepository.existsById(id)) {
			throw new RuntimeException("No se puede eliminar, semestre no encontrado con id: " + id);
		}
		semestreRepository.deleteById(id);
	}
	
	
	@Override
	@Transactional
	public SemestreDto actualizarActivo(Long id, boolean activo) {
	    Semestre existente = semestreRepository.findById(id)
	            .orElseThrow(() -> new RuntimeException("Semestre no encontrado con id: " + id));
	    existente.setActivo(activo);
	    Semestre actualizado = semestreRepository.save(existente);
	    return SemestreMapper.mapToSemestreDto(actualizado);
	}
}