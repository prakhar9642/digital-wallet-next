const AUTH_KEY = "payflow_auth_v1";

export type AuthState = {
  isLoggedIn: boolean;
  email?: string;
};

export function readAuthState(): AuthState {
  if (typeof window === "undefined") {
    return { isLoggedIn: false };
  }

  const raw = localStorage.getItem(AUTH_KEY);
  if (!raw) {
    return { isLoggedIn: false };
  }

  try {
    return JSON.parse(raw) as AuthState;
  } catch {
    return { isLoggedIn: false };
  }
}

export function login(email: string): void {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.setItem(
    AUTH_KEY,
    JSON.stringify({
      isLoggedIn: true,
      email,
    } satisfies AuthState),
  );
}

export function logout(): void {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.setItem(AUTH_KEY, JSON.stringify({ isLoggedIn: false } satisfies AuthState));
}
