# JwtService.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/security/JwtService.java`

## Purpose
Generates, parses, and validates JSON Web Tokens (JWT).

## Libraries & Dependencies
- `io.jsonwebtoken.Jwts`: JJWT library.
- `java.security.Key`: Keys algorithms.

## How It Works
Extracts usernames (emails) from tokens inside the `Authorization` headers, maps them against expiration times, and cryptographically verifies tampering.