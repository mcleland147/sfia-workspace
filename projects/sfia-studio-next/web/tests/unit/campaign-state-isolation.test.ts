/**
 * Campaign files created by tests stay on the isolated path.
 * A protected envelope is not replaced by another identity.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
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
});
