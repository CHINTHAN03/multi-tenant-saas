package com.enterprise.saas.backend.model;

import lombok.Data;
import lombok.EqualsAndHashCode;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@EqualsAndHashCode(callSuper = true)
@Document(collection = "users")
public class User extends BaseEntity {

    @Indexed(unique = true)
    private String email;

    private String passwordHash;
    
    private String firstName;
    
    private String lastName;

    private String role; // e.g., TENANT_ADMIN, TENANT_USER, GLOBAL_ADMIN

    private boolean isActive = true;
}
