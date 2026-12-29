package com.burhan.bobcsp.service;

import com.burhan.bobcsp.exception.UnauthorizedException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Base64;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class AdminAuthService {

    @Value("${csp.admin.username:burhan}")
    private String adminUsername;

    @Value("${csp.admin.password:bobcsp@2026}")
    private String adminPassword;

    private final ConcurrentHashMap<String, Long> validTokens = new ConcurrentHashMap<>();
    private static final long TOKEN_TTL_MS = 12L * 60L * 60L * 1000L; // 12 hours

    public String login(String username, String password) {
        if (username == null || password == null || !matches(adminUsername, username) || !matches(adminPassword, password)) {
            throw new UnauthorizedException("Invalid admin username or password.");
        }
        String token = Base64.getUrlEncoder().withoutPadding()
                .encodeToString((UUID.randomUUID() + ":" + System.currentTimeMillis()).getBytes(StandardCharsets.UTF_8));
        validTokens.put(token, System.currentTimeMillis() + TOKEN_TTL_MS);
        return token;
    }

    public void logout(String token) {
        if (token != null) {
            validTokens.remove(token);
        }
    }

    public void verifyToken(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            throw new UnauthorizedException("Admin authentication required.");
        }
        String token = authHeader.substring(7).trim();
        Long expiry = validTokens.get(token);
        if (expiry == null || expiry < System.currentTimeMillis()) {
            validTokens.remove(token);
            throw new UnauthorizedException("Admin session expired. Please sign in again.");
        }
    }

    private boolean matches(String expected, String actual) {
        return MessageDigest.isEqual(
                expected.getBytes(StandardCharsets.UTF_8),
                actual.getBytes(StandardCharsets.UTF_8)
        );
    }
}
