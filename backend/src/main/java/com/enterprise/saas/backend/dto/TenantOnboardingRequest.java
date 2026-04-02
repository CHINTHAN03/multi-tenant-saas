package com.enterprise.saas.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class TenantOnboardingRequest {
    @NotBlank(message = "Workspace name is required")
    private String workspaceName;

    @NotBlank(message = "Domain is required")
    private String domain; 

    @Email(message = "Valid admin email is required")
    @NotBlank(message = "Admin email is required")
    private String adminEmail;

    @NotBlank(message = "Admin password is required")
    private String adminPassword;
    
    private String firstName;
    
    private String lastName;
}
