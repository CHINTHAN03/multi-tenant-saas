# TenantOnboardingRequest.java

**Path:** `backend/src/main/java/com/enterprise/saas/backend/dto/TenantOnboardingRequest.java`

## Purpose
A Data Transfer Object representing the UI form structure cleanly to java bindings.

## Libraries & Dependencies
- Standard POJO.
- `Lombok`: Useful for Getters/Setters (if applied).

## How It Works
Maps directly directly to the JSON sent by the frontend's Onboarding Page (e.g. `workspaceName`, `domain`, `firstName`, `lastName`, `adminEmail`, `adminPassword`).