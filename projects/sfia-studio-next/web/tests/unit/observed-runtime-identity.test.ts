import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { observedBuildId, observedSourceSha } from "@/lib/observability";

describe("isolated runtime identity", () => {
  const prev = {
    dist: process.env.SFIA_DIST_DIR,
    build: process.env.SFIA_BUILD_ID,
    path: process.env.SFIA_BUILD_ID_PATH,
    sha: process.env.SFIA_SOURCE_SHA,
    explicit: process.env.SFIA_SOURCE_SHA_EXPLICIT,
  };

  afterEach(() => {
    for (const [key, value] of Object.entries({
      SFIA_DIST_DIR: prev.dist,
      SFIA_BUILD_ID: prev.build,
      SFIA_BUILD_ID_PATH: prev.path,
      SFIA_SOURCE_SHA: prev.sha,
      SFIA_SOURCE_SHA_EXPLICIT: prev.explicit,
    })) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  it("reads an explicit build file and ignores an inherited stamp", () => {
    const dir = mkdtempSync(join(tmpdir(), "sfia-build-"));
    const file = join(dir, "BUILD_ID");
    writeFileSync(file, "build-actuel\n");
    process.env.SFIA_BUILD_ID_PATH = file;
    process.env.SFIA_BUILD_ID = "stale-stamp";
    expect(observedBuildId()).toBe("build-actuel");
  });

  it("does not present an inherited build id when the isolated file is missing", () => {
    process.env.SFIA_DIST_DIR = "live";
    process.env.SFIA_BUILD_ID_PATH = join(tmpdir(), "sfia-missing-build-id");
    process.env.SFIA_BUILD_ID = "stale-stamp";
    process.env.SFIA_SOURCE_SHA = "deadbeefdeadbeef";
    delete process.env.SFIA_SOURCE_SHA_EXPLICIT;
    expect(observedBuildId()).toBeNull();
    expect(observedSourceSha()).toBeNull();
  });
});
