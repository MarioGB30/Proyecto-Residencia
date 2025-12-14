package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.itch.tw.tutorias.dto.AlumnoDto;
import com.itch.tw.tutorias.dto.TutorTutoradoDto;
import com.itch.tw.tutorias.entity.Alumno;
import com.itch.tw.tutorias.entity.Maestro;
import com.itch.tw.tutorias.entity.Semestre;
import com.itch.tw.tutorias.entity.TutorTutorado;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.repository.AlumnoRepository;
import com.itch.tw.tutorias.repository.MaestroRepository;
import com.itch.tw.tutorias.repository.SemestreRepository;
import com.itch.tw.tutorias.repository.TutorTutoradoRepository;
import com.itch.tw.tutorias.service.TutorTutoradoService;

@Service
public class TutorTutoradoServiceImpl implements TutorTutoradoService {

    @Autowired
    private TutorTutoradoRepository tutoriaRepository;

    @Autowired
    private MaestroRepository maestroRepository;

    @Autowired
    private AlumnoRepository alumnoRepository;
    
    @Autowired
    private SemestreRepository semestreRepository;

    @Override
    public List<TutorTutorado> obtenerTutoriasPorAlumno(Long alumnoId) {
        return tutoriaRepository.findTutoriasByAlumnoId(alumnoId);
    }

    @Override
    public boolean existeTutoria(Long maestroId, Long alumnoId) {
        return tutoriaRepository.existsByMaestro_IdMaestroAndAlumno_Id(maestroId, alumnoId);
    }

    @Override
    public TutorTutorado crearTutoria(TutorTutorado tutoria) {
        if (tutoriaRepository.existsByMaestro_IdMaestroAndAlumno_Id(
                tutoria.getMaestro().getIdMaestro(),
                tutoria.getAlumno().getId())) {
            throw new IllegalStateException("Ya existe una tutoría entre este maestro y este alumno.");
        }

        return tutoriaRepository.save(tutoria);
    }

    @Override
    public void eliminarTutoria(Long tutoriaId) {
        tutoriaRepository.deleteById(tutoriaId);
    }

    @Override
    public TutorTutorado obtenerTutoriaPorId(Long tutoriaId) {
        return tutoriaRepository.findById(tutoriaId)
                .orElseThrow(() -> new ResourceNotFoundException("No se encontró la tutoría con ID: " + tutoriaId));
    }

    
    @Override
    public List<AlumnoDto> obtenerAlumnosPorMaestro(Long maestroId) {
        List<TutorTutorado> tutorias = tutoriaRepository.findByMaestro_IdMaestro(maestroId);
        return tutorias.stream()
            .map(t -> {
                Alumno alumno = t.getAlumno();
                AlumnoDto dto = convertirAAlumnoDto(alumno); // tu método existente
                // copiar el estado desde la relación TutorTutorado
                dto.setEstado(t.getEstado());
                return dto;
            })
            .collect(Collectors.toList());
    }
    /*
    @Override
    public List<AlumnoDto> obtenerAlumnosPorMaestro(Long maestroId) {
        List<TutorTutorado> tutorias = tutoriaRepository.findByMaestro_IdMaestro(maestroId);
        return tutorias.stream()
                .map(t -> convertirAAlumnoDto(t.getAlumno()))
                .collect(Collectors.toList());
    }
    */

    @Override
    @Transactional
    public void asignarTutorados(Long tutorId, List<Long> alumnosIds) {
        Maestro maestro = maestroRepository.findById(tutorId)
                .orElseThrow(() -> new ResourceNotFoundException("Tutor no encontrado"));
        
     // 2. Buscamos el semestre activo. Si no hay ninguno, lanzamos error.
        Semestre semestreActivo = semestreRepository.findByActivoTrue()
                .orElseThrow(() -> new ResourceNotFoundException("No existe un semestre activo configurado en el sistema"));

        List<Alumno> alumnos = alumnoRepository.findAllById(alumnosIds);

        for (Alumno alumno : alumnos) {
            if (!tutoriaRepository.existsByMaestro_IdMaestroAndAlumno_Id(tutorId, alumno.getId())) {

                tutoriaRepository.save(new TutorTutorado(null, maestro, alumno, semestreActivo, "PENDIENTE") );
            }
        }
    }

    @Override
    public List<AlumnoDto> obtenerAlumnosNoAsignados() {
        List<Long> idsConTutor = tutoriaRepository.findAlumnosConTutor();
        List<Alumno> alumnos = idsConTutor.isEmpty()
                ? alumnoRepository.findAll()
                : alumnoRepository.findByIdNotIn(idsConTutor);

        return alumnos.stream().map(this::convertirAAlumnoDto).collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void eliminarTutoriaPorTutorYAlumno(Long tutorId, Long alumnoId) {
        TutorTutorado tutoria = tutoriaRepository.findByMaestro_IdMaestroAndAlumno_Id(tutorId, alumnoId)
                .orElseThrow(() -> new ResourceNotFoundException("No existe una tutoría entre este tutor y alumno"));
        tutoriaRepository.delete(tutoria);
    }
    
    
    
    @Override
    @Transactional
    public void actualizarEstadoPorAlumno(Long alumnoId, String estado) {
        if (alumnoId == null || estado == null) return;
        // Intentar actualización por query directa
        int updated = tutoriaRepository.updateEstadoByAlumnoId(alumnoId, estado);
        if (updated == 0) {
            // Si no se actualizó (posiblemente no existe relación), buscar y actualizar manualmente
            List<TutorTutorado> list = tutoriaRepository.findByAlumno_Id(alumnoId);
            if (list != null && !list.isEmpty()) {
                for (TutorTutorado tt : list) {
                    tt.setEstado(estado);
                }
                tutoriaRepository.saveAll(list);
            }
        }
    }

    

    private AlumnoDto convertirAAlumnoDto(Alumno alumno) {
        AlumnoDto dto = new AlumnoDto();
        dto.setId(alumno.getId());
        dto.setNombreAlumno(alumno.getNombreAlumno());
        dto.setApellidosAlumno(alumno.getApellidosAlumno());
        dto.setEmail(alumno.getEmail());
        dto.setSemestre(alumno.getSemestre());
        dto.setNumeroControl(alumno.getNumeroControl());
        dto.setNombreCarrera(alumno.getCarrera().getNombre());
        dto.setIdCarrera(alumno.getCarrera().getIdCarrera());
        dto.setAbreviaturaCarrera(alumno.getCarrera().getAbreviatura());
        dto.setSexo(alumno.getSexo());
        
        return dto;
    }
    
    @Override
    @Transactional(readOnly = true)
    public TutorTutoradoDto findByMaestroAndAlumno(Long maestroId, Long alumnoId) {
        return tutoriaRepository.findByMaestro_IdMaestroAndAlumno_Id(maestroId, alumnoId)
                .map(rel -> {
                    TutorTutoradoDto dto = new TutorTutoradoDto();
                    dto.setIdTutoria(rel.getIdTutoria() != null ? rel.getIdTutoria() : rel.getIdTutoria());
                    
                    Maestro m = new Maestro();
                    m.setIdMaestro(rel.getMaestro().getIdMaestro());
                    dto.setMaestro(m);

                    Alumno a = new Alumno();
                    a.setId(rel.getAlumno().getId());
                    dto.setAlumno(a);

                    return dto;
                })
                .orElse(null);
    }
}
