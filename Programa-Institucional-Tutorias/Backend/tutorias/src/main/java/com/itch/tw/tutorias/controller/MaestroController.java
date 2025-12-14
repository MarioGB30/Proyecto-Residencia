package com.itch.tw.tutorias.controller;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.dto.MaestroDto;
import com.itch.tw.tutorias.entity.Maestro;
import com.itch.tw.tutorias.repository.MaestroRepository;
import com.itch.tw.tutorias.service.MaestroService;

import lombok.AllArgsConstructor;

@CrossOrigin("*")

@AllArgsConstructor
@RestController

@RequestMapping("/api/maestro")
public class MaestroController {

	//@Autowired
	private MaestroService maestroService;
	
	
	
	@Autowired
    private MaestroRepository maestroRepository;

    // Obtener una lista de maestros por sus IDs
    @PostMapping("/lista/ids")
    public ResponseEntity<List<MaestroDto>> getAllMaestrosById(@RequestBody List<Long> ids) {
        try {
            // Buscar los maestros por sus IDs
            List<Maestro> maestros = maestroRepository.findAllById(ids);
            
            // Convertir a DTO
            List<MaestroDto> maestroDtos = maestros.stream()
            		.map(maestro -> new MaestroDto(
            			    maestro.getIdMaestro(),
            			    maestro.getClaveMaestro(),
            			    maestro.getNombre(),
            			    maestro.getSexo() != null ? maestro.getSexo().name() : null, // ✅
            			    maestro.getRfc(),
            			    maestro.isEsTutor(),
            			    maestro.getEspecialidad() != null ? maestro.getEspecialidad().getIdEspecialidad() : null,
            			    maestro.getEspecialidad() != null ? maestro.getEspecialidad().getNombre() : null,
            			    maestro.getAulaHorario()!= null ? maestro.getAulaHorario().getId() : null,
            			    maestro.getAulaHorario()!= null ? maestro.getAulaHorario().getNombreAula() : null,
            			    maestro.getAulaHorario()!= null ? maestro.getAulaHorario().getDiaSemana().toString() : null,
            			    maestro.getAulaHorario()!= null ? maestro.getAulaHorario().getHoraInicio().toString(): null,
            			    maestro.getAulaHorario()!= null ? maestro.getAulaHorario().getHoraFin().toString() : null,
            			    maestro.getAulaHorario()!= null ? maestro.getAulaHorario().getDisponible() : null,
						    maestro.getUser() != null ? maestro.getUser().getId() : null

            			))
                    .collect(Collectors.toList());

            return ResponseEntity.ok(maestroDtos);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
	
	
	
	@PostMapping
	public ResponseEntity<MaestroDto> createMaestro(@RequestBody MaestroDto maestroDto){
		MaestroDto saveMaestro = maestroService.createMaestro(maestroDto);
		return new ResponseEntity<>(saveMaestro, HttpStatus.CREATED);
	}
	
	
	// BUSCAR POR ID:
	@GetMapping("/findById/{id}")
	public ResponseEntity<MaestroDto> getMaestroById(@PathVariable("id") Long id){
		MaestroDto maestroDto = maestroService.getMaestroById(id);
		return ResponseEntity.ok(maestroDto);
	}
	
	// BUSCAR POR CLAVEMAESTRO:
	@GetMapping("/findByClave/{claveMaestro}")
	public ResponseEntity<MaestroDto> getMaestroByClaveMateria(@PathVariable("claveMaestro") String claveMaestro){
		MaestroDto maestroDto = maestroService.getMaestroByClaveMaestro(claveMaestro);
		return ResponseEntity.ok(maestroDto);
	}
	
	@GetMapping()
	public ResponseEntity<List<MaestroDto>> getAllMaestros(){
		List<MaestroDto> maestros = maestroService.getAllMaestros();
		return ResponseEntity.ok(maestros);
	}
	
	
	@PutMapping("{id}")
    public ResponseEntity<MaestroDto> updateMaestro(@PathVariable("id") Long maestroId, @RequestBody MaestroDto updateMaestro){
		MaestroDto updateMaestro1 = maestroService.updateMaestro(maestroId, updateMaestro);
		return ResponseEntity.ok(updateMaestro1);
	}
	
	//Actualizar Maestro por claveMateria
	@PutMapping("/updateByClave/{claveMaestro}")
	public ResponseEntity<MaestroDto> updateMaestroByClaveMaestro(@PathVariable("claveMaestro") String claveMaestro, @RequestBody MaestroDto updateMaestro){
		MaestroDto updateMaestro1 = maestroService.updateMaestroByClaveMaestro(claveMaestro, updateMaestro);
		return ResponseEntity.ok(updateMaestro1);
	}
	
	//REST API para eliminar por ID
	@DeleteMapping("/deleteById/{id}")
    public ResponseEntity<String> deleteMaestro(@PathVariable("id") Long idMaestro){
		maestroService.deleteMAestroById(idMaestro);
		return ResponseEntity.ok("Materia eliminada correctamente");
	}
	
	
	//ELIMINAR POR CLAVEMATERIA
	@DeleteMapping("/deleteByClave/{claveMaestro}")
    public ResponseEntity<String> deleteMateriaByClaveMaestro(@PathVariable("claveMaestro") String claveMaestro){
		maestroService.deleteMAestroByClaveMaestro(claveMaestro);
		return ResponseEntity.ok("Materia eliminada correctamente");
	}
	
	
	@GetMapping("/{id}/aula-horario")
	public ResponseEntity<MaestroDto> getMaestroConAulaHorario(@PathVariable("id") Long idMaestro) {
	    MaestroDto maestroDto = maestroService.getMaestroConAulaHorario(idMaestro);
	    return ResponseEntity.ok(maestroDto);
	}
	
	
	@GetMapping("/contar-por-sexo")
	public ResponseEntity<Map<String, Long>> contarPorSexo() {
	    Map<String, Long> conteo = maestroService.contarPorSexo();
	    return ResponseEntity.ok(conteo);
	}

	
}
