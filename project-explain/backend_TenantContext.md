# TenantContext.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/tenant/TenantContext.java`

## Purpose
Thread-safe registry for the active Tenant string.

## Libraries & Dependencies
- `java.lang.ThreadLocal`

## How It Works
When a request comes in, the interceptor saves the user's TenantID here. Because it uses `ThreadLocal`, virtual threads processing parallel requests will never overlap variables, eliminating cross-tenant data bleed mathematically.