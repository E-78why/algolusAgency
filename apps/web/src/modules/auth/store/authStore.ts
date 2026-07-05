import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface AuthUser {
  id: number;
  email: string;
  fullName: string;
  studentId: string;
}

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  sessionExpired: boolean;
  setSession: (token: string, user: AuthUser) => void;
  logout: () => void;
  logoutDueToExpiredSession: () => void;
  clearSessionExpired: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      sessionExpired: false,
      setSession: (token, user) => set({ token, user, sessionExpired: false }),
      logout: () => set({ token: null, user: null }),
      logoutDueToExpiredSession: () => set({ token: null, user: null, sessionExpired: true }),
      clearSessionExpired: () => set({ sessionExpired: false }),
    }),
    { name: 'algolus-auth' },
  ),
);
