# UserRepository.java / WorkspaceRepository.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/repository/...`

## Purpose
The persistence layer interfaces for querying the Atlas cluster.

## Libraries & Dependencies
- `MongoRepository<T, ID>`: Spring Data's robust querying interface.

## How It Works
They automatically dynamically generate MongoDB query scripts (like `findByEmailAndTenantId`) directly from method signatures. Eliminates manual boilerplate SQL/NoSQL parsing.