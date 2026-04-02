package com.enterprise.saas.backend.service;

import com.enterprise.saas.backend.dto.TenantOnboardingRequest;
import com.enterprise.saas.backend.model.User;
import com.enterprise.saas.backend.model.Workspace;
import com.enterprise.saas.backend.repository.UserRepository;
import com.enterprise.saas.backend.repository.WorkspaceRepository;
import com.enterprise.saas.backend.tenant.TenantContext;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class TenantProvisioningService {

    private final WorkspaceRepository workspaceRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final ApplicationEventPublisher eventPublisher;

    
    @Transactional
    public Workspace onboardNewTenant(TenantOnboardingRequest request) {
        log.info("Starting onboarding process for workspace domain: {}", request.getDomain());

        if (workspaceRepository.findByDomain(request.getDomain()).isPresent()) {
            throw new IllegalArgumentException("Domain is already taken.");
        }

        Workspace workspace = new Workspace();
        workspace.setName(request.getWorkspaceName());
        workspace.setDomain(request.getDomain());
        workspace.setSubscriptionTier("STANDARD");
        workspace.setProvisioned(false);
        
        workspace.setTenantId(request.getDomain()); 
        
        Workspace savedWorkspace = workspaceRepository.save(workspace);

        
        TenantContext.setTenantId(savedWorkspace.getDomain());

        try {
            User adminUser = new User();
            adminUser.setEmail(request.getAdminEmail());
            adminUser.setPasswordHash(passwordEncoder.encode(request.getAdminPassword()));
            adminUser.setFirstName(request.getFirstName());
            adminUser.setLastName(request.getLastName());
            adminUser.setRole("TENANT_ADMIN");
            adminUser.setActive(true);

            userRepository.save(adminUser);
            
            
            log.info("Successfully provisioned User and Workspace data layer for {}", request.getDomain());

        } finally {
            
            TenantContext.clear(); 
        }

        savedWorkspace.setProvisioned(true);
        return workspaceRepository.save(savedWorkspace);
    }
}
