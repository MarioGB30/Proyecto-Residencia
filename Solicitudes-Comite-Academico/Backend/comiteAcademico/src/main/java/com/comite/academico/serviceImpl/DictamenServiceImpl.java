package com.comite.academico.serviceImpl;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.comite.academico.dto.DictamenDto;
import com.comite.academico.dto.DictamenRecomendacionDto;
import com.comite.academico.entity.Dictamen;
import com.comite.academico.entity.Empleado;
import com.comite.academico.entity.Recomendacion;
import com.comite.academico.exception.ResourceNotFoundException;
import com.comite.academico.mapper.DictamenMapper;
import com.comite.academico.repository.DictamenRepository;
import com.comite.academico.repository.EmpleadoRepository;
import com.comite.academico.repository.RecomendacionRepository;
import com.comite.academico.service.DictamenService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DictamenServiceImpl implements DictamenService {

    private final DictamenRepository dictamenRepository;
    private final EmpleadoRepository empleadoRepository;
    private final RecomendacionRepository recomendacionRepository;

    @Override
    @Transactional
    public DictamenDto crearDictamen(DictamenDto dto) {
        // Validar que el folio no exista
        if (dictamenRepository.existsByFolio(dto.getFolio())) {
            throw new IllegalArgumentException("Ya existe un dictamen con el folio: " + dto.getFolio());
        }

        // Validar que el director exista
        Empleado director = empleadoRepository.findById(dto.getDirectorAId()) // CAMBIAR: usar getDirectorAId()
                .orElseThrow(() -> new ResourceNotFoundException("Director no encontrado con ID: " + dto.getDirectorAId()));

        // Validar que la recomendación exista
        Recomendacion recomendacion = recomendacionRepository.findById(dto.getRecomendacionId()) // CAMBIAR: usar getRecomendacionId()
                .orElseThrow(() -> new ResourceNotFoundException("Recomendación no encontrada con ID: " + dto.getRecomendacionId()));

        // Validar que la recomendación no tenga ya un dictamen
        if (recomendacion.getDictamen() != null) {
            throw new IllegalArgumentException("La recomendación ya tiene un dictamen asociado");
        }

        // Crear entity desde DTO
        Dictamen dictamen = new Dictamen();
        dictamen.setFolio(dto.getFolio());
        dictamen.setDesicionFinal(dto.getDesicionFinal());
        dictamen.setReferencia(dto.getReferencia());
        dictamen.setFechaDictamen(dto.getFechaDictamen() != null ? dto.getFechaDictamen() : new Date());
        dictamen.setDirectorA(director);
        dictamen.setRecomendacion(recomendacion);

        Dictamen savedDictamen = dictamenRepository.save(dictamen);
        
        // Actualizar la relación bidireccional
        recomendacion.setDictamen(savedDictamen);
        recomendacionRepository.save(recomendacion);

        return DictamenMapper.toDto(savedDictamen);
    }
    /*
    @Override
    @Transactional
    public DictamenDto crearDictamen(DictamenDto dto) {
        // Validar que el folio no exista
        if (dictamenRepository.existsByFolio(dto.getFolio())) {
            throw new IllegalArgumentException("Ya existe un dictamen con el folio: " + dto.getFolio());
        }

        // Validar que el director exista
        Empleado director = empleadoRepository.findById(dto.getDirector_a().getIdEmpleado())
                .orElseThrow(() -> new ResourceNotFoundException("Director no encontrado con ID: " + dto.getDirector_a().getIdEmpleado()));

        // Validar que la recomendación exista
        Recomendacion recomendacion = recomendacionRepository.findById(dto.getRecomendacion().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Recomendación no encontrada con ID: " + dto.getRecomendacion().getId()));

        // Validar que la recomendación no tenga ya un dictamen
        if (recomendacion.getDictamen() != null) {
            throw new IllegalArgumentException("La recomendación ya tiene un dictamen asociado");
        }

        Dictamen dictamen = DictamenMapper.toEntity(dto);
        dictamen.setFechaDictamen(new Date()); // Fecha actual automática
        dictamen.setDirectorA(director);
        dictamen.setRecomendacion(recomendacion);

        Dictamen savedDictamen = dictamenRepository.save(dictamen);
        
        // Actualizar la relación bidireccional
        recomendacion.setDictamen(savedDictamen);
        recomendacionRepository.save(recomendacion);

        return DictamenMapper.toDto(savedDictamen);
    }*/

    
    @Override
    @Transactional
    public DictamenDto actualizarDictamen(Long id, DictamenDto dto) {
        Dictamen dictamenExistente = dictamenRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Dictamen no encontrado con ID: " + id));

        // Validar que el nuevo folio no exista (si se está cambiando)
        if (!dictamenExistente.getFolio().equals(dto.getFolio()) &&
            dictamenRepository.existsByFolio(dto.getFolio())) {
            throw new IllegalArgumentException("Ya existe un dictamen con el folio: " + dto.getFolio());
        }

        // Validar que el director exista (si se está cambiando)
        if (dto.getDirectorAId() != null && 
            !dictamenExistente.getDirectorA().getIdEmpleado().equals(dto.getDirectorAId())) {
            
            Empleado director = empleadoRepository.findById(dto.getDirectorAId())
                    .orElseThrow(() -> new ResourceNotFoundException("Director no encontrado con ID: " + dto.getDirectorAId()));
            dictamenExistente.setDirectorA(director);
        }

        // Validar que la recomendación exista (si se está cambiando)
        if (dto.getRecomendacionId() != null && 
            !dictamenExistente.getRecomendacion().getId().equals(dto.getRecomendacionId())) {
            
            Recomendacion recomendacion = recomendacionRepository.findById(dto.getRecomendacionId())
                    .orElseThrow(() -> new ResourceNotFoundException("Recomendación no encontrada con ID: " + dto.getRecomendacionId()));
            
            // Validar que la nueva recomendación no tenga ya un dictamen
            if (recomendacion.getDictamen() != null && !recomendacion.getDictamen().getId().equals(id)) {
                throw new IllegalArgumentException("La nueva recomendación ya tiene un dictamen asociado");
            }
            
            // Actualizar relación bidireccional
            dictamenExistente.getRecomendacion().setDictamen(null); // Remover de la recomendación anterior
            recomendacionRepository.save(dictamenExistente.getRecomendacion());
            
            dictamenExistente.setRecomendacion(recomendacion);
            recomendacion.setDictamen(dictamenExistente);
        }

        dictamenExistente.setFolio(dto.getFolio());
        dictamenExistente.setDesicionFinal(dto.getDesicionFinal());
        dictamenExistente.setReferencia(dto.getReferencia());
        
        // Actualizar campos adicionales si existen en el DTO
        if (dto.getFechaDictamen() != null) {
            dictamenExistente.setFechaDictamen(dto.getFechaDictamen());
        }

        Dictamen updatedDictamen = dictamenRepository.save(dictamenExistente);
        return DictamenMapper.toDto(updatedDictamen);
    }
    /*
    @Override
    @Transactional
    public DictamenDto actualizarDictamen(Long id, DictamenDto dto) {
        Dictamen dictamenExistente = dictamenRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Dictamen no encontrado con ID: " + id));

        // Validar que el nuevo folio no exista (si se está cambiando)
        if (!dictamenExistente.getFolio().equals(dto.getFolio()) &&
            dictamenRepository.existsByFolio(dto.getFolio())) {
            throw new IllegalArgumentException("Ya existe un dictamen con el folio: " + dto.getFolio());
        }

        // Validar que el director exista (si se está cambiando)
        if (dto.getDirector_a() != null && !dictamenExistente.getDirectorA().getIdEmpleado().equals(dto.getDirector_a().getIdEmpleado())) {
            Empleado director = empleadoRepository.findById(dto.getDirector_a().getIdEmpleado())
                    .orElseThrow(() -> new ResourceNotFoundException("Director no encontrado con ID: " + dto.getDirector_a().getIdEmpleado()));
            dictamenExistente.setDirectorA(director);
        }

        // Validar que la recomendación exista (si se está cambiando)
        if (dto.getRecomendacion() != null && !dictamenExistente.getRecomendacion().getId().equals(dto.getRecomendacion().getId())) {
            Recomendacion recomendacion = recomendacionRepository.findById(dto.getRecomendacion().getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Recomendación no encontrada con ID: " + dto.getRecomendacion().getId()));
            
            // Validar que la nueva recomendación no tenga ya un dictamen
            if (recomendacion.getDictamen() != null && !recomendacion.getDictamen().getId().equals(id)) {
                throw new IllegalArgumentException("La nueva recomendación ya tiene un dictamen asociado");
            }
            
            // Actualizar relación bidireccional
            dictamenExistente.getRecomendacion().setDictamen(null); // Remover de la recomendación anterior
            dictamenExistente.setRecomendacion(recomendacion);
            recomendacion.setDictamen(dictamenExistente);
        }

        dictamenExistente.setFolio(dto.getFolio());
        dictamenExistente.setDesicionFinal(dto.getDesicionFinal());
        dictamenExistente.setReferencia(dto.getReferencia());

        Dictamen updatedDictamen = dictamenRepository.save(dictamenExistente);
        return DictamenMapper.toDto(updatedDictamen);
    }
*/
    
    @Override
    @Transactional
    public void eliminarDictamen(Long id) {
        Dictamen dictamen = dictamenRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Dictamen no encontrado con ID: " + id));
        
        // Romper relación bidireccional
        if (dictamen.getRecomendacion() != null) {
            dictamen.getRecomendacion().setDictamen(null);
            recomendacionRepository.save(dictamen.getRecomendacion());
        }
        
        dictamenRepository.delete(dictamen);
    }

    @Override
    @Transactional(readOnly = true)
    public List<DictamenDto> obtenerTodosLosDictamenes() {
        return dictamenRepository.findAll()
                .stream()
                .map(DictamenMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public DictamenDto obtenerDictamenPorId(Long id) {
        return dictamenRepository.findById(id)
                .map(DictamenMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Dictamen no encontrado con ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public DictamenRecomendacionDto obtenerDictamenCompletoPorId(Long id) {
        return dictamenRepository.findById(id)
                .map(DictamenMapper::toDtoConRecomendacion)
                .orElseThrow(() -> new ResourceNotFoundException("Dictamen no encontrado con ID: " + id));
    }

    @Override
    @Transactional(readOnly = true)
    public DictamenDto obtenerDictamenPorFolio(String folio) {
        return dictamenRepository.findByFolio(folio)
                .map(DictamenMapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Dictamen no encontrado con folio: " + folio));
    }

    @Override
    @Transactional(readOnly = true)
    public List<DictamenDto> obtenerDictamenesPorDirector(Long directorId) {
        //return dictamenRepository.findByDirector_a_IdEmpleado(directorId)
    	return dictamenRepository.findByDirectorA_IdEmpleado(directorId)
                .stream()
                .map(DictamenMapper::toDto)
                .collect(Collectors.toList());
    }

    
    @Override
    @Transactional(readOnly = true)
    public List<DictamenDto> obtenerDictamenesPorRecomendacion(Long recomendacionId) {
        return dictamenRepository.findByRecomendacion_Id(recomendacionId)
                .stream()
                .map(DictamenMapper::toDto)
                .collect(Collectors.toList());
    }
    @Override
    public DictamenDto obtenerDictamenPorRecomendacion(Long recomendacionId) {
        return dictamenRepository.findByRecomendacion_Id(recomendacionId)
                .stream()
                .findFirst()
                .map(DictamenMapper::toDto)
                .orElse(null);
    }

    @Override
    @Transactional(readOnly = true)
    public List<DictamenDto> obtenerDictamenesPorDecision(String desicionFinal) {
        return dictamenRepository.findByDesicionFinal(desicionFinal)
                .stream()
                .map(DictamenMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<DictamenDto> obtenerDictamenesPorRangoFechas(Date fechaInicio, Date fechaFin) {
        return dictamenRepository.findByFechaDictamenBetween(fechaInicio, fechaFin)
                .stream()
                .map(DictamenMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<DictamenRecomendacionDto> obtenerDictamenesPorAlumno(Long alumnoId) {
        return dictamenRepository.findByAlumnoId(alumnoId)
                .stream()
                .map(DictamenMapper::toDtoConRecomendacion)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<DictamenRecomendacionDto> obtenerDictamenesPorNumeroControl(String numeroControl) {
        return dictamenRepository.findByAlumnoNumeroControl(numeroControl)
                .stream()
                .map(DictamenMapper::toDtoConRecomendacion)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public List<DictamenRecomendacionDto> obtenerDictamenesPorCarrera(Long carreraId) {
        return dictamenRepository.findByCarreraId(carreraId)
                .stream()
                .map(DictamenMapper::toDtoConRecomendacion)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public long contarDictamenesPorDecision(String desicionFinal) {
        return dictamenRepository.countByDesicionFinal(desicionFinal);
    }

    @Override
    @Transactional(readOnly = true)
    public DictamenRecomendacionDto obtenerDatosRecomendacionParaDictamen(Long recomendacionId) {
        Recomendacion recomendacion = recomendacionRepository.findById(recomendacionId)
                .orElseThrow(() -> new ResourceNotFoundException("Recomendación no encontrada con ID: " + recomendacionId));
        
        DictamenRecomendacionDto dto = new DictamenRecomendacionDto();
        
        // Datos de la recomendación
        dto.setRecomendacionId(recomendacion.getId());
        dto.setRecomendacionFolio(recomendacion.getFolio());
        dto.setSeRecomienda(recomendacion.isSeRecomienda());
        dto.setMotivosRecomendacion(recomendacion.getMotivosRecomendacion());
        
        // Datos de la solicitud (a través de recomendación)
        if (recomendacion.getSolicitud() != null) {
            dto.setSolicitudId(recomendacion.getSolicitud().getId());
            dto.setSolicitudFolio(recomendacion.getSolicitud().getFolio());
            
            // Datos del alumno (a través de solicitud)
            if (recomendacion.getSolicitud().getAlumno() != null) {
                dto.setAlumnoId(recomendacion.getSolicitud().getAlumno().getIdAlumno());
                dto.setAlumnoNombre(recomendacion.getSolicitud().getAlumno().getNombreAlumno());
                dto.setAlumnoNumeroControl(recomendacion.getSolicitud().getAlumno().getNumeroControl());
                
                // Datos de la carrera del alumno
                if (recomendacion.getSolicitud().getAlumno().getCarrera() != null) {
                    dto.setCarreraNombre(recomendacion.getSolicitud().getAlumno().getCarrera().getNombre());
                }
            }
        }
        
        return dto;
    }
}
