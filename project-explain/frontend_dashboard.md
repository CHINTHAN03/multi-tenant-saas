# Dashboard Page (dashboard/page.tsx)

**Path:** `frontend/src/app/dashboard/page.tsx`

## Purpose
The authenticated, secured working area (root profile) for a successfully logged-in enterprise employee.

## Libraries & Dependencies
- `useRouter` (Next): Navigation handler.
- `useAuthStore` (Zustand): Persistent local state tracker.
- `axios`: For executing authenticated fetching logic.

## How It Works
Mounted client-side. Checks Zustand state for an active `tenantId`. If absent, forcibly bounces the user to `/login`. If present, calls the secure `/api/v1/secure/dashboard` route. Parses the JWT message correctly and confirms TenantEntity isolation functionality. Styled as Titanium Engineering UI.