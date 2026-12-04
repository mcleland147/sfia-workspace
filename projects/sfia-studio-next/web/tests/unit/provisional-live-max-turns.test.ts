import { afterEach, describe, expect, it } from "vitest";
import {
  assertProvisionalLiveQualificationEnv,
  maxTurnsForPolicy,
  noteSubstitutedProviderTransport,
  PROVISIONAL_LIVE_SDK_MAX_TURNS_CAMPAIGN,
  type CognitivePolicy,
} from "@/domains/conversation/cognitive-policy";

const policy = { budgets: { maxProviderCalls: 8 } } as CognitivePolicy;
const admitted = {
  campaignId: PROVISIONAL_LIVE_SDK_MAX_TURNS_CAMPAIGN,
  campaignRequired: true,
  campaignSuspended: false,
};

function armLive(): void {
  process.env.STUDIO_LANE = "DEV";
  process.env.SFIA_G_LIVE_API = "1";
  process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS = "32";
  process.env.SFIA_LIVE_SDK_32_CAMPAIGN = PROVISIONAL_LIVE_SDK_MAX_TURNS_CAMPAIGN;
}

describe("provisional LIVE SDK turn ceiling", () => {
  afterEach(() => {
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
    delete process.env.SFIA_LIVE_SDK_32_CAMPAIGN;
    delete process.env.SFIA_G_LIVE_API;
    delete process.env.STUDIO_LANE;
    noteSubstitutedProviderTransport(false);
  });

  it("allows 32 only for the named active DEV campaign", () => {
    armLive();
    expect(maxTurnsForPolicy(policy, admitted)).toBe(32);
  });

  it("keeps the historical ceiling when the campaign is absent", () => {
    armLive();
    expect(maxTurnsForPolicy(policy)).toBe(8);
  });

  it("keeps the historical ceiling when the campaign is suspended", () => {
    armLive();
    expect(maxTurnsForPolicy(policy, { ...admitted, campaignSuspended: true })).toBe(8);
  });

  it("keeps the historical ceiling when the campaign identity differs", () => {
    armLive();
    expect(
      maxTurnsForPolicy(policy, { ...admitted, campaignId: "g-live-env-test" }),
    ).toBe(8);
  });

  it("keeps the historical ceiling outside DEV", () => {
    armLive();
    process.env.STUDIO_LANE = "RECETTE";
    expect(maxTurnsForPolicy(policy, admitted)).toBe(8);
  });

  it("does not raise the ceiling from the experimental variable alone", () => {
    process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS = "32";
    expect(maxTurnsForPolicy(policy, admitted)).toBe(8);
  });

  it("returns to the historical ceiling when the authorization is removed", () => {
    armLive();
    expect(maxTurnsForPolicy(policy, admitted)).toBe(32);
    delete process.env.SFIA_LIVE_SDK_32_CAMPAIGN;
    expect(maxTurnsForPolicy(policy, admitted)).toBe(8);
  });

  it("refuses a LIVE qualification process that still substitutes OpenAI", () => {
    expect(() =>
      assertProvisionalLiveQualificationEnv({
        STUDIO_LANE: "DEV",
        SFIA_G_LIVE_API: "1",
        SFIA_LIVE_CAMPAIGN_ID: PROVISIONAL_LIVE_SDK_MAX_TURNS_CAMPAIGN,
        SFIA_QA_SUBSTITUTE_OPENAI: "1",
      }),
    ).toThrow(/QA substitute/);
  });
});
