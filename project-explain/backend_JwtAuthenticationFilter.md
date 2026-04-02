# JwtAuthenticationFilter.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/security/JwtAuthenticationFilter.java`

## Purpose
A custom filter residing in the Spring Security filter chain.

## Libraries & Dependencies
- `OncePerRequestFilter`: Ensures it only runs once per HTTP call.

## How It Works
Intercepts the pipeline. Checks for `Bearer` tokens. If found, uses `JwtService` to decode it, queries MongoDB for the user, and hydrates the `SecurityContextHolder` to authorize the rest of the application flow.