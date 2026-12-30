import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  projectAccountVisual,
  sanitizeAvatarUrl,
  sanitizeGithubLogin,
} from "@/domains/identity/github-profile-visual";

describe("E3 GitHub profile projection", () => {
  it("keeps an attested login and derives the initial from that login", () => {
    expect(sanitizeGithubLogin("  octocat  ")).toBe("octocat");
    const visual = projectAccountVisual({
      githubLogin: "octocat",
      avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
      authMode: "github-oauth",
    });
    expect(visual.primaryLabel).toBe("octocat");
    expect(visual.initial).toBe("O");
    expect(visual.visualKind).toBe("github-login");
  });

  it("does not invent a login from an incomplete GitHub session", () => {
    const visual = projectAccountVisual({
      githubLogin: null,
      avatarUrl: null,
      authMode: "github-oauth",
    });
    expect(visual.primaryLabel).toBe("Compte GitHub");
    expect(visual.initial).toBe("?");
    expect(visual.githubLogin).toBeNull();
  });

  it("keeps the DEV test adapter distinct from GitHub OAuth", () => {
    const visual = projectAccountVisual({
      githubLogin: "should-not-surface",
      avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
      authMode: "dev-test-login",
    });
    expect(visual.primaryLabel).toBe("Accès de test");
    expect(visual.visualKind).toBe("dev-test");
    expect(visual.githubLogin).toBeNull();
    expect(visual.avatarUrl).toBeNull();
  });

  it("rejects email-like, oversized, or unsafe identity values", () => {
    expect(sanitizeGithubLogin("user@example.com")).toBeNull();
    expect(sanitizeGithubLogin("a".repeat(40))).toBeNull();
    expect(sanitizeAvatarUrl("http://avatars.githubusercontent.com/u/1")).toBeNull();
    expect(sanitizeAvatarUrl("javascript:alert(1)")).toBeNull();
  });

  it("wires Better Auth 1.7.16 mapping without extra Git scopes", () => {
    const auth = readFileSync(resolve(process.cwd(), "src/lib/auth.ts"), "utf8");
    expect(auth).toContain("mapProfileToUser");
    expect(auth).toContain("overrideUserInfoOnSignIn: true");
    expect(auth).toContain("githubLogin");
    expect(auth).toContain("input: false");
    expect(auth).toContain("refreshGithubProfileFromAttestedAuth");
    expect(auth).not.toMatch(/scope:\s*\[/);
    const migrate = readFileSync(resolve(process.cwd(), "scripts/db-migrate.sh"), "utf8");
    expect(migrate).toContain("036_github_login_profile.sql");
    const capture = readFileSync(
      resolve(process.cwd(), "src/domains/identity/github-profile.ts"),
      "utf8",
    );
    expect(capture).toContain("https://api.github.com/user");
    expect(capture).toContain("session creation only");
  });

  it("shows a valid avatar even when the historical login is still incomplete", () => {
    const visual = projectAccountVisual({
      githubLogin: null,
      avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
      authMode: "github-oauth",
    });
    expect(visual.primaryLabel).toBe("Compte GitHub");
    expect(visual.avatarUrl).toBe("https://avatars.githubusercontent.com/u/1?v=4");
  });
});
