# BaseEntity.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/model/BaseEntity.java`

## Purpose
An abstract class that forces all MongoDB entities to contain a `tenantId` field string.

## Libraries & Dependencies
- `@Id`: Standard Spring Data ID.
- `@Field`: Maps Java field to internal Mongo keys.

## How It Works
Inherited by `User.java` and others. When saved, the `TenantEntityCallback` intercepts this base object, reads the current ThreadLocal via `TenantContext`, and overrides the `tenantId` field automatically to mathematicaly ensure no data bleeding.