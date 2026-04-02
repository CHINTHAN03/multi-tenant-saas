package com.enterprise.saas.backend.controller.secure;

import com.enterprise.saas.backend.tenant.TenantContext;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/secure")
public class DashboardController {

    @GetMapping("/dashboard")
    public ResponseEntity<Map<String, String>> getDashboardData() {
        
        String currentTenant = TenantContext.getTenantId();
        return ResponseEntity.ok(Map.of(
            "message", "Successfully authenticated to tenant realm: " + currentTenant
        ));
    }
}
