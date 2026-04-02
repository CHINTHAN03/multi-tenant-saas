package com.enterprise.saas.backend.tenant;

import com.enterprise.saas.backend.model.BaseEntity;
import org.springframework.data.mongodb.core.mapping.event.BeforeConvertCallback;
import org.springframework.stereotype.Component;


@Component
public class TenantEntityCallback implements BeforeConvertCallback<BaseEntity> {

    @Override
    public BaseEntity onBeforeConvert(BaseEntity entity, String collection) {
        String currentTenant = TenantContext.getTenantId();
        
        if (currentTenant != null && !currentTenant.isBlank()) {
            if (entity.getTenantId() == null) {
                entity.setTenantId(currentTenant);
            }
        }
        return entity;
    }
}
