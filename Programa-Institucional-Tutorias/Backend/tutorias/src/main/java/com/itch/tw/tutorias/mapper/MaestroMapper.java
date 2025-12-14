package com.itch.tw.tutorias.mapper;

import com.itch.tw.tutorias.dto.MaestroDto;
import com.itch.tw.tutorias.entity.AulaHorario;
import com.itch.tw.tutorias.entity.Especialidad;
import com.itch.tw.tutorias.entity.Maestro;
import com.itch.tw.tutorias.entity.Sexo;
import com.itch.tw.tutorias.entity.User;

public class MaestroMapper {

    public static MaestroDto mapToMaestroDto(Maestro maestro) {
        Long idEsp = maestro.getEspecialidad() != null ? maestro.getEspecialidad().getIdEspecialidad() : null;
        String nombreEsp = maestro.getEspecialidad() != null ? maestro.getEspecialidad().getNombre() : null;

        // ✅ Convertir enum a String
        String sexoStr = maestro.getSexo() != null ? maestro.getSexo().name() : null;

        // ✅ Información del AulaHorario (puede ser null)
        Long idAula = maestro.getAulaHorario() != null ? maestro.getAulaHorario().getId() : null;
        String nombreAula = maestro.getAulaHorario() != null ? maestro.getAulaHorario().getNombreAula() : null;
        String diaSemana = maestro.getAulaHorario() != null && maestro.getAulaHorario().getDiaSemana() != null
                ? maestro.getAulaHorario().getDiaSemana().name()
                : null;
        String horaInicio = maestro.getAulaHorario() != null && maestro.getAulaHorario().getHoraInicio() != null
                ? maestro.getAulaHorario().getHoraInicio().toString()
                : null;
        String horaFin = maestro.getAulaHorario() != null && maestro.getAulaHorario().getHoraFin() != null
                ? maestro.getAulaHorario().getHoraFin().toString()
                : null;
        Boolean disponible = maestro.getAulaHorario() != null ? maestro.getAulaHorario().getDisponible() : null;
        Long idUser = maestro.getUser() != null ? maestro.getUser().getId() : null;

        // 🔹 Retornar DTO completo
        MaestroDto dto = new MaestroDto(
            maestro.getIdMaestro(),
            maestro.getClaveMaestro(),
            maestro.getNombre(),
            sexoStr,
            maestro.getRfc(),
            maestro.isEsTutor(),
            idEsp,
            nombreEsp,
            idAula,
            nombreAula,
            diaSemana,
            horaInicio,
            horaFin,
            disponible,
            idUser
        );

        return dto;
    }

    public static Maestro mapToMaestro(MaestroDto dto) {
        Maestro maestro = new Maestro();
        maestro.setIdMaestro(dto.getIdMaestro());
        maestro.setClaveMaestro(dto.getClaveMaestro());
        maestro.setNombre(dto.getNombre());
        maestro.setRfc(dto.getRfc());
        maestro.setEsTutor(dto.isEsTutor());

        // ✅ Convertir String → Enum (sexo)
        if (dto.getSexo() != null && !dto.getSexo().isEmpty()) {
            try {
                maestro.setSexo(Sexo.valueOf(dto.getSexo().toUpperCase()));
            } catch (IllegalArgumentException e) {
                throw new RuntimeException("Valor de sexo inválido: " + dto.getSexo());
            }
        }

        // ✅ Relación con Especialidad
        if (dto.getIdEspecialidad() != null) {
            Especialidad e = new Especialidad();
            e.setIdEspecialidad(dto.getIdEspecialidad());
            maestro.setEspecialidad(e);
        }

        // ✅ Relación con AulaHorario (si viene en el DTO)
        if (dto.getIdAulaHorario() != null) {
            AulaHorario aula = new AulaHorario();
            aula.setId(dto.getIdAulaHorario());
            maestro.setAulaHorario(aula);
        }
        
     // 🔹 Nuevo: asignar user si viene idUser
        if (dto.getIdUser() != null) {
            User u = new User();
            u.setId(dto.getIdUser());
            maestro.setUser(u);
        }
        

        return maestro;
    }
}

