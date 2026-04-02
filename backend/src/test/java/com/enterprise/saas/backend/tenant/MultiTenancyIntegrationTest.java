package com.enterprise.saas.backend.tenant;

import com.enterprise.saas.backend.BaseIntegrationTest;
import com.enterprise.saas.backend.model.User;
import com.enterprise.saas.backend.repository.UserRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

class MultiTenancyIntegrationTest extends BaseIntegrationTest {

    @Autowired
    private UserRepository userRepository;

    @AfterEach
    void clearTenantContext() {
        TenantContext.clear();
        userRepository.deleteAll();
    }

    @Test
    void shouldIsolateDataBetweenTenants() {
        TenantContext.setTenantId("workspace_a");
        User userA = new User();
        userA.setEmail("admin@workspace-a.com");
        userA.setFirstName("Alice");
        userRepository.save(userA);

        Optional<User> fetchedUserA = userRepository.findByEmailAndTenantId("admin@workspace-a.com", "workspace_a");
        assertThat(fetchedUserA).isPresent();
        assertThat(fetchedUserA.get().getTenantId()).isEqualTo("workspace_a");

        TenantContext.setTenantId("workspace_b");

        Optional<User> unexpectedUser = userRepository.findByEmailAndTenantId("admin@workspace-a.com", "workspace_a");
        assertThat(unexpectedUser).isNotPresent();
        
        assertThat(userRepository.findAll()).isEmpty();

        User userB = new User();
        userB.setEmail("admin@workspace-b.com");
        userB.setFirstName("Bob");
        userRepository.save(userB);

        assertThat(userRepository.findAll()).hasSize(1);
        assertThat(userRepository.findAll().get(0).getTenantId()).isEqualTo("workspace_b");

        TenantContext.setTenantId("workspace_a");
        assertThat(userRepository.findAll()).hasSize(1);
        assertThat(userRepository.findAll().get(0).getEmail()).isEqualTo("admin@workspace-a.com");
    }
}
