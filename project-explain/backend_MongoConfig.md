# MongoConfig.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/config/MongoConfig.java`

## Purpose
Configures the connection and behavior of the MongoDB Atlas database mapping.

## Libraries & Dependencies
- `spring-data-mongodb`: ORM mappings.
- `@EnableMongoAuditing`: Enables automatic timestamping.

## How It Works
Establishes the connection factory for the cluster and allows entity callbacks (like `TenantEntityCallback`) to intercept document operations before saving to the database.