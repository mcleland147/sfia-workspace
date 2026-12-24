import { describe, expect, it } from "vitest";
import {
  attestedModelApplied,
  extractProviderReportedModel,
} from "@/domains/conversation/provider-reported-model";

describe("ML5-C provider-reported model", () => {
  it("returns the single model attested in rawResponses.providerData", () => {
    expect(
      extractProviderReportedModel({
        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
      }),
    ).toBe("gpt-6-luna");
  });

  it("does not infer a model from the requested name or mixed responses", () => {
    expect(extractProviderReportedModel({ model: "gpt-6-luna" })).toBeNull();
    expect(
      extractProviderReportedModel({
        rawResponses: [
          { providerData: { model: "gpt-6-luna" } },
          { providerData: { model: "gpt-6.1-terra" } },
        ],
      }),
    ).toBeNull();
    expect(attestedModelApplied({})).toBe("UNVERIFIED");
  });
});
