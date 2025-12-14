package com.itch.tw.tutorias.serviceImpl;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.hibernate.Hibernate;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.itch.tw.tutorias.dto.ListaAsistenciaDto;
import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.DetalleAsistencia;
import com.itch.tw.tutorias.entity.ListaAsistencia;
import com.itch.tw.tutorias.entity.Maestro;
import com.itch.tw.tutorias.entity.Semestre;
import com.itch.tw.tutorias.entity.SemestreActividad;
import com.itch.tw.tutorias.entity.TutorTutorado;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.ListaAsistenciaMapper;
import com.itch.tw.tutorias.repository.ActividadRepository;
import com.itch.tw.tutorias.repository.DetalleAsistenciaRepository;
import com.itch.tw.tutorias.repository.ListaAsistenciaRepository;
import com.itch.tw.tutorias.repository.SemestreActividadRepository;
import com.itch.tw.tutorias.repository.SemestreRepository;
import com.itch.tw.tutorias.repository.TutorTutoradoRepository;
import com.itch.tw.tutorias.service.ListaAsistenciaService;

@Service
public class ListaAsistenciaServiceImpl implements ListaAsistenciaService {

    @Autowired
    private ListaAsistenciaRepository listaAsistenciaRepository;
    
    @Autowired
    private TutorTutoradoRepository tutorTutoradoRepository;
    
    @Autowired
    private DetalleAsistenciaRepository detalleAsistenciaRepository;
    
    @Autowired
    private SemestreActividadRepository semestreActividadRepository;
    
    @Autowired
    private SemestreRepository semestreRepository;
    
    @Autowired
    private ActividadRepository actividadRepository;

    /*
    @Override
    public ListaAsistencia crearListaAsistencia(ListaAsistencia listaAsistencia) {
        return listaAsistenciaRepository.save(listaAsistencia);
    }
    */


    @Override
    @Transactional
    public ListaAsistenciaDto crearListaAsistencia(ListaAsistencia listaAsistencia) {

        if (listaAsistencia.getCreatedAt() == null) {
            listaAsistencia.setCreatedAt(LocalDateTime.now());
        }

        // Resolver SemestreActividad de forma robusta
        SemestreActividad resolvedSA = null;

        // Caso 1: idSemestreActividad directo
        if (listaAsistencia.getSemestreActividad() != null &&
            listaAsistencia.getSemestreActividad().getIdSemestreActividad() != null) {

            Long saId = listaAsistencia.getSemestreActividad().getIdSemestreActividad();
            resolvedSA = semestreActividadRepository.findById(saId).orElse(null);

            if (resolvedSA == null) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "SemestreActividad con id " + saId + " no encontrada");
            }

        } else {

            // Intentar extraer idSemestre e idActividad
            Long idSemestre = null;

            if (listaAsistencia.getSemestreActividad() != null &&
                listaAsistencia.getSemestreActividad().getSemestre() != null) {
                idSemestre = listaAsistencia.getSemestreActividad().getSemestre().getIdSemestre();
            }

            Long idActividad = null;

            if (listaAsistencia.getSemestreActividad() != null &&
                listaAsistencia.getSemestreActividad().getActividad() != null) {
                idActividad = listaAsistencia.getSemestreActividad().getActividad().getIdActividad();
            }


            if (idSemestre != null && idActividad != null) {

                resolvedSA = semestreActividadRepository
                        .findBySemestre_IdSemestreAndActividad_IdActividad(idSemestre, idActividad)
                        .orElse(null);

                
                if (resolvedSA == null) {

                    Semestre s = semestreRepository.findById(idSemestre)
                            .orElseThrow(() -> new ResponseStatusException(
                                    HttpStatus.BAD_REQUEST, "Semestre con id " + "" + " no encontrado"));

                    Actividad a = actividadRepository.findById(idActividad)
                            .orElseThrow(() -> new ResponseStatusException(
                                    HttpStatus.BAD_REQUEST, "Actividad con id " + "" + " no encontrada"));

                    resolvedSA = new SemestreActividad();
                    resolvedSA.setSemestre(s);
                    resolvedSA.setActividad(a);

                    // Puedes agregar más campos por tu modelo
                    resolvedSA = semestreActividadRepository.save(resolvedSA);
                }

            } else {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Falta información de SemestreActividad o Semestre + Actividad");
            }
        }

        // Asignar relación
        listaAsistencia.setSemestreActividad(resolvedSA);

        // Guardar la lista
        ListaAsistencia nuevaLista = listaAsistenciaRepository.save(listaAsistencia);

        // Crear detalles
        Maestro tutor = nuevaLista.getTutor();
        if (tutor != null) {

            List<TutorTutorado> tutorados =
                    tutorTutoradoRepository.findByMaestro_IdMaestro(tutor.getIdMaestro());

            for (TutorTutorado t : tutorados) {
                DetalleAsistencia detalle = new DetalleAsistencia();
                detalle.setListaAsistencia(nuevaLista);
                detalle.setTutorado(t.getAlumno());
                detalle.setAsistencia(false);
                detalleAsistenciaRepository.save(detalle);
            }
        }

        // Convertir a DTO
        return ListaAsistenciaMapper.toDto(nuevaLista);
    }


    
    /*
    @Override
    @Transactional
    public ListaAsistencia crearListaAsistencia(ListaAsistencia listaAsistencia) {
        if (listaAsistencia.getCreatedAt() == null) {
            listaAsistencia.setCreatedAt(LocalDateTime.now());
        }

        // Resolver SemestreActividad de forma robusta
        SemestreActividad resolvedSA = null;

        // Caso 1: idSemestreActividad directo
        if (listaAsistencia.getSemestreActividad() != null &&
            listaAsistencia.getSemestreActividad().getIdSemestreActividad() != null) {
            Long saId = listaAsistencia.getSemestreActividad().getIdSemestreActividad();
            resolvedSA = semestreActividadRepository.findById(saId).orElse(null);
            if (resolvedSA == null) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "SemestreActividad con id " + saId + " no encontrada");
            }
        } else {
            // Intentar extraer idSemestre e idActividad
            Long idSemestre = null;
            if (listaAsistencia.getSemestreActividad() != null && listaAsistencia.getSemestreActividad().getSemestre() != null) {
                idSemestre = listaAsistencia.getSemestreActividad().getSemestre().getIdSemestre();
            }
            Long idActividad = listaAsistencia.getActividad() != null ? listaAsistencia.getActividad().getIdActividad() : null;

            if (idSemestre != null && idActividad != null) {
                resolvedSA = semestreActividadRepository
                    .findBySemestre_IdSemestreAndActividad_IdActividad(idSemestre, idActividad)
                    .orElse(null);

                // Si no existe podemos crear uno nuevo (si la política lo permite)
                if (resolvedSA == null) {
                    Semestre s = semestreRepository.findById(idSemestre)
                        .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Semestre con id " + "" + " no encontrado"));

                    Actividad a = actividadRepository.findById(idActividad)
                        .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Actividad con id " + idActividad + " no encontrada"));

                    resolvedSA = new SemestreActividad();
                    resolvedSA.setSemestre(s);
                    resolvedSA.setActividad(a);
                    // completar campos necesarios: fecha, numeroSemana, etc., según tu modelo
                    resolvedSA = semestreActividadRepository.save(resolvedSA);
                }
            } else {
                // Si no hay información suficiente, lanzar 400
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Falta información de SemestreActividad o Semestre + Actividad");
            }
        }

        // Asignar la relación resuelta
        listaAsistencia.setSemestreActividad(resolvedSA);

        // Guardar la lista (se ejecutará dentro de la transacción)
        ListaAsistencia nuevaLista = listaAsistenciaRepository.save(listaAsistencia);

        // Inicializar proxies necesarios antes de devolver la entidad para evitar LazyInitializationException al serializar
        try {
            if (nuevaLista.getSemestreActividad() != null) {
                org.hibernate.Hibernate.initialize(nuevaLista.getSemestreActividad());
                if (nuevaLista.getSemestreActividad().getSemestre() != null) {
                    org.hibernate.Hibernate.initialize(nuevaLista.getSemestreActividad().getSemestre());
                }
            }
            if (nuevaLista.getActividad() != null) {
                org.hibernate.Hibernate.initialize(nuevaLista.getActividad());
            }
            if (nuevaLista.getTutor() != null) {
                org.hibernate.Hibernate.initialize(nuevaLista.getTutor());
            }
            // Si quieres inicializar detalles u otras colecciones, puedes descomentarlo:
            // if (nuevaLista.getDetallesAsistencia() != null) {
            //     org.hibernate.Hibernate.initialize(nuevaLista.getDetallesAsistencia());
            // }
        } catch (Exception ex) {
            // No queremos que la inicialización bloquee la respuesta; si hay algún problema
            // lo ignoramos y devolvemos la entidad (los campos lazy no inicializados no provocarán 500).
            // Puedes cambiar esto por un logger.debug(...) si tienes SLF4J en la clase.
            System.err.println("Warning inicializando proxies: " + ex.getMessage());
        }

        // Crear detalles (esto formará también parte de la transacción)
        Maestro tutor = nuevaLista.getTutor();
        if (tutor != null) {
            List<TutorTutorado> tutorados = tutorTutoradoRepository.findByMaestro_IdMaestro(tutor.getIdMaestro());
            for (TutorTutorado t : tutorados) {
                DetalleAsistencia detalle = new DetalleAsistencia();
                detalle.setListaAsistencia(nuevaLista);
                detalle.setTutorado(t.getAlumno());
                detalle.setAsistencia(false);
                detalleAsistenciaRepository.save(detalle);
            }
        }

        //return ListaAsistenciaMapper.toDto(nuevaLista);

        return nuevaLista;
    }
    */
    
    /*
    @Override
    @Transactional
    public ListaAsistencia crearListaAsistencia(ListaAsistencia listaAsistencia) {
        // Asegurar createdAt (si no confías en @PrePersist)
        if (listaAsistencia.getCreatedAt() == null) {
            listaAsistencia.setCreatedAt(LocalDateTime.now());
        }

        // --- Resolver la relación SemestreActividad antes de guardar ---
        try {
            // Caso A: frontend envía el id directo dentro de semestreActividad (idSemestreActividad)
            if (listaAsistencia.getSemestreActividad() != null &&
                listaAsistencia.getSemestreActividad().getIdSemestreActividad() != null) {

                Long saId = listaAsistencia.getSemestreActividad().getIdSemestreActividad();
                semestreActividadRepository.findById(saId)
                    .ifPresent(listaAsistencia::setSemestreActividad);

            } else {
                // Caso B: frontend puede haber enviado sólo el Semestre (con id) + actividad (con id)
                Long idSemestre = null;
                if (listaAsistencia.getSemestreActividad() != null &&
                    listaAsistencia.getSemestreActividad().getSemestre() != null) {
                    idSemestre = listaAsistencia.getSemestreActividad().getSemestre().getIdSemestre();
                }

                Long idActividad = null;
                if (listaAsistencia.getActividad() != null) {
                    idActividad = listaAsistencia.getActividad().getIdActividad();
                }

                if (idSemestre != null && idActividad != null) {
                    semestreActividadRepository
                        .findBySemestre_IdSemestreAndActividad_IdActividad(idSemestre, idActividad)
                        .ifPresent(listaAsistencia::setSemestreActividad);
                }
            }
        } catch (Exception ex) {
            // No queremos fallar la creación por este paso, pero sí registrar.
            // Puedes ajustar la política (por ejemplo: lanzar excepción si es obligatorio).
            //logger.warn("No se pudo resolver SemestreActividad automáticamente: " + ex.getMessage(), ex);
        }

        // Guardar la lista (ahora con semestreActividad asignado si se encontró)
        ListaAsistencia nuevaLista = listaAsistenciaRepository.save(listaAsistencia);

        // Obtener el tutor asignado
        Maestro tutor = nuevaLista.getTutor();
        if (tutor != null) {
            // Obtener todos los tutorados del tutor
            List<TutorTutorado> tutorados = tutorTutoradoRepository.findByMaestro_IdMaestro(tutor.getIdMaestro());

            // Crear un registro de asistencia por cada tutorado
            for (TutorTutorado t : tutorados) {
                DetalleAsistencia detalle = new DetalleAsistencia();
                detalle.setListaAsistencia(nuevaLista);
                detalle.setTutorado(t.getAlumno());
                detalle.setAsistencia(false); // por defecto false
                detalleAsistenciaRepository.save(detalle);
            }
        }

        return nuevaLista;
    }
    */
    /*
    @Override
    @Transactional
    public ListaAsistencia crearListaAsistencia(ListaAsistencia listaAsistencia) {
        // Guardar la lista primero
    	// Asegurar createdAt (si no usas @PrePersist)
        if (listaAsistencia.getCreatedAt() == null) {
            listaAsistencia.setCreatedAt(LocalDateTime.now());
        }
        ListaAsistencia nuevaLista = listaAsistenciaRepository.save(listaAsistencia);

        // Obtener el tutor asignado
        Maestro tutor = nuevaLista.getTutor();
        if (tutor != null) {
            // Obtener todos los tutorados del tutor
            List<TutorTutorado> tutorados = tutorTutoradoRepository.findByMaestro_IdMaestro(tutor.getIdMaestro());

            // Crear un registro de asistencia por cada tutorado
            for (TutorTutorado t : tutorados) {
                DetalleAsistencia detalle = new DetalleAsistencia();
                detalle.setListaAsistencia(nuevaLista);
                detalle.setTutorado(t.getAlumno());
                detalle.setAsistencia(false); // por defecto false
                detalleAsistenciaRepository.save(detalle);
            }
        }

        return nuevaLista;
    }
    */

    @Override
    @Transactional
    public List<ListaAsistenciaDto> obtenerTodas() {
        return listaAsistenciaRepository.findAll()
                .stream()
                .map(ListaAsistenciaMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ListaAsistenciaDto obtenerPorId(Long id) {
        ListaAsistencia lista = listaAsistenciaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lista de asistencia no encontrada con ID: " + id));
        return ListaAsistenciaMapper.toDto(lista);
    }

    @Override
    @Transactional
    public List<ListaAsistenciaDto> obtenerPorTutor(Long tutorId) {
        return listaAsistenciaRepository.findByTutor_IdMaestro(tutorId)
                .stream()
                .map(ListaAsistenciaMapper::toDto)
                .collect(Collectors.toList());
    }

    
    @Override
    @Transactional
    public List<ListaAsistenciaDto> obtenerPorActividad(Long actividadId) {
        return listaAsistenciaRepository.findBySemestreActividad_Actividad_IdActividad(actividadId)
                .stream()
                .map(ListaAsistenciaMapper::toDto)
                .collect(Collectors.toList());
    }
    

    @Override
    @Transactional
    public void eliminarListaAsistencia(Long id) {
        if (!listaAsistenciaRepository.existsById(id)) {
            throw new ResourceNotFoundException("No existe lista de asistencia con ID: " + id);
        }
        
        listaAsistenciaRepository.deleteById(id);
    }
    
    @Override
    @Transactional
    public List<ListaAsistenciaDto> obtenerPorFecha(LocalDate fecha) {
        return listaAsistenciaRepository.findByFecha(fecha)
                .stream()
                .map(ListaAsistenciaMapper::toDto)
                .collect(Collectors.toList());
    }
}
