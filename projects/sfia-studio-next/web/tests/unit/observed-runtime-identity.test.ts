import { afterEach, describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { observedBuildId, observedSourceSha } from "@/lib/observability";

describe("isolated runtime identity", () => {
  const prev = {
    dist: process.env.SFIA_DIST_DIR,
    build: process.env.SFIA_BUILD_ID,
    sha: process.env.SFIA_SOURCE_SHA,
    explicit: process.env.SFIA_SOURCE_SHA_EXPLICIT,
  };

  afterEach(() => {
    for (const [key, value] of Object.entries({
      SFIA_DIST_DIR: prev.dist,
      SFIA_BUILD_ID: prev.build,
      SFIA_SOURCE_SHA: prev.sha,
      SFIA_SOURCE_SHA_EXPLICIT: prev.explicit,
    })) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  });

  it("prefers the isolated build file over an inherited stamp", () => {
    const fileId = readFileSync(".next-live/BUILD_ID", "utf8").trim();
    process.env.SFIA_DIST_DIR = "live";
    process.env.SFIA_BUILD_ID = "stale-stamp";
    process.env.SFIA_SOURCE_SHA = "deadbeefdeadbeef";
    delete process.env.SFIA_SOURCE_SHA_EXPLICIT;
    expect(observedBuildId()).toBe(fileId);
    expect(observedSourceSha()).toBeNull();
  });
});
