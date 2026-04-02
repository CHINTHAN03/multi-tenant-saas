# AuthController.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/controller/AuthController.java`

## Purpose
Exposes public authentication endpoints for token generation.

## Libraries & Dependencies
- `@RestController`: JSON mapping.
- `AuthenticationManager`: Core spring security validation.

## How It Works
Receives `/api/v1/auth/login` payloads. Extracts `email` and `password`. Validates them against the `UserRepository`. If successful, issues a signed JWT via `JwtService` and pairs it to the requested workspace.