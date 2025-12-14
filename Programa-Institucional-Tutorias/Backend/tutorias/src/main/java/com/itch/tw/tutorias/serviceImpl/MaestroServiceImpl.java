package com.itch.tw.tutorias.serviceImpl;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.alumnoClient.AlumnoClient;
import com.itch.tw.tutorias.dto.MaestroDto;
import com.itch.tw.tutorias.entity.AulaHorario;
import com.itch.tw.tutorias.entity.Especialidad;
import com.itch.tw.tutorias.entity.Maestro;
import com.itch.tw.tutorias.entity.Sexo;
import com.itch.tw.tutorias.entity.User;
import com.itch.tw.tutorias.exception.ResourceNotFoundException;
import com.itch.tw.tutorias.mapper.MaestroMapper;
import com.itch.tw.tutorias.repository.AulaHorarioRepository;
import com.itch.tw.tutorias.repository.EspecialidadRepository;
import com.itch.tw.tutorias.repository.MaestroRepository;
import com.itch.tw.tutorias.repository.UserRepository;
import com.itch.tw.tutorias.service.MaestroService;

@Service
public class MaestroServiceImpl implements MaestroService{
	@Autowired
	private MaestroRepository maestroRepository;
	
	@Autowired
	private EspecialidadRepository especialidadRepository;
	
	@Autowired
	private AulaHorarioRepository aulaHorarioRepo;
	
	@Autowired
	private UserRepository userRepository;
	
	@Override
	public MaestroDto createMaestro(MaestroDto maestroDto) {
		maestroDto.setNombre(maestroDto.getNombre().toUpperCase());
		maestroDto.setRfc(maestroDto.getRfc().toUpperCase());
	    Maestro maestro = MaestroMapper.mapToMaestro(maestroDto);

	    // 🔹 Asignar Especialidad
	    if (maestroDto.getIdEspecialidad() != null) {
	        Especialidad especialidad = especialidadRepository.findById(maestroDto.getIdEspecialidad())
	                .orElseThrow(() -> new RuntimeException("No se encontró la especialidad con ID " + maestroDto.getIdEspecialidad()));
	        maestro.setEspecialidad(especialidad);
	    }

	    // 🔹 Asignar AulaHorario
	    if (maestroDto.getIdAulaHorario() != null) {
	        AulaHorario aulaHorario = aulaHorarioRepo.findById(maestroDto.getIdAulaHorario())
	                .orElseThrow(() -> new RuntimeException("No se encontró el aula-horario con ID " + maestroDto.getIdAulaHorario()));

	        aulaHorario.setDisponible(false); // marcar como ocupada
	        aulaHorarioRepo.save(aulaHorario); // 🔹 se guarda explícitamente
	        maestro.setAulaHorario(aulaHorario);
	    }
	    
	    if (maestroDto.getIdUser() != null) {
	        User user = userRepository.findById(maestroDto.getIdUser())
	            .orElseThrow(() -> new RuntimeException("No se encontró el usuario con id " + maestroDto.getIdUser()));
	        maestro.setUser(user);
	    }

	    Maestro savedMaestro = maestroRepository.save(maestro);
	    return MaestroMapper.mapToMaestroDto(savedMaestro);
	}



	
	@Override
	public MaestroDto getMaestroById(Long maestroId) {
		Maestro maestro = maestroRepository.findById(maestroId).orElseThrow(()
				-> new ResourceNotFoundException("El id deL MAESTRO no existe: "+ maestroId));
		return MaestroMapper.mapToMaestroDto(maestro);
	}

	
	@Override
	public MaestroDto getMaestroByClaveMaestro(String claveMaestro) {
		Maestro maestro = maestroRepository.findByClaveMaestro(claveMaestro).orElseThrow(()
				-> new ResourceNotFoundException("La clave deL MAESTRO no existe: "+ claveMaestro));
		return MaestroMapper.mapToMaestroDto(maestro);
		
	}

	@Override
	public List<MaestroDto> getAllMaestros() {
		List<Maestro> maestros = maestroRepository.findAll();
		
		return maestros.stream().map((maestro)
				-> MaestroMapper.mapToMaestroDto(maestro)).collect(Collectors.toList() );
	}

	@Override
	public MaestroDto updateMaestro(Long maestroId, MaestroDto updateMaestro) {
	    Maestro maestro = maestroRepository.findById(maestroId)
	        .orElseThrow(() -> new ResourceNotFoundException("El id del maestro no existe: " + maestroId));

	    // 🔹 Actualizar datos básicos
	    maestro.setClaveMaestro(updateMaestro.getClaveMaestro());
	    maestro.setNombre(updateMaestro.getNombre().toUpperCase());
	    maestro.setRfc(updateMaestro.getRfc().toUpperCase());
	    maestro.setEsTutor(updateMaestro.isEsTutor());

	    // 🔹 Actualizar sexo
	    if (updateMaestro.getSexo() != null && !updateMaestro.getSexo().isEmpty()) {
	        maestro.setSexo(Sexo.valueOf(updateMaestro.getSexo().toUpperCase()));
	    } else {
	        maestro.setSexo(null);
	    }

	    // 🔹 Actualizar especialidad
	    if (updateMaestro.getIdEspecialidad() != null) {
	        Especialidad especialidad = especialidadRepository.findById(updateMaestro.getIdEspecialidad())
	            .orElseThrow(() -> new ResourceNotFoundException("Especialidad no encontrada con id: " + updateMaestro.getIdEspecialidad()));
	        maestro.setEspecialidad(especialidad);
	    } else {
	        maestro.setEspecialidad(null);
	    }

	    // 🔹 Si tenía un aula antes, liberarla
	    if (maestro.getAulaHorario() != null) {
	        AulaHorario aulaAnterior = maestro.getAulaHorario();
	        aulaAnterior.setDisponible(true);
	        aulaHorarioRepo.save(aulaAnterior);
	    }

	    // 🔹 Asignar nueva aula (si aplica)
	    if (updateMaestro.getIdAulaHorario() != null) {
	        AulaHorario aulaNueva = aulaHorarioRepo.findById(updateMaestro.getIdAulaHorario())
	            .orElseThrow(() -> new ResourceNotFoundException("Aula Horario no encontrada con id: " + updateMaestro.getIdAulaHorario()));

	        aulaNueva.setDisponible(false); // marcar como ocupada
	        aulaHorarioRepo.save(aulaNueva); // ✅ guardar el cambio
	        maestro.setAulaHorario(aulaNueva);
	    } else {
	        maestro.setAulaHorario(null);
	    }
	    
	 // 🔹 Aquí se asigna el usuario recibido
	    if (updateMaestro.getIdUser() != null) {
	        User user = userRepository.findById(updateMaestro.getIdUser())
	            .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con id: " + updateMaestro.getIdUser()));
	        maestro.setUser(user);
	    } else {
	        maestro.setUser(null); // o deja el existente si prefieres no soltar la relación
	    }

	    Maestro maestroActualizado = maestroRepository.save(maestro);
	    return MaestroMapper.mapToMaestroDto(maestroActualizado);
	}




	@Override
	public MaestroDto updateMaestroByClaveMaestro(String claveMaestro, MaestroDto updateMaestro) {
	    Maestro maestro = maestroRepository.findByClaveMaestro(claveMaestro).orElseThrow(
	        () -> new ResourceNotFoundException("La clave del maestro no existe: " + claveMaestro)
	    );

	    maestro.setClaveMaestro(updateMaestro.getClaveMaestro());
	    maestro.setNombre(updateMaestro.getNombre());
	    maestro.setRfc(updateMaestro.getRfc());
	    maestro.setEsTutor(updateMaestro.isEsTutor());

	    if (updateMaestro.getSexo() != null && !updateMaestro.getSexo().isEmpty()) {
	        maestro.setSexo(Sexo.valueOf(updateMaestro.getSexo().toUpperCase()));
	    } else {
	        maestro.setSexo(null);
	    }

	    if (updateMaestro.getIdEspecialidad() != null) {
	        Especialidad especialidad = especialidadRepository.findById(updateMaestro.getIdEspecialidad())
	            .orElseThrow(() -> new ResourceNotFoundException("Especialidad no encontrada con id: " + updateMaestro.getIdEspecialidad()));
	        maestro.setEspecialidad(especialidad);
	    } else {
	        maestro.setEspecialidad(null);
	    }

	    // 🔹 Aquí se asigna el usuario recibido
	    if (updateMaestro.getIdUser() != null) {
	        User user = userRepository.findById(updateMaestro.getIdUser())
	            .orElseThrow(() -> new ResourceNotFoundException("Usuario no encontrado con id: " + updateMaestro.getIdUser()));
	        maestro.setUser(user);
	    } else {
	        maestro.setUser(null); // o deja el existente si prefieres no soltar la relación
	    }

	    Maestro maestroActualizado = maestroRepository.save(maestro);
	    return MaestroMapper.mapToMaestroDto(maestroActualizado);
	}
	/*
	@Override
	public MaestroDto updateMaestroByClaveMaestro(String claveMaestro, MaestroDto updateMaestro) {
	    Maestro maestro = maestroRepository.findByClaveMaestro(claveMaestro).orElseThrow(
	        () -> new ResourceNotFoundException("La clave del maestro no existe: " + claveMaestro)
	    );

	    maestro.setClaveMaestro(updateMaestro.getClaveMaestro());
	    maestro.setNombre(updateMaestro.getNombre());
	    maestro.setRfc(updateMaestro.getRfc());
	    maestro.setEsTutor(updateMaestro.isEsTutor());

	    // ✅ Convertir el String a Enum correctamente
	    if (updateMaestro.getSexo() != null && !updateMaestro.getSexo().isEmpty()) {
	        maestro.setSexo(Sexo.valueOf(updateMaestro.getSexo().toUpperCase()));
	    } else {
	        maestro.setSexo(null);
	    }

	    // ✅ Recuperar la especialidad real
	    if (updateMaestro.getIdEspecialidad() != null) {
	        Especialidad especialidad = especialidadRepository.findById(updateMaestro.getIdEspecialidad())
	            .orElseThrow(() -> new ResourceNotFoundException("Especialidad no encontrada con id: " + updateMaestro.getIdEspecialidad()));
	        maestro.setEspecialidad(especialidad);
	    } else {
	        maestro.setEspecialidad(null);
	    }
	    

	    Maestro maestroActualizado = maestroRepository.save(maestro);
	    return MaestroMapper.mapToMaestroDto(maestroActualizado);
	}
	*/


	@Override
	public void deleteMAestroById(Long maestroId) {
		// TODO Auto-generated method stub
		Maestro maestro = maestroRepository.findById(maestroId).orElseThrow(()
				-> new ResourceNotFoundException("El id del maestro no existe: "+ maestroId));
		maestroRepository.delete(maestro);
		
	}

	@Override
	public void deleteMAestroByClaveMaestro(String claveMaestro) {
		Maestro maestro = maestroRepository.findByClaveMaestro(claveMaestro).orElseThrow(()
				-> new ResourceNotFoundException("La clave del maestro no existe: "+ claveMaestro));
		maestroRepository.delete(maestro);

	}
	
	@Override
	public MaestroDto getMaestroConAulaHorario(Long idMaestro) {
	    Maestro maestro = maestroRepository.findById(idMaestro)
	        .orElseThrow(() -> new ResourceNotFoundException("No se encontró el maestro con ID " + idMaestro));

	    return MaestroMapper.mapToMaestroDto(maestro);
	}
	
	
	@Override
	public Map<String, Long> contarPorSexo() {
	    long masculinos = maestroRepository.contarMasculinos();
	    long femeninos = maestroRepository.contarFemeninos();
	    long maestrosTutores = maestroRepository.contarTutores();
	    long totales = maestroRepository.contarTotales();
	    

	    Map<String, Long> conteo = new HashMap<>();
	    conteo.put("MASCULINO", masculinos);
	    conteo.put("FEMENINO", femeninos);
	    conteo.put("TUTORES", maestrosTutores);
	    conteo.put("TOTALES", totales);

	    return conteo;
	}


}
