import { describe, expect, it } from "vitest";
import {
  attestedModelApplied,
  attestedModelForResponse,
  attestedModelForUsageObservation,
  extractProviderReportedModel,
  inspectProviderReportedModels,
} from "@/domains/conversation/provider-reported-model";
import {
  countUnparsedRequestUsageEntries,
  extractProviderUsageFromRunResult,
  extractRequestUsageEntriesFromRunResult,
} from "@/domains/conversation/provider-usage";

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

  it("does not assign a per-request model from a filtered usage index", () => {
    const runResult = {
      rawResponses: [
        { providerData: { model: "gpt-6-luna" } },
        { providerData: { model: "gpt-6.1-terra" } },
        { providerData: { model: "gpt-6.2-sol" } },
      ],
      state: {
        usage: {
          inputTokens: 30,
          outputTokens: 6,
          requestUsageEntries: [
            { inputTokens: 10, outputTokens: 2 },
            { endpoint: "responses.create" },
            { inputTokens: 10, outputTokens: 2 },
          ],
        },
      },
    };
    expect(countUnparsedRequestUsageEntries(runResult.state.usage)).toBe(1);
    expect(extractRequestUsageEntriesFromRunResult(runResult)).toHaveLength(2);
    expect(extractProviderUsageFromRunResult(runResult).providerRequests).toBeNull();
    // Index mapping after the drop would label the second kept entry terra.
    expect(attestedModelForResponse(runResult, 1)).toBe("gpt-6.1-terra");
    expect(attestedModelForUsageObservation(runResult)).toBe("UNVERIFIED");
  });

  it("keeps a uniform attested model without relying on usage-entry order", () => {
    const runResult = {
      rawResponses: [
        { providerData: { model: "gpt-6-luna" } },
        { providerData: { model: "gpt-6-luna" } },
      ],
    };
    expect(attestedModelForUsageObservation(runResult)).toBe("gpt-6-luna");
  });
});
