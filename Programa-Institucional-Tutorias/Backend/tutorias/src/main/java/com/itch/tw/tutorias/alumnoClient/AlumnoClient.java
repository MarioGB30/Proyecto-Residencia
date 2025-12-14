package com.itch.tw.tutorias.alumnoClient;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import com.itch.tw.tutorias.entity.AlumnoDto;

@FeignClient(name = "alumno-service", url = "${alumno-service.url}")
//@FeignClient(name = "alumno-service")
//@FeignClient(name = "alumno-service", url = "${alumno-service.url}")
//@FeignClient(name = "alumno-service", url = "http://alumno-service:8081")
//@FeignClient(name = "alumnos-service", url = "http://localhost:8081")
//@FeignClient(name = "alumnos-service", url = "http://192.168.237.143:8081")
//@FeignClient(name = "alumnos-service", url = "http://192.168.1.78:8081")




public interface AlumnoClient {

	
	@GetMapping("api/alumno/{id}")
    //AlumnoDto obtenerAlumno(@PathVariable("id") Long id);
	AlumnoDto getAlumnoById(@PathVariable("id") Long id);
	
	@GetMapping("api/alumno/lista/ids")
    List<AlumnoDto> getAllAlumnosById(@RequestBody List<Long> ids);
	
	@GetMapping("/api/alumno")
    List<AlumnoDto> getAllAlumnos();
	
	
}
