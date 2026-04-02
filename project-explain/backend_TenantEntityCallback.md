# TenantEntityCallback.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/tenant/TenantEntityCallback.java`

## Purpose
Intercepts document insertions directly at the Spring Data MongoDB ORM level.

## Libraries & Dependencies
- `BeforeConvertCallback<BaseEntity>`: Spring Data life-cycle hook.

## How It Works
Automatically runs literally any time a developer tries to save a class extending `BaseEntity`. Forces the object's `tenantId` field to perfectly match the `TenantContext`. Human developers cannot accidentally save data to the wrong tenant; the callback intercepts and overwrites it. A flawless isolation strategy.