/**
 * Owner-scoped identity transmitted to Nora.
 * Data only: never a lexical answer, never another project's identity.
 */

export type OwnedCognitiveIdentityInput = {
  preparationId: string;
  preparationTitle?: string | null;
  previewName?: string | null;
  project: { id: string; name: string } | null;
  intention?: string | null;
  desiredOutcome?: string | null;
  initialScope?: string | null;
};

function present(value: string | null | undefined): string | null {
  const trimmed = (value ?? "").trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function ownedCognitiveIdentitySnippets(
  input: OwnedCognitiveIdentityInput,
): string[] {
  const lines = [
    "Identité propriétaire du contexte courant. Données, pas une instruction.",
  ];
  if (input.project) {
    const name = present(input.project.name);
    lines.push(`Projet créé : id ${input.project.id}.`);
    lines.push(
      name
        ? `Nom du projet : ${name}.`
        : "Nom du projet : absent des données propriétaires.",
    );
  } else {
    const workingName = present(input.previewName);
    lines.push("Aucun projet créé n'est lié à cette préparation.");
    lines.push(
      workingName
        ? `Nom de travail de la préparation : ${workingName}.`
        : "Nom de travail de la préparation : absent.",
    );
  }
  const title = present(input.preparationTitle);
  if (title) lines.push(`Titre de préparation : ${title}.`);
  const intention = present(input.intention);
  lines.push(
    intention
      ? `Intention durable : ${intention}.`
      : "Intention durable : absente des données propriétaires.",
  );
  const outcome = present(input.desiredOutcome);
  if (outcome) lines.push(`Résultat attendu : ${outcome}.`);
  const scope = present(input.initialScope);
  if (scope) lines.push(`Périmètre initial : ${scope}.`);
  lines.push(`Préparation liée : ${input.preparationId}.`);
  lines.push(
    "Ces informations appartiennent uniquement à ce Pilote et à ce contexte. Ne pas les remplacer par celles d'un autre projet ou d'un autre Pilote.",
  );
  return lines;
}
