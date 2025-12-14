package com.itch.tw.tutorias.serviceImpl;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.compositeKey.ActividadEvidenciaId;
import com.itch.tw.tutorias.dto.ActividadEvidenciaDto;
import com.itch.tw.tutorias.dto.EvidenciaDto;
import com.itch.tw.tutorias.entity.Actividad;
import com.itch.tw.tutorias.entity.ActividadEvidencia;
import com.itch.tw.tutorias.entity.Evidencia;
import com.itch.tw.tutorias.repository.ActividadEvidenciaRepository;
import com.itch.tw.tutorias.repository.EvidenciaRepository;
import com.itch.tw.tutorias.service.ActividadEvidenciaService;

import jakarta.transaction.Transactional;

@Service
public class ActividadEvidenciaServiceImpl implements ActividadEvidenciaService {

    @Autowired
    private ActividadEvidenciaRepository repository;

    @Override
    public List<ActividadEvidenciaDto> listarTodos() {
        List<ActividadEvidencia> entidades = repository.findAll();
        return entidades.stream().map(this::convertirADto).collect(Collectors.toList());
    }

    @Override
    public ActividadEvidenciaDto obtenerPorId(Long idActividad, Long idEvidencia) {
        ActividadEvidenciaId id = new ActividadEvidenciaId(idActividad, idEvidencia);
        Optional<ActividadEvidencia> entidad = repository.findById(id);
        return entidad.map(this::convertirADto).orElse(null);
    }

    @Override
    @Transactional
    public ActividadEvidenciaDto guardar(ActividadEvidenciaDto dto) {
        ActividadEvidencia entidad = new ActividadEvidencia();
        entidad.setId(new ActividadEvidenciaId(dto.getIdActividad(), dto.getIdEvidencia()));
        entidad.setActividad(new Actividad(dto.getIdActividad()));
        entidad.setEvidencia(new Evidencia(dto.getIdEvidencia()));
        entidad = repository.save(entidad);
        return convertirADto(entidad);
    }

    @Override
    @Transactional
    public void eliminar(Long idActividad, Long idEvidencia) {
        ActividadEvidenciaId id = new ActividadEvidenciaId(idActividad, idEvidencia);
        repository.deleteById(id);
    }

    private ActividadEvidenciaDto convertirADto(ActividadEvidencia entidad) {
        return new ActividadEvidenciaDto(
                entidad.getId().getIdActividad(),
                entidad.getId().getIdEvidencia()
        );
    }
    
    @Autowired
    private EvidenciaRepository evidenciaRepository;
    
    // ... otros métodos ...

    @Override
    public List<EvidenciaDto> obtenerEvidenciasNoAsignadas(Long idActividad) {
        return evidenciaRepository.findEvidenciasNoAsignadasAActividad(idActividad);
    }
}
