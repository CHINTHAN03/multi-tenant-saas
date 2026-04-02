package com.enterprise.saas.backend.tenant;


public final class TenantContext {

    private static final ThreadLocal<String> currentTenant = new InheritableThreadLocal<>();

    private TenantContext() {}

    public static void setTenantId(String tenantId) {
        currentTenant.set(tenantId);
    }

    public static String getTenantId() {
        return currentTenant.get();
    }

    public static void clear() {
        currentTenant.remove();
    }
}
