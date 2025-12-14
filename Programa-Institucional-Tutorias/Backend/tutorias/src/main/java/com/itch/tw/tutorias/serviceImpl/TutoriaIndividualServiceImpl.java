package com.itch.tw.tutorias.serviceImpl;

import java.time.LocalDate;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.AlumnoTutoriaCountDto;
import com.itch.tw.tutorias.dto.TutoriaIndividualDto;
import com.itch.tw.tutorias.entity.TutorTutorado;
import com.itch.tw.tutorias.entity.TutoriaIndividual;
import com.itch.tw.tutorias.mapper.TutoriaIndividualMapper;
import com.itch.tw.tutorias.repository.TutorTutoradoRepository;
import com.itch.tw.tutorias.repository.TutoriaIndividualRepository;
import com.itch.tw.tutorias.service.TutoriaIndividualService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional
public class TutoriaIndividualServiceImpl implements TutoriaIndividualService {

    private final TutoriaIndividualRepository repository;
    private final TutorTutoradoRepository tutorTutoradoRepository;
    private final TutoriaIndividualMapper mapper;

    @Override
    @Transactional(readOnly = true)
    public List<TutoriaIndividualDto> listarTodas() {
        return repository.findAll()
                .stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public TutoriaIndividualDto buscarPorId(Long id) {
        return repository.findById(id)
                .map(mapper::toDto)
                .orElse(null);
    }

    @Override
    public TutoriaIndividualDto guardar(TutoriaIndividualDto dto) {
        if (dto == null) {
            throw new IllegalArgumentException("El DTO de la tutoría no puede ser nulo");
        }

        if (dto.getIdTutorTutorado() == null) {
            throw new RuntimeException("Debe especificar un idTutorTutorado válido");
        }

        TutorTutorado relacion = tutorTutoradoRepository.findById(dto.getIdTutorTutorado())
                .orElseThrow(() -> new RuntimeException("Relación Tutor-Tutorado no encontrada"));

        TutoriaIndividual entity = mapper.toEntity(dto);
        entity.setTutorTutorado(relacion);

        TutoriaIndividual saved = repository.save(entity);
        return mapper.toDto(saved);
    }

    @Override
    public void eliminar(Long id) {
        if (!repository.existsById(id)) {
            throw new RuntimeException("La tutoría con ID " + id + " no existe");
        }
        repository.deleteById(id);
    }

    @Override
    @Transactional(readOnly = true)
    public List<TutoriaIndividualDto> buscarPorFecha(LocalDate fecha) {
        return repository.findByFecha(fecha)
                .stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<TutoriaIndividualDto> buscarPorRangoFechas(LocalDate inicio, LocalDate fin) {
        return repository.findByFechaBetween(inicio, fin)
                .stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<TutoriaIndividualDto> buscarPorAlumno(Long idAlumno) {
        return repository.findByTutorTutorado_Alumno_Id(idAlumno)
                .stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<TutoriaIndividualDto> buscarPorTutor(Long idTutor) {
        return repository.findByTutorTutorado_Maestro_IdMaestro(idTutor)
                .stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());
    }
    
    
    @Override
    @Transactional(readOnly = true)
    public List<AlumnoTutoriaCountDto> conteoTutoriaPorAlumno() {
        List<Object[]> rows = repository.countTutoriaPorAlumnoNative(); // si llamaste distinto, usa ese nombre
        if (rows == null || rows.isEmpty()) {
            return Collections.emptyList();
        }

        return rows.stream().map(r -> {
            // r[0] -> idAlumno (Number), r[1] -> nombreAlumno (String), r[2] -> cantidadTutoria (Number)
            Long idAlumno = r[0] == null ? null : ((Number) r[0]).longValue();
            String nombreAlumno = r[1] == null ? "" : r[1].toString();
            Long cantidad = r[2] == null ? 0L : ((Number) r[2]).longValue();
            return new AlumnoTutoriaCountDto(idAlumno, nombreAlumno, cantidad);
        }).collect(Collectors.toList());
    }
    
    
    
    
    @Override
    @Transactional(readOnly = true)
    public List<AlumnoTutoriaCountDto> conteoTutoriaPorAlumnoPorMaestro(Long maestroId) {
        List<Object[]> rows = repository.countTutoriaPorAlumnoByMaestro(maestroId);
        if (rows == null || rows.isEmpty()) {
            return Collections.emptyList();
        }

        return rows.stream().map(r -> {
            // r[0] -> idAlumno (Number), r[1] -> nombreAlumno (String), r[2] -> cantidadTutoria (Number)
            Long idAlumno = r[0] == null ? null : ((Number) r[0]).longValue();
            String nombreAlumno = r[1] == null ? "" : r[1].toString();
            Long cantidad = r[2] == null ? 0L : ((Number) r[2]).longValue();
            return new AlumnoTutoriaCountDto(idAlumno, nombreAlumno, cantidad);
        }).collect(Collectors.toList());
    }
}