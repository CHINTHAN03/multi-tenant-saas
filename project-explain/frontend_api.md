# API Configuration Context (api.ts)

**Path:** `frontend/src/lib/api.ts`

## Purpose
The globally intercepted HTTP networking skeleton using Axios.

## Libraries & Dependencies
- `axios`: HTTP execution backbone.
- `useAuthStore`: Intercepts and retrieves tokens.

## How It Works
Instantiates base URL paths dynamically. Features a powerful `request.use()` interceptor: **Critically**, it intercepts every single outgoing frontend request, injecting `Bearer [TOKEN]` into the Auth header AND injecting `X-Tenant-ID` mapped from the active store. Without this file, Multi-Tenancy segregation via Java would fail entirely.