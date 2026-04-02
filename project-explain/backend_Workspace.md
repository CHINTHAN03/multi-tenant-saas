# Workspace.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/model/Workspace.java`

## Purpose
Represents a logical environment partition isolated for a single Enterprise.

## Libraries & Dependencies
- `@Document(collection="workspaces")`

## How It Works
Serves as the root directory for a tenant's lifecycle. Holds the `tenantId` mapping key, custom `domain`, and state properties.