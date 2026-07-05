import { useMutation } from '@tanstack/react-query';
import { apiGet, apiPost } from '../../../api/client';
import type { RegisterFormValues } from '../schemas/registerSchema';
import type { LoginFormValues } from '../schemas/loginSchema';
import { useAuthStore, type AuthUser } from '../store/authStore';

export interface RegisteredUser {
  id: number;
  email: string;
  fullName: string;
  studentId: string;
  createdAt: string;
}

export function registerUser(input: RegisterFormValues) {
  return apiPost<RegisteredUser>('/api/register', input);
}

interface LoginResponse {
  token: string;
}

async function loginWithCredentials(email: string, password: string) {
  const { token } = await apiPost<LoginResponse>('/api/login_check', { email, password });
  const user = await apiGet<AuthUser>('/api/me', token);
  return { token, user };
}

export function useRegisterMutation() {
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: async (input: RegisterFormValues) => {
      await registerUser(input);
      return loginWithCredentials(input.email, input.password);
    },
    onSuccess: ({ token, user }) => {
      setSession(token, user);
    },
  });
}

export function useLoginMutation() {
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: ({ email, password }: LoginFormValues) => loginWithCredentials(email, password),
    onSuccess: ({ token, user }) => {
      setSession(token, user);
    },
  });
}
