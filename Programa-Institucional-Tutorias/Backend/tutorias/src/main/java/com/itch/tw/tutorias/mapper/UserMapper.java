package com.itch.tw.tutorias.mapper;

import org.springframework.stereotype.Component;

import com.itch.tw.tutorias.entity.User;
import com.itch.tw.tutorias.security.dto.UserDTO;

@Component
public class UserMapper {

    public UserDTO toDTO(User user) {
        if (user == null) return null;

        UserDTO dto = new UserDTO();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setRole(user.getRole().getName());

        if (user.getMaestro() != null) {
            dto.setIdMaestro(user.getMaestro().getIdMaestro());
        }

        return dto;
    }
}