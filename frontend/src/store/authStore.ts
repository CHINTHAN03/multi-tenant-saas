import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  accessToken: string | null;
  tenantId: string | null;
  userEmail: string | null;
  setAuth: (token: string, tenantId: string, email: string) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      tenantId: null,
      userEmail: null,
      setAuth: (token, tenantId, email) => set({ accessToken: token, tenantId: tenantId, userEmail: email }),
      clearAuth: () => set({ accessToken: null, tenantId: null, userEmail: null }), 
    }),
    {
      name: 'auth-storage', 
    }
  )
);
