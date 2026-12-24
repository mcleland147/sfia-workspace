/**
 * Provider-reported model identity from Agents SDK raw responses.
 * Never infer from the requested model, agent name, or tariff catalog.
 * A uniform applied model is admissible only when every relevant response
 * attests the same identity.
 */

export type ProviderModelAttestation = {
  status: "ATTESTED" | "PARTIAL" | "ABSENT" | "MIXED" | "MALFORMED";
  model: string | null;
  attestedCount: number;
  responseCount: number;
  models: Array<string | null>;
};

function readResponseModel(item: unknown): string | null | "malformed" {
  if (!item || typeof item !== "object") return "malformed";
  const providerData = (item as { providerData?: unknown }).providerData;
  if (providerData == null) return null;
  if (typeof providerData !== "object") return "malformed";
  const model = (providerData as { model?: unknown }).model;
  if (model == null) return null;
  if (typeof model !== "string") return "malformed";
  const trimmed = model.trim();
  return trimmed ? trimmed : null;
}

export function inspectProviderReportedModels(result: unknown): ProviderModelAttestation {
  if (!result || typeof result !== "object") {
    return { status: "ABSENT", model: null, attestedCount: 0, responseCount: 0, models: [] };
  }
  const raw = (result as { rawResponses?: unknown }).rawResponses;
  if (!Array.isArray(raw) || raw.length === 0) {
    return { status: "ABSENT", model: null, attestedCount: 0, responseCount: 0, models: [] };
  }
  const models: Array<string | null> = [];
  let malformed = false;
  for (const item of raw) {
    const value = readResponseModel(item);
    if (value === "malformed") {
      malformed = true;
      models.push(null);
      continue;
    }
    models.push(value);
  }
  const attested = models.filter((model): model is string => Boolean(model));
  const unique = new Set(attested);
  if (malformed) {
    return {
      status: "MALFORMED",
      model: null,
      attestedCount: attested.length,
      responseCount: raw.length,
      models,
    };
  }
  if (attested.length === 0) {
    return {
      status: "ABSENT",
      model: null,
      attestedCount: 0,
      responseCount: raw.length,
      models,
    };
  }
  if (unique.size > 1) {
    return {
      status: "MIXED",
      model: null,
      attestedCount: attested.length,
      responseCount: raw.length,
      models,
    };
  }
  if (attested.length !== raw.length) {
    return {
      status: "PARTIAL",
      model: null,
      attestedCount: attested.length,
      responseCount: raw.length,
      models,
    };
  }
  return {
    status: "ATTESTED",
    model: attested[0] ?? null,
    attestedCount: attested.length,
    responseCount: raw.length,
    models,
  };
}

export function extractProviderReportedModel(result: unknown): string | null {
  const inspection = inspectProviderReportedModels(result);
  return inspection.status === "ATTESTED" ? inspection.model : null;
}

export function attestedModelApplied(result: unknown): string {
  return extractProviderReportedModel(result) ?? "UNVERIFIED";
}

/** Per-response model, or UNVERIFIED when that response itself is not attested. */
export function attestedModelForResponse(result: unknown, index: number): string {
  const inspection = inspectProviderReportedModels(result);
  const model = inspection.models[index];
  return model && inspection.status !== "MALFORMED" ? model : "UNVERIFIED";
}

/**
 * Model identity for a usage observation.
 * The Agents SDK RequestUsage contract exposes tokens and endpoint only — no
 * response id and no model. A per-request model is therefore admissible only
 * when every relevant raw response attests the same identity. Index alignment
 * between requestUsageEntries and rawResponses is not an SDK-proven correlation.
 */
export function attestedModelForUsageObservation(result: unknown): string {
  return attestedModelApplied(result);
}
