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
