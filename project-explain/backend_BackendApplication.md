# BackendApplication.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/BackendApplication.java`

## Purpose
The main entry point for the Spring Boot backend server.

## Libraries & Dependencies
- `org.springframework.boot.SpringApplication`: Orchestrates startup.
- `@SpringBootApplication`: Auto-configures component scanning and properties.

## How It Works
Bootstraps the Java 21 application. It initializes the IoC container, auto-wiring the REST controllers, MongoDB configurations, Security chains, and Virtual Thread execution pools.