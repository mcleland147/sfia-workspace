import { and, asc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { humanDecisions, preparationProjectLinks, trajectoryRevisions } from "@/db/schema";
import {
  formatApplicableDecisionSnippets,
  type DecisionBrief,
} from "@/domains/decisions/divergence-assist";
import { parseForecastJson } from "@/domains/pilotage/forecast-builder";
import {
  deliveryState,
  loadVerifiedCkiText,
  type CkiDelivery,
} from "@/domains/pilotage/cki-resolve";
import { formatRecognizedCycleCatalogueSnippet } from "@/domains/pilotage/cycle-type-normalize";
import {
  CYCLE_OBJECTIVE_PENDING_LABEL,
  displayableCycleObjective,
} from "@/domains/pilotage/cycle-objective-display";
import { getPilotageProjection } from "@/domains/pilotage/service";

export type NoraPilotageContext = {
  snippets: string[];
  /** True only when RESOLVED CKI bytes were attached to the prompt. */
  ckiContentAttached: boolean;
  ckiDelivery: CkiDelivery | "NONE";
  projectId: string | null;
};

/**
 * Build bounded D5/D6 + CKI guidance snippets for Nora.
 * Facts only: trajectories, cycle, restrictions and applicable decisions.
 * Nora qualifies their meaning. Studio does not confront the message.
 */
export async function buildNoraPilotageContext(
  pilotId: string,
  preparationId: string,
): Promise<NoraPilotageContext> {
  const link = (
    await db
      .select()
      .from(preparationProjectLinks)
      .where(eq(preparationProjectLinks.preparationId, preparationId))
      .limit(1)
  )[0];

  if (!link) {
    return {
      snippets: [
        "### Pilotage D5/D6",
        "(préparation sans projet — pas de cycle/méthode/CKI ; Nora reste générale)",
        "",
        ...formatRecognizedCycleCatalogueSnippet(),
      ],
      ckiContentAttached: false,
      ckiDelivery: "NONE",
      projectId: null,
    };
  }

  const projection = await getPilotageProjection(pilotId, link.projectId);
  const snippets: string[] = [
    "### Pilotage D5/D6 (projection — pas d'autorité)",
    `projet=${projection.projectId} revision=${projection.revision}`,
  ];

  if (!projection.cycle) {
    snippets.push("cycle=ABSENT (état normal) — aucune spécialité CKI imposée");
  } else {
    const c = projection.cycle;
    snippets.push(
      `cycle=${c.id} type=${c.cycleType} status=${c.status} objective=${boundedText(displayableCycleObjective(c.objective) ?? CYCLE_OBJECTIVE_PENDING_LABEL, 800)}`,
      `cki specialty=${c.cki.ckiId} availability=${c.cki.availability} pin=${c.cki.pinnedVersion ?? "∅"} digest=${c.cki.contentDigest?.slice(0, 12) ?? "∅"}`,
    );
  }

  if (projection.method.presence === "ABSENT") {
    snippets.push("méthode=ABSENT (état normal)");
  } else if (projection.method.usageRestricted) {
    snippets.push(
      `méthode=${projection.method.methodRef}@${projection.method.methodVersion} usageRestricted=true — méthode retenue mais pas pleinement applicable`,
    );
  } else {
    snippets.push(
      `méthode=${projection.method.methodRef}@${projection.method.methodVersion} usageRestricted=false`,
    );
  }

  // C07 — always expose the effective ACTIVE restriction set, including empty.
  // Never let Nora infer "still restricted" from historical APPLY_RESTRICTION alone.
  const activeRestrictions = projection.restrictions.filter((r) => r.status === "ACTIVE");
  snippets.push(
    activeRestrictions.length === 0
      ? `restrictions_actives=aucune (projection revision=${projection.revision} — état effectif courant; l'historique APPLY/LIFT n'implique pas une restriction encore active)`
      : `restrictions_actives=${activeRestrictions
          .map((r) => `${r.targetKind}:${r.targetRef || "*"}`)
          .join(",")}`,
  );

  snippets.push(
    "Rappel: le contenu CKI guide la spécialité cognitive en silence ; il n'autorise aucun GO, cycle, méthode ni effet.",
  );
  snippets.push("", ...formatRecognizedCycleCatalogueSnippet());

  const decisionRows = await db
    .select({
      id: humanDecisions.id,
      kind: humanDecisions.kind,
      objectRef: humanDecisions.objectRef,
      scope: humanDecisions.scope,
      statement: humanDecisions.statement,
      state: humanDecisions.state,
      sourceKind: humanDecisions.sourceKind,
    })
    .from(humanDecisions)
    .where(eq(humanDecisions.projectId, link.projectId))
    .orderBy(asc(humanDecisions.createdAt));
  const briefs: DecisionBrief[] = decisionRows.map((r) => ({
    id: r.id,
    kind: r.kind,
    objectRef: r.objectRef,
    scope: r.scope,
    statement: r.statement,
    state: r.state,
    sourceKind: r.sourceKind,
  }));
  snippets.push(...formatApplicableDecisionSnippets(briefs));

  const retained = projection.trajectory.retained;
  const proposedRows = await db
    .select({
      id: trajectoryRevisions.id,
      revisionNumber: trajectoryRevisions.revisionNumber,
      status: trajectoryRevisions.status,
      orientation: trajectoryRevisions.orientation,
      forecastJson: trajectoryRevisions.forecastJson,
    })
    .from(trajectoryRevisions)
    .where(
      and(
        eq(trajectoryRevisions.projectId, link.projectId),
        eq(trajectoryRevisions.status, "PROPOSED"),
      ),
    )
    .orderBy(asc(trajectoryRevisions.revisionNumber))
    .limit(13);
  const proposedBounded = proposedRows.length > 12;
  const proposedShown = proposedBounded ? proposedRows.slice(0, 12) : proposedRows;
  if (retained) {
    snippets.push(
      `trajectoire_retenue id=${retained.id} version=RETAINED@${retained.revisionNumber} orientation=${boundedText(retained.orientation, 800)}`,
    );
  } else {
    snippets.push("trajectoire_retenue=aucune");
  }
  if (proposedShown.length === 0) {
    snippets.push("trajectoires_proposees=aucune");
  } else {
    snippets.push(
      proposedBounded
        ? "trajectoires_proposees — 12 premières par numéro de révision, liste incomplète :"
        : "trajectoires_proposees (liste complète ; Nora désigne l'identifiant ; Studio ne choisit pas) :",
    );
    for (const row of proposedShown) {
      snippets.push(
        `- id=${row.id} version=${row.status}@${row.revisionNumber} orientation=${boundedText(row.orientation, 800)}`,
      );
      appendForecastSteps(snippets, row.forecastJson);
    }
  }
  if (retained?.forecastSteps?.length) {
    snippets.push(`étapes de la trajectoire retenue ${retained.id} :`);
    for (const step of retained.forecastSteps) {
      snippets.push(
        `  ${step.order}. ${step.cycleType}${step.rationale ? ` — ${boundedText(step.rationale, 800)}` : ""}`,
      );
    }
  }

  let ckiContentAttached = false;
  let ckiDelivery: CkiDelivery | "NONE" = "NONE";

  if (projection.cycle?.cki) {
    const avail = projection.cycle.cki.availability;
    ckiDelivery = avail;
    if (avail === "RESOLVED" && projection.cycle.cki.contentDigest) {
      const text = loadVerifiedCkiText(
        projection.cycle.cki.ckiId,
        projection.cycle.cki.contentDigest,
      );
      if (text) {
        const bounded = text.slice(0, 4000);
        snippets.push(
          "",
          "### Guidance spécialisée du cycle (interne — ne pas citer spontanément comme « CKI », version, digest ou mécanisme)",
          "Utilise ces réflexes pour raisonner; ne récite pas l'identifiant/version sauf demande explicite du Pilote.",
          bounded,
        );
        ckiContentAttached = true;
        ckiDelivery = deliveryState(avail, true);
      } else {
        snippets.push(
          "### Guidance CKI",
          "RESOLVED déclaré mais octets non vérifiables — aucune guidance jointe (pas de fallback historique).",
        );
        ckiDelivery = "UNAVAILABLE";
      }
    } else if (avail === "ASSOCIATED") {
      snippets.push(
        "### Guidance CKI",
        "ASSOCIATED seulement — spécialité connue, contenu non disponible ; répondre de façon générale.",
      );
    } else if (avail === "UNAVAILABLE") {
      snippets.push(
        "### Guidance CKI",
        "UNAVAILABLE — continuer sans prétendre disposer d'une guidance spécialisée.",
      );
    }
  }

  return {
    snippets,
    ckiContentAttached,
    ckiDelivery,
    projectId: link.projectId,
  };
}

function boundedText(value: string, max: number): string {
  const text = value.trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max)} …(suite non incluse dans ce tour)`;
}

function appendForecastSteps(snippets: string[], raw: unknown): void {
  const steps = parseForecastJson(raw);
  if (!steps?.length) {
    snippets.push("  étapes prévisionnelles=aucune enregistrée");
    return;
  }
  snippets.push("  étapes prévisionnelles, dans l'ordre :");
  for (const step of steps) {
    snippets.push(
      `  ${step.order}. ${step.cycleType}${step.rationale ? ` — ${boundedText(step.rationale, 800)}` : ""}`,
    );
  }
}
