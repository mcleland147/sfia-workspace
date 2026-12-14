/** Deterministic composer help. Not a prompt, not a qualification, not an automatic send. */

export function realizationBilanDraft(input: {
  intent: "ask-bilan" | "discuss-bilan";
  title: string;
  contractVersion: number | string | null;
  statusLabel: string | null;
}): string {
  const title = input.title.trim() || "cette réalisation";
  const version = input.contractVersion != null ? `Contrat : version ${input.contractVersion}.` : "Contrat : version non établie.";
  const status = input.statusLabel ? `Réalisation : ${input.statusLabel}.` : "Réalisation : état non établi.";
  if (input.intent === "discuss-bilan") {
    return [
      "Bonjour Nora,",
      "",
      `Je souhaite discuter du bilan déjà enregistré pour la réalisation « ${title} ».`,
      "",
      version,
      status,
      "",
      "Je ne te demande pas de le régénérer.",
    ].join("\n");
  }
  return [
    "Bonjour Nora,",
    "",
    `Peux-tu établir le bilan de la réalisation « ${title} » ?`,
    "",
    version,
    status,
    "",
    "Appuie-toi sur le contrat autorisé et les restitutions disponibles pour analyser les résultats de cette réalisation.",
  ].join("\n");
}

export function offerComposerDraft(current: string, previousOffer: string | null, next: string): string {
  const trimmed = current.trim();
  if (!trimmed) return next;
  if (previousOffer != null && current === previousOffer) return next;
  return current;
}
