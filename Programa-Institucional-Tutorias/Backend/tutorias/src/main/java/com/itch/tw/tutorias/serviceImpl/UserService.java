package com.itch.tw.tutorias.serviceImpl;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.dto.UserCreateRequest;
import com.itch.tw.tutorias.dto.UserDto;
import com.itch.tw.tutorias.dto.UserUpdateRequest;
import com.itch.tw.tutorias.entity.Role;
import com.itch.tw.tutorias.entity.User;
import com.itch.tw.tutorias.repository.RoleRepository;
import com.itch.tw.tutorias.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       RoleRepository roleRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public List<UserDto> findAll() {
        return userRepository.findAll().stream()
                .map(u -> new UserDto(u.getId(), u.getUsername(),
                        u.getRole() != null ? u.getRole().getName() : null))
                .toList();
    }

    public UserDto create(UserCreateRequest req) {
        if (userRepository.findByUsername(req.username()).isPresent()) {
            throw new IllegalArgumentException("Username ya existe");
        }
        Role role = roleRepository.findByName(req.role())
                .orElseThrow(() -> new IllegalArgumentException("Rol no válido"));

        User u = new User();
        u.setUsername(req.username());
        u.setPassword(passwordEncoder.encode(req.password()));
        u.setRole(role);
        User saved = userRepository.save(u);
        return new UserDto(saved.getId(), saved.getUsername(), saved.getRole().getName());
    }

    public UserDto update(Long id, UserUpdateRequest req) {
        User u = userRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Usuario no encontrado"));
        if (req.username() != null && !req.username().isBlank()) {
            u.setUsername(req.username());
        }
        if (req.password() != null && !req.password().isBlank()) {
            u.setPassword(passwordEncoder.encode(req.password()));
        }
        if (req.role() != null && !req.role().isBlank()) {
            Role role = roleRepository.findByName(req.role())
                    .orElseThrow(() -> new IllegalArgumentException("Rol no válido"));
            u.setRole(role);
        }
        User saved = userRepository.save(u);
        return new UserDto(saved.getId(), saved.getUsername(), saved.getRole().getName());
    }

    public void delete(Long id) {
        userRepository.deleteById(id);
    }
}