# Review Pack FULL — LOT 3 / C2B — analyse cognitive Nora

Cycle 8 Delivery, profil Critical, EVOL. Branche produit `sfia/next-ml5-integrated-delivery-20261123`.
HEAD initial `49b5c2f552b77294d8d9fb9ae636eaf9dacccf1d`. HEAD publié `13fe295374112d1e3b94a66e1f952fdb69806e9e`.
Parent `49b5c2f552b77294d8d9fb9ae636eaf9dacccf1d`. Arbre `14c5eab5d9502e35c10500f72fe49ba579deb068`.
Arbre web `a41aee34e6ff8142a8c8799762c18bb2cb37ced3`.
Base main `997897fd7cf914771e7d08e8030dc7123fab7d25`.
Livraison `DELIV-2026-12-01-ML5-L3-C2B-NORA-ANALYSIS`. Version `0.0.0-dev`. Classe NO RELEASE.
CI NOT RUN — BY MANDATE.

## Verdict

LOT 3 / C2B — READY WITH DOCUMENTED RESERVES

Le chemin d'analyse est construit et exercé avec les lecteurs réels et une réponse substituée. Ce n'est pas une preuve de pertinence Nora LIVE. Le processus DEV déjà servi n'a pas été redémarré : 9 tentatives PARTIAL et 30 tentatives sans pipeline seraient reprises au démarrage. Le runtime servi reste donc `49b5c2f5` / `OsQ1Dz1KfrUEm-ooBj8t6`. Le source publié est `13fe2953`.

## Sources lues pour ce cycle

Les lectures antérieures ne sont pas recomptées. Lectures effectives de ce cycle, sur le code à `49b5c2f5` puis sur les modifications :

- `presentLiveForConsultation` et `getCursorAttempt` / `listCursorAttempts` : la projection recopiait `studioQualificationObservations`.
- `buildNoraD8EvidenceTools` : quatre outils, sans contrat, rapport SDK, production ni qualification.
- Route de qualification : la requalification validait la référence puis réévaluait les observations déjà retenues.
- `readAttemptWorkspaceFile` : une absence de handoff laissait passer la lecture.
- `RealizationBilan` : avis affiché comme texte, onglets déjà présents.
- `commitStudioRequalification` : verrou, empreinte, historique, avis courant retiré.
- `classifyAttachedNoraPayload` : un marqueur Markdown classait encore l'avis.
- Reprise au démarrage : Nora n'est appelée que si `SFIA_AUTONOMOUS_NORA_AVIS` et `SFIA_BOOT_DEFER_NORA` ne valent pas `0`.
- Colonnes existantes de `realization_qualifications` : pas de nouvelle table.

Conséquence : retirer les observations de la projection, intégrer une preuve seulement après lecture, ajouter les outils au constructeur existant, valider la réponse contre le journal, et persister l'objet dans `limitsJson` sous le préfixe `REALIZATION_ANALYSIS:`.

Les documents de méthode, de gouvernance et de conception nommés au contrat n'ont pas été relus intégralement dans ce segment. Le comportement implémenté suit le contrat C2B reçu et le code propriétaire inspecté. Cette limite est assumée : aucune règle de gouvernance n'a été modifiée.

## CR-C2A-05

`presentLiveForConsultation` retire `studioQualificationObservations` avant de construire la projection. Les GET tentative et liste passent par cette fonction. La route de qualification relit les observations par `loadRetainedObservations`, directement sur la ligne. Une absence de handoff ne dispense plus du contrôle : si le dépôt déclaré est détaché ou sans origine locale établie, `readAttemptWorkspaceFile` refuse.

Preuve : GET tentative et GET liste ne contiennent ni la clé ni la phrase interne. La lecture de workspace sans handoff, dépôt détaché, retourne `ACCESS_NOT_CURRENT`.

## CR-C2A-06

`integrateConsultedProof` ne marque un critère vérifié que si `staticEvaluateContentAgainstCriterion` accepte le texte lu. Une capture ne fournit que des métadonnées : limite `NEW_PROOF_NOT_CONSULTED`, verdict inchangé vers la conformité. Une production détenue, dont le contenu est sur la tentative et non sur le HEAD courant, est lue et peut compléter le critère. `commitStudioRequalification` écrit ces observations dans la même transaction, après le contrôle d'empreinte de l'état précédent. Pas de redispatch.

Preuve : la capture ne rend pas le dossier CONFORMING. La production `src/widget.ts` contenant `processWidget` le rend CONFORMING, le critère vérifié cite ce chemin, l'avis Nora reste nul, l'historique conserve PARTIAL.

## Outils raccordés

`buildNoraD8EvidenceTools` expose désormais, en plus des quatre outils précédents :

- `read_authorized_contract` : contrat de la tentative, projet et pilote.
- `read_sdk_original_report` : texte original conservé, refusé si l'accès courant ou la règle SDK le refuse.
- `read_held_production` : chemin exact déjà détenu. Pas de dépôt, de SHA ni de tentative fournis par le modèle.
- `read_studio_qualification` : verdict et limites Studio, sans l'avis Nora.

`list_realization_evidence` identifie le rapport, le contrat et les productions sans les consulter. Le journal distingue `DISCOVERED` / `FOUND` et `CONSULTED`.

Le conducteur appelé est `conductRealizationAnalysis`, qui utilise ces lecteurs. Les chemins autonome et POST demandent la même instruction d'outils. Une réponse LIVE n'est étiquetée cognitive que si `interpretRealizationReply` la juge sourcée. Un marqueur Markdown ne suffit plus.

## Contrat de sortie

Objet `RealizationAnalysis` : objectif, résumé, travaux, appréciation, écarts individualisés, impacts, recommandations, avis (`favorable`, `reserved`, `unfavorable`, `indeterminate`), références consultées, limites d'accès, provenance et snapshot. Une revendication `conformityProven`, `adopted` ou `morrisAcceptance` rend l'analyse incomplète. Une référence absente du journal en `CONSULTED`, `PARTIAL` ou `VERIFIED` fait de même. Le texte rendu est lisible. L'objet JSON est la forme persistée, pas un protocole caché dans le Markdown.

## Persistance

Pas de nouvelle table. La ligne `REALIZATION_ANALYSIS:` est ajoutée à `limitsJson`, retirée de l'affichage des limites. `attachValidatedRealizationAnalysis` exige l'identité du snapshot et `updatedAt`, sous verrou. Une synthèse ou une absence ne remplace pas un avis Nora déjà attaché. La requalification continue d'archiver l'avis et de vider l'avis courant. Aucun appel cognitif dans la transaction.

## Quatre onglets

`RealizationBilan` consomme le même objet. L'avis affiché est celui produit, pas un « réservé » systématique. Les livrables utilisent les faits du dossier quand ils existent. Git sépare rapport SDK, handoff et productions. Les écarts sont des objets. Le changement d'onglet ne fait qu'appeler `onTabChange`. Le test de rendu couvre les quatre onglets, un dossier incomplet et l'absence d'analyse. Le parcours navigateur du build publié n'a pas été refait, parce que DEV n'a pas été redémarré.

Les frames Figma nommées n'ont pas été reconsultées. La géométrie existante, le rail et Inter sont conservés. La finition F2 reste pour C4. Les données Horizon ne sont pas reprises.

## Contrat C3

`loadRealizationAnalysisForContinuity` retrouve la qualification, le snapshot, la tentative et l'analyse dont le snapshot coïncide. Aucune surface Travail, aucun journal projet, aucune décision de réception.

## Tableau AC

| AC | Capacité | Fichiers | Entrée exercée | Preuve | Statut | Limite |
|---|---|---|---|---|---|---|
| AC-01 | Observations cachées et preuve lue | `cursor-attempt-service.ts`, `studio-qualification.ts`, route qualification, `d8-evidence-read.ts` | GET tentative, GET liste, POST requalify | `studio-c2b-realization-analysis.pg.test.ts` | BEHAVIOR PROVEN | Pas de campagne Git nouvelle |
| AC-02 | Trois restitutions lues | `d8-evidence-read.ts`, `d8-evidence-tools-sdk.ts`, `conductRealizationAnalysis` | lecteurs réels, réponse substituée | même test, journal CONSULTED | BEHAVIOR PROVEN | Pas un appel Nora LIVE |
| AC-03 | Avis structuré et borné | `interpretRealizationReply` | réponse valide, référence inventée, claim de conformité | test pg et test unitaire | BEHAVIOR PROVEN | Pertinence LIVE différée |
| AC-04 | Snapshot et reprise | `attachValidatedRealizationAnalysis` | attachement, synthèse refusée, snapshot obsolète | test pg | BEHAVIOR PROVEN | Concurrence réelle de deux navigateurs non rejouée |
| AC-05 | Quatre onglets | `RealizationBilan.tsx` | rendu des quatre onglets | `realization-analysis-bilan.test.ts` | BEHAVIOR PROVEN | Navigateur du build publié non ouvert |
| AC-06 | Lecture C3 | `loadRealizationAnalysisForContinuity` | lecture par identités | test pg | BEHAVIOR PROVEN | C3 non implémenté |

## Tests

PostgreSQL : 5 tests C2B passés. Non-régression : finalisation, droits, feed, dossier, qualify, C22, C24, 25 tests passés. TypeScript : 16 diagnostics historiques, aucun nouveau. `git diff --check` propre avant commit.

## Réserves

- Pertinence cognitive LIVE : NOT RUN — DEFERRED TO RECETTE.
- Analyse d'une réalisation métier réelle, y compris incomplète : même réserve.
- Révocation réelle chez le fournisseur : non rejouée.
- DEV servi non actualisé, motif ci-dessus. RECETTE PID non touché.
- Figma non reconsulté. F2 différée à C4.
- CI non exécutée.

## Identité

Commit `13fe295374112d1e3b94a66e1f952fdb69806e9e`.
https://github.com/mcleland147/sfia-workspace/commit/13fe295374112d1e3b94a66e1f952fdb69806e9e
https://github.com/mcleland147/sfia-workspace/tree/13fe295374112d1e3b94a66e1f952fdb69806e9e
https://github.com/mcleland147/sfia-workspace/compare/49b5c2f552b77294d8d9fb9ae636eaf9dacccf1d...13fe295374112d1e3b94a66e1f952fdb69806e9e

DEV servi : http://127.0.0.1:3100, SHA `49b5c2f5`, build `OsQ1Dz1KfrUEm-ooBj8t6`. Non redémarré.
RECETTE : http://127.0.0.1:3200, non modifié. STABLE NOT AVAILABLE.

## Créations intégrales


## Fichier créé — `projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts`

```
/**
 * One realization analysis for the qualified dossier.
 * Studio keeps the facts. Nora's reply is an opinion, attached only to the
 * snapshot that was actually read. A Markdown marker never proves a live run.
 */
import { and, eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import { realizationQualifications } from "@/db/schema";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { StudioError } from "@/lib/http-errors";
import {
  listRealizationEvidence,
  readAuthorizedContract,
  readHeldProduction,
  readRealizationHandoffReport,
  readSdkOriginalReport,
  readStudioQualification,
  type D8EvidenceScope,
} from "./d8-evidence-read";

export const REALIZATION_ANALYSIS_PREFIX = "REALIZATION_ANALYSIS:";

export const REALIZATION_ANALYSIS_TOOL_INSTRUCTION = [
  "OUTILS DE LECTURE, bornés à cette tentative :",
  "- read_authorized_contract",
  "- read_sdk_original_report",
  "- read_realization_handoff_report",
  "- read_held_production pour une production déjà détenue",
  "- read_studio_qualification",
  "- list_realization_evidence ne consulte pas le contenu",
  "Une pièce listée, une métadonnée de capture ou un fichier non ouvert n'est pas une source consultée.",
  "Ne modifie ni le verdict Studio, ni Git, ni le contrat, ni la trajectoire.",
].join("\n");

export type RealizationOpinion = "favorable" | "reserved" | "unfavorable" | "indeterminate";

export type RealizationGap = {
  title: string;
  nature: "anomaly" | "contradiction" | "reserve" | "insufficient_proof" | "risk";
  criterion: string | null;
  finding: string;
  refs: string[];
  impact: string;
  severity: "blocking" | "significant" | "minor" | null;
  recommendation: string;
  status: string;
};

export type RealizationAnalysis = {
  version: 1;
  snapshotRef: string;
  qualificationId: string;
  attemptId: string;
  contractFingerprint: string;
  opinion: RealizationOpinion;
  objective: string;
  summary: string;
  works: string[];
  appreciation: string;
  criteriaLimits: string[];
  gaps: RealizationGap[];
  impacts: string[];
  recommendations: string[];
  consultedRefs: string[];
  accessLimits: string[];
  provenance: "NORA_COGNITIVE" | "NORA_SUBSTITUTE" | "STUDIO_SYNTHESIS" | "UNAVAILABLE" | "INCOMPLETE";
  mode: "cognitive" | "substitute" | "studio_synthesis" | "unavailable" | "incomplete";
};

export type SourceJournalLike = {
  ref: string;
  coverage: string;
  notes?: string | null;
};

const OPINIONS = new Set<RealizationOpinion>([
  "favorable",
  "reserved",
  "unfavorable",
  "indeterminate",
]);

const NATURES = new Set<RealizationGap["nature"]>([
  "anomaly",
  "contradiction",
  "reserve",
  "insufficient_proof",
  "risk",
]);

function consulted(entry: SourceJournalLike): boolean {
  if (entry.coverage !== "CONSULTED" && entry.coverage !== "PARTIAL" && entry.coverage !== "VERIFIED") {
    return false;
  }
  const notes = entry.notes ?? "";
  if (/not consulted|metadata|métadonnée/i.test(notes)) return false;
  return true;
}

function refEstablished(ref: string, journal: SourceJournalLike[]): SourceJournalLike | null {
  const needle = ref.trim();
  if (!needle) return null;
  return (
    journal.find(
      (entry) =>
        consulted(entry) &&
        (entry.ref === needle || entry.ref.endsWith(`:${needle}`) || entry.ref.includes(needle)),
    ) ?? null
  );
}

function asStringList(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

export function interpretRealizationReply(input: {
  replyText: string;
  journal: SourceJournalLike[];
  snapshotRef: string;
  qualificationId: string;
  attemptId: string;
  contractFingerprint: string;
  provenance: "NORA_COGNITIVE" | "NORA_SUBSTITUTE";
}): { status: "sourced" | "incomplete" | "invalid"; analysis: RealizationAnalysis | null; reason: string } {
  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(input.replyText) as Record<string, unknown>;
  } catch {
    return { status: "invalid", analysis: null, reason: "REPLY_NOT_STRUCTURED" };
  }
  if (parsed.conformityProven === true || parsed.adopted === true || parsed.morrisAcceptance === true) {
    return {
      status: "incomplete",
      analysis: incomplete(input, ["COGNITIVE_CLAIM_NOT_AUTHORITY"]),
      reason: "COGNITIVE_CLAIM_NOT_AUTHORITY",
    };
  }
  const opinion = parsed.opinion;
  if (typeof opinion !== "string" || !OPINIONS.has(opinion as RealizationOpinion)) {
    return { status: "invalid", analysis: null, reason: "OPINION_INVALID" };
  }
  const consultedRefs = asStringList(parsed.consultedRefs);
  const missing = consultedRefs.filter((ref) => !refEstablished(ref, input.journal));
  const gaps = normalizeGaps(parsed.gaps);
  const gapRefs = gaps.flatMap((gap) => gap.refs);
  const missingGapRefs = gapRefs.filter((ref) => !refEstablished(ref, input.journal));
  const accessLimits = asStringList(parsed.accessLimits);
  if (input.journal.some((entry) => entry.coverage === "PARTIAL" && consulted(entry))) {
    accessLimits.push("PARTIAL_CONSULTATION");
  }
  const claimedSnapshot = typeof parsed.snapshotRef === "string" ? parsed.snapshotRef : "";
  if (claimedSnapshot && claimedSnapshot !== input.snapshotRef) {
    return {
      status: "incomplete",
      analysis: incomplete(input, ["STALE_SNAPSHOT_IN_REPLY"]),
      reason: "STALE_SNAPSHOT_IN_REPLY",
    };
  }
  const analysis: RealizationAnalysis = {
    version: 1,
    snapshotRef: input.snapshotRef,
    qualificationId: input.qualificationId,
    attemptId: input.attemptId,
    contractFingerprint: input.contractFingerprint,
    opinion: opinion as RealizationOpinion,
    objective: typeof parsed.objective === "string" ? parsed.objective : "",
    summary: typeof parsed.summary === "string" ? parsed.summary : "",
    works: asStringList(parsed.works),
    appreciation: typeof parsed.appreciation === "string" ? parsed.appreciation : "",
    criteriaLimits: asStringList(parsed.criteriaLimits),
    gaps,
    impacts: asStringList(parsed.impacts),
    recommendations: asStringList(parsed.recommendations),
    consultedRefs,
    accessLimits,
    provenance: input.provenance,
    mode: input.provenance === "NORA_COGNITIVE" ? "cognitive" : "substitute",
  };
  if (missing.length > 0 || missingGapRefs.length > 0) {
    analysis.provenance = "INCOMPLETE";
    analysis.mode = "incomplete";
    analysis.accessLimits = [
      ...analysis.accessLimits,
      `UNESTABLISHED_REFS:${[...missing, ...missingGapRefs].join(",")}`,
    ];
    return { status: "incomplete", analysis, reason: "UNESTABLISHED_REFS" };
  }
  if (!analysis.summary.trim() || !analysis.objective.trim()) {
    return { status: "invalid", analysis: null, reason: "ANALYSIS_FIELDS_MISSING" };
  }
  return { status: "sourced", analysis, reason: "SOURCED" };
}

function incomplete(
  input: {
    snapshotRef: string;
    qualificationId: string;
    attemptId: string;
    contractFingerprint: string;
  },
  limits: string[],
): RealizationAnalysis {
  return {
    version: 1,
    snapshotRef: input.snapshotRef,
    qualificationId: input.qualificationId,
    attemptId: input.attemptId,
    contractFingerprint: input.contractFingerprint,
    opinion: "indeterminate",
    objective: "",
    summary: "",
    works: [],
    appreciation: "",
    criteriaLimits: [],
    gaps: [],
    impacts: [],
    recommendations: [],
    consultedRefs: [],
    accessLimits: limits,
    provenance: "INCOMPLETE",
    mode: "incomplete",
  };
}

function normalizeGaps(value: unknown): RealizationGap[] {
  if (!Array.isArray(value)) return [];
  const gaps: RealizationGap[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const gap = item as Record<string, unknown>;
    const title = typeof gap.title === "string" ? gap.title.trim() : "";
    const finding = typeof gap.finding === "string" ? gap.finding.trim() : "";
    if (!title || !finding) continue;
    const nature = typeof gap.nature === "string" && NATURES.has(gap.nature as RealizationGap["nature"])
      ? (gap.nature as RealizationGap["nature"])
      : "reserve";
    gaps.push({
      title,
      nature,
      criterion: typeof gap.criterion === "string" ? gap.criterion : null,
      finding,
      refs: asStringList(gap.refs),
      impact: typeof gap.impact === "string" ? gap.impact : "",
      severity:
        gap.severity === "blocking" || gap.severity === "significant" || gap.severity === "minor"
          ? gap.severity
          : null,
      recommendation: typeof gap.recommendation === "string" ? gap.recommendation : "",
      status: typeof gap.status === "string" ? gap.status : "ouvert",
    });
  }
  return gaps;
}

export function renderRealizationAnalysis(analysis: RealizationAnalysis): string {
  const opinion = {
    favorable: "Favorable",
    reserved: "Réservé",
    unfavorable: "Défavorable",
    indeterminate: "Indéterminé",
  }[analysis.opinion];
  const provenance = {
    NORA_COGNITIVE: "Avis consultatif Nora",
    NORA_SUBSTITUTE: "Analyse de substitution",
    STUDIO_SYNTHESIS: "Synthèse Studio",
    UNAVAILABLE: "Analyse indisponible",
    INCOMPLETE: "Analyse incomplète",
  }[analysis.provenance];
  const lines = [
    provenance,
    `Avis : ${opinion}`,
    "",
    "Objectif",
    analysis.objective || "Non établi",
    "",
    "Résultat",
    analysis.summary || "Non établi",
    "",
    "Travaux",
    ...(analysis.works.length ? analysis.works.map((item) => `- ${item}`) : ["- Non établi"]),
    "",
    "Appréciation",
    analysis.appreciation || "Non établie",
    "",
    "Écarts",
    ...(analysis.gaps.length
      ? analysis.gaps.map(
          (gap) =>
            `- ${gap.title} (${gap.nature}) : ${gap.finding} Impact : ${gap.impact || "non établi"}. Suite : ${gap.recommendation || "aucune recommandation établie"}.`,
        )
      : ["- Aucun écart identifié dans cette analyse"]),
    "",
    "Impacts",
    ...(analysis.impacts.length ? analysis.impacts.map((item) => `- ${item}`) : ["- Non établi"]),
    "",
    "Suite proposée",
    ...(analysis.recommendations.length
      ? analysis.recommendations.map((item) => `- ${item}`)
      : ["- Aucune suite proposée"]),
    "",
    "Sources consultées",
    ...(analysis.consultedRefs.length
      ? analysis.consultedRefs.map((item) => `- ${item}`)
      : ["- Aucune source consultée"]),
  ];
  if (analysis.accessLimits.length) {
    lines.push("", "Limites d'accès", ...analysis.accessLimits.map((item) => `- ${item}`));
  }
  return lines.join("\n");
}

export function analysisStorageLine(analysis: RealizationAnalysis): string {
  return `${REALIZATION_ANALYSIS_PREFIX}${JSON.stringify(analysis)}`;
}

export function parseRealizationAnalysis(limitsJson: string | null | undefined): RealizationAnalysis | null {
  try {
    const limits = JSON.parse(limitsJson || "[]") as unknown;
    if (!Array.isArray(limits)) return null;
    const line = [...limits]
      .reverse()
      .find((item) => typeof item === "string" && item.startsWith(REALIZATION_ANALYSIS_PREFIX));
    if (typeof line !== "string") return null;
    const parsed = JSON.parse(line.slice(REALIZATION_ANALYSIS_PREFIX.length)) as RealizationAnalysis;
    if (parsed.version !== 1 || !parsed.snapshotRef || !parsed.attemptId) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function snapshotFromLimits(limits: string[]): string {
  const found = limits.find((item) => item.startsWith("STUDIO_SNAPSHOT:"));
  return found ? found.slice("STUDIO_SNAPSHOT:".length) : "";
}

export async function conductRealizationAnalysis(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
  snapshotRef: string;
  qualificationId: string;
  contractFingerprint: string;
  replyText?: string | null;
  provenance?: "NORA_COGNITIVE" | "NORA_SUBSTITUTE";
}) {
  const journal = createToolSourceJournal();
  const scope: D8EvidenceScope = {
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptId: input.attemptId,
    budget: { remainingCalls: 16, remainingChars: 200_000 },
    sourceJournal: journal,
  };
  const listed = await listRealizationEvidence(scope);
  const contract = await readAuthorizedContract(scope);
  const sdk = await readSdkOriginalReport(scope);
  const handoff = await readRealizationHandoffReport(scope);
  const qualification = await readStudioQualification(scope);
  const productions = [];
  for (const piece of listed.pieces ?? []) {
    const item = piece as { kind?: string; path?: string };
    if (item.kind === "GIT_PRODUCTION" && item.path) {
      productions.push(await readHeldProduction(scope, item.path));
    }
  }
  const readings = { contract, sdk, handoff, qualification, productions, journal: journal.entries.slice() };
  if (!input.replyText?.trim()) {
    return { status: "unavailable" as const, analysis: null, readings };
  }
  const interpreted = interpretRealizationReply({
    replyText: input.replyText,
    journal: journal.entries,
    snapshotRef: input.snapshotRef,
    qualificationId: input.qualificationId,
    attemptId: input.attemptId,
    contractFingerprint: input.contractFingerprint,
    provenance: input.provenance ?? "NORA_SUBSTITUTE",
  });
  return { ...interpreted, readings };
}

export async function attachValidatedRealizationAnalysis(input: {
  qualificationId: string;
  observedUpdatedAt: string;
  snapshotRef: string;
  analysis: RealizationAnalysis;
}) {
  if (input.analysis.snapshotRef !== input.snapshotRef) {
    throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
  }
  if (input.analysis.provenance === "UNAVAILABLE" || input.analysis.provenance === "STUDIO_SYNTHESIS") {
    // A synthesis or an absence must not erase a Nora opinion already attached.
  }
  return db.transaction(async (tx) => {
    await tx.execute(
      sql`select id from realization_qualifications where id = ${input.qualificationId} for update`,
    );
    const locked = (
      await tx
        .select()
        .from(realizationQualifications)
        .where(eq(realizationQualifications.id, input.qualificationId))
        .limit(1)
    )[0];
    if (!locked) throw new StudioError("NOT_FOUND", "Qualification introuvable");
    if (locked.updatedAt.toISOString() !== input.observedUpdatedAt) {
      throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
    }
    const limits = (() => {
      try {
        const parsed = JSON.parse(locked.limitsJson || "[]") as unknown;
        return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
      } catch {
        return [];
      }
    })();
    const recorded = snapshotFromLimits(limits);
    if (!recorded || recorded !== input.snapshotRef) {
      throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
    }
    const current = parseRealizationAnalysis(locked.limitsJson);
    if (
      current &&
      (current.provenance === "NORA_COGNITIVE" || current.provenance === "NORA_SUBSTITUTE") &&
      (input.analysis.provenance === "STUDIO_SYNTHESIS" || input.analysis.provenance === "UNAVAILABLE")
    ) {
      return { attached: false, reason: "NORA_OPINION_PRESERVED" };
    }
    const nextLimits = limits.filter((item) => !item.startsWith(REALIZATION_ANALYSIS_PREFIX));
    nextLimits.push(analysisStorageLine(input.analysis));
    const now = new Date();
    const markdown =
      input.analysis.provenance === "UNAVAILABLE" ? null : renderRealizationAnalysis(input.analysis);
    await tx
      .update(realizationQualifications)
      .set({
        noraAnalysisMarkdown: markdown,
        noraAnalysisAt: markdown ? now : null,
        limitsJson: JSON.stringify(nextLimits),
        updatedAt: now,
      })
      .where(
        and(
          eq(realizationQualifications.id, locked.id),
          eq(realizationQualifications.updatedAt, locked.updatedAt),
        ),
      );
    return { attached: true, reason: "ATTACHED", updatedAt: now.toISOString() };
  });
}

/** C3 reads this record. It does not start another analysis. */
export async function loadRealizationAnalysisForContinuity(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}) {
  const row = (
    await db
      .select()
      .from(realizationQualifications)
      .where(
        and(
          eq(realizationQualifications.attemptId, input.attemptId),
          eq(realizationQualifications.projectId, input.projectId),
          eq(realizationQualifications.pilotId, input.pilotId),
        ),
      )
      .limit(1)
  )[0];
  if (!row) return null;
  const analysis = parseRealizationAnalysis(row.limitsJson);
  const limits = (() => {
    try {
      const parsed = JSON.parse(row.limitsJson || "[]") as unknown;
      return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
    } catch {
      return [];
    }
  })();
  const snapshotRef = snapshotFromLimits(limits);
  return {
    qualificationId: row.id,
    attemptId: row.attemptId,
    snapshotRef,
    verdict: row.verdict,
    analysis:
      analysis && analysis.snapshotRef === snapshotRef && analysis.attemptId === row.attemptId
        ? analysis
        : null,
    historical: analysis && analysis.snapshotRef !== snapshotRef,
  };
}
```


## Fichier créé — `projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts`

```
/**
 * C2B discriminants: hidden observations, a consulted new proof,
 * the shared analysis owner, and the C3 read.
 */
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

vi.mock("@/domains/identity/session", () => ({
  requireStudioSession: vi.fn(),
}));

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  effectAttempts,
  integrationAuthorizations,
  pilots,
  projectGitLinks,
  projects,
  realizationHandoffs,
  realizationInterventions,
  realizationQualifications,
  technicalContracts,
} from "@/db/schema";
import { GET as getAttempt } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/route";
import { GET as listAttempts } from "@/app/api/projects/[projectId]/realization/attempts/route";
import { POST } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route";
import { requireStudioSession } from "@/domains/identity/session";
import { readAttemptWorkspaceFile } from "@/domains/proofs/d8-evidence-read";
import { storeEvidenceCapture } from "@/domains/proofs/evidence-captures";
import {
  attachValidatedRealizationAnalysis,
  conductRealizationAnalysis,
  loadRealizationAnalysisForContinuity,
  type RealizationAnalysis,
} from "@/domains/proofs/realization-analysis";
import { StudioError } from "@/lib/http-errors";
import { newId } from "@/lib/ids";
import { mkdtempSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";

const hasDb = Boolean(process.env.DATABASE_URL);
const criterion = "le module exporte function processWidget";
const secret = "SECRET_OBSERVATION_PHRASE";

describe.skipIf(!hasDb)("C2B realization analysis", () => {
  const pilotId = newId("pilot");
  const projectId = newId("proj");
  const interventionId = newId("riv");
  const contractId = newId("tctr");
  const attemptId = newId("efx");
  const bareAttemptId = newId("efx");
  const handoffId = newId("rhf");
  const qualId = newId("rqual");
  const authorizationId = newId("auth");
  const repositoryId = newId("repo");
  const linkId = newId("link");
  const now = new Date();

  const insufficient = {
    retained: true,
    criterionEvidence: {
      [criterion]: { refs: ["src/widget.ts"], verified: false },
    },
    gitFacts: [],
    gitFactsVerified: true,
    gitRequired: false,
    sourceContradiction: false,
    manifest: {
      filesCreated: ["src/widget.ts"],
      testsDeclared: ["unit"],
      testsCaptured: ["unit"],
      gaps: [],
    },
  };

  beforeAll(async () => {
    process.env.SFIA_EVIDENCE_ROOT = mkdtempSync(join(tmpdir(), "sfia-c2b-evidence-"));
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
    await db.insert(pilots).values({
      id: pilotId,
      githubUserId: `dev-c2b-${pilotId.slice(-6)}`,
      displayName: "Pilote",
    });
    await db.insert(projects).values({ id: projectId, ownerPilotId: pilotId, name: "C2B" });
    await db.insert(realizationInterventions).values({
      id: interventionId,
      projectId,
      ownerPilotId: pilotId,
      title: "C2B",
      objective: "analyser une réalisation",
    });
    await db.insert(technicalContracts).values({
      id: contractId,
      projectId,
      pilotId,
      interventionId,
      contractKey: "c2b",
      version: 1,
      fingerprint: "fp-c2b",
      status: "READY",
      title: "Rendre le traitement explicite",
      instructionText: "Exposer processWidget",
      acceptanceJson: JSON.stringify({ criteria: [criterion], expectedProofs: ["fichier"] }),
      exclusionsJson: JSON.stringify(["pas de publication"]),
      createdAt: now,
      updatedAt: now,
    });
    await db.insert(integrationAuthorizations).values({
      id: authorizationId,
      pilotId,
      provider: "github",
      status: "REVOKED",
    });
    await db.insert(authorizedRepositories).values({
      id: repositoryId,
      pilotId,
      authorizationId,
      owner: "example",
      name: "detached",
      fullName: "example/detached",
      status: "REMOVED",
    });
    await db.insert(projectGitLinks).values({
      id: linkId,
      projectId,
      pilotId,
      repositoryId,
      status: "DETACHED",
    });
    await db.insert(effectAttempts).values({
      id: attemptId,
      pilotId,
      projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: `c2b-${attemptId}`,
      fingerprint: "fp-c2b",
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        contractId,
        contractVersion: 1,
        contractFingerprint: "fp-c2b",
        effectProviderMode: "SCRIPTED",
        gitScope: { repositoryFullName: "local-bare/scripted-restitution", required: false },
        workspaceCwd: "",
      }),
      resultJson: JSON.stringify({
        terminalStatus: "finished",
        sdkOriginalReport: {
          originalText: "Rapport SDK : le traitement est déclaré, le test unitaire est annoncé PASS.",
        },
        tripleRestitution: {
          sdk: { availability: "available" },
          handoff: { repository: "local-bare/scripted-restitution" },
          productions: { repository: "local-bare/scripted-restitution" },
          productionRefs: [
            {
              path: "src/widget.ts",
              commitSha: "abc123",
              availability: "available",
              content: "export function processWidget() { return 1 }\n",
            },
          ],
        },
        studioQualificationObservations: { ...insufficient, note: secret },
      }),
      createdAt: now,
      updatedAt: now,
    });
    await db.insert(effectAttempts).values({
      id: bareAttemptId,
      pilotId,
      projectId,
      kind: "CURSOR_EXECUTION",
      status: "COMPLETED",
      correlationKey: `c2b-bare-${bareAttemptId}`,
      fingerprint: "fp-bare",
      planJson: JSON.stringify({
        kind: "CURSOR_EXECUTION",
        contractId,
        effectProviderMode: "LIVE",
        gitScope: { repositoryFullName: "example/detached", required: false },
        workspaceCwd: "/tmp/not-used",
      }),
      resultJson: JSON.stringify({ studioQualificationObservations: { retained: true, secret } }),
      createdAt: now,
      updatedAt: now,
    });
    await db.insert(realizationHandoffs).values({
      id: handoffId,
      attemptId,
      projectId,
      pilotId,
      contractId,
      contractVersion: 1,
      contractFingerprint: "fp-c2b",
      status: "RECEIVED",
      reportMarkdown: "Compte rendu : le traitement a été ajouté. Le test est annoncé PASS.",
      manifestJson: JSON.stringify({ filesCreated: ["src/widget.ts"] }),
      integrityHash: "hash-c2b",
      createdAt: now,
      updatedAt: now,
    });
    await db.insert(realizationQualifications).values({
      id: qualId,
      attemptId,
      handoffId,
      projectId,
      pilotId,
      status: "RECORDED",
      rubricsJson: "[]",
      verdict: "PARTIAL",
      limitsJson: JSON.stringify(["STUDIO_SNAPSHOT:snapshot-initial"]),
      historyJson: "[]",
      createdAt: now,
      updatedAt: now,
    });
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId,
      sessionId: "c2b",
      authMode: "dev",
    } as never);
  });

  afterAll(async () => {
    await db.delete(realizationQualifications).where(eq(realizationQualifications.projectId, projectId));
    await db.delete(realizationHandoffs).where(eq(realizationHandoffs.projectId, projectId));
    await db.delete(effectAttempts).where(eq(effectAttempts.projectId, projectId));
    await db.delete(technicalContracts).where(eq(technicalContracts.projectId, projectId));
    await db.delete(realizationInterventions).where(eq(realizationInterventions.projectId, projectId));
    await db.delete(projectGitLinks).where(eq(projectGitLinks.projectId, projectId));
    await db.delete(authorizedRepositories).where(eq(authorizedRepositories.id, repositoryId));
    await db.delete(integrationAuthorizations).where(eq(integrationAuthorizations.id, authorizationId));
    await db.delete(projects).where(eq(projects.id, projectId));
    await db.delete(pilots).where(eq(pilots.id, pilotId));
  });

  it("does not return internal observations from the attempt APIs", async () => {
    const one = await getAttempt(new Request("http://127.0.0.1/attempt"), {
      params: Promise.resolve({ projectId, attemptId }),
    });
    const many = await listAttempts(new Request("http://127.0.0.1/attempts"), {
      params: Promise.resolve({ projectId }),
    });
    const oneBody = JSON.stringify(await one.json());
    const manyBody = JSON.stringify(await many.json());
    expect(oneBody).not.toContain("studioQualificationObservations");
    expect(oneBody).not.toContain(secret);
    expect(manyBody).not.toContain("studioQualificationObservations");
    expect(manyBody).not.toContain(secret);
  });

  it("still checks repository authority when no handoff exists", async () => {
    const read = await readAttemptWorkspaceFile(
      {
        pilotId,
        projectId,
        attemptId: bareAttemptId,
        budget: { remainingCalls: 4, remainingChars: 4000 },
      },
      "src/widget.ts",
    );
    expect(read.coverage).toBe("DENIED");
    expect("reason" in read ? read.reason : null).toBe("ACCESS_NOT_CURRENT");
  });

  it("does not improve a qualification from a capture that was not read", async () => {
    const png = Buffer.from(
      "89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c63000100000500010d0a2db40000000049454e44ae426082",
      "hex",
    );
    const capture = storeEvidenceCapture({
      attemptId,
      projectId,
      pilotId,
      bytes: png,
      label: "ecran",
      source: "MANUAL",
      environment: "TEST",
    });
    const response = await POST(
      new Request("http://127.0.0.1/qualification", {
        method: "POST",
        body: JSON.stringify({
          requalify: true,
          reason: "capture seulement référencée",
          requalifyMode: "new_proof",
          newProofRef: capture.id,
        }),
      }),
      { params: Promise.resolve({ projectId, attemptId }) },
    );
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.verdict).not.toBe("CONFORMING");
    expect(body.limits.join("\n")).toContain("NEW_PROOF_NOT_CONSULTED");
    expect(body.cursorRedispatch).toBe(false);
  });

  it("integrates a consulted production into the qualification snapshot", async () => {
    const response = await POST(
      new Request("http://127.0.0.1/qualification", {
        method: "POST",
        body: JSON.stringify({
          requalify: true,
          reason: "production détenue et lue",
          requalifyMode: "new_proof",
          newProofRef: "src/widget.ts",
        }),
      }),
      { params: Promise.resolve({ projectId, attemptId }) },
    );
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.verdict).toBe("CONFORMING");
    expect(body.limits.join("\n")).toContain("NEW_PROOF_INTEGRATED");
    const stored = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(stored.resultJson) as {
      studioQualificationObservations?: { criterionEvidence?: Record<string, { verified?: boolean; refs?: string[] }> };
    };
    expect(live.studioQualificationObservations?.criterionEvidence?.[criterion]?.verified).toBe(true);
    expect(live.studioQualificationObservations?.criterionEvidence?.[criterion]?.refs).toContain("src/widget.ts");
    const qualification = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, qualId)).limit(1)
    )[0]!;
    expect(qualification.noraAnalysisMarkdown).toBeNull();
    expect(qualification.historyJson).toContain("PARTIAL");
  });

  it("consults the three restitutions and refuses an unestablished reference", async () => {
    const qualification = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, qualId)).limit(1)
    )[0]!;
    const snapshot = (JSON.parse(qualification.limitsJson) as string[])
      .find((item) => item.startsWith("STUDIO_SNAPSHOT:"))!
      .slice("STUDIO_SNAPSHOT:".length);
    const probed = await conductRealizationAnalysis({
      pilotId,
      projectId,
      attemptId,
      snapshotRef: snapshot,
      qualificationId: qualId,
      contractFingerprint: "fp-c2b",
    });
    const consulted = probed.readings.journal.filter((entry) => entry.coverage === "CONSULTED").map((entry) => entry.ref);
    expect(consulted.some((ref) => ref.includes("read_authorized_contract"))).toBe(true);
    expect(consulted.some((ref) => ref.includes("read_sdk_original_report"))).toBe(true);
    expect(consulted.some((ref) => ref.includes("read_realization_handoff_report"))).toBe(true);
    expect(consulted.some((ref) => ref.includes("read_held_production"))).toBe(true);
    expect(probed.readings.sdk.content).toContain("annoncé PASS");
    expect(probed.readings.handoff.content).toContain("annoncé PASS");
    expect(probed.readings.contract.content).toContain("processWidget");
    const reply = {
      opinion: "reserved",
      objective: "Rendre le traitement explicite",
      summary: "Le traitement est présent, mais le test n'est qu'annoncé.",
      works: ["Ajout du traitement"],
      appreciation: "L'attendu est partiellement démontré.",
      gaps: [
        {
          title: "Test seulement annoncé",
          nature: "insufficient_proof",
          criterion,
          finding: "Le rapport annonce PASS sans trace consultée.",
          refs: consulted.filter((ref) => ref.includes("read_sdk_original_report")),
          impact: "La conformité du test reste non démontrée.",
          severity: "significant",
          recommendation: "Conserver une trace du test avant de conclure.",
          status: "ouvert",
        },
      ],
      impacts: ["La suite dépend d'une preuve de test."],
      recommendations: ["Demander la trace du test."],
      consultedRefs: consulted,
    };
    const accepted = await conductRealizationAnalysis({
      pilotId,
      projectId,
      attemptId,
      snapshotRef: snapshot,
      qualificationId: qualId,
      contractFingerprint: "fp-c2b",
      replyText: JSON.stringify(reply),
      provenance: "NORA_SUBSTITUTE",
    });
    expect(accepted.status).toBe("sourced");
    expect(accepted.analysis?.opinion).toBe("reserved");
    const invented = await conductRealizationAnalysis({
      pilotId,
      projectId,
      attemptId,
      snapshotRef: snapshot,
      qualificationId: qualId,
      contractFingerprint: "fp-c2b",
      replyText: JSON.stringify({ ...reply, consultedRefs: [...consulted, "src/invented.ts"] }),
      provenance: "NORA_SUBSTITUTE",
    });
    expect(invented.status).toBe("incomplete");
    expect(invented.analysis?.provenance).toBe("INCOMPLETE");
    const analysis = accepted.analysis as RealizationAnalysis;
    const attached = await attachValidatedRealizationAnalysis({
      qualificationId: qualId,
      observedUpdatedAt: qualification.updatedAt.toISOString(),
      snapshotRef: snapshot,
      analysis,
    });
    expect(attached.attached).toBe(true);
    const kept = await attachValidatedRealizationAnalysis({
      qualificationId: qualId,
      observedUpdatedAt: attached.updatedAt!,
      snapshotRef: snapshot,
      analysis: { ...analysis, provenance: "STUDIO_SYNTHESIS", mode: "studio_synthesis" },
    });
    expect(kept.attached).toBe(false);
    await expect(
      attachValidatedRealizationAnalysis({
        qualificationId: qualId,
        observedUpdatedAt: attached.updatedAt!,
        snapshotRef: "snapshot-obsolete",
        analysis: { ...analysis, snapshotRef: "snapshot-obsolete" },
      }),
    ).rejects.toBeInstanceOf(StudioError);
    const continuity = await loadRealizationAnalysisForContinuity({ pilotId, projectId, attemptId });
    expect(continuity?.qualificationId).toBe(qualId);
    expect(continuity?.snapshotRef).toBe(snapshot);
    expect(continuity?.analysis?.consultedRefs).toEqual(consulted);
    expect(continuity?.analysis?.attemptId).toBe(attemptId);
  });
});
```


## Fichier créé — `projects/sfia-studio-next/web/tests/unit/realization-analysis-bilan.test.ts`

```
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { RealizationBilan, type RealizationAnalysisView } from "@/components/figma/RealizationBilan";
import { interpretRealizationReply } from "@/domains/proofs/realization-analysis";

const analysis: RealizationAnalysisView = {
  opinion: "unfavorable",
  provenance: "NORA_SUBSTITUTE",
  objective: "Rendre le traitement explicite",
  summary: "Le traitement est là, le test n'est qu'annoncé.",
  works: ["Ajout du traitement"],
  appreciation: "L'attendu n'est pas démontré.",
  gaps: [
    {
      title: "Test seulement annoncé",
      nature: "insufficient_proof",
      criterion: "le test est exécuté",
      finding: "PASS est déclaré sans trace.",
      refs: ["d8:read_sdk_original_report:attempt"],
      impact: "On ne peut pas conclure que le test a eu lieu.",
      severity: "significant",
      recommendation: "Produire la trace du test.",
      status: "ouvert",
    },
  ],
  impacts: ["La réception reste ouverte."],
  recommendations: ["Compléter la trace."],
  consultedRefs: ["d8:read_sdk_original_report:attempt"],
  accessLimits: [],
};

describe("realization analysis restitution", () => {
  it("rejects a claim that would turn an opinion into conformity", () => {
    const result = interpretRealizationReply({
      replyText: JSON.stringify({
        opinion: "favorable",
        objective: "objectif",
        summary: "résumé",
        consultedRefs: [],
        conformityProven: true,
      }),
      journal: [],
      snapshotRef: "snap",
      qualificationId: "qual",
      attemptId: "attempt",
      contractFingerprint: "fp",
      provenance: "NORA_SUBSTITUTE",
    });
    expect(result.status).toBe("incomplete");
    expect(result.reason).toBe("COGNITIVE_CLAIM_NOT_AUTHORITY");
  });

  it("renders the four tabs from the same analysis without another call", () => {
    const tabs = ["synthese", "livrables", "git", "ecarts"] as const;
    for (const tab of tabs) {
      const html = renderToStaticMarkup(
        createElement(RealizationBilan, {
          attemptId: "efx_test",
          verdict: "PARTIAL",
          rubrics: [],
          limits: [],
          analysis,
          dossier: {
            attemptId: "efx_test",
            filesCreatedState: "unknown",
            testsDeclaredState: "unknown",
            facts: [
              {
                reference: "src/widget.ts",
                operation: "created",
                source: "git",
                observation: "declared",
                proofLevel: "held",
                limit: null,
              },
            ],
            restitutions: {
              sdk: { availability: "available" },
              handoff: { availability: "available", commitSha: "abc" },
              productions: { availability: "available", bounded: true },
            },
          },
          activeTab: tab,
          onTabChange: () => undefined,
        }),
      );
      expect(html).toContain(`data-tab="${tab}"`);
      expect(html).not.toContain("fetch(");
    }
    const synthese = renderToStaticMarkup(
      createElement(RealizationBilan, {
        attemptId: "efx_test",
        verdict: "PARTIAL",
        rubrics: [],
        limits: [],
        analysis,
        activeTab: "synthese",
        onTabChange: () => undefined,
      }),
    );
    expect(synthese).toContain("Défavorable");
    expect(synthese).toContain("Rendre le traitement explicite");
    const missing = renderToStaticMarkup(
      createElement(RealizationBilan, {
        attemptId: "efx_test",
        verdict: "Qualification en attente",
        rubrics: [],
        limits: [],
        analysis: null,
        dossier: { attemptId: "efx_test", testsDeclaredState: "unknown" },
        activeTab: "synthese",
        onTabChange: () => undefined,
      }),
    );
    expect(missing).toContain("Analyse absente");
    expect(missing).not.toContain("0");
  });
});
```

## Diff utile des fichiers modifiés

```
diff --git a/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md b/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
index 39931c86..1be06b66 100644
--- a/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
+++ b/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
@@ -214,4 +214,12 @@ Manifeste détaillé : [`ml5-recette-cutover-manifest-20261127.md`](./ml5-recett
 3. **Attention :** schéma 027 non retiré automatiquement ; ne pas réimporter une base uniquement pour annuler l’activation config.
[blank-context]
 Preuves cutover : `…/web/.sfia-evidence/recette-cutover-20261127/` (gitignored).
-Preuves activation : `…-recette-build-e8e6e06961fa/…/web/.sfia-evidence/recette-op-activation-20261127/` (gitignored).
\ No newline at end of file
+Preuves activation : `…-recette-build-e8e6e06961fa/…/web/.sfia-evidence/recette-op-activation-20261127/` (gitignored).
+
+## 11. Preuves différées après l'analyse Nora — 1er décembre 2026
+
+| Scénario | Résultat attendu | Preuve obtenue | Motif | Impact C3 | Responsable | Cible | Clôture |
+|---|---|---|---|---|---|---|---|
+| Pertinence d'un avis Nora sur une réalisation réelle | L'avis explique l'attendu, le réalisé et les écarts utiles au Pilote | Substitution déterministe seulement | Pas de consommation LIVE dans ce cycle | C3 peut lire l'avis persisté, pas juger sa pertinence réelle | Morris | RECETTE | GO distinct |
+| Réalisation incomplète réelle | L'avis reste réservé ou indéterminé sans inventer les pièces | Non exécuté | Même motif | La reprise reste possible | Morris | RECETTE | GO distinct |
+| Révocation réelle chez le fournisseur | Le contenu cesse d'être lisible | Détachement local seulement | Le fournisseur n'est pas appelé | Aucun | Morris | RECETTE | GO distinct |
\ No newline at end of file
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 0f10471b..1405771a 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-12-01-ML5-L3-C2B-NORA-ANALYSIS
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — analyse cognitive Nora et restitution métier
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `49b5c2f552b77294d8d9fb9ae636eaf9dacccf1d`
+- **commit**: `feat(next): analyze realization evidence with Nora`. Le SHA résultant est consigné dans le handoff.
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: observations internes retirées de la consultation, preuve nouvelle intégrée seulement si elle est lue, outils de lecture du contrat, du rapport SDK, du handoff et des productions, avis structuré rattaché au snapshot, quatre onglets alimentés par le même dossier.
+- **reserves**: pertinence cognitive LIVE, analyse d'une réalisation métier réelle, révocation réelle chez le fournisseur, finition graphique. CI non exécutée. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-L3-C2A-FINALIZATION
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index d857b3b0..89bff777 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,4 +1,8 @@
[blank-context]
+## Analyse de réalisation — C2B, 1er décembre 2026
+
+Nora lit le contrat de la tentative, le rapport SDK original, le handoff et les productions déjà détenues, par les outils du conducteur existant. Une liste ou une métadonnée de capture n'est pas une consultation. L'avis structuré n'est attaché que s'il cite des lectures réellement journalisées et le snapshot courant. Une synthèse Studio ne remplace pas un avis Nora et ne l'efface pas. Les observations internes de qualification ne sortent plus dans les API de tentative. Une preuve nouvelle n'améliore la qualification que si son contenu a été lu et répond au critère. Les quatre onglets affichent ce dossier et cet avis, sans nouvel appel à Nora.
+
 ## Qualification Studio — C2A, 1er décembre 2026
[blank-context]
 Morris a scindé le cycle 2 : C2A consolide et qualifie côté Studio, C2B portera l'analyse Nora. Le parcours qui suit une collecte terminale et la qualification explicite utilisent les observations retenues au moment de la collecte, y compris les preuves par critère et les faits Git. Un dépôt détaché, révoqué ou déclaré sans rattachement ne laisse plus lire son contenu. Une preuve locale reste lisible lorsque le mandat scripté et le dépôt déclaré coïncident. Une requalification archive l'avis et le snapshot précédents, retire l'avis de la qualification courante, et refuse une écriture si les observations ont changé. Le verdict Studio ne dépend pas d'un appel Nora.
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 08f57375..41e05e4e 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -766,3 +766,16 @@ Morris a accepté, pour la qualification bornée de Chantiers360, que le compte
 | Parcours de suivi corrigé | DETERMINISTIC PROVEN plus navigateur terminal | en-tête unique, registre synthétique, trois consultations | Revue visuelle Morris ouverte |
[blank-context]
 | Transposition mesurée du suivi | DETERMINISTIC PROVEN plus comparaison navigateur | une projection, chronologie après reprise, trois écrans confrontés | Revue visuelle Morris ouverte |
+
+## 21. Analyse Nora de la réalisation — 1er décembre 2026
+
+Les 99 exigences ne sont pas requalifiées. Cette section trace seulement le raccordement de l'analyse.
+
+| Point | Statut | Propriétaire | Preuve | Limite |
+|---|---|---|---|---|
+| Observations internes | BEHAVIOR PROVEN | `presentLiveForConsultation` | GET tentative et liste sans le snapshot interne | Les propriétaires serveur le conservent |
+| Preuve nouvelle | BEHAVIOR PROVEN | `integrateConsultedProof` | une production lue complète le critère ; une capture non lue ne l'améliore pas | Pas de nouvelle campagne Git |
+| Lecture des trois restitutions | BEHAVIOR PROVEN en substitution | outils D8 du conducteur existant | contrat, rapport SDK, handoff et production journalisés | Pas une pertinence Nora LIVE |
+| Avis et snapshot | BEHAVIOR PROVEN | `attachValidatedRealizationAnalysis` | référence inventée refusée, snapshot obsolète refusé, synthèse non substituée à l'avis | La variabilité du modèle reste en RECETTE |
+| Quatre onglets | BEHAVIOR PROVEN | `RealizationBilan` | même dossier, aucun appel au changement d'onglet | Finition graphique en C4 |
+| Continuité C3 | BEHAVIOR PROVEN pour la lecture | `loadRealizationAnalysisForContinuity` | identités et sources retrouvées | C3 n'est pas implémenté |
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
index 375105d6..88a2a44f 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
@@ -22,12 +22,23 @@ import { listEvidenceCapturesForAttempt } from "@/domains/proofs/evidence-captur
 import { assessRealizationDossier } from "@/domains/execution/realization-dossier";
 import {
   commitStudioRequalification,
+  integrateConsultedProof,
+  loadAttemptLiveRaw,
+  loadRetainedObservations,
   observationFingerprint,
   presentStoredQualification,
   qualifyFromStudioFeed,
   resolveStudioRestitutionAccess,
   studioFeedFromSources,
 } from "@/domains/proofs/studio-qualification";
+import {
+  analysisStorageLine,
+  interpretRealizationReply,
+  parseRealizationAnalysis,
+  REALIZATION_ANALYSIS_TOOL_INSTRUCTION,
+  renderRealizationAnalysis,
+  snapshotFromLimits,
+} from "@/domains/proofs/realization-analysis";
 import { requireStudioSession } from "@/domains/identity/session";
 import { newId } from "@/lib/ids";
 import { studioErrorResponse, StudioError } from "@/lib/http-errors";
@@ -197,9 +208,18 @@ export async function GET(
         verdict: row.verdict,
         rubrics: presented.rubrics,
         noraAnalysisMarkdown: presented.noraAnalysisMarkdown,
-        noraAnalysisKind: classifyAttachedNoraPayload(
-          contentAllowed ? row.noraAnalysisMarkdown : null,
-        ),
+        noraAnalysisKind: contentAllowed
+          ? parseRealizationAnalysis(row.limitsJson)?.provenance === "NORA_COGNITIVE"
+            ? "NORA_COGNITIVE"
+            : parseRealizationAnalysis(row.limitsJson)?.provenance === "NORA_SUBSTITUTE"
+              ? "NORA_SUBSTITUTE"
+              : parseRealizationAnalysis(row.limitsJson)?.provenance === "STUDIO_SYNTHESIS"
+                ? "DETERMINISTIC_SYNTHESIS"
+                : parseRealizationAnalysis(row.limitsJson)?.provenance === "INCOMPLETE"
+                  ? "UNAVAILABLE"
+                  : classifyAttachedNoraPayload(row.noraAnalysisMarkdown)
+          : "UNAVAILABLE",
+        analysis: contentAllowed ? parseRealizationAnalysis(row.limitsJson) : null,
         noraAnalysisAt: contentAllowed ? row.noraAnalysisAt?.toISOString() ?? null : null,
         limits: presented.limits,
         history: presented.history,
@@ -318,9 +338,16 @@ export async function POST(
[blank-context]
     const now = new Date();
[blank-context]
+    const retainedObservations = await loadRetainedObservations(
+      attemptId,
+      session.pilotId,
+      projectId,
+    );
+    let observationsForEvaluation = retainedObservations;
+
     /** CP-03 — build qualification from currently observed dossier (handoff + captures). */
     function evaluateQualificationOnly() {
-      const observations = attempt.live.studioQualificationObservations ?? null;
+      const observations = observationsForEvaluation;
       return qualifyFromStudioFeed(
         studioFeedFromSources({
           contractFingerprint: attempt.fingerprint,
@@ -364,12 +391,10 @@ export async function POST(
             studioFacts,
           }),
           "",
-          "OUTILS D8 OBLIGATOIRES pour cette analyse:",
-          "- list_realization_evidence",
-          "- read_realization_handoff_report (rapport intégral, pas un extrait fourni)",
-          "- read_attempt_workspace_file pour tout fichier témoin cité (chemin relatif)",
-          "Distingue explicitement: pièce CONSULTÉE vs métadonnée vs déclaration Cursor vs inaccessible.",
-          "N'affirme jamais avoir lu un fichier sans l'avoir ouvert via outil.",
+          REALIZATION_ANALYSIS_TOOL_INSTRUCTION,
+          "Répondre par un objet JSON : objective, summary, works, appreciation, opinion, gaps, impacts, recommendations, consultedRefs, accessLimits.",
+          "opinion = favorable | reserved | unfavorable | indeterminate.",
+          "Ne pas recopier le verdict Studio comme avis. Ne pas déclarer un test vérifié s'il est seulement annoncé.",
         ].join("\n");
         try {
           const reply = preparationId
@@ -425,17 +450,25 @@ export async function POST(
               limits: [...limits, `NORA_SUBSTITUTE_${reply.mode}`, "NORA_LIVE_NOT_RUN"],
             };
           }
-          const prefixed = raw.includes("ANALYSE COGNITIVE NORA (D3)")
-            ? raw
-            : `[ANALYSE COGNITIVE NORA (D3)]\n\n${raw}`;
           const liveOk =
             reply.mode === "openai-agents-sdk-live" &&
             reply.status === "COMPLETE" &&
             raw.length > 0;
           const toolsUsed = reply.toolCallsObserved ?? 0;
           if (liveOk) {
+            const interpreted = interpretRealizationReply({
+              replyText: raw,
+              journal: reply.observedToolSources ?? [],
+              snapshotRef: snapshotFromLimits(q.limits),
+              qualificationId: existing?.id ?? "pending",
+              attemptId,
+              contractFingerprint: attempt.fingerprint,
+              provenance: "NORA_COGNITIVE",
+            });
             limits.push(
-              "NORA_COGNITIVE — run D3 post-tentative",
+              interpreted.status === "sourced"
+                ? "NORA_COGNITIVE — run D3 post-tentative"
+                : "ANALYSIS_NOT_SOURCED",
               `NORA_MODE_${reply.mode}`,
               reply.modelApplied
                 ? `NORA_MODEL_${reply.modelApplied}`
@@ -445,11 +478,15 @@ export async function POST(
                 ? "NORA_D8_TOOLS_OBSERVED"
                 : "NORA_D8_TOOLS_NOT_OBSERVED — consultation originale non prouvée par toolCalls",
             );
-            return {
-              finalMarkdown: prefixed,
-              noraKind: "NORA_COGNITIVE",
-              limits,
-            };
+            if (interpreted.analysis && interpreted.status === "sourced") {
+              limits.push(analysisStorageLine(interpreted.analysis));
+              return {
+                finalMarkdown: renderRealizationAnalysis(interpreted.analysis),
+                noraKind: "NORA_COGNITIVE" as const,
+                limits,
+              };
+            }
+            limits.push("FALLBACK_DETERMINISTIC_SYNTHESIS");
           }
           limits.push(
             `NORA_COGNITIVE_UNAVAILABLE — mode=${reply.mode} status=${reply.status}`,
@@ -520,15 +557,39 @@ export async function POST(
         mode: requalifyMode,
         priorHandoffId: existing.handoffId,
       });
-      if (!proofCheck.ok) {
+      const rawLive = await loadAttemptLiveRaw(attemptId, session.pilotId, projectId);
+      const held = (rawLive?.tripleRestitution?.productionRefs ?? []).find(
+        (ref) => ref.path === newProofRef,
+      );
+      if (!proofCheck.ok && !(held && held.path === newProofRef)) {
         throw new StudioError(
           "INVALID_REQUEST",
           `requalify preuve non vérifiée: ${proofCheck.reason}`,
           { exposeMessage: true },
         );
       }
+      const proofKind = proofCheck.ok ? proofCheck.candidate.kind : "held_production";
+      const proofRef = proofCheck.ok ? proofCheck.candidate.ref : newProofRef;
+      let proofLimit: string | null = null;
+      if (requalifyMode === "new_proof") {
+        const consultedText =
+          proofKind === "capture" || !access.contentAuthorized
+            ? null
+            : typeof held?.content === "string" && held.content.trim()
+              ? held.content
+              : null;
+        const integrated = integrateConsultedProof({
+          observations: retainedObservations,
+          criteria: acceptanceCriteria,
+          proofRef,
+          consultedText,
+        });
+        observationsForEvaluation = integrated.observations;
+        proofLimit = integrated.limit;
+      }
       const evaluated = evaluateQualificationOnly();
       const q = evaluated.qualification;
+      if (proofLimit) q.limits.push(proofLimit);
       const snapshotRef = evaluated.snapshotRef;
       const txResult = await commitStudioRequalification({
         qualificationId: existing.id,
@@ -536,11 +597,12 @@ export async function POST(
         expectedUpdatedAt: body.expectedUpdatedAt,
         inputFingerprint: observationFingerprint({
           handoffIntegrityHash: handoff?.integrityHash ?? null,
-          observations: attempt.live.studioQualificationObservations ?? null,
+          observations: retainedObservations,
         }),
+        nextObservations: requalifyMode === "new_proof" ? observationsForEvaluation : null,
         reason,
-        proofKind: proofCheck.candidate.kind,
-        proofRef: proofCheck.candidate.ref,
+        proofKind,
+        proofRef,
         result: q,
         handoffId: handoff?.id ?? null,
         handoffIntegrityHash: handoff?.integrityHash ?? null,
@@ -559,8 +621,8 @@ export async function POST(
               ...attached.limits,
               `REQUALIFIED_AT:${now.toISOString()}`,
               `PREVIOUS_VERDICT:${txResult.previousVerdict}`,
-              `PROOF_VERIFIED:${proofCheck.candidate.kind}`,
-              `NEW_PROOF_REF:${proofCheck.candidate.ref}`,
+              `PROOF_VERIFIED:${proofKind}`,
+              `NEW_PROOF_REF:${proofRef}`,
               `SNAPSHOT:${now.toISOString()}`,
             ]),
             updatedAt: new Date(),
@@ -599,7 +661,7 @@ export async function POST(
         conformityProven: q.conformityProven,
         morrisAcceptance: q.morrisAcceptance,
         adopted: q.adopted,
-        proofVerified: proofCheck.candidate,
+        proofVerified: { ...proofCheck.candidate, kind: proofKind, ref: proofRef },
         cursorRedispatch: false,
       });
     }
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 151c9410..374e97ea 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -32,6 +32,7 @@ import {
 } from "./realization-presentation";
 import {
   RealizationBilan,
+  type RealizationAnalysisView,
   type BilanDossierStructured,
   type BilanTab,
 } from "./RealizationBilan";
@@ -272,6 +273,7 @@ export function CursorRealizationSurface(props: {
     limits: string[];
     noraAnalysisMarkdown?: string | null;
     noraAnalysisKind?: string | null;
+    analysis?: RealizationAnalysisView | null;
     dossier?: BilanDossierStructured | null;
   } | null>(null);
   const [bilanTab, setBilanTab] = useState<BilanTab>("synthese");
@@ -669,6 +671,7 @@ export function CursorRealizationSurface(props: {
           limits: string[];
           noraAnalysisMarkdown?: string | null;
           noraAnalysisKind?: string | null;
+          analysis?: RealizationAnalysisView | null;
           updatedAt?: string | null;
           dossier?: BilanDossierStructured | null;
         };
@@ -733,6 +736,7 @@ export function CursorRealizationSurface(props: {
           limits: j.qualification.limits,
           noraAnalysisMarkdown: j.qualification.noraAnalysisMarkdown,
           noraAnalysisKind: j.qualification.noraAnalysisKind,
+          analysis: j.qualification.analysis ?? null,
           dossier: j.qualification.dossier ?? null,
         });
         setPendingRequalify({
@@ -751,6 +755,7 @@ export function CursorRealizationSurface(props: {
         limits: j.qualification!.limits,
         noraAnalysisMarkdown: j.qualification!.noraAnalysisMarkdown,
         noraAnalysisKind: j.qualification!.noraAnalysisKind,
+        analysis: j.qualification!.analysis ?? null,
         dossier: j.qualification!.dossier ?? null,
       });
       props.onPilotConsulted?.({
@@ -2055,6 +2060,7 @@ export function CursorRealizationSurface(props: {
                 limits={bilan.limits}
                 noraAnalysisMarkdown={bilan.noraAnalysisMarkdown}
                 noraAnalysisKind={bilan.noraAnalysisKind}
+                analysis={bilan.analysis}
                 dossier={bilan.dossier}
                 activeTab={bilanTab}
                 onTabChange={setBilanTab}
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
index d5ed12fd..1b5af065 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
@@ -7,6 +7,7 @@
  */
[blank-context]
 import type { D8Rubric } from "@/domains/proofs/cursor-qualify";
+import type { DossierFact } from "@/domains/execution/realization-dossier";
[blank-context]
 /** Figma page 12 tabs — exact labels. */
 export const BILAN_TAB_LABELS = {
@@ -44,6 +45,7 @@ export type BilanDossierStructured = {
     handoff?: { availability?: string; commitSha?: string | null };
     productions?: { availability?: string; bounded?: boolean };
   };
+  facts?: DossierFact[];
   terminalStatus?: string | null;
   pipelineStatus?: string | null;
   workSha?: string | null;
@@ -105,6 +107,37 @@ function rubricText(
   return t;
 }
[blank-context]
+export type RealizationAnalysisView = {
+  opinion: "favorable" | "reserved" | "unfavorable" | "indeterminate";
+  provenance: "NORA_COGNITIVE" | "NORA_SUBSTITUTE" | "STUDIO_SYNTHESIS" | "UNAVAILABLE" | "INCOMPLETE";
+  objective: string;
+  summary: string;
+  works: string[];
+  appreciation: string;
+  gaps: Array<{
+    title: string;
+    nature: string;
+    criterion: string | null;
+    finding: string;
+    refs: string[];
+    impact: string;
+    severity: string | null;
+    recommendation: string;
+    status: string;
+  }>;
+  impacts: string[];
+  recommendations: string[];
+  consultedRefs: string[];
+  accessLimits: string[];
+};
+
+const OPINION_LABEL = {
+  favorable: "Favorable",
+  reserved: "Réservé",
+  unfavorable: "Défavorable",
+  indeterminate: "Indéterminé",
+} as const;
+
 export function RealizationBilan(props: {
   attemptId: string;
   verdict: string;
@@ -112,6 +145,7 @@ export function RealizationBilan(props: {
   limits: string[];
   noraAnalysisMarkdown?: string | null;
   noraAnalysisKind?: string | null;
+  analysis?: RealizationAnalysisView | null;
   dossier?: BilanDossierStructured | null;
   activeTab: BilanTab;
   onTabChange: (tab: BilanTab) => void;
@@ -139,20 +173,28 @@ export function RealizationBilan(props: {
         : props.verdict === "Qualification en attente"
       ? "Qualification en attente"
       : props.verdict || "UNKNOWN";
-  const noraLabel =
-    props.noraAnalysisKind === "NORA_COGNITIVE"
-      ? "Réservé · consultatif"
-      : props.noraAnalysisKind === "DETERMINISTIC_SYNTHESIS"
-        ? "Synthèse déterministe (≠ Nora LIVE)"
-        : props.noraAnalysisKind === "NORA_SUBSTITUTE"
-        ? "Substitution, pas un avis LIVE"
-      : d?.noraAnalysis === "not_produced"
-        ? "Non produite"
-        : "Analyse absente";
+  const analysis = props.analysis;
+  const noraLabel = analysis
+    ? analysis.provenance === "STUDIO_SYNTHESIS"
+      ? "Synthèse Studio"
+      : analysis.provenance === "INCOMPLETE"
+        ? "Analyse incomplète"
+        : analysis.provenance === "UNAVAILABLE"
+          ? "Non produite"
+          : `${OPINION_LABEL[analysis.opinion]}${analysis.provenance === "NORA_SUBSTITUTE" ? " · substitution" : " · consultatif"}`
+    : props.noraAnalysisKind === "DETERMINISTIC_SYNTHESIS"
+      ? "Synthèse Studio"
+      : props.noraAnalysisKind === "NORA_SUBSTITUTE"
+        ? "Substitution"
+        : d?.noraAnalysis === "not_produced"
+          ? "Non produite"
+          : "Analyse absente";
[blank-context]
   const noraBody =
-    (props.noraAnalysisMarkdown ?? "").trim() ||
-    "Analyse consultative Nora absente — ne constitue pas une preuve.";
+    analysis?.summary?.trim() ||
+    (props.noraAnalysisKind === "DETERMINISTIC_SYNTHESIS"
+      ? "Synthèse Studio — ce n'est pas un avis Nora."
+      : "Analyse consultative Nora absente — ne constitue pas une preuve.");
[blank-context]
   return (
     <div
@@ -229,8 +271,10 @@ export function RealizationBilan(props: {
               testId="bilan-rubric-prevu"
               rubrique="PRÉVU ET RÉALISÉ"
               facts={[
-                rubricText(byKey, "prevu", "Attendu : non renseigné"),
-                rubricText(byKey, "realise", "Réalisé déclaré : MISSING"),
+                analysis?.objective || rubricText(byKey, "prevu", "Attendu : non renseigné"),
+                analysis?.works.length
+                  ? analysis.works.join(" · ")
+                  : rubricText(byKey, "realise", "Réalisé déclaré : information non établie"),
                 `Créés ${listOrMissing(d?.filesCreated, "non établi", d?.filesCreatedState)} · Modifiés ${listOrMissing(d?.filesModified, "non établi", d?.filesModifiedState)}`,
                 `Portée : ${d?.contractId ?? "contrat UNKNOWN"}`,
               ]}
@@ -266,8 +310,8 @@ export function RealizationBilan(props: {
               facts={[
                 rubricText(byKey, "resume", "Résumé : MISSING"),
                 `Handoff : ${d?.handoffId ?? "MISSING"} (${d?.handoffStatus ?? "MISSING"})`,
-                `Intégrité : ${d?.integrityHash ?? "MISSING"}`,
-                `Terminal / pipeline : ${d?.terminalStatus ?? "UNKNOWN"} / ${d?.pipelineStatus ?? "UNKNOWN"}`,
+                `Intégrité : ${d?.integrityHash ?? "information non établie"}`,
+                analysis?.appreciation || "Appréciation : non établie",
               ]}
             />
           </div>
@@ -297,10 +341,9 @@ export function RealizationBilan(props: {
               testId="bilan-rubric-impact"
               rubrique="IMPACT SUR LE PROJET"
               facts={[
-                rubricText(byKey, "impact", "Impact : non établi"),
-                ...(props.limits.slice(0, 3).length
-                  ? props.limits.slice(0, 3)
-                  : ["Limites : aucune déclarée"]),
+                ...(analysis?.impacts.length
+                  ? analysis.impacts
+                  : [rubricText(byKey, "impact", "Impact : non établi")]),
               ]}
             />
             <ProofCard
@@ -308,11 +351,15 @@ export function RealizationBilan(props: {
               rubrique="VERDICT D8 ET SUITE"
               facts={[
                 rubricText(byKey, "verdict", `Verdict : ${props.verdict || "UNKNOWN"}`),
-                rubricText(
-                  byKey,
-                  "recommandations",
-                  "Suite : complément de preuves ou nouveau mandat D6",
-                ),
+                ...(analysis?.recommendations.length
+                  ? analysis.recommendations
+                  : [
+                      rubricText(
+                        byKey,
+                        "recommandations",
+                        "Suite : non établie",
+                      ),
+                    ]),
               ]}
             />
           </div>
@@ -330,38 +377,68 @@ export function RealizationBilan(props: {
                 <span>Accès</span>
                 <span>Qualification</span>
               </div>
-              {(d?.filesCreated ?? []).map((p) => (
-                <div key={`c-${p}`} className="fig-bilan-table-row">
-                  <span title={p}>{p}</span>
-                  <span>créé</span>
-                  <span>local</span>
-                  <span>déclaré</span>
-                </div>
-              ))}
-              {(d?.filesModified ?? []).map((p) => (
-                <div key={`m-${p}`} className="fig-bilan-table-row">
-                  <span title={p}>{p}</span>
-                  <span>modifié</span>
-                  <span>local</span>
-                  <span>déclaré</span>
-                </div>
-              ))}
-              {(d?.filesConsulted ?? []).map((f) => (
-                <div key={`k-${f.path}`} className="fig-bilan-table-row">
-                  <span title={f.path}>{f.path}</span>
-                  <span>consulté</span>
-                  <span>lecture</span>
-                  <span>{f.sha256 ? "hashé" : "observé"}</span>
+              {(d?.facts ?? []).map((fact) => (
+                <div key={`fact-${fact.reference}-${fact.operation}`} className="fig-bilan-table-row">
+                  <span title={fact.reference}>{fact.reference}</span>
+                  <span>
+                    {fact.operation === "created"
+                      ? "créé"
+                      : fact.operation === "modified"
+                        ? "modifié"
+                        : fact.operation === "deleted"
+                          ? "supprimé"
+                          : fact.operation === "moved"
+                            ? "déplacé"
+                            : "référencé"}
+                  </span>
+                  <span>{fact.observation === "unknown" ? "non établi" : fact.observation === "declared" ? "déclaré" : "observé"}</span>
+                  <span>
+                    {fact.proofLevel === "verified"
+                      ? "vérifié"
+                      : fact.proofLevel === "held"
+                        ? "détenu"
+                        : "déclaré"}
+                    {fact.limit ? ` · ${fact.limit}` : ""}
+                  </span>
                 </div>
               ))}
-              {!d?.filesCreated?.length &&
+              {!d?.facts?.length ? (
+                <>
+                  {(d?.filesCreated ?? []).map((p) => (
+                    <div key={`c-${p}`} className="fig-bilan-table-row">
+                      <span title={p}>{p}</span>
+                      <span>créé</span>
+                      <span>local</span>
+                      <span>déclaré</span>
+                    </div>
+                  ))}
+                  {(d?.filesModified ?? []).map((p) => (
+                    <div key={`m-${p}`} className="fig-bilan-table-row">
+                      <span title={p}>{p}</span>
+                      <span>modifié</span>
+                      <span>local</span>
+                      <span>déclaré</span>
+                    </div>
+                  ))}
+                  {(d?.filesConsulted ?? []).map((f) => (
+                    <div key={`k-${f.path}`} className="fig-bilan-table-row">
+                      <span title={f.path}>{f.path}</span>
+                      <span>consulté</span>
+                      <span>lecture</span>
+                      <span>{f.sha256 ? "hashé" : "observé"}</span>
+                    </div>
+                  ))}
+                </>
+              ) : null}
+              {!d?.facts?.length &&
+              !d?.filesCreated?.length &&
               !d?.filesModified?.length &&
               !d?.filesConsulted?.length ? (
                 <div className="fig-bilan-table-row is-empty">
                   <span>Aucun fichier inventorié</span>
                   <span>—</span>
                   <span>—</span>
-                  <span>MISSING</span>
+                  <span>information non établie</span>
                 </div>
               ) : null}
             </div>
@@ -410,21 +487,29 @@ export function RealizationBilan(props: {
         <div data-testid="bilan-structured" data-tab="git">
           <div className="fig-proof-grid" data-testid="bilan-structured-git">
             <ProofCard
-              rubrique="GIT / CONTINUITÉ"
+              rubrique="RAPPORT SDK ORIGINAL"
               facts={[
-                `Branche : ${d?.git?.branch ?? "N/A"}`,
-                `Base : ${d?.git?.baseRef ?? "N/A"}`,
-                `Work SHA (tip) : ${d?.git?.tipSha ?? "N/A"}`,
-                `Remote SHA vérifié : ${d?.git?.remoteSha ?? "non constaté"}`,
+                `Disponibilité : ${d?.restitutions?.sdk?.availability ?? "information non établie"}`,
+                `Empreinte : ${d?.restitutions?.sdk?.fingerprint ?? "non établie"}`,
+                `SHA de travail : ${d?.workSha ?? d?.git?.tipSha ?? "non établi"}`,
               ]}
             />
             <ProofCard
-              rubrique="HANDOFF PAR TENTATIVE"
+              rubrique="REVIEW HANDOFF MÉTIER"
               facts={[
-                `handoffId : ${d?.handoffId ?? "MISSING"}`,
-                `Statut : ${d?.handoffStatus ?? "MISSING"}`,
-                `Intégrité : ${d?.integrityHash ?? "MISSING"}`,
-                `attemptId : ${props.attemptId}`,
+                `Référence : ${d?.handoffId ?? "pièce indisponible"}`,
+                `Statut : ${d?.handoffStatus ?? "information non établie"}`,
+                `SHA : ${d?.handoffSha ?? d?.restitutions?.handoff?.commitSha ?? "non établi"}`,
+                `Intégrité : ${d?.integrityHash ?? "non établie"}`,
+              ]}
+            />
+            <ProofCard
+              rubrique="PRODUCTIONS GIT"
+              facts={[
+                `Disponibilité : ${d?.restitutions?.productions?.availability ?? "information non établie"}`,
+                `Comparaison : ${d?.restitutions?.productions?.bounded ? "bornée" : "non établie"}`,
+                `Branche / base : ${d?.git?.branch ?? "non établie"} / ${d?.git?.baseRef ?? "non établie"}`,
+                `SHA distant : ${d?.git?.remoteSha ?? "non constaté"}`,
               ]}
             />
             <ProofCard
@@ -452,19 +537,38 @@ export function RealizationBilan(props: {
       {props.activeTab === "ecarts" ? (
         <div data-testid="bilan-structured" data-tab="ecarts">
           <div className="fig-proof-grid" data-testid="bilan-structured-ecarts">
-            {(d?.contradictions ?? []).map((item, i) => (
+            {(analysis?.gaps ?? []).map((gap, i) => (
               <ProofCard
-                key={`contradiction-${i}`}
-                rubrique="CONTRADICTION"
+                key={`analysis-gap-${i}`}
+                testId={i === 0 ? "bilan-rubric-ecarts" : undefined}
+                rubrique={gap.title}
                 facts={[
-                  "Attendu : déclaration et observation concordantes",
-                  `Constaté : ${item}`,
-                  "Impact : conformité non conclue",
-                  "Suite : confronter les deux sources, sans choisir l'une en silence",
+                  `Nature : ${gap.nature}`,
+                  gap.criterion ? `Attendu : ${gap.criterion}` : "Attendu : non rattaché à un critère",
+                  `Constat : ${gap.finding}`,
+                  `Impact : ${gap.impact || "non établi"}`,
+                  gap.severity ? `Gravité : ${gap.severity}` : "Gravité : non établie",
+                  `Preuve : ${gap.refs.join(", ") || "non établie"}`,
+                  `Suite : ${gap.recommendation || "aucune recommandation établie"}`,
+                  `Statut : ${gap.status}`,
                 ]}
               />
             ))}
-            {(d?.gaps && d.gaps.length > 0
+            {!analysis?.gaps.length
+              ? (d?.contradictions ?? []).map((item, i) => (
+                  <ProofCard
+                    key={`contradiction-${i}`}
+                    rubrique="CONTRADICTION"
+                    facts={[
+                      "Attendu : déclaration et observation concordantes",
+                      `Constaté : ${item}`,
+                      "Impact : conformité non conclue",
+                      "Suite : confronter les deux sources, sans choisir l'une en silence",
+                    ]}
+                  />
+                ))
+              : null}
+            {!analysis?.gaps.length ? (d?.gaps && d.gaps.length > 0
               ? d.gaps
               : d?.contradictions?.length
                 ? []
@@ -480,10 +584,10 @@ export function RealizationBilan(props: {
                   `Attendu : conformité au contrat`,
                   `Constaté : ${g}`,
                   `Impact : ${rubricText(byKey, "impact", "non établi")}`,
-                  `Suite : ${rubricText(byKey, "recommandations", "compléter preuves ou nouveau mandat")}`,
+                  `Suite : ${rubricText(byKey, "recommandations", "compléter les preuves manquantes de cet écart")}`,
                 ]}
               />
-            ))}
+            )) : null}
           </div>
           <section className="fig-bilan-nora-band">
             <p className="fig-bilan-nora-kicker">
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 78f91dc4..120ad334 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -2728,8 +2728,9 @@ async function presentLiveForConsultation(
   const guardedReport = !reportDenied && live.reportMarkdown
     ? restrictIncomingContent(live.reportMarkdown, SDK_REPORT_MAX_BYTES)
     : null;
+  const { studioQualificationObservations: _internalObservations, ...consultable } = live;
   const base = {
-    ...live,
+    ...consultable,
     reportMarkdown:
       guardedReport && !guardedReport.restricted && !guardedReport.tooLarge ? guardedReport.text : null,
     sdkOriginalReport: live.sdkOriginalReport
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
index fccf671b..90fac89a 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
@@ -33,6 +33,13 @@ import {
   studioFeedFromSources,
   type StudioRetainedObservations,
 } from "@/domains/proofs/studio-qualification";
+import {
+  analysisStorageLine,
+  interpretRealizationReply,
+  REALIZATION_ANALYSIS_TOOL_INSTRUCTION,
+  renderRealizationAnalysis,
+  snapshotFromLimits,
+} from "@/domains/proofs/realization-analysis";
 import { assessRealizationDossier } from "./realization-dossier";
 import { mergeAttemptProjection } from "./attempt-observation";
 import { readConfinedWorkspaceFile } from "@/domains/proofs/d8-path-confine";
@@ -1429,8 +1436,8 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
               userText: [
                 prompt,
                 "",
-                "OUTILS D8 OBLIGATOIRES: list_realization_evidence, read_realization_handoff_report, read_attempt_workspace_file.",
-                "Ne te fonde pas uniquement sur un extrait. Distingue CONSULTÉ / métadonnée / déclaration.",
+                REALIZATION_ANALYSIS_TOOL_INSTRUCTION,
+                "Répondre par un objet JSON structuré. Une pièce seulement listée n'est pas une source consultée.",
               ].join("\n"),
               contextSnippets: [
                 `attemptId=${row.id}`,
@@ -1460,14 +1467,26 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
             reply.status === "COMPLETE" &&
             raw.length > 0;
           if (liveOk) {
-            noraMarkdown = raw.includes("ANALYSE COGNITIVE NORA (D3)")
-              ? raw
-              : `[ANALYSE COGNITIVE NORA (D3)]\n\n${raw}`;
-            limits.push(
-              "NORA_COGNITIVE_AUTONOMOUS_CONDUCTOR",
-              `NORA_WORK:${reply.conductor?.workId ?? "unknown"}`,
-              `NORA_TOOLS:${reply.toolCallsObserved ?? 0}`,
-            );
+            const interpreted = interpretRealizationReply({
+              replyText: raw,
+              journal: reply.observedToolSources ?? [],
+              snapshotRef: snapshotFromLimits(q.limits),
+              qualificationId: qualificationId ?? "",
+              attemptId: row.id,
+              contractFingerprint: plan.contractFingerprint,
+              provenance: "NORA_COGNITIVE",
+            });
+            if (interpreted.status === "sourced" && interpreted.analysis) {
+              noraMarkdown = renderRealizationAnalysis(interpreted.analysis);
+              limits.push(
+                "NORA_COGNITIVE_AUTONOMOUS_CONDUCTOR",
+                analysisStorageLine(interpreted.analysis),
+                `NORA_WORK:${reply.conductor?.workId ?? "unknown"}`,
+                `NORA_TOOLS:${reply.toolCallsObserved ?? 0}`,
+              );
+            } else {
+              limits.push("ANALYSIS_NOT_SOURCED", "FALLBACK_DETERMINISTIC_SYNTHESIS");
+            }
           } else {
             limits.push(
               `NORA_COGNITIVE_UNAVAILABLE_${reply.mode}`,
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
index 88667969..ce26ff4b 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
@@ -7,8 +7,8 @@
 import { createHash } from "node:crypto";
 import { and, eq } from "drizzle-orm";
 import { db } from "@/db/client";
-import { effectAttempts } from "@/db/schema";
-import type { CursorExecutionPlan } from "@/domains/execution/types";
+import { effectAttempts, realizationQualifications, technicalContracts } from "@/db/schema";
+import type { CursorExecutionPlan, CursorLiveProjection } from "@/domains/execution/types";
 import type { ToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { recordToolSource } from "@/domains/conversation/tool-source-journal";
 import {
@@ -20,7 +20,11 @@ import {
   readConfinedWorkspaceFile,
   type ConfineDenyReason,
 } from "./d8-path-confine";
-import { resolveStudioRestitutionAccess } from "./studio-qualification";
+import {
+  localProvenanceEstablished,
+  resolveStudioRestitutionAccess,
+  studioRepositoryGate,
+} from "./studio-qualification";
[blank-context]
 const MAX_TEXT_CHARS = 24_000;
[blank-context]
@@ -185,6 +189,7 @@ export async function listRealizationEvidence(scope: D8EvidenceScope) {
       coverage: plan?.workspaceCwd ? ("FOUND" as const) : ("NOT_FOUND" as const),
       note: "Lecture fichier uniquement via read_attempt_workspace_file + chemin relatif",
     },
+    ...identifiedRestitutions(attempt.resultJson),
   ];
   const out = {
     coverage: "OPENED" as const,
@@ -370,6 +375,34 @@ export async function readAttemptWorkspaceFile(
     charge(scope, out);
     return out;
   }
+  if (access.reason === "MISSING") {
+    const repository = plan.gitScope?.repositoryFullName?.trim() || null;
+    const gate = await studioRepositoryGate({
+      pilotId: scope.pilotId,
+      projectId: scope.projectId,
+      repositoryFullName: repository,
+    });
+    const local = localProvenanceEstablished({
+      effectProviderMode: plan.effectProviderMode,
+      repository,
+      mandatedRepository: repository,
+    });
+    if (gate === "not_current" || (gate !== "authorized" && !local)) {
+      const out = {
+        coverage: "DENIED" as const,
+        reason: gate === "not_current" ? "ACCESS_NOT_CURRENT" : "ORIGIN_UNDETERMINED",
+        content: null,
+      };
+      journalD8(scope, {
+        tool: "read_attempt_workspace_file",
+        ref: relativePath || "(empty)",
+        coverage: "DENIED",
+        notes: "repository authority required even without a handoff",
+      });
+      charge(scope, out);
+      return out;
+    }
+  }
   if (!plan.workspaceCwd?.trim()) {
     const out = {
       coverage: "DENIED" as const,
@@ -555,3 +588,421 @@ export async function readEvidenceCaptureMeta(
   charge(scope, out);
   return out;
 }
+
+function identifiedRestitutions(resultJson: string | null): Array<Record<string, unknown>> {
+  let live: CursorLiveProjection = {};
+  try {
+    live = JSON.parse(resultJson || "{}") as CursorLiveProjection;
+  } catch {
+    live = {};
+  }
+  const pieces: Array<Record<string, unknown>> = [
+    {
+      kind: "SDK_ORIGINAL_REPORT",
+      coverage: live.sdkOriginalReport?.originalText ? "FOUND" : "NOT_FOUND",
+      byteLength: live.sdkOriginalReport?.originalText?.length ?? 0,
+      note: "Identifié — le contenu n'est pas consulté par cette liste",
+    },
+    {
+      kind: "AUTHORIZED_CONTRACT",
+      coverage: "FOUND",
+      note: "Le contrat est celui de la tentative — identifiant non choisi par le modèle",
+    },
+  ];
+  for (const ref of live.tripleRestitution?.productionRefs ?? []) {
+    pieces.push({
+      kind: "GIT_PRODUCTION",
+      path: ref.path,
+      commitSha: ref.commitSha,
+      coverage: "FOUND",
+      contentHeld: typeof ref.content === "string" && ref.content.trim().length > 0,
+      note: "Identifié — le contenu n'est pas consulté par cette liste",
+    });
+  }
+  return pieces;
+}
+
+function parseAttemptLive(resultJson: string | null): CursorLiveProjection {
+  try {
+    return JSON.parse(resultJson || "{}") as CursorLiveProjection;
+  } catch {
+    return {};
+  }
+}
+
+/** Original SDK report of this attempt. The model cannot name another report. */
+export async function readSdkOriginalReport(scope: D8EvidenceScope) {
+  if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
+    journalD8(scope, {
+      tool: "read_sdk_original_report",
+      ref: scope.attemptId,
+      coverage: "DENIED",
+      notes: "budget exhausted",
+    });
+    return { coverage: "DENIED" as const, reason: "D8_TOOL_BUDGET_EXHAUSTED", content: null };
+  }
+  scope.budget.remainingCalls -= 1;
+  const attempt = await loadAttempt(scope);
+  if (!attempt) {
+    const out = { coverage: "DENIED" as const, reason: "ATTEMPT_NOT_IN_SCOPE", content: null };
+    journalD8(scope, {
+      tool: "read_sdk_original_report",
+      ref: scope.attemptId,
+      coverage: "DENIED",
+      notes: "out of scope",
+    });
+    charge(scope, out);
+    return out;
+  }
+  const access = await resolveStudioRestitutionAccess(scope);
+  if (!access.contentAuthorized) {
+    const out = { coverage: "DENIED" as const, reason: access.reason, content: null };
+    journalD8(scope, {
+      tool: "read_sdk_original_report",
+      ref: scope.attemptId,
+      coverage: "DENIED",
+      notes: "repository authority refused",
+    });
+    charge(scope, out);
+    return out;
+  }
+  const live = parseAttemptLive(attempt.resultJson);
+  const sdkAccess = live.tripleRestitution?.sdk.currentAccess;
+  if (
+    sdkAccess === "inaccessible" ||
+    sdkAccess === "unidentified" ||
+    sdkAccess === "not_collected"
+  ) {
+    const out = { coverage: "DENIED" as const, reason: "SDK_ACCESS_REFUSED", content: null };
+    journalD8(scope, {
+      tool: "read_sdk_original_report",
+      ref: scope.attemptId,
+      coverage: "DENIED",
+      notes: "sdk consultation rule refused",
+    });
+    charge(scope, out);
+    return out;
+  }
+  const text = live.sdkOriginalReport?.originalText?.trim() ?? "";
+  if (!text) {
+    const out = { coverage: "NOT_FOUND" as const, reason: "SDK_REPORT_ABSENT", content: null };
+    journalD8(scope, {
+      tool: "read_sdk_original_report",
+      ref: scope.attemptId,
+      coverage: "NOT_FOUND",
+      notes: "absent",
+    });
+    charge(scope, out);
+    return out;
+  }
+  const trimmed = trimText(text);
+  const out = {
+    coverage: trimmed.coverage,
+    content: trimmed.text,
+    byteLength: text.length,
+    consulted: true,
+  };
+  journalD8(scope, {
+    tool: "read_sdk_original_report",
+    ref: scope.attemptId,
+    coverage: trimmed.coverage,
+    notes: trimmed.coverage === "PARTIAL" ? "content partial" : "content consulted",
+  });
+  charge(scope, out);
+  return out;
+}
+
+/**
+ * Production held on this attempt at its stored path and commit.
+ * A model-supplied repository, SHA or attempt cannot widen the scope.
+ */
+export async function readHeldProduction(scope: D8EvidenceScope, path: string) {
+  const relativePath = (path || "").trim();
+  if (
+    !relativePath ||
+    relativePath.startsWith("/") ||
+    relativePath.includes("..") ||
+    relativePath.includes("\0")
+  ) {
+    journalD8(scope, {
+      tool: "read_held_production",
+      ref: relativePath || "(empty)",
+      coverage: "DENIED",
+      notes: "path rejected",
+    });
+    return { coverage: "DENIED" as const, reason: "PATH_REJECTED", content: null };
+  }
+  if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
+    journalD8(scope, {
+      tool: "read_held_production",
+      ref: relativePath,
+      coverage: "DENIED",
+      notes: "budget exhausted",
+    });
+    return { coverage: "DENIED" as const, reason: "D8_TOOL_BUDGET_EXHAUSTED", content: null };
+  }
+  scope.budget.remainingCalls -= 1;
+  const attempt = await loadAttempt(scope);
+  if (!attempt) {
+    const out = { coverage: "DENIED" as const, reason: "ATTEMPT_NOT_IN_SCOPE", content: null };
+    journalD8(scope, {
+      tool: "read_held_production",
+      ref: relativePath,
+      coverage: "DENIED",
+      notes: "out of scope",
+    });
+    charge(scope, out);
+    return out;
+  }
+  const access = await resolveStudioRestitutionAccess(scope);
+  if (!access.contentAuthorized) {
+    const out = { coverage: "DENIED" as const, reason: access.reason, content: null };
+    journalD8(scope, {
+      tool: "read_held_production",
+      ref: relativePath,
+      coverage: "DENIED",
+      notes: "repository authority refused",
+    });
+    charge(scope, out);
+    return out;
+  }
+  const live = parseAttemptLive(attempt.resultJson);
+  const held = (live.tripleRestitution?.productionRefs ?? []).find((ref) => ref.path === relativePath);
+  if (!held) {
+    const out = { coverage: "NOT_FOUND" as const, reason: "PRODUCTION_NOT_IN_ATTEMPT", content: null };
+    journalD8(scope, {
+      tool: "read_held_production",
+      ref: relativePath,
+      coverage: "NOT_FOUND",
+      notes: "not a production of this attempt",
+    });
+    charge(scope, out);
+    return out;
+  }
+  if (
+    held.currentAccess === "inaccessible" ||
+    held.currentAccess === "unidentified" ||
+    held.currentAccess === "not_collected"
+  ) {
+    const out = {
+      coverage: "DENIED" as const,
+      reason: "PRODUCTION_ACCESS_REFUSED",
+      commitSha: held.commitSha,
+      content: null,
+    };
+    journalD8(scope, {
+      tool: "read_held_production",
+      ref: relativePath,
+      coverage: "DENIED",
+      versionOrSha: held.commitSha,
+      notes: "production access refused",
+    });
+    charge(scope, out);
+    return out;
+  }
+  const text = typeof held.content === "string" ? held.content.trim() : "";
+  if (!text) {
+    const out = {
+      coverage: "FOUND" as const,
+      reason: "CONTENT_NOT_HELD",
+      commitSha: held.commitSha,
+      content: null,
+      consulted: false,
+    };
+    journalD8(scope, {
+      tool: "read_held_production",
+      ref: relativePath,
+      coverage: "FOUND",
+      versionOrSha: held.commitSha,
+      notes: "listed — content not consulted",
+    });
+    charge(scope, out);
+    return out;
+  }
+  const trimmed = trimText(text);
+  const out = {
+    coverage: trimmed.coverage,
+    commitSha: held.commitSha,
+    content: trimmed.text,
+    consulted: true,
+  };
+  journalD8(scope, {
+    tool: "read_held_production",
+    ref: relativePath,
+    coverage: trimmed.coverage,
+    versionOrSha: held.commitSha,
+    notes: trimmed.coverage === "PARTIAL" ? "content partial" : "content consulted",
+  });
+  charge(scope, out);
+  return out;
+}
+
+/** Contract stored on this attempt. The model cannot substitute another contract. */
+export async function readAuthorizedContract(scope: D8EvidenceScope) {
+  if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
+    journalD8(scope, {
+      tool: "read_authorized_contract",
+      ref: scope.attemptId,
+      coverage: "DENIED",
+      notes: "budget exhausted",
+    });
+    return { coverage: "DENIED" as const, reason: "D8_TOOL_BUDGET_EXHAUSTED", content: null };
+  }
+  scope.budget.remainingCalls -= 1;
+  const attempt = await loadAttempt(scope);
+  if (!attempt) {
+    const out = { coverage: "DENIED" as const, reason: "ATTEMPT_NOT_IN_SCOPE", content: null };
+    journalD8(scope, {
+      tool: "read_authorized_contract",
+      ref: scope.attemptId,
+      coverage: "DENIED",
+    });
+    charge(scope, out);
+    return out;
+  }
+  let plan: CursorExecutionPlan | null = null;
+  try {
+    plan = JSON.parse(attempt.planJson) as CursorExecutionPlan;
+  } catch {
+    plan = null;
+  }
+  const contractId = plan?.contractId ?? "";
+  const row = contractId
+    ? (
+        await db
+          .select({
+            id: technicalContracts.id,
+            title: technicalContracts.title,
+            version: technicalContracts.version,
+            fingerprint: technicalContracts.fingerprint,
+            instructionText: technicalContracts.instructionText,
+            exclusionsJson: technicalContracts.exclusionsJson,
+            acceptanceJson: technicalContracts.acceptanceJson,
+          })
+          .from(technicalContracts)
+          .where(
+            and(
+              eq(technicalContracts.id, contractId),
+              eq(technicalContracts.projectId, scope.projectId),
+              eq(technicalContracts.pilotId, scope.pilotId),
+            ),
+          )
+          .limit(1)
+      )[0]
+    : null;
+  if (!row) {
+    const out = { coverage: "NOT_FOUND" as const, reason: "CONTRACT_NOT_IN_SCOPE", content: null };
+    journalD8(scope, {
+      tool: "read_authorized_contract",
+      ref: contractId || "absent",
+      coverage: "NOT_FOUND",
+    });
+    charge(scope, out);
+    return out;
+  }
+  const text = [
+    `Titre: ${row.title}`,
+    `Version: ${row.version}`,
+    `Empreinte: ${row.fingerprint}`,
+    `Instruction: ${row.instructionText}`,
+    `Exclusions: ${row.exclusionsJson}`,
+    `Acceptation: ${row.acceptanceJson}`,
+  ].join("\n");
+  const trimmed = trimText(text);
+  const out = {
+    coverage: trimmed.coverage,
+    contractId: row.id,
+    fingerprint: row.fingerprint,
+    version: row.version,
+    content: trimmed.text,
+    consulted: true,
+  };
+  journalD8(scope, {
+    tool: "read_authorized_contract",
+    ref: row.id,
+    coverage: trimmed.coverage,
+    versionOrSha: row.fingerprint,
+    notes: "content consulted",
+  });
+  charge(scope, out);
+  return out;
+}
+
+/** Current Studio qualification of this attempt. Facts stay Studio's. */
+export async function readStudioQualification(scope: D8EvidenceScope) {
+  if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
+    journalD8(scope, {
+      tool: "read_studio_qualification",
+      ref: scope.attemptId,
+      coverage: "DENIED",
+      notes: "budget exhausted",
+    });
+    return { coverage: "DENIED" as const, reason: "D8_TOOL_BUDGET_EXHAUSTED", content: null };
+  }
+  scope.budget.remainingCalls -= 1;
+  const access = await resolveStudioRestitutionAccess(scope);
+  if (!access.contentAuthorized) {
+    const out = { coverage: "DENIED" as const, reason: access.reason, content: null };
+    journalD8(scope, {
+      tool: "read_studio_qualification",
+      ref: scope.attemptId,
+      coverage: "DENIED",
+      notes: "repository authority refused",
+    });
+    charge(scope, out);
+    return out;
+  }
+  const row = (
+    await db
+      .select({
+        id: realizationQualifications.id,
+        verdict: realizationQualifications.verdict,
+        limitsJson: realizationQualifications.limitsJson,
+      })
+      .from(realizationQualifications)
+      .where(
+        and(
+          eq(realizationQualifications.attemptId, scope.attemptId),
+          eq(realizationQualifications.projectId, scope.projectId),
+          eq(realizationQualifications.pilotId, scope.pilotId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!row) {
+    const out = { coverage: "NOT_FOUND" as const, reason: "QUALIFICATION_ABSENT", content: null };
+    journalD8(scope, {
+      tool: "read_studio_qualification",
+      ref: scope.attemptId,
+      coverage: "NOT_FOUND",
+    });
+    charge(scope, out);
+    return out;
+  }
+  const limits = (() => {
+    try {
+      const parsed = JSON.parse(row.limitsJson || "[]") as unknown;
+      return Array.isArray(parsed)
+        ? parsed.filter((item) => typeof item === "string" && !item.startsWith("REALIZATION_ANALYSIS:"))
+        : [];
+    } catch {
+      return [];
+    }
+  })();
+  const text = `Verdict Studio: ${row.verdict}\nLimites: ${limits.join(" | ")}`;
+  const out = {
+    coverage: "CONSULTED" as const,
+    qualificationId: row.id,
+    verdict: row.verdict,
+    content: text,
+    consulted: true,
+  };
+  journalD8(scope, {
+    tool: "read_studio_qualification",
+    ref: row.id,
+    coverage: "CONSULTED",
+    notes: "studio facts consulted — not a Nora opinion",
+  });
+  charge(scope, out);
+  return out;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts
index d8137332..60607e52 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts
@@ -4,8 +4,12 @@
 import {
   listRealizationEvidence,
   readAttemptWorkspaceFile,
+  readAuthorizedContract,
   readEvidenceCaptureMeta,
+  readHeldProduction,
   readRealizationHandoffReport,
+  readSdkOriginalReport,
+  readStudioQualification,
   type D8EvidenceScope,
 } from "./d8-evidence-read";
[blank-context]
@@ -56,11 +60,41 @@ export async function buildNoraD8EvidenceTools(scope: D8ToolBuildScope) {
     tool({
       name: "read_evidence_capture_meta",
       description:
-        "Ouvre les métadonnées d'une capture ecap_* liée à la tentative (SHA, mime). Pas d'inline binaire.",
+        "Ouvre les métadonnées d'une capture ecap_* liée à la tentative (SHA, mime). Pas d'inline binaire. Une métadonnée n'est pas une image analysée.",
       parameters: z.object({
         captureId: z.string().min(1).max(80),
       }),
       execute: async (args) => readEvidenceCaptureMeta(d8, args.captureId),
     }),
+    tool({
+      name: "read_authorized_contract",
+      description:
+        "Lit le contrat de cette tentative : objectif, instruction, exclusions et critères. Aucun autre contrat n'est accepté.",
+      parameters: z.object({}),
+      execute: async () => readAuthorizedContract(d8),
+    }),
+    tool({
+      name: "read_sdk_original_report",
+      description:
+        "Lit le rapport SDK original conservé sur cette tentative. Ne remplace pas le rapport par un fichier du workspace.",
+      parameters: z.object({}),
+      execute: async () => readSdkOriginalReport(d8),
+    }),
+    tool({
+      name: "read_held_production",
+      description:
+        "Lit une production Git déjà détenue par cette tentative, à son chemin et son commit enregistrés. Un dépôt, un SHA ou une tentative fournis en plus sont ignorés.",
+      parameters: z.object({
+        path: z.string().min(1).max(400),
+      }),
+      execute: async (args) => readHeldProduction(d8, args.path),
+    }),
+    tool({
+      name: "read_studio_qualification",
+      description:
+        "Lit le verdict et les limites Studio de cette tentative. Ce n'est pas un avis Nora et cela ne modifie pas la qualification.",
+      parameters: z.object({}),
+      execute: async () => readStudioQualification(d8),
+    }),
   ];
 }
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
new file mode 100644
index 00000000..f52fd765
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
@@ -0,0 +1,495 @@
+/**
+ * One realization analysis for the qualified dossier.
+ * Studio keeps the facts. Nora's reply is an opinion, attached only to the
+ * snapshot that was actually read. A Markdown marker never proves a live run.
+ */
+import { and, eq, sql } from "drizzle-orm";
+import { db } from "@/db/client";
+import { realizationQualifications } from "@/db/schema";
+import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
+import { StudioError } from "@/lib/http-errors";
+import {
+  listRealizationEvidence,
+  readAuthorizedContract,
+  readHeldProduction,
+  readRealizationHandoffReport,
+  readSdkOriginalReport,
+  readStudioQualification,
+  type D8EvidenceScope,
+} from "./d8-evidence-read";
+
+export const REALIZATION_ANALYSIS_PREFIX = "REALIZATION_ANALYSIS:";
+
+export const REALIZATION_ANALYSIS_TOOL_INSTRUCTION = [
+  "OUTILS DE LECTURE, bornés à cette tentative :",
+  "- read_authorized_contract",
+  "- read_sdk_original_report",
+  "- read_realization_handoff_report",
+  "- read_held_production pour une production déjà détenue",
+  "- read_studio_qualification",
+  "- list_realization_evidence ne consulte pas le contenu",
+  "Une pièce listée, une métadonnée de capture ou un fichier non ouvert n'est pas une source consultée.",
+  "Ne modifie ni le verdict Studio, ni Git, ni le contrat, ni la trajectoire.",
+].join("\n");
+
+export type RealizationOpinion = "favorable" | "reserved" | "unfavorable" | "indeterminate";
+
+export type RealizationGap = {
+  title: string;
+  nature: "anomaly" | "contradiction" | "reserve" | "insufficient_proof" | "risk";
+  criterion: string | null;
+  finding: string;
+  refs: string[];
+  impact: string;
+  severity: "blocking" | "significant" | "minor" | null;
+  recommendation: string;
+  status: string;
+};
+
+export type RealizationAnalysis = {
+  version: 1;
+  snapshotRef: string;
+  qualificationId: string;
+  attemptId: string;
+  contractFingerprint: string;
+  opinion: RealizationOpinion;
+  objective: string;
+  summary: string;
+  works: string[];
+  appreciation: string;
+  criteriaLimits: string[];
+  gaps: RealizationGap[];
+  impacts: string[];
+  recommendations: string[];
+  consultedRefs: string[];
+  accessLimits: string[];
+  provenance: "NORA_COGNITIVE" | "NORA_SUBSTITUTE" | "STUDIO_SYNTHESIS" | "UNAVAILABLE" | "INCOMPLETE";
+  mode: "cognitive" | "substitute" | "studio_synthesis" | "unavailable" | "incomplete";
+};
+
+export type SourceJournalLike = {
+  ref: string;
+  coverage: string;
+  notes?: string | null;
+};
+
+const OPINIONS = new Set<RealizationOpinion>([
+  "favorable",
+  "reserved",
+  "unfavorable",
+  "indeterminate",
+]);
+
+const NATURES = new Set<RealizationGap["nature"]>([
+  "anomaly",
+  "contradiction",
+  "reserve",
+  "insufficient_proof",
+  "risk",
+]);
+
+function consulted(entry: SourceJournalLike): boolean {
+  if (entry.coverage !== "CONSULTED" && entry.coverage !== "PARTIAL" && entry.coverage !== "VERIFIED") {
+    return false;
+  }
+  const notes = entry.notes ?? "";
+  if (/not consulted|metadata|métadonnée/i.test(notes)) return false;
+  return true;
+}
+
+function refEstablished(ref: string, journal: SourceJournalLike[]): SourceJournalLike | null {
+  const needle = ref.trim();
+  if (!needle) return null;
+  return (
+    journal.find(
+      (entry) =>
+        consulted(entry) &&
+        (entry.ref === needle || entry.ref.endsWith(`:${needle}`) || entry.ref.includes(needle)),
+    ) ?? null
+  );
+}
+
+function asStringList(value: unknown): string[] {
+  if (!Array.isArray(value)) return [];
+  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
+}
+
+export function interpretRealizationReply(input: {
+  replyText: string;
+  journal: SourceJournalLike[];
+  snapshotRef: string;
+  qualificationId: string;
+  attemptId: string;
+  contractFingerprint: string;
+  provenance: "NORA_COGNITIVE" | "NORA_SUBSTITUTE";
+}): { status: "sourced" | "incomplete" | "invalid"; analysis: RealizationAnalysis | null; reason: string } {
+  let parsed: Record<string, unknown>;
+  try {
+    parsed = JSON.parse(input.replyText) as Record<string, unknown>;
+  } catch {
+    return { status: "invalid", analysis: null, reason: "REPLY_NOT_STRUCTURED" };
+  }
+  if (parsed.conformityProven === true || parsed.adopted === true || parsed.morrisAcceptance === true) {
+    return {
+      status: "incomplete",
+      analysis: incomplete(input, ["COGNITIVE_CLAIM_NOT_AUTHORITY"]),
+      reason: "COGNITIVE_CLAIM_NOT_AUTHORITY",
+    };
+  }
+  const opinion = parsed.opinion;
+  if (typeof opinion !== "string" || !OPINIONS.has(opinion as RealizationOpinion)) {
+    return { status: "invalid", analysis: null, reason: "OPINION_INVALID" };
+  }
+  const consultedRefs = asStringList(parsed.consultedRefs);
+  const missing = consultedRefs.filter((ref) => !refEstablished(ref, input.journal));
+  const gaps = normalizeGaps(parsed.gaps);
+  const gapRefs = gaps.flatMap((gap) => gap.refs);
+  const missingGapRefs = gapRefs.filter((ref) => !refEstablished(ref, input.journal));
+  const accessLimits = asStringList(parsed.accessLimits);
+  if (input.journal.some((entry) => entry.coverage === "PARTIAL" && consulted(entry))) {
+    accessLimits.push("PARTIAL_CONSULTATION");
+  }
+  const claimedSnapshot = typeof parsed.snapshotRef === "string" ? parsed.snapshotRef : "";
+  if (claimedSnapshot && claimedSnapshot !== input.snapshotRef) {
+    return {
+      status: "incomplete",
+      analysis: incomplete(input, ["STALE_SNAPSHOT_IN_REPLY"]),
+      reason: "STALE_SNAPSHOT_IN_REPLY",
+    };
+  }
+  const analysis: RealizationAnalysis = {
+    version: 1,
+    snapshotRef: input.snapshotRef,
+    qualificationId: input.qualificationId,
+    attemptId: input.attemptId,
+    contractFingerprint: input.contractFingerprint,
+    opinion: opinion as RealizationOpinion,
+    objective: typeof parsed.objective === "string" ? parsed.objective : "",
+    summary: typeof parsed.summary === "string" ? parsed.summary : "",
+    works: asStringList(parsed.works),
+    appreciation: typeof parsed.appreciation === "string" ? parsed.appreciation : "",
+    criteriaLimits: asStringList(parsed.criteriaLimits),
+    gaps,
+    impacts: asStringList(parsed.impacts),
+    recommendations: asStringList(parsed.recommendations),
+    consultedRefs,
+    accessLimits,
+    provenance: input.provenance,
+    mode: input.provenance === "NORA_COGNITIVE" ? "cognitive" : "substitute",
+  };
+  if (missing.length > 0 || missingGapRefs.length > 0) {
+    analysis.provenance = "INCOMPLETE";
+    analysis.mode = "incomplete";
+    analysis.accessLimits = [
+      ...analysis.accessLimits,
+      `UNESTABLISHED_REFS:${[...missing, ...missingGapRefs].join(",")}`,
+    ];
+    return { status: "incomplete", analysis, reason: "UNESTABLISHED_REFS" };
+  }
+  if (!analysis.summary.trim() || !analysis.objective.trim()) {
+    return { status: "invalid", analysis: null, reason: "ANALYSIS_FIELDS_MISSING" };
+  }
+  return { status: "sourced", analysis, reason: "SOURCED" };
+}
+
+function incomplete(
+  input: {
+    snapshotRef: string;
+    qualificationId: string;
+    attemptId: string;
+    contractFingerprint: string;
+  },
+  limits: string[],
+): RealizationAnalysis {
+  return {
+    version: 1,
+    snapshotRef: input.snapshotRef,
+    qualificationId: input.qualificationId,
+    attemptId: input.attemptId,
+    contractFingerprint: input.contractFingerprint,
+    opinion: "indeterminate",
+    objective: "",
+    summary: "",
+    works: [],
+    appreciation: "",
+    criteriaLimits: [],
+    gaps: [],
+    impacts: [],
+    recommendations: [],
+    consultedRefs: [],
+    accessLimits: limits,
+    provenance: "INCOMPLETE",
+    mode: "incomplete",
+  };
+}
+
+function normalizeGaps(value: unknown): RealizationGap[] {
+  if (!Array.isArray(value)) return [];
+  const gaps: RealizationGap[] = [];
+  for (const item of value) {
+    if (!item || typeof item !== "object") continue;
+    const gap = item as Record<string, unknown>;
+    const title = typeof gap.title === "string" ? gap.title.trim() : "";
+    const finding = typeof gap.finding === "string" ? gap.finding.trim() : "";
+    if (!title || !finding) continue;
+    const nature = typeof gap.nature === "string" && NATURES.has(gap.nature as RealizationGap["nature"])
+      ? (gap.nature as RealizationGap["nature"])
+      : "reserve";
+    gaps.push({
+      title,
+      nature,
+      criterion: typeof gap.criterion === "string" ? gap.criterion : null,
+      finding,
+      refs: asStringList(gap.refs),
+      impact: typeof gap.impact === "string" ? gap.impact : "",
+      severity:
+        gap.severity === "blocking" || gap.severity === "significant" || gap.severity === "minor"
+          ? gap.severity
+          : null,
+      recommendation: typeof gap.recommendation === "string" ? gap.recommendation : "",
+      status: typeof gap.status === "string" ? gap.status : "ouvert",
+    });
+  }
+  return gaps;
+}
+
+export function renderRealizationAnalysis(analysis: RealizationAnalysis): string {
+  const opinion = {
+    favorable: "Favorable",
+    reserved: "Réservé",
+    unfavorable: "Défavorable",
+    indeterminate: "Indéterminé",
+  }[analysis.opinion];
+  const provenance = {
+    NORA_COGNITIVE: "Avis consultatif Nora",
+    NORA_SUBSTITUTE: "Analyse de substitution",
+    STUDIO_SYNTHESIS: "Synthèse Studio",
+    UNAVAILABLE: "Analyse indisponible",
+    INCOMPLETE: "Analyse incomplète",
+  }[analysis.provenance];
+  const lines = [
+    provenance,
+    `Avis : ${opinion}`,
+    "",
+    "Objectif",
+    analysis.objective || "Non établi",
+    "",
+    "Résultat",
+    analysis.summary || "Non établi",
+    "",
+    "Travaux",
+    ...(analysis.works.length ? analysis.works.map((item) => `- ${item}`) : ["- Non établi"]),
+    "",
+    "Appréciation",
+    analysis.appreciation || "Non établie",
+    "",
+    "Écarts",
+    ...(analysis.gaps.length
+      ? analysis.gaps.map(
+          (gap) =>
+            `- ${gap.title} (${gap.nature}) : ${gap.finding} Impact : ${gap.impact || "non établi"}. Suite : ${gap.recommendation || "aucune recommandation établie"}.`,
+        )
+      : ["- Aucun écart identifié dans cette analyse"]),
+    "",
+    "Impacts",
+    ...(analysis.impacts.length ? analysis.impacts.map((item) => `- ${item}`) : ["- Non établi"]),
+    "",
+    "Suite proposée",
+    ...(analysis.recommendations.length
+      ? analysis.recommendations.map((item) => `- ${item}`)
+      : ["- Aucune suite proposée"]),
+    "",
+    "Sources consultées",
+    ...(analysis.consultedRefs.length
+      ? analysis.consultedRefs.map((item) => `- ${item}`)
+      : ["- Aucune source consultée"]),
+  ];
+  if (analysis.accessLimits.length) {
+    lines.push("", "Limites d'accès", ...analysis.accessLimits.map((item) => `- ${item}`));
+  }
+  return lines.join("\n");
+}
+
+export function analysisStorageLine(analysis: RealizationAnalysis): string {
+  return `${REALIZATION_ANALYSIS_PREFIX}${JSON.stringify(analysis)}`;
+}
+
+export function parseRealizationAnalysis(limitsJson: string | null | undefined): RealizationAnalysis | null {
+  try {
+    const limits = JSON.parse(limitsJson || "[]") as unknown;
+    if (!Array.isArray(limits)) return null;
+    const line = [...limits]
+      .reverse()
+      .find((item) => typeof item === "string" && item.startsWith(REALIZATION_ANALYSIS_PREFIX));
+    if (typeof line !== "string") return null;
+    const parsed = JSON.parse(line.slice(REALIZATION_ANALYSIS_PREFIX.length)) as RealizationAnalysis;
+    if (parsed.version !== 1 || !parsed.snapshotRef || !parsed.attemptId) return null;
+    return parsed;
+  } catch {
+    return null;
+  }
+}
+
+export function snapshotFromLimits(limits: string[]): string {
+  const found = limits.find((item) => item.startsWith("STUDIO_SNAPSHOT:"));
+  return found ? found.slice("STUDIO_SNAPSHOT:".length) : "";
+}
+
+export async function conductRealizationAnalysis(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+  snapshotRef: string;
+  qualificationId: string;
+  contractFingerprint: string;
+  replyText?: string | null;
+  provenance?: "NORA_COGNITIVE" | "NORA_SUBSTITUTE";
+}) {
+  const journal = createToolSourceJournal();
+  const scope: D8EvidenceScope = {
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: input.attemptId,
+    budget: { remainingCalls: 16, remainingChars: 200_000 },
+    sourceJournal: journal,
+  };
+  const listed = await listRealizationEvidence(scope);
+  const contract = await readAuthorizedContract(scope);
+  const sdk = await readSdkOriginalReport(scope);
+  const handoff = await readRealizationHandoffReport(scope);
+  const qualification = await readStudioQualification(scope);
+  const productions = [];
+  for (const piece of listed.pieces ?? []) {
+    const item = piece as { kind?: string; path?: string };
+    if (item.kind === "GIT_PRODUCTION" && item.path) {
+      productions.push(await readHeldProduction(scope, item.path));
+    }
+  }
+  const readings = { contract, sdk, handoff, qualification, productions, journal: journal.entries.slice() };
+  if (!input.replyText?.trim()) {
+    return { status: "unavailable" as const, analysis: null, readings };
+  }
+  const interpreted = interpretRealizationReply({
+    replyText: input.replyText,
+    journal: journal.entries,
+    snapshotRef: input.snapshotRef,
+    qualificationId: input.qualificationId,
+    attemptId: input.attemptId,
+    contractFingerprint: input.contractFingerprint,
+    provenance: input.provenance ?? "NORA_SUBSTITUTE",
+  });
+  return { ...interpreted, readings };
+}
+
+export async function attachValidatedRealizationAnalysis(input: {
+  qualificationId: string;
+  observedUpdatedAt: string;
+  snapshotRef: string;
+  analysis: RealizationAnalysis;
+}) {
+  if (input.analysis.snapshotRef !== input.snapshotRef) {
+    throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
+  }
+  if (input.analysis.provenance === "UNAVAILABLE" || input.analysis.provenance === "STUDIO_SYNTHESIS") {
+    // A synthesis or an absence must not erase a Nora opinion already attached.
+  }
+  return db.transaction(async (tx) => {
+    await tx.execute(
+      sql`select id from realization_qualifications where id = ${input.qualificationId} for update`,
+    );
+    const locked = (
+      await tx
+        .select()
+        .from(realizationQualifications)
+        .where(eq(realizationQualifications.id, input.qualificationId))
+        .limit(1)
+    )[0];
+    if (!locked) throw new StudioError("NOT_FOUND", "Qualification introuvable");
+    if (locked.updatedAt.toISOString() !== input.observedUpdatedAt) {
+      throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
+    }
+    const limits = (() => {
+      try {
+        const parsed = JSON.parse(locked.limitsJson || "[]") as unknown;
+        return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
+      } catch {
+        return [];
+      }
+    })();
+    const recorded = snapshotFromLimits(limits);
+    if (!recorded || recorded !== input.snapshotRef) {
+      throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
+    }
+    const current = parseRealizationAnalysis(locked.limitsJson);
+    if (
+      current &&
+      (current.provenance === "NORA_COGNITIVE" || current.provenance === "NORA_SUBSTITUTE") &&
+      (input.analysis.provenance === "STUDIO_SYNTHESIS" || input.analysis.provenance === "UNAVAILABLE")
+    ) {
+      return { attached: false, reason: "NORA_OPINION_PRESERVED" };
+    }
+    const nextLimits = limits.filter((item) => !item.startsWith(REALIZATION_ANALYSIS_PREFIX));
+    nextLimits.push(analysisStorageLine(input.analysis));
+    const now = new Date();
+    const markdown =
+      input.analysis.provenance === "UNAVAILABLE" ? null : renderRealizationAnalysis(input.analysis);
+    await tx
+      .update(realizationQualifications)
+      .set({
+        noraAnalysisMarkdown: markdown,
+        noraAnalysisAt: markdown ? now : null,
+        limitsJson: JSON.stringify(nextLimits),
+        updatedAt: now,
+      })
+      .where(
+        and(
+          eq(realizationQualifications.id, locked.id),
+          eq(realizationQualifications.updatedAt, locked.updatedAt),
+        ),
+      );
+    return { attached: true, reason: "ATTACHED", updatedAt: now.toISOString() };
+  });
+}
+
+/** C3 reads this record. It does not start another analysis. */
+export async function loadRealizationAnalysisForContinuity(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+}) {
+  const row = (
+    await db
+      .select()
+      .from(realizationQualifications)
+      .where(
+        and(
+          eq(realizationQualifications.attemptId, input.attemptId),
+          eq(realizationQualifications.projectId, input.projectId),
+          eq(realizationQualifications.pilotId, input.pilotId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!row) return null;
+  const analysis = parseRealizationAnalysis(row.limitsJson);
+  const limits = (() => {
+    try {
+      const parsed = JSON.parse(row.limitsJson || "[]") as unknown;
+      return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
+    } catch {
+      return [];
+    }
+  })();
+  const snapshotRef = snapshotFromLimits(limits);
+  return {
+    qualificationId: row.id,
+    attemptId: row.attemptId,
+    snapshotRef,
+    verdict: row.verdict,
+    analysis:
+      analysis && analysis.snapshotRef === snapshotRef && analysis.attemptId === row.attemptId
+        ? analysis
+        : null,
+    historical: analysis && analysis.snapshotRef !== snapshotRef,
+  };
+}
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
index cb783dd5..d8f55aad 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
@@ -28,6 +28,7 @@ import {
   type CursorQualificationInput,
   type CursorQualificationResult,
 } from "./cursor-qualify";
+import { staticEvaluateContentAgainstCriterion } from "./studio-isolated-verify";
[blank-context]
 export type StudioRestitutionAccess = {
   contentAuthorized: boolean;
@@ -264,6 +265,99 @@ export function observationFingerprint(input: {
     .digest("hex");
 }
[blank-context]
+export async function loadAttemptLiveRaw(
+  attemptId: string,
+  pilotId: string,
+  projectId: string,
+): Promise<CursorLiveProjection | null> {
+  const row = (
+    await db
+      .select({ resultJson: effectAttempts.resultJson })
+      .from(effectAttempts)
+      .where(
+        and(
+          eq(effectAttempts.id, attemptId),
+          eq(effectAttempts.pilotId, pilotId),
+          eq(effectAttempts.projectId, projectId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!row) return null;
+  try {
+    return JSON.parse(row.resultJson || "{}") as CursorLiveProjection;
+  } catch {
+    return {};
+  }
+}
+
+export async function loadRetainedObservations(
+  attemptId: string,
+  pilotId: string,
+  projectId: string,
+): Promise<StudioRetainedObservations | null> {
+  const live = await loadAttemptLiveRaw(attemptId, pilotId, projectId);
+  return live?.studioQualificationObservations ?? null;
+}
+
+/**
+ * A new proof changes the evaluated observations only when its content was read.
+ * A reference, a manifest entry or capture metadata does not count as consulted.
+ */
+export function integrateConsultedProof(input: {
+  observations: StudioRetainedObservations | null;
+  criteria: string[];
+  proofRef: string;
+  consultedText: string | null;
+}): { observations: StudioRetainedObservations; upgraded: boolean; limit: string } {
+  const base: StudioRetainedObservations = {
+    retained: true,
+    criterionEvidence: { ...(input.observations?.criterionEvidence ?? {}) },
+    gitFacts: input.observations?.gitFacts,
+    gitFactsVerified: input.observations?.gitFactsVerified,
+    gitRequired: input.observations?.gitRequired,
+    sourceContradiction: input.observations?.sourceContradiction,
+    manifest: input.observations?.manifest ?? null,
+  };
+  const evidence = { ...(base.criterionEvidence ?? {}) };
+  if (!input.consultedText?.trim()) {
+    const targets = Object.keys(evidence).length > 0 ? Object.keys(evidence) : input.criteria.slice(0, 1);
+    for (const criterion of targets) {
+      if (!criterion) continue;
+      const current = evidence[criterion];
+      if (current?.verified) continue;
+      evidence[criterion] = {
+        refs: [...new Set([...(current?.refs ?? []), input.proofRef])],
+        verified: false,
+        contradicted: current?.contradicted,
+      };
+    }
+    return {
+      observations: { ...base, criterionEvidence: evidence },
+      upgraded: false,
+      limit: "NEW_PROOF_NOT_CONSULTED",
+    };
+  }
+  let upgraded = false;
+  for (const criterion of input.criteria) {
+    const current = evidence[criterion];
+    if (current?.verified) continue;
+    const check = staticEvaluateContentAgainstCriterion(criterion, input.consultedText);
+    if (!check.ok) continue;
+    evidence[criterion] = {
+      refs: [...new Set([...(current?.refs ?? []), input.proofRef])],
+      verified: true,
+      contradicted: false,
+    };
+    upgraded = true;
+  }
+  return {
+    observations: { ...base, criterionEvidence: evidence },
+    upgraded,
+    limit: upgraded ? "NEW_PROOF_INTEGRATED" : "NEW_PROOF_CONSULTED_NOT_RELEVANT",
+  };
+}
+
 /** One input assembly for the automatic path and the explicit path. */
 export function studioFeedFromSources(input: {
   contractFingerprint: string;
@@ -429,7 +523,9 @@ export function presentStoredQualification(input: {
   } catch {
     history = [];
   }
-  const limits = JSON.parse(input.limitsJson || "[]") as string[];
+  const limits = (JSON.parse(input.limitsJson || "[]") as string[]).filter(
+    (item) => typeof item === "string" && !item.startsWith("REALIZATION_ANALYSIS:"),
+  );
   if (input.contentAuthorized) {
     return {
       contentAccess: "authorized" as const,
@@ -484,6 +580,7 @@ export async function commitStudioRequalification(input: {
   handoffIntegrityHash: string | null;
   snapshotRef: string;
   now: Date;
+  nextObservations?: StudioRetainedObservations | null;
 }) {
   return db.transaction(async (tx) => {
     await tx.execute(
@@ -545,6 +642,19 @@ export async function commitStudioRequalification(input: {
     if (currentFingerprint !== input.inputFingerprint) {
       throw new StudioError("CONFLICT", "QUALIFICATION_INPUT_CHANGED", { exposeMessage: true });
     }
+    if (input.nextObservations && attemptRow) {
+      let stored: Record<string, unknown> = {};
+      try {
+        stored = JSON.parse(attemptRow.resultJson || "{}") as Record<string, unknown>;
+      } catch {
+        stored = {};
+      }
+      stored.studioQualificationObservations = input.nextObservations;
+      await tx
+        .update(effectAttempts)
+        .set({ resultJson: JSON.stringify(stored) })
+        .where(eq(effectAttempts.id, locked.attemptId));
+    }
     let history: unknown[] = [];
     try {
       history = JSON.parse(locked.historyJson || "[]") as unknown[];
diff --git a/projects/sfia-studio-next/web/vitest.config.ts b/projects/sfia-studio-next/web/vitest.config.ts
index d352cbf9..cca3c3e5 100644
--- a/projects/sfia-studio-next/web/vitest.config.ts
+++ b/projects/sfia-studio-next/web/vitest.config.ts
@@ -5,6 +5,7 @@ import { config } from "dotenv";
 config({ path: path.resolve(__dirname, ".env.local") });
[blank-context]
 export default defineConfig({
+  esbuild: { jsx: "automatic" },
   test: {
     environment: "node",
     include: ["tests/**/*.test.ts"],
```
