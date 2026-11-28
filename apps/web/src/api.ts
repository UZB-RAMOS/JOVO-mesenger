import type { PublicUser } from '@jovo/shared';
import { useAppStore } from './store';

export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:4000';

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

/**
 * Access tokens live ~15 minutes while the refresh cookie lives for weeks, so
 * a 401 usually means "the access token aged out", not "logged out". One
 * in-flight refresh is shared by every caller, and each request is retried at
 * most once — otherwise a genuinely dead session would loop.
 */
let refreshing: Promise<boolean> | null = null;

async function refreshSession(): Promise<boolean> {
  refreshing ??= (async () => {
    try {
      const response = await fetch(`${API_URL}/api/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(7000),
      });
      if (!response.ok) return false;
      const session = (await response.json()) as { accessToken?: string; user?: PublicUser };
      if (!session.accessToken || !session.user) return false;
      useAppStore.getState().setSession(session.accessToken, session.user);
      return true;
    } catch {
      return false;
    } finally {
      // Let the next 401 start a fresh attempt.
      window.setTimeout(() => { refreshing = null; }, 0);
    }
  })();
  return refreshing;
}

export async function api<T>(path: string, options: RequestInit = {}, retry = true): Promise<T> {
  const token = useAppStore.getState().accessToken;
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    signal: options.signal ?? AbortSignal.timeout(7000),
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && retry && path !== '/api/auth/refresh' && (await refreshSession())) {
      return api<T>(path, options, false);
    }
    const message = Array.isArray(body.message) ? body.message.join(', ') : body.message;
    const issueMessage = Array.isArray(body.issues) ? body.issues[0]?.message : undefined;
    throw new ApiError(issueMessage ?? message ?? 'Server bilan aloqa xatosi', response.status);
  }
  return body as T;
}
