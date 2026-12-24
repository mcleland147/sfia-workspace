import { describe, expect, it } from "vitest";
import {
  attestedModelApplied,
  attestedModelForResponse,
  extractProviderReportedModel,
  inspectProviderReportedModels,
} from "@/domains/conversation/provider-reported-model";

describe("ML5-C provider-reported model", () => {
  it("returns the single model attested in rawResponses.providerData", () => {
    expect(
      extractProviderReportedModel({
        rawResponses: [{ providerData: { model: "gpt-6-luna" } }],
      }),
    ).toBe("gpt-6-luna");
  });

  it("requires every relevant response to attest the same model", () => {
    expect(
      inspectProviderReportedModels({
        rawResponses: [
          { providerData: { model: "gpt-6-luna" } },
          { providerData: { model: "gpt-6-luna" } },
        ],
      }).status,
    ).toBe("ATTESTED");
    expect(
      extractProviderReportedModel({
        rawResponses: [
          { providerData: { model: "gpt-6-luna" } },
          { providerData: {} },
          { providerData: {} },
        ],
      }),
    ).toBeNull();
    expect(
      inspectProviderReportedModels({
        rawResponses: [
          { providerData: { model: "gpt-6-luna" } },
          { providerData: {} },
        ],
      }).status,
    ).toBe("PARTIAL");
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
    expect(
      attestedModelForResponse(
        {
          rawResponses: [
            { providerData: { model: "gpt-6-luna" } },
            { providerData: {} },
          ],
        },
        1,
      ),
    ).toBe("UNVERIFIED");
  });

  it("treats malformed model metadata as unattested", () => {
    expect(
      inspectProviderReportedModels({
        rawResponses: [{ providerData: { model: 12 } }],
      }).status,
    ).toBe("MALFORMED");
  });
});
