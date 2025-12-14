package com.itch.tw.tutorias.security;

import java.util.Optional;
import java.util.logging.Level;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.itch.tw.tutorias.entity.User;
import com.itch.tw.tutorias.entity.Maestro;
import com.itch.tw.tutorias.repository.UserRepository;
import com.itch.tw.tutorias.repository.MaestroRepository;
import com.itch.tw.tutorias.security.jwt.JwtService;


@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/auth")
public class AuthenticationController {

    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final UserRepository userRepository;
    private final MaestroRepository maestroRepository;  // ← AGREGAR
    private final PasswordEncoder passwordEncoder;

    private static final java.util.logging.Logger log = java.util.logging.Logger.getLogger(AuthenticationController.class.getName());

    @Autowired
    public AuthenticationController(AuthenticationManager authenticationManager,
                                    JwtService jwtService,
                                    UserRepository userRepository,
                                    MaestroRepository maestroRepository,  // ← AGREGAR
                                    PasswordEncoder passwordEncoder) {
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.userRepository = userRepository;
        this.maestroRepository = maestroRepository;  // ← AGREGAR
        this.passwordEncoder = passwordEncoder;
    }

    public static class AuthenticationRequest {
        public String username;
        public String password;
    }

    public static class AuthenticationResponse {
        public String token;
        public Long userId;
        public String username;
        public Long maestroId;  // ← AGREGAR

        public AuthenticationResponse(String token, Long userId, String username, Long maestroId) {
            this.token = token;
            this.userId = userId;
            this.username = username;
            this.maestroId = maestroId;  // ← AGREGAR
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthenticationRequest request) {
        Optional<User> optUser = userRepository.findByUsername(request.username);
        if (optUser.isEmpty()) {
            log.log(Level.WARNING, "Login fallido: usuario no encontrado: {0}", request.username);
            return ResponseEntity.status(401).body("Usuario no encontrado");
        }
        User user = optUser.get();

        boolean matches = false;
        try {
            matches = passwordEncoder.matches(request.password, user.getPassword());
        } catch (Exception ex) {
            log.log(Level.SEVERE, "Error al comprobar contraseña: {0}", ex.getMessage());
        }
        log.log(Level.INFO, "Password match for user {0}: {1}", new Object[]{request.username, matches});

        if (!matches) {
            return ResponseEntity.status(401).body("Bad credentials: password mismatch");
        }

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username, request.password)
        );
        SecurityContextHolder.getContext().setAuthentication(authentication);

        // 🔹 AGREGAR: Buscar maestroId si el usuario es tutor
        Long maestroId = null;
        Optional<Maestro> optMaestro = maestroRepository.findByUserId(user.getId());
        if (optMaestro.isPresent()) {
            maestroId = optMaestro.get().getIdMaestro();
            log.log(Level.INFO, "Maestro encontrado para user {0}: maestroId={1}", new Object[]{user.getId(), maestroId});
        }

        String token = jwtService.generateToken(user);
        AuthenticationResponse resp = new AuthenticationResponse(token, user.getId(), user.getUsername(), maestroId);
        return ResponseEntity.ok(resp);
    }

    @GetMapping("/debug/hash/{username}")
    public ResponseEntity<?> debugHash(@org.springframework.web.bind.annotation.PathVariable String username) {
        Optional<User> optUser = userRepository.findByUsername(username);
        if (optUser.isEmpty()) {
            return ResponseEntity.status(404).body("Usuario no encontrado");
        }
        User user = optUser.get();
        return ResponseEntity.ok(user.getPassword());
    }
}
