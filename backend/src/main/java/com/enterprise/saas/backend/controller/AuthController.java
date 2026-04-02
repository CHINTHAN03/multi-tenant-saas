package com.enterprise.saas.backend.controller;

import com.enterprise.saas.backend.security.JwtService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final JwtService jwtService;

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Validated @RequestBody AuthRequest request) {
        
        
        String tenantId = request.getTenantId() != null ? request.getTenantId() : "public";
        String token = jwtService.generateToken(new HashMap<>(), request.getEmail(), tenantId);
        
        return ResponseEntity.ok(new AuthResponse(token));
    }

    @Data
    public static class AuthRequest {
        @jakarta.validation.constraints.Email
        private String email;
        private String password;
        private String tenantId;
    }

    @Data
    public static class AuthResponse {
        private final String accessToken;
    }
}
