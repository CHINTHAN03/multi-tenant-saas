# Authentication State Store (authStore.ts)

**Path:** `frontend/src/store/authStore.ts`

## Purpose
The stateless-storage manager for client-side routing protection.

## Libraries & Dependencies
- `zustand`: Lean context-free state management library.
- `zustand/middleware/persist`: Maps store naturally to local browser storages.

## How It Works
Defines a strict TypeScript interface (`AuthState`). Generates actions: `setAuth` (injecting tokens, IDs, identities) and `clearAuth` (purging contexts mathematically). By wrapping it in `persist(..., { name: 'auth-storage' })`, the enterprise context mathematically flawlessly survives manual browser `F5` page refreshes, preserving session viability.