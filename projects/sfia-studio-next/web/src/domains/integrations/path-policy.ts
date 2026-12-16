export type PathClassification = "DOCUMENTARY" | "TECHNICAL" | "PROTECTED" | "UNKNOWN";

export type PathPolicyResult = {
  allowed: boolean;
  reason: string;
  classification: PathClassification;
  normalizedPath?: string;
};

/** Integrity only — not a documentary or repository policy. GitHub remains the permission authority. */
const SECRET_NAME_TOKENS = ["secret", ".env", "credential", "private-key", "private_key"] as const;

function reject(reason: string, classification: PathClassification = "UNKNOWN"): PathPolicyResult {
  return { allowed: false, reason, classification };
}

/**
 * Fail-closed normalization for publication paths.
 * Rejects absolute paths, traversal, control chars, backslashes, and empty.
 */
export function normalizePublicationPath(rawPath: string): PathPolicyResult & { normalizedPath?: string } {
  if (rawPath == null || typeof rawPath !== "string") {
    return reject("EMPTY_PATH");
  }
  if (rawPath.length === 0 || rawPath.trim().length === 0) {
    return reject("EMPTY_PATH");
  }
  if (/[\u0000-\u001f\u007f]/.test(rawPath)) {
    return reject("CONTROL_CHARS", "PROTECTED");
  }
  if (rawPath.includes("\\")) {
    return reject("BACKSLASH_SEPARATOR", "PROTECTED");
  }
  if (rawPath.startsWith("/") || /^[a-zA-Z]:/.test(rawPath)) {
    return reject("ABSOLUTE_PATH", "PROTECTED");
  }
  // Percent-encoding that could hide traversal (literal %2e / %2E / %2f).
  if (/%2e/i.test(rawPath) || /%2f/i.test(rawPath) || /%5c/i.test(rawPath)) {
    return reject("ENCODED_TRAVERSAL", "PROTECTED");
  }
  if (rawPath.includes("?") || rawPath.includes("#") || rawPath.includes("://")) {
    return reject("AMBIGUOUS_URI_FORM", "PROTECTED");
  }

  const parts = rawPath.split("/");
  const out: string[] = [];
  for (const part of parts) {
    if (part === "") {
      return reject("EMPTY_SEGMENT", "PROTECTED");
    }
    if (part === "." || part === "..") {
      return reject("DOT_SEGMENT", "PROTECTED");
    }
    if (part === "~" || part.startsWith("~")) {
      return reject("HOME_SEGMENT", "PROTECTED");
    }
    out.push(part);
  }
  return {
    allowed: true,
    reason: "NORMALIZED",
    classification: "UNKNOWN",
    normalizedPath: out.join("/"),
  };
}

function basenameOf(norm: string): string {
  const i = norm.lastIndexOf("/");
  return i >= 0 ? norm.slice(i + 1) : norm;
}

/**
 * Fail-closed normalization for Git *read* paths (tree / file).
 * Empty path = repository root (allowed). Rejects traversal, absolute, encoded dots.
 * Does NOT apply documentary write allowlists — read contract differs from publication.
 */
export function normalizeGitReadPath(
  rawPath: string | null | undefined,
): PathPolicyResult & { normalizedPath: string } {
  if (rawPath == null || (typeof rawPath === "string" && rawPath.trim().length === 0)) {
    return {
      allowed: true,
      reason: "ROOT",
      classification: "UNKNOWN",
      normalizedPath: "",
    };
  }
  if (typeof rawPath !== "string") {
    return { allowed: false, reason: "EMPTY_PATH", classification: "UNKNOWN", normalizedPath: "" };
  }
  // Reject absolute / drive / backslash before slash trimming (trimming would hide "/abs").
  if (rawPath.includes("\\") || rawPath.startsWith("/") || /^[a-zA-Z]:/.test(rawPath)) {
    return {
      allowed: false,
      reason: rawPath.includes("\\") ? "BACKSLASH_SEPARATOR" : "ABSOLUTE_PATH",
      classification: "PROTECTED",
      normalizedPath: "",
    };
  }
  const trimmed = rawPath.replace(/^\/+|\/+$/g, "");
  if (trimmed.length === 0) {
    return {
      allowed: true,
      reason: "ROOT",
      classification: "UNKNOWN",
      normalizedPath: "",
    };
  }
  const base = normalizePublicationPath(trimmed);
  if (!base.allowed || base.normalizedPath == null) {
    return {
      allowed: false,
      reason: base.reason,
      classification: base.classification,
      normalizedPath: "",
    };
  }
  return {
    allowed: true,
    reason: "NORMALIZED",
    classification: "UNKNOWN",
    normalizedPath: base.normalizedPath,
  };
}

/**
 * Publication path validity for native Git operations.
 * Studio checks path shape and refuses secret-like names.
 * It does not impose a documentary zone, extension allowlist, or repository layout.
 * GitHub permissions and branch protection remain the effective authority.
 */
export function classifyPublicationPath(rawPath: string): PathPolicyResult {
  const normResult = normalizePublicationPath(rawPath);
  if (!normResult.allowed || !normResult.normalizedPath) {
    return {
      allowed: false,
      reason: normResult.reason,
      classification: normResult.classification,
    };
  }
  const norm = normResult.normalizedPath;
  const base = basenameOf(norm.toLowerCase());
  if (base === ".git" || norm.toLowerCase().startsWith(".git/")) {
    return {
      allowed: false,
      reason: "DENIED_GIT_METADATA",
      classification: "PROTECTED",
      normalizedPath: norm,
    };
  }
  for (const token of SECRET_NAME_TOKENS) {
    if (base.includes(token)) {
      return {
        allowed: false,
        reason: `DENIED_SECRET_NAME:${token}`,
        classification: "PROTECTED",
        normalizedPath: norm,
      };
    }
  }
  if (base.startsWith(".env")) {
    return {
      allowed: false,
      reason: "DENIED_SECRET_NAME:.env",
      classification: "PROTECTED",
      normalizedPath: norm,
    };
  }
  return {
    allowed: true,
    reason: "GIT_PATH_VALID",
    classification: "UNKNOWN",
    normalizedPath: norm,
  };
}
