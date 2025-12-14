package com.itch.tw.tutorias.serviceImpl;

import java.time.LocalDate;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.dto.ActividadDetallesDto;
import com.itch.tw.tutorias.dto.ActividadDto;
import com.itch.tw.tutorias.dto.EvidenciaDto;
import com.itch.tw.tutorias.dto.MaterialDto;
import com.itch.tw.tutorias.dto.ResponsableDetalleDto;
import com.itch.tw.tutorias.dto.SemestreDto;
import com.itch.tw.tutorias.dto.SemestreMetaDto;
import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.Cargo;
import com.itch.tw.tutorias.entity.Carrera;
import com.itch.tw.tutorias.entity.CarreraActividad;
import com.itch.tw.tutorias.entity.Evidencia;
import com.itch.tw.tutorias.entity.Material;
import com.itch.tw.tutorias.entity.Responsable;
import com.itch.tw.tutorias.entity.Semestre;
import com.itch.tw.tutorias.entity.SemestreActividad;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.ActividadMapper;
import com.itch.tw.tutorias.repository.ActividadRepository;
import com.itch.tw.tutorias.repository.CarreraActividadRepository;
import com.itch.tw.tutorias.repository.CarreraRepository;
import com.itch.tw.tutorias.repository.SemestreActividadRepository;
import com.itch.tw.tutorias.repository.SemestreRepository;
import com.itch.tw.tutorias.service.ActividadService;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ActividadServiceImpl implements ActividadService {

    @Autowired
    private ActividadRepository actividadRepository;
    
    @Autowired
    private CarreraActividadRepository carreraActividadRepository;

    @Autowired
    private SemestreActividadRepository semestreActividadRepository;

    @Autowired
    private CarreraRepository carreraRepository;

    @Autowired
    private SemestreRepository semestreRepository;


    @Override
    @Transactional
    public ActividadDto createActividad(ActividadDto actividadDto) {
    	actividadDto.setNombreActividad(actividadDto.getNombreActividad().toUpperCase());
    	
        Actividad actividad = ActividadMapper.mapToActividad(actividadDto);

        // Construir mapa de metadatos por semestre (si viene desde el frontend)
        Map<Long, SemestreMetaDto> metaMap = new HashMap<>();
        if (actividadDto.getSemestresMeta() != null) {
            for (SemestreMetaDto sm : actividadDto.getSemestresMeta()) {
                if (sm != null && sm.getIdSemestre() != null) {
                    metaMap.put(sm.getIdSemestre(), sm);
                }
            }
        }

        // Valores globales de fallback desde el DTO (pueden ser null)
        Integer numeroSemanaDto = actividadDto.getNumeroSemana();
        LocalDate fechaDto = actividadDto.getFecha();

        // === Crear relaciones con Carreras ===
        if (actividadDto.getCarrerasIds() != null && !actividadDto.getCarrerasIds().isEmpty()) {
            for (Long idCarrera : actividadDto.getCarrerasIds()) {
                Carrera carrera = carreraRepository.findById(idCarrera)
                        .orElseThrow(() -> new RuntimeException("Carrera no encontrada con id: " + idCarrera));

                CarreraActividad ca = new CarreraActividad();
                ca.setActividad(actividad);
                ca.setCarrera(carrera);

                actividad.getActividadCarreras().add(ca);
            }
        }

        // === Determinar lista de semestres a procesar ===
        // Usamos LinkedHashSet para mantener orden y evitar duplicados
        Set<Long> semestresToProcess = new java.util.LinkedHashSet<>();
        if (actividadDto.getSemestresIds() != null && !actividadDto.getSemestresIds().isEmpty()) {
            semestresToProcess.addAll(actividadDto.getSemestresIds());
        }
        if (!metaMap.isEmpty()) {
            semestresToProcess.addAll(metaMap.keySet());
        }

        // === Crear relaciones con Semestres y asignar metadatos por-semestre ===
        for (Long idSemestre : semestresToProcess) {
            Semestre semestre = semestreRepository.findById(idSemestre)
                    .orElseThrow(() -> new RuntimeException("Semestre no encontrado con id: " + idSemestre));

            SemestreActividad sa = new SemestreActividad();
            sa.setActividad(actividad);
            sa.setSemestre(semestre);

            // Aplicar valores del semestresMeta si existen; si no, fallback a valores globales del DTO
            SemestreMetaDto meta = metaMap.get(idSemestre);

            int numeroSemanaFinal = 0; // default (ajusta si prefieres otro default)
            if (meta != null && meta.getNumeroSemana() != null) {
                numeroSemanaFinal = meta.getNumeroSemana();
            } else if (numeroSemanaDto != null) {
                numeroSemanaFinal = numeroSemanaDto;
            }
            sa.setNumeroSemana(numeroSemanaFinal);

            if (meta != null && meta.getFecha() != null) {
                sa.setFecha(meta.getFecha());
            } else if (fechaDto != null) {
                sa.setFecha(fechaDto);
            } // si ambos son null, queda null en la columna fecha

            actividad.getActividadSemestres().add(sa);
        }

        Actividad savedActividad = actividadRepository.save(actividad);
        return ActividadMapper.mapToActividadDto(savedActividad);
    }
    /*
    @Override
    @Transactional
    public ActividadDto createActividad(ActividadDto actividadDto) {
        Actividad actividad = ActividadMapper.mapToActividad(actividadDto);
        
     // Obtener valores desde el DTO (no desde la entidad, porque planeas removerlos)
        int numeroSemanaDto = actividadDto.getNumeroSemana(); // o Integer, revisar null
        LocalDate fechaDto = actividadDto.getFecha(); // si DTO ya usa LocalDate
        // si DTO tiene String: LocalDate fechaDto = actividadDto.getFecha() != null ? LocalDate.parse(actividadDto.getFecha()) : null;

        // 🟢 Crear relaciones con Carreras
        if (actividadDto.getCarrerasIds() != null && !actividadDto.getCarrerasIds().isEmpty()) {
            for (Long idCarrera : actividadDto.getCarrerasIds()) {
                Carrera carrera = carreraRepository.findById(idCarrera)
                        .orElseThrow(() -> new RuntimeException("Carrera no encontrada con id: " + idCarrera));

                CarreraActividad ca = new CarreraActividad();
                ca.setActividad(actividad);
                ca.setCarrera(carrera);

                actividad.getActividadCarreras().add(ca);
            }
        }

        // 🟢 Crear relaciones con Semestres
        if (actividadDto.getSemestresIds() != null && !actividadDto.getSemestresIds().isEmpty()) {
            for (Long idSemestre : actividadDto.getSemestresIds()) {
                Semestre semestre = semestreRepository.findById(idSemestre)
                        .orElseThrow(() -> new RuntimeException("Semestre no encontrado con id: " + idSemestre));

                SemestreActividad sa = new SemestreActividad();
                sa.setActividad(actividad);
                sa.setSemestre(semestre);
             // después de `sa.setSemestre(semestre);`
                sa.setNumeroSemana(numeroSemanaDto);
                sa.setFecha(fechaDto);

                actividad.getActividadSemestres().add(sa);
            }
        }

        Actividad savedActividad = actividadRepository.save(actividad);
        return ActividadMapper.mapToActividadDto(savedActividad);
    }
    */

    /*
    @Override
    public ActividadDto createActividad(ActividadDto actividadDto) {
        Actividad actividad = ActividadMapper.mapToActividad(actividadDto);
        Actividad savedActividad = actividadRepository.save(actividad);
        return ActividadMapper.mapToActividadDto(savedActividad);
    }
    */

    @Override
    @Transactional
    public ActividadDto getActividadById(Long actividadId) {
        Actividad actividad = actividadRepository.findById(actividadId).orElseThrow(() ->
                new ResourceNotFoundException("El id de la actividad no existe: " + actividadId));
        return ActividadMapper.mapToActividadDto(actividad);
    }

    @Override
    @Transactional
    public List<ActividadDto> getAllActividades() {
        List<Actividad> actividades = actividadRepository.findAll();
        return actividades.stream().map(ActividadMapper::mapToActividadDto).collect(Collectors.toList());
    }
    
    
    @Override
    @Transactional
    public ActividadDto updateActividad(Long actividadId, ActividadDto updateActividad) {
        Actividad actividad = actividadRepository.findById(actividadId)
                .orElseThrow(() -> new ResourceNotFoundException("El id de la actividad no existe: " + actividadId));

        // Actualizamos campos simples
        actividad.setNombreActividad(updateActividad.getNombreActividad().toUpperCase());
        actividad.setDescripcionActividad(updateActividad.getDescripcionActividad());
        actividad.setNumeroSemana(updateActividad.getNumeroSemana());
        actividad.setFecha(updateActividad.getFecha());

        // Construir mapa de metadatos por semestre si viene desde el frontend
        Map<Long, SemestreMetaDto> metaMap = new HashMap<>();
        if (updateActividad.getSemestresMeta() != null) {
            for (SemestreMetaDto sm : updateActividad.getSemestresMeta()) {
                if (sm != null && sm.getIdSemestre() != null) {
                    metaMap.put(sm.getIdSemestre(), sm);
                }
            }
        }

        // Valores globales de fallback desde el DTO (pueden ser null)
        Integer numeroSemanaDto = updateActividad.getNumeroSemana();
        LocalDate fechaDto = updateActividad.getFecha();

        // 🧹 1️⃣ Limpiar relaciones antiguas
        // (si tus colecciones son inicializadas en la entidad, clear() es correcto; si no, asegura inicializarlas)
        actividad.getActividadSemestres().clear();
        actividad.getActividadCarreras().clear();

        // === Determinar semestres a procesar (union de semestresIds y semestresMeta keys) ===
        Set<Long> semestresToProcess = new java.util.LinkedHashSet<>();
        if (updateActividad.getSemestresIds() != null && !updateActividad.getSemestresIds().isEmpty()) {
            semestresToProcess.addAll(updateActividad.getSemestresIds());
        }
        if (!metaMap.isEmpty()) {
            semestresToProcess.addAll(metaMap.keySet());
        }

        // 🧩 2️⃣ Agregar las nuevas relaciones con semestres aplicando metadatos por semestre
        for (Long semestreId : semestresToProcess) {
            Semestre semestre = semestreRepository.findById(semestreId)
                    .orElseThrow(() -> new ResourceNotFoundException("No existe semestre con id: " + semestreId));

            SemestreActividad sa = new SemestreActividad();
            sa.setActividad(actividad);
            sa.setSemestre(semestre);

            // Aplicar valores del semestresMeta si existen; si no, fallback a valores globales del DTO
            SemestreMetaDto meta = metaMap.get(semestreId);

            int numeroSemanaFinal = 0; // default (ajusta según tu preferencia)
            if (meta != null && meta.getNumeroSemana() != null) {
                numeroSemanaFinal = meta.getNumeroSemana();
            } else if (numeroSemanaDto != null) {
                numeroSemanaFinal = numeroSemanaDto;
            }
            sa.setNumeroSemana(numeroSemanaFinal);

            if (meta != null && meta.getFecha() != null) {
                sa.setFecha(meta.getFecha());
            } else if (fechaDto != null) {
                sa.setFecha(fechaDto);
            } // si ambos son null, queda null en la columna fecha

            actividad.getActividadSemestres().add(sa);
        }

        // 🧩 2b️⃣ Agregar las nuevas relaciones con carreras (si vienen)
        if (updateActividad.getCarrerasIds() != null) {
            for (Long carreraId : updateActividad.getCarrerasIds()) {
                Carrera carrera = carreraRepository.findById(carreraId)
                        .orElseThrow(() -> new ResourceNotFoundException("No existe carrera con id: " + carreraId));

                CarreraActividad ca = new CarreraActividad();
                ca.setActividad(actividad);
                ca.setCarrera(carrera);
                actividad.getActividadCarreras().add(ca);
            }
        }

        // 💾 3️⃣ Guardar cambios
        Actividad updated = actividadRepository.save(actividad);
        return ActividadMapper.mapToActividadDto(updated);
    }
    /*
    @Override
    @Transactional
    public ActividadDto updateActividad(Long actividadId, ActividadDto updateActividad) {
        Actividad actividad = actividadRepository.findById(actividadId)
                .orElseThrow(() -> new ResourceNotFoundException("El id de la actividad no existe: " + actividadId));

        // Actualizamos campos simples
        actividad.setNombreActividad(updateActividad.getNombreActividad());
        actividad.setDescripcionActividad(updateActividad.getDescripcionActividad());
        actividad.setNumeroSemana(updateActividad.getNumeroSemana());
        actividad.setFecha(updateActividad.getFecha());

        // 🧹 1️⃣ Limpiar relaciones antiguas
        actividad.getActividadSemestres().clear();
        actividad.getActividadCarreras().clear(); // si aplica también a carreras
        // o si tienes una entidad CarreraActividad, cámbialo:
        // actividad.getActividadCarreras().clear();

        // 🧩 2️⃣ Agregar las nuevas relaciones
        if (updateActividad.getSemestresIds() != null) {
            for (Long semestreId : updateActividad.getSemestresIds()) {
                Semestre semestre = semestreRepository.findById(semestreId)
                        .orElseThrow(() -> new ResourceNotFoundException("No existe semestre con id: " + semestreId));

                SemestreActividad sa = new SemestreActividad();
                sa.setActividad(actividad);
                sa.setSemestre(semestre);
                actividad.getActividadSemestres().add(sa);
            }
        }

        if (updateActividad.getCarrerasIds() != null) {
            for (Long carreraId : updateActividad.getCarrerasIds()) {
                Carrera carrera = carreraRepository.findById(carreraId)
                        .orElseThrow(() -> new ResourceNotFoundException("No existe carrera con id: " + carreraId));

                CarreraActividad ca = new CarreraActividad();
                ca.setActividad(actividad);
                ca.setCarrera(carrera);
                actividad.getActividadCarreras().add(ca);
            }
        }

        // 💾 3️⃣ Guardar cambios
        Actividad updated = actividadRepository.save(actividad);
        return ActividadMapper.mapToActividadDto(updated);
    }
    */

    // 🔹 (Opcional) Puedes mantener aquí otros métodos de tu servicio...


    /*
    @Override
    @Transactional
    public ActividadDto updateActividad(Long actividadId, ActividadDto updateActividad) {
        Actividad actividad = actividadRepository.findById(actividadId).orElseThrow(() ->
                new ResourceNotFoundException("El id de la actividad no existe: " + actividadId));

        actividad.setNombreActividad(updateActividad.getNombreActividad());
        actividad.setDescripcionActividad(updateActividad.getDescripcionActividad());
        actividad.setNumeroSemana(updateActividad.getNumeroSemana());
        actividad.setFecha(updateActividad.getFecha()); // <-- Añade esta línea

        Actividad updatedActividad = actividadRepository.save(actividad);
        return ActividadMapper.mapToActividadDto(updatedActividad);
    }
*/
    @Override
    public void deleteActividadById(Long actividadId) {
        Actividad actividad = actividadRepository.findById(actividadId).orElseThrow(() ->
                new ResourceNotFoundException("El id de la actividad no existe: " + actividadId));
        actividadRepository.delete(actividad);
    }
    
    
  //------------------------------------------------------------------------------------------------------//
  //METODOS PARA OBTENER LOS DETALLES TANTO DE UNA ACTIVIDAD COMO DE TODAS LAS ACTIVIDADES EXISTENTES
    @Transactional
    @Override
    public ActividadDetallesDto getDetallesDeActividad(Long idActividad) {
        Actividad actividad = actividadRepository.findById(idActividad)
                .orElseThrow(() -> new ResourceNotFoundException("No se encontró la actividad con ID: " + idActividad));

        // Manejar materiales
		List<MaterialDto> materiales = actividad.getActividadMateriales() != null
				? actividad.getActividadMateriales().stream().map(ActividadMaterial -> {
					Material material = ActividadMaterial.getMaterial();
					return new MaterialDto(material.getIdMaterial(), material.getDescripcion());
				}).collect(Collectors.toList())
				: List.of();

        
        
        
     // Manejar responsables
        List<ResponsableDetalleDto> responsables = actividad.getActividadResponsables() != null
                ? actividad.getActividadResponsables().stream()
                    .map(actividadResponsable -> {
                        Responsable responsable = actividadResponsable.getResponsable();
                        Cargo cargo = responsable.getCargo();
                        return new ResponsableDetalleDto(
                                responsable.getIdResponsable(),
                                responsable.getNombreResponsable(),
                                cargo != null ? cargo.getNombreCargo() : "Sin cargo",
                                cargo != null ? cargo.getDescripcion() : "Sin descripción"
                        );
                    })
                    .collect(Collectors.toList())
                : List.of();
        /*
        // Manejar responsables
        List<ResponsableDetalleDto> responsables = actividad.getActividadResponsables() != null
                ? actividad.getActividadResponsables().stream()
                    .map(actividadResponsable -> {
                        Responsable responsable = actividadResponsable.getResponsable();
                        Cargo cargo = responsable.getCargo();
                        return new ResponsableDetalleDto(
                                responsable.getNombreResponsable(),
                                cargo != null ? cargo.getNombreCargo() : "Sin cargo",
                                cargo != null ? cargo.getDescripcion() : "Sin descripción"
                        );
                    })
                    .collect(Collectors.toList())
                : List.of();
         	*/
        /*
        // Manejar evidencias
        List<String> evidencias = actividad.getActividadEvidencias() != null
                ? actividad.getActividadEvidencias().stream()
                    .map(actividadEvidencia -> actividadEvidencia.getEvidencia().getDescripcion())
                    .collect(Collectors.toList())
                : List.of();
        */
		List<EvidenciaDto> evidencias = actividad.getActividadEvidencias() != null
				? actividad.getActividadEvidencias().stream().map(actividadEvidencia -> {
					Evidencia evidencia = actividadEvidencia.getEvidencia();
					return new EvidenciaDto(evidencia.getIdEvidencia(), evidencia.getDescripcion());
				}).collect(Collectors.toList())
				: List.of();
		
		List<SemestreDto> semestres = actividad.getActividadSemestres() != null
        		? actividad.getActividadSemestres().stream().map(actividadSemestres -> {
        			Semestre semestre = actividadSemestres.getSemestre();
        			return new SemestreDto(semestre.getIdSemestre(), semestre.getNumeroSemestre(),
        					semestre.getPeriodo(), semestre.getFechaInicio(), semestre.getFechaFin(), semestre.isActivo());
        		}).collect(Collectors.toList())
        				: List.of();
	
        /*
         * 
         * // Manejar evidencias
    	List<EvidenciaDetalleDto> evidencias = actividad.getActividadEvidencias() != null
            ? actividad.getActividadEvidencias().stream()
                .map(actividadEvidencia -> {
                    Evidencia evidencia = actividadEvidencia.getEvidencia();
                    return new EvidenciaDetalleDto(
                        evidencia.getIdEvidencia(),
                        evidencia.getDescripcion()
                    );
                })
                .collect(Collectors.toList())
            : List.of();
         * 
         */

		/*
        // Manejar alumnos
        List<Long> alumnoIds = actividad.getActividadAlumnos() != null
                ? actividad.getActividadAlumnos().stream()
                    .map(ActividadAlumno::getAlumnoId)
                    .collect(Collectors.toList())
                : List.of();
        List<AlumnoDto> alumnos = !alumnoIds.isEmpty()
                ? alumnoClient.getAllAlumnosById(alumnoIds)
                : List.of();
*/
        /*
        // Validar si hay alumnos para obtener número de semana y fecha
        int numeroSemana = actividad.getActividadAlumnos() != null && !actividad.getActividadAlumnos().isEmpty()
                ? actividad.getActividadAlumnos().get(0).getNumeroSemana()
                : 1; // Valor predeterminado si no hay alumnos

        
        LocalDate fecha = actividad.getActividadAlumnos() != null && !actividad.getActividadAlumnos().isEmpty()
                ? actividad.getActividadAlumnos().get(0).getFecha()
                : null; // Valor predeterminado si no hay alumnos

        */

        

        //LocalDate fecha = actividad.getActividadAlumnos().get().getFecha();
        // Crear el DTO
        return new ActividadDetallesDto(
                actividad.getIdActividad(),
                actividad.getNombreActividad(),
                actividad.getDescripcionActividad(),
                actividad.getNumeroSemana(),
                actividad.getFecha(),
                materiales,
                responsables,
                evidencias,
                semestres
                //alumnos
        );
    }
    
    
    
    /*
    @Override
    public ActividadDetallesDto getDetallesDeActividad(Long idActividad) {
        Actividad actividad = actividadRepository.findById(idActividad)
                .orElseThrow(() -> new ResourceNotFoundException("No se encontró la actividad con ID: " + idActividad));

        // Obtener materiales
        List<String> materiales = actividad.getActividadMateriales().stream()
                .map(actividadMaterial -> actividadMaterial.getMaterial().getDescripcion())
                .collect(Collectors.toList());

        // Obtener responsables
        List<ResponsableDetalleDto> responsables = actividad.getActividadResponsables().stream()
                .map(actividadResponsable -> {
                    Responsable responsable = actividadResponsable.getResponsable();
                    Cargo cargo = responsable.getCargo();
                    return new ResponsableDetalleDto(
                            responsable.getNombreResponsable(),
                            cargo.getNombreCargo(),
                            cargo.getDescripcion()
                    );
                }).collect(Collectors.toList());

        // Obtener evidencias
        List<String> evidencias = actividad.getActividadEvidencias().stream()
                .map(actividadEvidencia -> actividadEvidencia.getEvidencia().getDescripcion())
                .collect(Collectors.toList());

        // Obtener alumnos
        List<Long> alumnoIds = actividad.getActividadAlumnos().stream()
                .map(ActividadAlumno::getAlumnoId)
                .collect(Collectors.toList());
        List<AlumnoDto> alumnos = alumnoClient.getAllAlumnosById(alumnoIds);

        // Crear el DTO
        return new ActividadDetallesDto(
                actividad.getIdActividad(),
                actividad.getNombreActividad(),
                actividad.getDescripcionActividad(),
                actividad.getActividadAlumnos().get(0).getNumeroSemana(), // Asumimos que todas las semanas son iguales
                actividad.getActividadAlumnos().get(0).getFecha(), // Asumimos que todas las fechas son iguales
                materiales,
                responsables,
                evidencias,
                alumnos
        );
    }
    */

    @Transactional
    @Override
    public List<ActividadDetallesDto> getDetallesDeTodasLasActividades() {
        return actividadRepository.findAll().stream()
                .map(this::mapActividadToDetallesDto)
                .collect(Collectors.toList());
    }

    // Helper para mapear un objeto Actividad a un DTO
    private ActividadDetallesDto mapActividadToDetallesDto(Actividad actividad) {
        // Obtener materiales
        List<MaterialDto> materiales = actividad.getActividadMateriales() != null
        		? actividad.getActividadMateriales().stream().map( ActividadMaterial -> {
        			Material material = ActividadMaterial.getMaterial();
        			return new MaterialDto(material.getIdMaterial(), material.getDescripcion());
        		}).collect(Collectors.toList())
        				: List.of();


        /*
        List<EvidenciaDto> evidencias = actividad.getActividadEvidencias() != null
				? actividad.getActividadEvidencias().stream().map(actividadEvidencia -> {
					Evidencia evidencia = actividadEvidencia.getEvidencia();
					return new EvidenciaDto(evidencia.getIdEvidencia(), evidencia.getDescripcion());
				}).collect(Collectors.toList())
				: List.of();
        */
     // Manejar responsables
        List<ResponsableDetalleDto> responsables = actividad.getActividadResponsables() != null
                ? actividad.getActividadResponsables().stream()
                    .map(actividadResponsable -> {
                        Responsable responsable = actividadResponsable.getResponsable();
                        Cargo cargo = responsable.getCargo();
                        return new ResponsableDetalleDto(
                                responsable.getIdResponsable(),
                                responsable.getNombreResponsable(),
                                cargo != null ? cargo.getNombreCargo() : "Sin cargo",
                                cargo != null ? cargo.getDescripcion() : "Sin descripción"
                        );
                    })
                    .collect(Collectors.toList())
                : List.of();
        /*
        // Obtener responsables
        List<ResponsableDetalleDto> responsables = actividad.getActividadResponsables().stream()
                .map(actividadResponsable -> {
                    Responsable responsable = actividadResponsable.getResponsable();
                    Cargo cargo = responsable.getCargo();
                    return new ResponsableDetalleDto(
                            responsable.getNombreResponsable(),
                            cargo.getNombreCargo(),
                            cargo.getDescripcion()
                    );
                }).collect(Collectors.toList());
		*/
        // Obtener evidencias
        
        List<EvidenciaDto> evidencias = actividad.getActividadEvidencias() != null
				? actividad.getActividadEvidencias().stream().map(actividadEvidencia -> {
					Evidencia evidencia = actividadEvidencia.getEvidencia();
					return new EvidenciaDto(evidencia.getIdEvidencia(), evidencia.getDescripcion());
				}).collect(Collectors.toList())
				: List.of();
        
        List<SemestreDto> semestres = actividad.getActividadSemestres() != null
        		? actividad.getActividadSemestres().stream().map(actividadSemestres -> {
        			Semestre semestre = actividadSemestres.getSemestre();
        			return new SemestreDto(semestre.getIdSemestre(), semestre.getNumeroSemestre(),
        					semestre.getPeriodo(), semestre.getFechaInicio(), semestre.getFechaFin(), semestre.isActivo());
        		}).collect(Collectors.toList())
        				: List.of();
        				
        
        /*
        List<String> evidencias = actividad.getActividadEvidencias().stream()
                .map(actividadEvidencia -> actividadEvidencia.getEvidencia().getDescripcion())
                .collect(Collectors.toList());
		*/ 
        
        
        
        // Obtener alumnos
        /*
        List<Long> alumnoIds = actividad.getActividadAlumnos().stream()
                .map(ActividadAlumno::getAlumnoId)
                .collect(Collectors.toList());
        List<AlumnoDto> alumnos = alumnoClient.getAllAlumnosById(alumnoIds);
*/
        // Crear el DTO
        return new ActividadDetallesDto(
                actividad.getIdActividad(),
                actividad.getNombreActividad(),
                actividad.getDescripcionActividad(),
                actividad.getNumeroSemana(),
                actividad.getFecha(),
                materiales,
                responsables,
                evidencias,
                semestres
                //alumnos
        );
    }
    
    @Override
    @Transactional
    public List<Long> getIdsActividadesPorCarrera(Integer carreraId) {
        if (carreraId == null) return Collections.emptyList();
        return actividadRepository.findIdsByCarrera(carreraId);
    }
    
    @Override
    @Transactional
    public List<ActividadDto> getActividadesPorTutor(Long tutorId) {
        if (tutorId == null) {
            throw new IllegalArgumentException("El ID del tutor no puede ser nulo");
        }
        
        List<Actividad> actividades = actividadRepository.findByTutorId(tutorId);
        
        return actividades.stream()
                .map(ActividadMapper::mapToActividadDto)
                .collect(Collectors.toList());
    }
    
}

