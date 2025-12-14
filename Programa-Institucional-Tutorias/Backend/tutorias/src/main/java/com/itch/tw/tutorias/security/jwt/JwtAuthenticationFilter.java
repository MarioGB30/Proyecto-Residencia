package com.itch.tw.tutorias.security.jwt;

import java.io.IOException;
import java.util.Collections;
import java.util.List;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;
import io.jsonwebtoken.Claims;
import java.util.function.Function;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;

    public JwtAuthenticationFilter(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {

        final String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        final String token = authHeader.substring(7);

        try {
            // Usar el método booleano existente para validar firma + expiración
            if (!jwtService.isTokenValid(token)) {
                filterChain.doFilter(request, response);
                return;
            }

            String username = jwtService.extractUsername(token);

            // Extraer claim 'role' si existe y convertir a GrantedAuthority con prefijo ROLE_
            String roleClaim = null;
            try {
                // Usar el método público extractClaim que acepta un Function<Claims, T>
                roleClaim = jwtService.extractClaim(token, claims -> {
                    Object r = claims.get("role");
                    return r == null ? null : r.toString();
                });
            } catch (Exception e) {
                // ignore: si no hay claims o token inválido, fallamos silenciosamente y dejamos lista vacía
            }

            List<SimpleGrantedAuthority> authorities = Collections.<SimpleGrantedAuthority>emptyList();
            if (roleClaim != null && !roleClaim.isBlank()) {
                String roleName = roleClaim;
                if (!roleName.startsWith("ROLE_")) {
                    roleName = "ROLE_" + roleName;
                }
                authorities = List.of(new SimpleGrantedAuthority(roleName));
            }

            UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(username, null, authorities);
            SecurityContextHolder.getContext().setAuthentication(authToken);

        } catch (Exception ex) {
            // Si ocurre cualquier excepción, limpiamos el contexto para evitar inconsistencias
            SecurityContextHolder.clearContext();
        }

        filterChain.doFilter(request, response);
    }
}
/*
@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    @Autowired
    private JwtService jwtService;

    @Autowired
    private CustomUserDetailsService userDetailsService;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain) throws ServletException, IOException {

        // ===============================
        // 1. Obtener el Header Authorization
        // ===============================
        final String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        // Extraer el token
        String token = authHeader.substring(7);

        // ===============================
        // 2. Extraer username del token
        // ===============================
        String username = jwtService.extractUsername(token);

        // ===============================
        // 3. Validar y autenticar
        // ===============================
        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {

            UserDetails userDetails = userDetailsService.loadUserByUsername(username);

            // Validar solo firma + expiración
            if (jwtService.isTokenValid(token)) {

                UsernamePasswordAuthenticationToken authToken =
                        new UsernamePasswordAuthenticationToken(
                                userDetails,
                                null,
                                userDetails.getAuthorities()
                        );

                authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                SecurityContextHolder.getContext().setAuthentication(authToken);
            }
        }


        // Continuar con el siguiente filtro
        filterChain.doFilter(request, response);
    }
}
*/
