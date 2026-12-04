/**
 * Campaign files created by tests stay on the isolated path.
 * A protected envelope is not replaced by another identity.
 */
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  beginCampaignEnvelope,
  runWithProviderEmissionStore,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

describe("campaign state isolation", () => {
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
  });

  it("refuses to replace a protected envelope with a different campaign", () => {
    const file = process.env.SFIA_CAMPAIGN_STATE_PATH ?? "";
    expect(file).not.toBe("");
    expect(file.includes(`${process.cwd()}/.sfia-evidence`)).toBe(false);
    const original = JSON.stringify({
      campaignId: "g-live-env-test",
      pid: 81536,
      createdAtMs: 1,
      protectPersisted: true,
    });
    writeFileSync(file, original);
    expect(() =>
      runWithProviderEmissionStore(() => {
        beginCampaignEnvelope({
          campaignId: "test-must-not-replace",
          required: true,
          maxHttpAttempts: 2,
        });
      }),
    ).toThrow(/CAMPAIGN_STATE_PROTECTED/);
    expect(readFileSync(file, "utf8")).toBe(original);
    // The test created this protected fixture. Reset must not delete it.
    writeFileSync(file, "");
  });

  it("leaves a reproduced operational envelope untouched", () => {
    const operational = join(mkdtempSync(join(tmpdir(), "sfia-op-")), "live-campaign-state.json");
    const original = JSON.stringify({
      campaignId: "g-live-env-test",
      pid: 81536,
      createdAtMs: 1,
      protectPersisted: true,
    });
    writeFileSync(operational, original);
    const isolated = process.env.SFIA_CAMPAIGN_STATE_PATH ?? "";
    runWithProviderEmissionStore(() => {
      beginCampaignEnvelope({
        campaignId: "isolated-test-campaign",
        required: true,
        maxHttpAttempts: 4,
      });
    });
    __resetProviderEmissionFrontierForTests();
    expect(readFileSync(operational, "utf8")).toBe(original);
    expect(process.env.SFIA_CAMPAIGN_STATE_PATH).toBe(isolated);
    expect(existsSync(`${process.cwd()}/.sfia-evidence/live-campaign-state.json`)).toBe(false);
  });

  it("reset deletes only the isolated file", () => {
    const file = process.env.SFIA_CAMPAIGN_STATE_PATH ?? "";
    writeFileSync(
      file,
      JSON.stringify({
        campaignId: "ephemeral-test",
        pid: 1,
        createdAtMs: 1,
        protectPersisted: false,
      }),
    );
    __resetProviderEmissionFrontierForTests();
    expect(existsSync(file)).toBe(false);
    expect(
      existsSync(
        `${process.cwd()}/.sfia-evidence/live-campaign-state.json`,
      ),
    ).toBe(false);
  });

  it("does not delete an arbitrary file just because the override is set", () => {
    const file = process.env.SFIA_CAMPAIGN_STATE_PATH ?? "";
    writeFileSync(file, "not a campaign envelope");
    __resetProviderEmissionFrontierForTests();
    expect(readFileSync(file, "utf8")).toBe("not a campaign envelope");
  });

  it("does not delete a protected envelope sitting on the override path", () => {
    const file = process.env.SFIA_CAMPAIGN_STATE_PATH ?? "";
    const original = JSON.stringify({
      campaignId: "g-live-env-test",
      pid: 81536,
      createdAtMs: 1,
      protectPersisted: true,
    });
    writeFileSync(file, original);
    __resetProviderEmissionFrontierForTests();
    expect(readFileSync(file, "utf8")).toBe(original);
    writeFileSync(file, "");
  });

  it("does not delete a file outside the temp directory", () => {
    const previous = process.env.SFIA_CAMPAIGN_STATE_PATH;
    const dir = mkdtempSync(join(process.cwd(), ".sfia-qa-probe-"));
    const file = join(dir, "note.txt");
    writeFileSync(file, "keep");
    process.env.SFIA_CAMPAIGN_STATE_PATH = file;
    try {
      __resetProviderEmissionFrontierForTests();
      expect(readFileSync(file, "utf8")).toBe("keep");
    } finally {
      process.env.SFIA_CAMPAIGN_STATE_PATH = previous;
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
