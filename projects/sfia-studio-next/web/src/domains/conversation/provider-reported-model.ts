/**
 * Provider-reported model identity from Agents SDK raw responses.
 * Never infer from the requested model, agent name, or tariff catalog.
 */
export function extractProviderReportedModel(result: unknown): string | null {
  if (!result || typeof result !== "object") return null;
  const raw = (result as { rawResponses?: unknown }).rawResponses;
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const models = new Set<string>();
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const providerData = (item as { providerData?: unknown }).providerData;
    if (!providerData || typeof providerData !== "object") continue;
    const model = (providerData as { model?: unknown }).model;
    if (typeof model === "string" && model.trim()) models.add(model.trim());
  }
  if (models.size !== 1) return null;
  return [...models][0] ?? null;
}

export function attestedModelApplied(result: unknown): string {
  return extractProviderReportedModel(result) ?? "UNVERIFIED";
}
