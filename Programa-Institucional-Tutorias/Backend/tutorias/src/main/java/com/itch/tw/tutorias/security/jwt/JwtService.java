package com.itch.tw.tutorias.security.jwt;

import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.util.Date;
import java.util.Map;
import java.util.function.Function;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.itch.tw.tutorias.entity.User;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {

    @Value("${jwt.secret}")
    private String secretKey;

    @Value("${jwt.expiration}")
    private Long jwtExpiration;

    @Value("${jwt.refresh-expiration}")
    private Long refreshExpiration;

    // ============================================================
    // 🔐 Generar Token
    // ============================================================

    public String generateToken(User user) {
        return buildToken(
                Map.of("role", user.getRole().getName()),
                user.getUsername(),
                jwtExpiration
        );
    }

    public String generateRefreshToken(User user) {
        return buildToken(
                Map.of("type", "refresh"),
                user.getUsername(),
                refreshExpiration
        );
    }

    private String buildToken(Map<String, Object> extraClaims, String username, Long expiration) {

        Date now = new Date();
        Date exp = new Date(now.getTime() + expiration);

        return Jwts.builder()
                .setClaims(extraClaims)
                .setSubject(username)
                .setIssuedAt(now)
                .setExpiration(exp)
                .signWith(getSignInKey())
                .compact();
    }

    // ============================================================
    // 🔍 Validar Token
    // ============================================================
    public boolean isTokenValid(String token) {
        try {
            validateToken(token); // firma
            return !isTokenExpired(token); // expiración
        } catch (Exception e) {
            return false;
        }
    }

    public boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    // ============================================================
    // 📤 Extraer datos del JWT
    // ============================================================

    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    public Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    public <T> T extractClaim(String token, Function<Claims, T> resolver) {
        Claims claims = extractAllClaims(token);
        return resolver.apply(claims);
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSignInKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    private Key getSignInKey() {
        try {
            byte[] bytes = Decoders.BASE64.decode(secretKey);
            return Keys.hmacShaKeyFor(bytes);
        } catch (Exception ex) {
            // Si el secret no es Base64 válido, usar los bytes UTF-8 del string como fallback
            byte[] bytes = secretKey.getBytes(StandardCharsets.UTF_8);
            return Keys.hmacShaKeyFor(bytes);
        }
    }

    public boolean isRefreshToken(String token) {
        try {
            Claims claims = extractAllClaims(token);
            Object typeClaim = claims.get("type");

            return typeClaim != null && typeClaim.equals("refresh");
        } catch (Exception e) {
            return false;
        }
    }

    // ============================================================
    // ✔ Alias para generar el access token
    // ============================================================
    public String generateAccessToken(User user) {
        return generateToken(user);
    }

    // ============================================================
    // ✔ Validar token simple (firma + expiración)
    // ============================================================
    public void validateToken(String token) {
        extractAllClaims(token); // Lanza excepción si el token no es válido
    }

}

