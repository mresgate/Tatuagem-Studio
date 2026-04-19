export interface DemoCredentials {
  email: string;
  password: string;
  name?: string;
}

export type DemoSocialProvider = "google" | "facebook";

export const AUTH_STORAGE_KEY = "tattoo-agendor-auth";
export const AUTH_SESSION_KEY = "isAuthenticated";
export const AUTH_USER_EMAIL_KEY = "userEmail";
export const AUTH_USER_NAME_KEY = "userName";
export const AUTH_PROVIDER_KEY = "authProvider";

export const DEFAULT_CREDENTIALS: DemoCredentials = {
  name: "Administrador",
  email: "admin@tattoo.com",
  password: "admin123",
};

const DEFAULT_EMAIL_ALIASES = ["admin@tattoo.com", "admin@tatto.com"];

const SOCIAL_DEMO_PROFILES: Record<DemoSocialProvider, DemoCredentials> = {
  google: {
    name: "Google Demo",
    email: "google.demo@tattoo-agendor.local",
    password: "oauth-google-demo",
  },
  facebook: {
    name: "Facebook Demo",
    email: "facebook.demo@tattoo-agendor.local",
    password: "oauth-facebook-demo",
  },
};

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function getCandidateEmails(credentials: DemoCredentials) {
  const normalizedEmails = [normalizeEmail(credentials.email)];

  if (
    normalizeEmail(credentials.email) ===
    normalizeEmail(DEFAULT_CREDENTIALS.email)
  ) {
    normalizedEmails.push(...DEFAULT_EMAIL_ALIASES.map(normalizeEmail));
  }

  return Array.from(new Set(normalizedEmails));
}

export function getSavedCredentials(): DemoCredentials {
  const savedCredentials = localStorage.getItem(AUTH_STORAGE_KEY);

  if (!savedCredentials) {
    return DEFAULT_CREDENTIALS;
  }

  try {
    const parsedCredentials = JSON.parse(savedCredentials);

    if (
      typeof parsedCredentials?.email === "string" &&
      typeof parsedCredentials?.password === "string" &&
      parsedCredentials.email.trim() &&
      parsedCredentials.password.trim()
    ) {
      return {
        name:
          typeof parsedCredentials?.name === "string" &&
          parsedCredentials.name.trim()
            ? parsedCredentials.name.trim()
            : DEFAULT_CREDENTIALS.name,
        email: parsedCredentials.email.trim(),
        password: parsedCredentials.password,
      };
    }
  } catch {
    // Ignore invalid storage and use the demo credentials.
  }

  return DEFAULT_CREDENTIALS;
}

export function saveCredentials(credentials: DemoCredentials) {
  localStorage.setItem(
    AUTH_STORAGE_KEY,
    JSON.stringify({
      ...credentials,
      name: credentials.name?.trim() || DEFAULT_CREDENTIALS.name,
      email: credentials.email.trim(),
    }),
  );
}

export function getSocialDemoProfile(provider: DemoSocialProvider) {
  return SOCIAL_DEMO_PROFILES[provider];
}

export function resolveLoginCredentials(email: string, password: string) {
  const normalizedEmail = normalizeEmail(email);
  const candidates = [getSavedCredentials(), DEFAULT_CREDENTIALS];

  for (const candidate of candidates) {
    if (
      getCandidateEmails(candidate).includes(normalizedEmail) &&
      candidate.password === password
    ) {
      return candidate;
    }
  }

  return null;
}

export function signInUser(
  email: string,
  options?: { name?: string; provider?: string },
) {
  localStorage.setItem(AUTH_SESSION_KEY, "true");
  localStorage.setItem(AUTH_USER_EMAIL_KEY, email.trim());
  localStorage.setItem(AUTH_USER_NAME_KEY, options?.name?.trim() || "");
  localStorage.setItem(
    AUTH_PROVIDER_KEY,
    options?.provider?.trim() || "password",
  );
}
