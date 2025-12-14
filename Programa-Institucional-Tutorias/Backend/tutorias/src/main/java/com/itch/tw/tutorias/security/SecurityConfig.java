package com.itch.tw.tutorias.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.itch.tw.tutorias.security.jwt.JwtAuthenticationFilter;
import com.itch.tw.tutorias.security.jwt.JwtService;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    @Autowired
    private CustomUserDetailsService customUserDetailsService;

    // No autowire the filter; we'll expose it as a bean using JwtService

    // PasswordEncoder
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // AuthenticationManager
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    // AuthenticationProvider personalizado
    @Bean
    public DaoAuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(customUserDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }

    // Exponer AuthenticationManager para que otros beans (p. ej. AuthenticationController) lo inyecten
    // Este método ya está definido, por lo que no se necesita agregarlo nuevamente.

    // Crear JwtAuthenticationFilter como bean para que pueda ser autowired
    // Este método ya está definido, por lo que no se necesita agregarlo nuevamente.

    // Exponer JwtAuthenticationFilter como bean para inyectarlo correctamente
    @Bean
    public JwtAuthenticationFilter jwtAuthenticationFilter(JwtService jwtService) {
        return new JwtAuthenticationFilter(jwtService);
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(java.util.List.of("http://localhost:3030"));
        configuration.setAllowedMethods(java.util.List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(java.util.List.of("*"));
        configuration.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }

    // Configuración principal de seguridad (limpia y sin duplicados)
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http, JwtAuthenticationFilter jwtAuthenticationFilter) throws Exception {

        http
            .cors().and()
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session -> session
                    .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )
            .authorizeHttpRequests(auth -> auth
                    // rutas públicas
                    .requestMatchers("/auth/login").permitAll()
                    .requestMatchers("/auth/refresh").permitAll()
                    .requestMatchers("/auth/me").permitAll()
                    .requestMatchers("/auth/debug/**").permitAll()   // TEMPORAL
                    .requestMatchers("/error").permitAll()

                    // rutas protegidas por rol
                    .requestMatchers("/api/alumno/**").hasRole("ADMIN")
                    .requestMatchers("/admin/**").hasRole("ADMIN")
                    .requestMatchers("/maestro/**").hasAnyRole("MAESTRO", "ADMIN")
                    .requestMatchers("/alumno/**").hasAnyRole("ALUMNO", "ADMIN")

                    // cualquier otra ruta requiere autenticación
                    .anyRequest().authenticated()
            )

            // registrar provider
            .authenticationProvider(authenticationProvider())

            // agregar filtro JWT
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

}
/*
@Configuration
public class SecurityConfig {

    @Autowired
    private CustomUserDetailsService customUserDetailsService;
    
    @Autowired
    private JwtAuthenticationFilter jwtAuthenticationFilter;


    // 1️⃣ PasswordEncoder
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // 2️⃣ AuthenticationManager
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    // 3️⃣ AuthenticationProvider personalizado
    @Bean
    public DaoAuthenticationProvider authenticationProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider();
        provider.setUserDetailsService(customUserDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
    }

    // 4️⃣ Configuración principal de seguridad
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())
            .sessionManagement(session -> session
                    .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )
            .authorizeHttpRequests(auth -> auth
                    // rutas públicas
                    .requestMatchers("/auth/login").permitAll()
                    .requestMatchers("/auth/refresh").permitAll()
                    .requestMatchers("/auth/me").permitAll()
                    .requestMatchers("/auth/debug/**").permitAll()   // <<< añadir TEMPORALMENTE
                    .requestMatchers("/error").permitAll()

                    // rutas protegidas por rol
                    .requestMatchers("/api/alumno/**").hasRole("ADMIN")
                    .requestMatchers("/admin/**").hasRole("ADMIN")
                    .requestMatchers("/api/alumno/**").hasRole("ADMIN")
                    .requestMatchers("/api/alumno/**").hasAnyAuthority("admin")
                    .requestMatchers("/maestro/**").hasAnyRole("MAESTRO", "ADMIN")
                    .requestMatchers("/api/alumno/**").hasAnyRole("ALUMNO", "ADMIN")
                    
                    // cualquier otra ruta requiere autenticación
                    .anyRequest().authenticated()
            )

            // ⚠️ IMPORTANTE: El provider debe registrarse aquí
            .authenticationProvider(authenticationProvider())

            // ⚠️ Debe ir ANTES de UsernamePasswordAuthenticationFilter
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
    }
*/
    /*
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        return http
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/auth/login").permitAll()
                        .requestMatchers("/auth/refresh").permitAll()
                        .requestMatchers("/auth/me").permitAll()
                        .requestMatchers("/error").permitAll()
                        // protecciones por rol
                        .requestMatchers("/admin/**").hasRole("ADMIN") 
                        .requestMatchers("/maestro/**").hasAnyRole("MAESTRO", "ADMIN")
                        .requestMatchers("/alumno/**").hasAnyRole("ALUMNO", "ADMIN")
                        // TODO: AUTORIZAR DEMÁS ENDPOINTS
                        .anyRequest().authenticated()
                )
                .userDetailsService(customUserDetailsService) // ⭐ IMPORTANTE
                .authenticationProvider(authenticationProvider()) // Va antes del filtro
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class)
                .build();
    }
    */

    /*
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

    	http
        .csrf(csrf -> csrf.disable())
        .authorizeHttpRequests(auth -> auth

                // 👉 Rutas públicas
                .requestMatchers("/auth/**").permitAll()

                // 👉 Rutas ADMIN
                .requestMatchers("/admin/**")
                    .hasRole("ADMIN")

                // 👉 Rutas MAESTRO
                .requestMatchers("/maestro/**")
                    .hasAnyRole("MAESTRO", "ADMIN")

                // 👉 Rutas ALUMNO
                .requestMatchers("/alumno/**")
                    .hasAnyRole("ALUMNO", "ADMIN")

                // 👉 Todo lo demás requiere autenticación
                .anyRequest().authenticated()
        )
        .userDetailsService(customUserDetailsService) // ⭐ IMPORTANTE
        .authenticationProvider(authenticationProvider()) // Va antes del filtro
        .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);
    	/*
        http
                .csrf(csrf -> csrf.disable())
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/auth/**").permitAll()  // login, refresh, register
                        .anyRequest().authenticated()             // todo lo demás requiere token
                )
                .userDetailsService(customUserDetailsService) // ⭐ IMPORTANTE
                .authenticationProvider(authenticationProvider()) // Va antes del filtro
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);
    	 **

        return http.build();
    }
*/



