# DashboardController.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/controller/secure/DashboardController.java`

## Purpose
Acts as a shielded/secured REST endpoint demonstrating context-aware multi-tenancy.

## Libraries & Dependencies
- `ResponseEntity`: Spring HTTP response wrapper.
- `TenantContext`: Custom ThreadLocal accessor.

## How It Works
Exposes `/api/v1/secure/dashboard`. Relies on the security chain verifying the Bearer token. Echoes back the logged `TenantContext` safely without leaking cross-tenant configurations.