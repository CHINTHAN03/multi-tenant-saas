package com.enterprise.saas.backend.controller;

import com.enterprise.saas.backend.dto.TenantOnboardingRequest;
import com.enterprise.saas.backend.model.Workspace;
import com.enterprise.saas.backend.service.TenantProvisioningService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/public/v1/onboarding")
@RequiredArgsConstructor
public class OnboardingController {

    private final TenantProvisioningService provisioningService;

   
    @PostMapping("/register")
    public ResponseEntity<?> registerTenant(@Validated @RequestBody TenantOnboardingRequest request) {
        try {
            Workspace workspace = provisioningService.onboardNewTenant(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(workspace);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Provisioning failed: " + e.getMessage());
        }
    }
}
