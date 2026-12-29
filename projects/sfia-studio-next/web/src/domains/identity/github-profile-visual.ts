const GITHUB_LOGIN_MAX = 39;

export type AccountVisualKind = "github-login" | "github-unknown" | "dev-test";

export type AccountVisualProjection = {
  githubLogin: string | null;
  avatarUrl: string | null;
  authMode: "github-oauth" | "dev-test-login" | "unknown";
  visualKind: AccountVisualKind;
  primaryLabel: string;
  initial: string;
};

/** Persist only an attested GitHub login. Never derive it from email or display name. */
export function sanitizeGithubLogin(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const login = value.trim();
  if (!login || login.length > GITHUB_LOGIN_MAX) return null;
  if (!/^[A-Za-z0-9](?:[A-Za-z0-9]|-(?=[A-Za-z0-9])){0,38}$/.test(login)) return null;
  return login;
}

/** Keep a usable https avatar URL. Drop anything else so the UI can fall back. */
export function sanitizeAvatarUrl(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const raw = value.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return null;
    if (url.username || url.password) return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function projectAccountVisual(input: {
  githubLogin: string | null;
  avatarUrl: string | null;
  authMode: "github-oauth" | "dev-test-login" | "unknown";
}): AccountVisualProjection {
  const githubLogin = sanitizeGithubLogin(input.githubLogin);
  const avatarUrl = sanitizeAvatarUrl(input.avatarUrl);
  if (input.authMode === "dev-test-login") {
    return {
      githubLogin: null,
      avatarUrl: null,
      authMode: "dev-test-login",
      visualKind: "dev-test",
      primaryLabel: "Accès de test",
      initial: "T",
    };
  }
  if (githubLogin) {
    return {
      githubLogin,
      avatarUrl,
      authMode: input.authMode === "github-oauth" ? "github-oauth" : "unknown",
      visualKind: "github-login",
      primaryLabel: githubLogin,
      initial: githubLogin.slice(0, 1).toUpperCase(),
    };
  }
  return {
    githubLogin: null,
    avatarUrl,
    authMode: input.authMode === "github-oauth" ? "github-oauth" : "unknown",
    visualKind: "github-unknown",
    primaryLabel: "Compte GitHub",
    initial: "?",
  };
}
