package com.enterprise.saas.backend.model;

import lombok.Data;
import lombok.EqualsAndHashCode;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@EqualsAndHashCode(callSuper = true)
@Document(collection = "workspaces")
public class Workspace extends BaseEntity {

    private String name;
    
    private String domain; // e.g., acme.saas.com
    
    private String stripeCustomerId;
    
    private String subscriptionTier; 
    
    private boolean isProvisioned = false;
}
