# SecurityConfig.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/security/SecurityConfig.java`

## Purpose
Defines what routes are public vs secured, and defines the hashing mechanism.

## Libraries & Dependencies
- `@EnableWebSecurity`
- `SecurityFilterChain`
- `BCryptPasswordEncoder`

## How It Works
Configures CORS, disables CSRF (since JWT stateless). White-lists `/api/v1/auth/**` and `/public/**`. Secures `/api/v1/secure/**`. Connects the `JwtAuthenticationFilter` into the engine.