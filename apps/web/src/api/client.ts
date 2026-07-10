import { useAuthStore } from '../modules/auth/store/authStore';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8080';

export class ApiError extends Error {
  status: number;
  violations?: { propertyPath: string; message: string }[];

  constructor(message: string, status: number, violations?: { propertyPath: string; message: string }[]) {
    super(message);
    this.status = status;
    this.violations = violations;
  }
}

async function handleErrorResponse(response: Response, wasAuthenticated: boolean): Promise<never> {
  const problem = await response.json().catch(() => null);

  if (response.status === 401 && wasAuthenticated) {
    useAuthStore.getState().logoutDueToExpiredSession();
  }

  throw new ApiError(
    problem?.detail ?? problem?.message ?? problem?.title ?? 'Something went wrong. Please try again.',
    response.status,
    problem?.violations,
  );
}

export async function apiPost<TResponse>(path: string, body: unknown, token?: string): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    return handleErrorResponse(response, Boolean(token));
  }

  return response.json() as Promise<TResponse>;
}

export async function apiPatch<TResponse>(path: string, body: unknown, token?: string): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    return handleErrorResponse(response, Boolean(token));
  }

  return response.json() as Promise<TResponse>;
}

export async function apiGet<TResponse>(path: string, token?: string): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (!response.ok) {
    return handleErrorResponse(response, Boolean(token));
  }

  return response.json() as Promise<TResponse>;
}

export async function apiDelete<TResponse>(path: string, token?: string): Promise<TResponse> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'DELETE',
    headers: {
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (!response.ok) {
    return handleErrorResponse(response, Boolean(token));
  }

  return response.json() as Promise<TResponse>;
}
