import { accessSync, constants, readFileSync, statSync } from "node:fs";
import { StudioError } from "@/lib/http-errors";

/** Lanes that may bind a GitHub App identity (fail-closed otherwise). */
export type StudioGithubAppLane = "DEV" | "RECETTE";

/**
 * Lane registration identity. Installations, owners and repositories are
 * discovered per Pilot — they are not part of this profile.
 */
export type GitHubAppLaneProfile = {
  appId: string;
  slug: string;
  /** Public OAuth client id when the lane registration is known. */
  clientId: string | null;
  callbackUrl: string;
};

/**
 * Explicit lane → App registration map. No silent DEV↔RECETTE fallback.
 * DEV binds the public App `sfia-studio-dev`. RECETTE binds the public App
 * `sfia-studio-recette` after the E4 transition mandate.
 */
export const GITHUB_APP_LANE_PROFILES: Record<StudioGithubAppLane, GitHubAppLaneProfile> = {
  DEV: {
    appId: "6460584",
    slug: "sfia-studio-dev",
    clientId: "Iv23liXYkvr68U7B2mo9",
    callbackUrl: "http://127.0.0.1:3100/api/integrations/github/callback",
  },
  RECETTE: {
    appId: "6462862",
    slug: "sfia-studio-recette",
    clientId: "Iv23liMjI5irMXcYXuot",
    callbackUrl: "http://127.0.0.1:3200/api/integrations/github/callback",
  },
};

/**
 * Historical DEV registration preserved for rollback documentation only.
 * Nominal DEV checks must not accept this App ID.
 */
export const GITHUB_APP_HISTORICAL_DEV = {
  appId: "5670639",
  installationId: "179935689",
  owner: "mcleland147",
  allowedFullName: "mcleland147/chantiers360",
} as const;

/**
 * Historical RECETTE registration preserved for rollback documentation only.
 * Nominal RECETTE checks must not accept this App ID.
 */
export const GITHUB_APP_HISTORICAL_RECETTE = {
  appId: "5677465",
  slug: "sfia-studio-next-recette",
  installationId: "180092114",
} as const;

/**
 * Fixture aliases retained for unit tests of the installation-to-server helper.
 * Runtime product authority never uses these as a sandbox gate.
 */
export const GITHUB_APP_ALLOWED_FULL_NAME = GITHUB_APP_HISTORICAL_DEV.allowedFullName;
export const GITHUB_APP_EXPECTED_OWNER = GITHUB_APP_HISTORICAL_DEV.owner;
export const GITHUB_APP_EXPECTED_APP_ID = GITHUB_APP_LANE_PROFILES.DEV.appId;
export const GITHUB_APP_EXPECTED_INSTALLATION_ID = GITHUB_APP_HISTORICAL_DEV.installationId;

export type GitHubAppCredentialMeta = {
  appId: string;
  installationId: string;
  privateKeyPath: string;
  pathExists: boolean;
  pathIsFile: boolean;
  pathMode: string | null;
  pathSizeBytes: number | null;
  allowedFullName: string;
  expectedOwner: string;
  lane: StudioGithubAppLane;
};

export type GitHubAppLoadedCredentials = {
  appId: string;
  /**
   * Optional technical installation id for bounded installation-to-server helpers.
   * Empty when the lane no longer pins a personal installation.
   */
  installationId: string;
  /** PKCS#8 / PEM private key material — never log. */
  privateKeyPem: string;
  allowedFullName: string;
  allowedFullNames: string[];
  allowedWriteFullNames: string[];
  expectedOwner: string;
  lane: StudioGithubAppLane;
  meta: GitHubAppCredentialMeta;
};

/**
 * Historical allowlist helper kept for fixture tests.
 * Nominal REAL access is decided by GitHub installation inventory, not this list.
 */
export function resolveAllowedFullNames(input: {
  allowedFullName: string;
  expectedOwner: string;
  envList?: string | null;
}): string[] {
  const owner = input.expectedOwner.toLowerCase();
  const primary = input.allowedFullName.trim();
  const extras = (input.envList ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const out: string[] = [];
  const seen = new Set<string>();
  for (const name of [primary, ...extras]) {
    const n = name.trim();
    if (!n || !n.includes("/")) continue;
    const [o] = n.split("/");
    if ((o ?? "").toLowerCase() !== owner) {
      throw new StudioError(
        "INVALID_REQUEST",
        `Dépôt allowlist hors owner attendu (${n})`,
        { httpStatus: 400 },
      );
    }
    const key = n.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(n);
  }
  if (out.length === 0) {
    throw new StudioError("INVALID_REQUEST", "Allowlist REAL vide", { httpStatus: 400 });
  }
  return out;
}

export function resolveWriteAllowedFullNames(input: {
  expectedOwner: string;
  readAllowlist: string[];
  envList?: string | null;
}): string[] {
  const owner = input.expectedOwner.toLowerCase();
  const read = new Set(input.readAllowlist.map((n) => n.toLowerCase()));
  const raw = (input.envList ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const out: string[] = [];
  const seen = new Set<string>();
  for (const name of raw) {
    if (!name.includes("/")) {
      throw new StudioError(
        "INVALID_REQUEST",
        `WRITE allowlist invalide (${name})`,
        { httpStatus: 400 },
      );
    }
    const [o] = name.split("/");
    if ((o ?? "").toLowerCase() !== owner) {
      throw new StudioError(
        "INVALID_REQUEST",
        `Dépôt WRITE hors owner attendu (${name})`,
        { httpStatus: 400 },
      );
    }
    const key = name.toLowerCase();
    if (!read.has(key)) {
      throw new StudioError(
        "INVALID_REQUEST",
        `Dépôt WRITE hors allowlist READ (${name})`,
        { httpStatus: 400 },
      );
    }
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(name);
  }
  return out;
}

export function isFullNameAllowed(allowedFullNames: string[], fullName: string): boolean {
  const target = fullName.trim().toLowerCase();
  return allowedFullNames.some((n) => n.toLowerCase() === target);
}

export function isWriteFullNameAllowed(
  allowedWriteFullNames: string[],
  fullName: string,
): boolean {
  return isFullNameAllowed(allowedWriteFullNames, fullName);
}

function requireEnv(name: string): string {
  const v = process.env[name]?.trim();
  if (!v) {
    throw new StudioError(
      "NOT_CONFIGURED",
      `LOCAL CREDENTIAL INPUT REQUIRED — ${name} absent`,
      { httpStatus: 503 },
    );
  }
  return v;
}

/** Resolve STUDIO_LANE for GitHub App binding — fail-closed. */
export function resolveStudioGithubAppLane(
  rawLane: string | undefined = process.env.STUDIO_LANE,
): StudioGithubAppLane {
  const lane = (rawLane ?? "").trim().toUpperCase();
  if (lane === "DEV" || lane === "RECETTE") return lane;
  throw new StudioError(
    "NOT_CONFIGURED",
    `STUDIO_LANE invalide ou absente pour GitHub App (reçu=${lane || "∅"})`,
    { httpStatus: 503 },
  );
}

export function resolveExpectedGitHubAppProfile(
  lane: StudioGithubAppLane = resolveStudioGithubAppLane(),
): GitHubAppLaneProfile {
  return GITHUB_APP_LANE_PROFILES[lane];
}

export function githubAppInstallUrl(profile: GitHubAppLaneProfile = resolveExpectedGitHubAppProfile()): string {
  return `https://github.com/apps/${profile.slug}/installations/new`;
}

export function githubAppManageInstallationsUrl(): string {
  return "https://github.com/settings/installations";
}

/**
 * Assert env App registration matches the active lane.
 * Installation, owner and repository names are not lane identity.
 */
export function assertGitHubAppEnvMatchesLane(input: {
  lane?: StudioGithubAppLane;
  appId: string;
  installationId?: string;
  owner?: string;
  allowedFullName?: string;
  callbackUrl?: string;
  clientId?: string;
}): GitHubAppLaneProfile {
  const lane = input.lane ?? resolveStudioGithubAppLane();
  const profile = resolveExpectedGitHubAppProfile(lane);

  if (input.appId !== profile.appId) {
    throw new StudioError(
      "INVALID_REQUEST",
      `GITHUB_APP_ID inattendu pour lane ${lane} (attendu ${profile.appId})`,
      { httpStatus: 400 },
    );
  }
  if (input.callbackUrl != null && input.callbackUrl !== profile.callbackUrl) {
    throw new StudioError(
      "INVALID_REQUEST",
      `GITHUB_APP_CALLBACK_URL inattendu pour lane ${lane}`,
      { httpStatus: 400 },
    );
  }
  if (profile.clientId && input.clientId != null && input.clientId !== profile.clientId) {
    throw new StudioError(
      "INVALID_REQUEST",
      `GITHUB_APP_CLIENT_ID inattendu pour lane ${lane}`,
      { httpStatus: 400 },
    );
  }
  return profile;
}

/** Inspect credential path metadata without returning PEM content. */
export function inspectGitHubAppCredentialPath(path: string): {
  exists: boolean;
  isFile: boolean;
  mode: string | null;
  sizeBytes: number | null;
  readable: boolean;
} {
  try {
    const st = statSync(path);
    let readable = false;
    try {
      accessSync(path, constants.R_OK);
      readable = true;
    } catch {
      readable = false;
    }
    return {
      exists: true,
      isFile: st.isFile(),
      mode: `0${(st.mode & 0o777).toString(8)}`,
      sizeBytes: st.isFile() ? st.size : null,
      readable,
    };
  } catch {
    return { exists: false, isFile: false, mode: null, sizeBytes: null, readable: false };
  }
}

export function readGitHubAppCredentialMetaFromEnv(): GitHubAppCredentialMeta {
  const lane = resolveStudioGithubAppLane();
  const profile = resolveExpectedGitHubAppProfile(lane);
  const appId = process.env.GITHUB_APP_ID?.trim() || profile.appId;
  const installationId = process.env.GITHUB_APP_INSTALLATION_ID?.trim() || "";
  const privateKeyPath = requireEnv("GITHUB_APP_PRIVATE_KEY_PATH");
  assertGitHubAppEnvMatchesLane({
    lane,
    appId,
    callbackUrl: process.env.GITHUB_APP_CALLBACK_URL?.trim() || undefined,
    clientId: process.env.GITHUB_APP_CLIENT_ID?.trim() || undefined,
  });
  const insp = inspectGitHubAppCredentialPath(privateKeyPath);
  return {
    appId,
    installationId,
    privateKeyPath,
    pathExists: insp.exists,
    pathIsFile: insp.isFile,
    pathMode: insp.mode,
    pathSizeBytes: insp.sizeBytes,
    allowedFullName: "",
    expectedOwner: "",
    lane,
  };
}

/**
 * Load App credentials for D9 REAL server identity checks.
 * Never uses Better Auth GITHUB_CLIENT_ID / GITHUB_CLIENT_SECRET.
 * Installation id is optional: product reads use the Pilot user token.
 */
export function loadGitHubAppCredentialsFromEnv(): GitHubAppLoadedCredentials {
  const meta = readGitHubAppCredentialMetaFromEnv();

  if (!meta.pathExists || !meta.pathIsFile) {
    throw new StudioError(
      "NOT_CONFIGURED",
      "LOCAL CREDENTIAL INPUT REQUIRED — GITHUB_APP_PRIVATE_KEY_PATH fichier absent",
      { httpStatus: 503 },
    );
  }

  const insp = inspectGitHubAppCredentialPath(meta.privateKeyPath);
  if (!insp.readable) {
    throw new StudioError(
      "NOT_CONFIGURED",
      "LOCAL CREDENTIAL INPUT REQUIRED — clé privée non lisible",
      { httpStatus: 503 },
    );
  }

  let privateKeyPem: string;
  try {
    privateKeyPem = readFileSync(meta.privateKeyPath, "utf8");
  } catch {
    throw new StudioError(
      "NOT_CONFIGURED",
      "LOCAL CREDENTIAL INPUT REQUIRED — échec de lecture du chemin clé",
      { httpStatus: 503 },
    );
  }

  if (!/BEGIN (?:RSA )?PRIVATE KEY/.test(privateKeyPem)) {
    throw new StudioError(
      "INVALID_REQUEST",
      "Clé privée GitHub App invalide (PEM attendu)",
      { httpStatus: 400 },
    );
  }

  return {
    appId: meta.appId,
    installationId: meta.installationId,
    privateKeyPem,
    allowedFullName: "",
    allowedFullNames: [],
    allowedWriteFullNames: [],
    expectedOwner: "",
    lane: meta.lane,
    meta,
  };
}

/** True when REAL App registration credentials are present. Does not require a pinned installation. */
export function isGitHubAppReadConfigured(): boolean {
  try {
    const meta = readGitHubAppCredentialMetaFromEnv();
    return meta.pathExists && meta.pathIsFile && Boolean(meta.appId);
  } catch {
    return false;
  }
}

export function parseFullName(fullName: string): { owner: string; name: string } {
  const parts = fullName.split("/");
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    throw new StudioError("INVALID_REQUEST", `fullName invalide: ${fullName}`, { httpStatus: 400 });
  }
  return { owner: parts[0], name: parts[1] };
}

/**
 * A stored D9 grant belongs to one App registration.
 * Missing app id is treated as a historical registration and cannot be reused.
 */
export function authorizationMatchesCurrentApp(input: {
  storedAppId: string | null | undefined;
  lane?: StudioGithubAppLane;
}): boolean {
  const lane = input.lane ?? resolveStudioGithubAppLane();
  const current = resolveExpectedGitHubAppProfile(lane).appId;
  const stored = (input.storedAppId ?? "").trim();
  if (stored) return stored === current;
  // Missing app id is a historical grant and cannot be reused on either lane.
  return false;
}
