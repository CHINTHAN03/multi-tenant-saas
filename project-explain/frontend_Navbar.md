# Navbar Component (Navbar.tsx)

**Path:** `frontend/src/components/Navbar.tsx`

## Purpose
The navigation router component injected natively into the Home Page.

## Libraries & Dependencies
- `next/link`: SPA transitions without browser reload.
- `framer-motion`: Initial Y-slide animation.

## How It Works
Displays the unified tracking logo. Allows instant traversal cleanly between the `Home`, `Platform Login`, and `Provision Workspace` URLs without ever triggering full HTML refreshes, enabling split-second routing.