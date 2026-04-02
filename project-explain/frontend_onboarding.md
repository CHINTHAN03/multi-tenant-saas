# Onboarding Page (onboarding/page.tsx)

**Path:** `frontend/src/app/onboarding/page.tsx`

## Purpose
The "Workspace Integrity Forge", facilitating root admin profile creation.

## Libraries & Dependencies
- Standard React forms logic (`useState`).
- `axios`: Payload transit.

## How It Works
Constructs an architectural form containing fields mapping perfectly to `TenantOnboardingRequest.java`. Sends POST data directly to Spring Boot public endpoints. Awaits successful registration. Upon completion, redirects automatically to `login?registered=true` for immediate authentication.