package com.itch.tw.tutorias.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.factory.Mappers;

import com.itch.tw.tutorias.dto.AulaHorarioDto;
import com.itch.tw.tutorias.entity.AulaHorario;

@Mapper(componentModel = "spring")
public interface AulaHorarioMapper {

    //AulaHorarioMapper INSTANCE = Mappers.getMapper(AulaHorarioMapper.class);

    AulaHorarioDto toDto(AulaHorario entity);

    AulaHorario toEntity(AulaHorarioDto dto);
}