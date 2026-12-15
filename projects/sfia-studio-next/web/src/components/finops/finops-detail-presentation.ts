const REQUESTED = /\s*\(demandé\)\s*$/i;

function splitProvenance(label: string): { name: string; requested: boolean } {
  return {
    requested: REQUESTED.test(label),
    name: label.replace(REQUESTED, "").trim(),
  };
}

function capitalizeWord(value: string): string {
  if (!value) return value;
  return value.charAt(0).toLocaleUpperCase("fr-FR") + value.slice(1);
}

/**
 * One provenance mark when the model and the effort share it.
 * A requested resource is never shown as applied.
 */
/** Several models sharing the same requested provenance — one suffix. */
export function presentModelsProvenance(
  resources: Array<string | null | undefined>,
): string {
  const parts = [...new Set(resources.filter((value): value is string => Boolean(value)))].map(
    splitProvenance,
  );
  if (parts.length === 0) return "—";
  const allRequested = parts.every((part) => part.requested);
  const noneRequested = parts.every((part) => !part.requested);
  const names = parts.map((part) => part.name).join(" · ");
  if (allRequested) {
    return parts.length === 1 ? `${names} (demandé)` : `${names} (demandés)`;
  }
  if (noneRequested) return names;
  return parts.map((part) => (part.requested ? `${part.name} (demandé)` : part.name)).join(" · ");
}

export function presentResourceEffort(
  resources: Array<string | null | undefined>,
  efforts: Array<string | null | undefined>,
): string {
  const resourceParts = [...new Set(resources.filter((value): value is string => Boolean(value)))].map(splitProvenance);
  const effortParts = [...new Set(efforts.filter((value): value is string => Boolean(value)))].map(splitProvenance);
  if (resourceParts.length === 0 && effortParts.length === 0) return "Ressource non identifiée";

  const parts = [...resourceParts, ...effortParts];
  const allRequested = parts.every((part) => part.requested);
  const noneRequested = parts.every((part) => !part.requested);
  const resourceText = resourceParts.map((part) => part.name).join(" · ");
  const effortText = effortParts.map((part) => capitalizeWord(part.name)).join(" · ");
  const body = [resourceText, effortText].filter(Boolean).join(" · ");

  if (allRequested) return `${body} (demandés)`;
  if (noneRequested) return body;

  const resourceShown = resourceParts
    .map((part) => (part.requested ? `${part.name} (demandé)` : part.name))
    .join(" · ");
  const effortShown = effortParts
    .map((part) => {
      const name = capitalizeWord(part.name);
      return part.requested ? `${name} (demandé)` : name;
    })
    .join(" · ");
  return [resourceShown, effortShown].filter(Boolean).join(" · ");
}

export function estimationCoverageLine(kind: string): string {
  if (kind === "known") return "Estimation connue";
  if (kind === "partial") return "Estimation partielle";
  if (kind === "unknown") return "Estimation inconnue";
  return "Estimation non observée";
}

export function coverageShortLabel(kind: string): string {
  if (kind === "known") return "Connue";
  if (kind === "partial") return "Partielle";
  if (kind === "unknown") return "Inconnue";
  return "Non observée";
}

/** Duration rows explain a generation. They are not provider requests. */
export function isDurationOnlyObservation(limits: readonly string[] | null | undefined): boolean {
  return limits?.includes("GENERATION_DURATION_ONLY") === true;
}

export function visibleRequestEvents<T extends { limits: readonly string[] }>(events: readonly T[]): T[] {
  return events.filter((event) => !isDurationOnlyObservation(event.limits));
}

/**
 * Input and output shares of the counted tokens.
 * Null when the two measures cannot be compared. Cache is not a third share.
 */
export function tokenSplitPercents(
  input: number | null,
  output: number | null,
): { input: number; output: number } | null {
  if (input == null || output == null) return null;
  if (input < 0 || output < 0) return null;
  const sum = input + output;
  if (sum <= 0) return null;
  const inputPercent = Math.round((input / sum) * 1000) / 10;
  const outputPercent = Math.round((100 - inputPercent) * 10) / 10;
  return { input: inputPercent, output: outputPercent };
}

export function formatSplitPercent(value: number): string {
  return `${value.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} %`;
}
