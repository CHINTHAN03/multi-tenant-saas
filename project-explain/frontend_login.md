# Login Page (login/page.tsx)

**Path:** `frontend/src/app/login/page.tsx`

## Purpose
The single-point Authentication Terminal allowing human access.

## Libraries & Dependencies
- `axios.post`: Execution of auth payload.
- `useAuthStore`: Saving JWT mapping logic post-negotiation.

## How It Works
Requests `email`, `password`, and `workspaceName`. Posts them to the Backend Auth Controller. If JWT `accessToken` is yielded, injects it permanently into local storage via Zustand. Traps error anomalies (like unregistered user) displaying visually styled hex-error blocks.