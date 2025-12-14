package com.itch.tw.tutorias.security.dto;

import lombok.Data;

@Data
public class UserDTO {
    private Long id;
    private String username;
    private String role;
    private Long idMaestro; // si aplica
}
