# OnboardingController.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/controller/OnboardingController.java`

## Purpose
Handles the automated provisioning matrix for new enterprises/tenants.

## Libraries & Dependencies
- `TenantProvisioningService`: Triggers business logic.
- `@PostMapping`: Binds to HTTP POST.

## How It Works
Exposes `/public/v1/onboarding/register`. It routes the incoming DTO (which contains new domain, workspace name, admin email/password) to the provisioning service allowing isolated environment creation safely.