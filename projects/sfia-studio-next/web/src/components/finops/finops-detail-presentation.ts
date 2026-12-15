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
