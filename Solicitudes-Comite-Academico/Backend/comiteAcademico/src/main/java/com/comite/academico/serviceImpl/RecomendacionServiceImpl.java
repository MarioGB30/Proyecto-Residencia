package com.comite.academico.serviceImpl;

import java.time.Year;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.comite.academico.dto.RecomendacionCompletaDto;
import com.comite.academico.dto.RecomendacionDto;
import com.comite.academico.dto.RecomendacionResponseDto;
import com.comite.academico.dto.RecomendacionSolicitudDto;
import com.comite.academico.entity.Alumno;
import com.comite.academico.entity.Empleado;
import com.comite.academico.entity.Foja;
import com.comite.academico.entity.Libro;
import com.comite.academico.entity.ManualLineamientos;
import com.comite.academico.entity.ManualLineamientosRecomendacion;
import com.comite.academico.entity.Recomendacion;
import com.comite.academico.entity.Reunion;
import com.comite.academico.entity.Solicitud;
import com.comite.academico.exception.ResourceNotFoundException;
import com.comite.academico.mapper.RecomendacionMapper;
import com.comite.academico.repository.AlumnoRepository;
import com.comite.academico.repository.EmpleadoRepository;
import com.comite.academico.repository.LibroRepository;
import com.comite.academico.repository.ManualLineamientosRecomendacionRepository;
import com.comite.academico.repository.ManualLineamientosRepository;
import com.comite.academico.repository.RecomendacionRepository;
import com.comite.academico.repository.ReunionRepository;
import com.comite.academico.repository.SolicitudRepository;
import com.comite.academico.service.RecomendacionService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RecomendacionServiceImpl implements RecomendacionService {

    private final RecomendacionRepository recomendacionRepository;
    private final SolicitudRepository solicitudRepository;
    private final EmpleadoRepository empleadoRepository;
    private final ReunionRepository reunionRepository;
    private final AlumnoRepository alumnoRepository;
    private final LibroRepository libroRepository;
    private final ManualLineamientosRecomendacionRepository recomendacionLineamientoRepository;
    private final ManualLineamientosRepository manualLineamientosRepository;

    // Crear recomendación simple (usando reunión existente y presidente asignado)
    @Override
    @Transactional
    public RecomendacionResponseDto crearRecomendacion(RecomendacionDto dto) {
        // Solicitud
        Solicitud solicitud = solicitudRepository.findById(dto.getSolicitudId())
                .orElseThrow(() -> new ResourceNotFoundException("Solicitud no encontrada"));

        // Presidente
        Empleado presidente;
        if (dto.getPresidenteId() == null) {
            presidente = empleadoRepository.findByPuesto("PRESIDENTE")
                    .orElseThrow(() -> new ResourceNotFoundException("Presidente no encontrado"));
        } else {
            presidente = empleadoRepository.findById(dto.getPresidenteId())
                    .orElseThrow(() -> new ResourceNotFoundException("Presidente no encontrado"));
        }

        // Reunión
        Reunion reunion = reunionRepository.findById(dto.getReunionId())
                .orElseThrow(() -> new ResourceNotFoundException("Reunión no encontrada"));

        // Número y folio
        Integer maxNumero = recomendacionRepository.findMaxNumeroRecomendacion();
        int siguienteNumero = (maxNumero == null ? 1 : maxNumero + 1);
        String folioGenerado = "REC-" + Year.now().getValue() + "-" + String.format("%03d", siguienteNumero);

        Recomendacion recomendacion = RecomendacionMapper.toEntity(dto);
        recomendacion.setSolicitud(solicitud);
        recomendacion.setPresidenteComite(presidente);
        recomendacion.setReunion(reunion);
        recomendacion.setNumeroRecomendacion(siguienteNumero);
        recomendacion.setFolio(folioGenerado);

        Recomendacion saved = recomendacionRepository.save(recomendacion);

        // Asociar lineamientos
        if (dto.getLineamientoIds() != null) {
            for (Long linId : dto.getLineamientoIds()) {
                ManualLineamientos lin = manualLineamientosRepository.findById(linId)
                        .orElseThrow(() -> new RuntimeException("Lineamiento no encontrado"));
                ManualLineamientosRecomendacion rel = new ManualLineamientosRecomendacion();
                rel.setRecomendacion(saved);
                rel.setManualLineamiento(lin);
                recomendacionLineamientoRepository.save(rel);
            }
        }

        return RecomendacionMapper.toResponseDto(saved);
    }

    // Crear recomendación con reunión/libro/foja nuevos
    @Override
    @Transactional
    public RecomendacionResponseDto crearRecomendacionCompleta(RecomendacionCompletaDto dto) {
        // Solicitud
        Solicitud solicitud = solicitudRepository.findById(dto.getSolicitudId())
                .orElseThrow(() -> new ResourceNotFoundException("Solicitud no encontrada"));

        // Presidente
        Empleado presidente;
        if (dto.getPresidenteId() == null) {
            presidente = empleadoRepository.findByPuesto("PRESIDENTE")
                    .orElseThrow(() -> new ResourceNotFoundException("Presidente no encontrado"));
        } else {
            presidente = empleadoRepository.findById(dto.getPresidenteId())
                    .orElseThrow(() -> new ResourceNotFoundException("Presidente no encontrado"));
        }

        // Número y folio
        Integer maxNumero = recomendacionRepository.findMaxNumeroRecomendacion();
        int siguienteNumero = (maxNumero == null ? 1 : maxNumero + 1);
        String folioGenerado = "REC-" + Year.now().getValue() + "-" + String.format("%03d", siguienteNumero);

        // Libro y foja
        Libro libro = new Libro();
        libro.setNombreLibro(dto.getNombreLibro());
        libro.setAnio(dto.getAnio());

        Foja foja = new Foja();
        foja.setNumeroFoja(dto.getNumeroFoja());
        foja.setMes(dto.getMes());
        foja.setEsExtratemporal(dto.isEsExtratemporal());
        foja.setLibro(libro);

        libro.getFojasLibros().add(foja);

        // Reunión nueva
        Reunion reunion = new Reunion();
        reunion.setLugar(dto.getReunionLugar());
        reunion.setFecha(dto.getReunionFecha());

        foja.setReunion(reunion);
        reunion.getFojasR().add(foja);

        // Recomendación
        Recomendacion recomendacion = new Recomendacion();
        recomendacion.setFolio(folioGenerado);
        recomendacion.setNumeroRecomendacion(siguienteNumero);
        recomendacion.setSeRecomienda(dto.isSeRecomienda());
        recomendacion.setMotivosRecomendacion(dto.getMotivosRecomendacion());
        recomendacion.setSolicitud(solicitud);
        recomendacion.setPresidenteComite(presidente);
        recomendacion.setReunion(reunion);

        reunion.getRecomendacionesReunion().add(recomendacion);

        reunionRepository.save(reunion);

        return RecomendacionMapper.toResponseDto(recomendacion);
    }

    @Override
    @Transactional
    public RecomendacionResponseDto actualizarRecomendacion(Long id, RecomendacionDto dto) {
        Recomendacion recomendacion = recomendacionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Recomendación no encontrada"));

        recomendacion.setSeRecomienda(dto.isSeRecomienda());
        recomendacion.setMotivosRecomendacion(dto.getMotivosRecomendacion());

        return RecomendacionMapper.toResponseDto(recomendacionRepository.save(recomendacion));
    }

    @Override
    @Transactional
    public void eliminarRecomendacion(Long id) {
        if (!recomendacionRepository.existsById(id)) {
            throw new ResourceNotFoundException("Recomendación no encontrada con ID: " + id);
        }
        recomendacionRepository.deleteById(id);
    }

    @Override
    @Transactional
    public List<RecomendacionResponseDto> obtenerTodasLasRecomendaciones() {
        return recomendacionRepository.findAll()
                .stream()
                .map(RecomendacionMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public RecomendacionResponseDto obtenerRecomendacionPorId(Long id) {
        return recomendacionRepository.findById(id)
                .map(RecomendacionMapper::toResponseDto)
                .orElseThrow(() -> new ResourceNotFoundException("Recomendación no encontrada con ID: " + id));
    }

    @Override
    @Transactional
    public RecomendacionResponseDto obtenerRecomendacionPorFolio(String folio) {
        return recomendacionRepository.findByFolio(folio)
                .map(RecomendacionMapper::toResponseDto)
                .orElseThrow(() -> new ResourceNotFoundException("Recomendación no encontrada con folio: " + folio));
    }

    @Override
    @Transactional
    public RecomendacionResponseDto obtenerRecomendacionPorNumero(int numeroRecomendacion) {
        return recomendacionRepository.findByNumeroRecomendacion(numeroRecomendacion)
                .map(RecomendacionMapper::toResponseDto)
                .orElseThrow(() -> new ResourceNotFoundException("Recomendación no encontrada con número: " + numeroRecomendacion));
    }

    @Override
    @Transactional
    public List<RecomendacionResponseDto> obtenerRecomendacionesPorSolicitud(Long solicitudId) {
        return recomendacionRepository.findBySolicitud_Id(solicitudId)
                .stream()
                .map(RecomendacionMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<RecomendacionResponseDto> obtenerRecomendacionesPorPresidente(Long presidenteId) {
        return recomendacionRepository.findByPresidenteComite_IdEmpleado(presidenteId)
                .stream()
                .map(RecomendacionMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<RecomendacionResponseDto> obtenerRecomendacionesPorReunion(Long reunionId) {
        return recomendacionRepository.findByReunion_Id(reunionId)
                .stream()
                .map(RecomendacionMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<RecomendacionResponseDto> obtenerRecomendacionesPorDecision(boolean seRecomienda) {
        return recomendacionRepository.findBySeRecomienda(seRecomienda)
                .stream()
                .map(RecomendacionMapper::toResponseDto)
                .collect(Collectors.toList());
    }

    // Aquí sí seguimos usando RecomendacionSolicitudDto para mostrar datos de alumno
    @Override
    @Transactional
    public List<RecomendacionSolicitudDto> obtenerRecomendacionesPorAlumno(Long alumnoId) {
        return recomendacionRepository.findByAlumnoId(alumnoId)
                .stream()
                .map(RecomendacionMapper::toDtoConSolicitud)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<RecomendacionSolicitudDto> obtenerRecomendacionesPorNumeroControl(String numeroControl) {
        return recomendacionRepository.findByAlumnoNumeroControl(numeroControl)
                .stream()
                .map(RecomendacionMapper::toDtoConSolicitud)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<RecomendacionSolicitudDto> obtenerRecomendacionesPorCarrera(Long carreraId) {
        return recomendacionRepository.findByCarreraId(carreraId)
                .stream()
                .map(RecomendacionMapper::toDtoConSolicitud)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public RecomendacionSolicitudDto obtenerDatosSolicitudParaRecomendacion(Long solicitudId) {
        Solicitud solicitud = solicitudRepository.findById(solicitudId)
                .orElseThrow(() -> new ResourceNotFoundException("Solicitud no encontrada con ID: " + solicitudId));

        RecomendacionSolicitudDto dto = new RecomendacionSolicitudDto();
        dto.setSolicitudId(solicitud.getId());
        dto.setSolicitudFolio(solicitud.getFolio());
        dto.setAsunto(solicitud.getAsunto());
        dto.setDescripcionSol(solicitud.getDescripcion_sol());

        if (solicitud.getAlumno() != null) {
            Alumno alumno = alumnoRepository.findById(solicitud.getAlumno().getIdAlumno())
                    .orElseThrow(() -> new ResourceNotFoundException("Alumno no encontrado"));

            dto.setAlumnoId(alumno.getIdAlumno());
            dto.setAlumnoNombre(alumno.getNombreAlumno());
            dto.setAlumnoNumeroControl(alumno.getNumeroControl());

            if (alumno.getCarrera() != null) {
                dto.setCarreraNombre(alumno.getCarrera().getNombre());
            }
        }

        return dto;
    }

	@Override
	public RecomendacionSolicitudDto obtenerRecomendacionCompletaPorId(Long id) {
		// TODO Auto-generated method stub
		return null;
	}
}
