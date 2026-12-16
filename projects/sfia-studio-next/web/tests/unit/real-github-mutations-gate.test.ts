import { afterEach, describe, expect, it } from "vitest";
import { isBoundedRealMutationAllowed } from "@/domains/integrations/real-github-provider";
import { classifyPublicationPath } from "@/domains/integrations/path-policy";

describe("REAL bounded mutation gate", () => {
  const prev = process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;

  afterEach(() => {
    if (prev === undefined) delete process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;
    else process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = prev;
  });

  it("refuses mutations when flag absent", () => {
    delete process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;
    expect(isBoundedRealMutationAllowed()).toBe(false);
  });

  it("allows documentary and native arming flags", () => {
    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "documentary";
    expect(isBoundedRealMutationAllowed()).toBe(true);
    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "native";
    expect(isBoundedRealMutationAllowed()).toBe(true);
  });

  it("rejects unrelated aliases", () => {
    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "1";
    expect(isBoundedRealMutationAllowed()).toBe(false);
    process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "bounded";
    expect(isBoundedRealMutationAllowed()).toBe(false);
  });

  it("allows atlas and source paths once the path is technically valid", () => {
    expect(classifyPublicationPath("docs/studio-next/publication-e2e.md").allowed).toBe(true);
    expect(
      classifyPublicationPath("atlas/architecture/dossier-architecture-fonctionnelle/v2.md").allowed,
    ).toBe(true);
    expect(classifyPublicationPath("src/app/page.tsx").allowed).toBe(true);
    expect(classifyPublicationPath(".github/workflows/ci.yml").allowed).toBe(true);
    expect(classifyPublicationPath("README.md").allowed).toBe(true);
  });
});

describe("REAL WRITE follows GitHub access, not a Studio repo list", () => {
  it("arms REAL writes without GITHUB_APP_WRITE_ALLOWED_REPOS", async () => {
    const { publicationWriteGate } = await import(
      "@/domains/conversation/publication-effect-restitution"
    );
    const prevP = process.env.STUDIO_GITHUB_PROVIDER;
    const prevM = process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;
    const prevW = process.env.GITHUB_APP_WRITE_ALLOWED_REPOS;
    try {
      process.env.STUDIO_GITHUB_PROVIDER = "real";
      process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = "native";
      delete process.env.GITHUB_APP_WRITE_ALLOWED_REPOS;
      expect(publicationWriteGate().allowed).toBe(true);
    } finally {
      if (prevP === undefined) delete process.env.STUDIO_GITHUB_PROVIDER;
      else process.env.STUDIO_GITHUB_PROVIDER = prevP;
      if (prevM === undefined) delete process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;
      else process.env.STUDIO_GITHUB_ALLOW_MUTATIONS = prevM;
      if (prevW === undefined) delete process.env.GITHUB_APP_WRITE_ALLOWED_REPOS;
      else process.env.GITHUB_APP_WRITE_ALLOWED_REPOS = prevW;
    }
  });
});
