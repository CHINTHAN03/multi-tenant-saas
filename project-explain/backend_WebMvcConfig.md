# WebMvcConfig.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/config/WebMvcConfig.java`

## Purpose
Manages Cross-Origin Resource Sharing (CORS) and web interceptors.

## Libraries & Dependencies
- `WebMvcConfigurer`: Spring's interface for customizing MVC.
- `CorsRegistry`: For origins.

## How It Works
Permits traffic from the Next.js frontend (e.g., `http://localhost:3000`) to access backend APIs. Registers the `TenantInterceptor` to extract the `X-Tenant-ID` for every HTTP request passing through.