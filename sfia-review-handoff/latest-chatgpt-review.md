# Review Pack FULL — LOT 3 / C1 — consolidation du dossier de réalisation

Date: 2026-12-01, Europe/Paris.
Cycle: 8 — Delivery / implémentation. Profil: Critical. Typologie: EVOL.
Macro-lot: R5 / ML5 / Livraison 2 / Lot 3 / Cycle 1.
Delivery: DELIV-2026-12-01-ML5-L3-C1-REALIZATION-DOSSIER.
Classe: NO RELEASE. Version technique: 0.0.0-dev. Schéma: 031. Aucune migration.

## Git Truth

Dépôt: mcleland147/sfia-workspace.
Worktree: /Users/morris/Projects/sfia-wt-next-ml5-20261123.
Branche: sfia/next-ml5-integrated-delivery-20261123.
HEAD initial: 519a9bfcb39ebf90cdb4d55b6bd9446da1485957.
HEAD final: cc8a429b04c8934249a7bb979bad9890f16f0ad2.
Parents, du plus récent: fcbfd9aba271a961802f8f38a0ef1e155283cff8, 89e3efe19c23cef412d84f200de3de4737fcc6d2, 519a9bfcb39ebf90cdb4d55b6bd9446da1485957.
Tree: 779a35a622ce7b847bb7386b7d747d4ffae0e73f.
Arbre web: 70adf440fc2ee8da2d95df6c5137963e7514076c.
origin/main: 997897fd7cf914771e7d08e8030dc7123fab7d25. Base commune inchangée.
Branche documentaire consultée en lecture seule, non mergée: 5bedc99a1fbdc9ed4af04ce377686ad4dd12bf92.
Publication: fast-forward, trois commits, aucun force-push, aucune PR, aucun merge.
Diff publié SHA-256: cdf37544725538e292982408ee4dc3ec1356b831a0cce1c3a0400a8fdc0427c7.
URL du commit: https://github.com/mcleland147/sfia-workspace/commit/cc8a429b04c8934249a7bb979bad9890f16f0ad2
URL de l'arbre: https://github.com/mcleland147/sfia-workspace/tree/cc8a429b04c8934249a7bb979bad9890f16f0ad2
URL du diff: https://github.com/mcleland147/sfia-workspace/compare/519a9bfcb39ebf90cdb4d55b6bd9446da1485957...cc8a429b04c8934249a7bb979bad9890f16f0ad2

Index produit propre. Non suivis historiques exclus: .tmp-sfia-review/, projects/construction/, projects/sfia-studio-next/web/.tmp-sfia-review/.

## Runtime DEV

URL: http://127.0.0.1:3100
SHA servi: cc8a429b04c8934249a7bb979bad9890f16f0ad2
Build: SnUrGdSh18XXn7xz1e5bs
Lane: DEV. cursor=LIVE. github=REAL.
PostgreSQL DEV: 127.0.0.1:5433, schéma 031.
RECETTE: http://127.0.0.1:3200, PID 68594, non modifiée.
Build précédent conservé: /Users/morris/Projects/sfia-dev-runtime-rollback-Uh1xxEcDJs0Nl0-XCJodB
Retour plus ancien: /Users/morris/Projects/sfia-dev-runtime-rollback-unUn6lgkB
Démarrage: les reprises automatiques n'envoient pas de dispatch en mode LIVE. Les deux tentatives AMBIGUOUS sont SCRIPTED et seulement observées. La tentative AUTHORIZED est LIVE et ignorée par la reprise scriptée. Aucun nouveau dispatch, aucune analyse Nora, aucune écriture du dépôt Chantiers360.

## Contrat du dossier

Pas de nouvelle table. Le dossier est une projection de la tentative, des trois restitutions et, s'il existe, du manifeste déjà stocké.

Disponibilité:
- none: tentative non établie, y compris PREPARED, AUTHORIZED, AMBIGUOUS sans terminal.
- forming: collecte ou qualification en cours, sans terminal établi.
- partial: tentative COMPLETED ou FAILED, ou terminal finished, error ou cancelled, sans les trois restitutions tenues.
- available: terminal établi et les trois restitutions tenues.

Une qualification D8 absente reste absente. L'analyse Nora absente reste non produite. Un tableau dont la source n'est pas connue est "unknown", pas un zéro.

## Consultation observée

Projet proj_31db2993-dbff-47fb-9f8e-0dc02ac64035.
Tentative efx_33074063-69f2-4a12-bbbe-f31074948a46.
GET qualification: status MISSING, qualification null.
Dossier: availability available, qualificationState pending, noraAnalysis not_produced, filesCreatedState unknown.
Rapport SDK: empreinte 261571ec9439590f22d4e35558ef660033cae5dcc099ffa99d435063aa0f508c.
Handoff: 7b1f2281352bad34eb195054d9a6fd5c88e7d929.
Productions: publication_observed, comparaison bornée.

Surface Résultats et preuves, lecture seule:
- compteur: 1 dossier de réalisation;
- une seule carte, la réalisation terminée;
- ouverture: qualification en attente, analyse finale non produite;
- créés et modifiés: non établi;
- handoff affiché: 7b1f2281352bad34eb195054d9a6fd5c88e7d929;
- quatre onglets conservés.
La capture d'écran est locale et n'est pas publiée. Elle ne constitue pas une pièce accessible à ChatGPT.

Le SHA de travail du manifeste n'est pas renseigné dans l'objet git du manifeste lu. La carte affiche donc "non établi" pour ce SHA. Le commit du handoff est, lui, affiché.

## Tests

Commande: npx vitest run tests/unit/realization-dossier.test.ts tests/unit/realization-presentation.test.ts tests/unit/realization-followup.test.ts
Résultat: 3 fichiers, 27 tests, 27 PASS, 0 FAIL, 0 SKIPPED.
Niveau: DETERMINISTIC PROVEN sur le prédicat et la non-régression des présentations rejouées.
TypeScript: 16 diagnostics historiques, aucun dans les fichiers de ce cycle.
Build Next.js 15.5.29: compilé. Les avertissements lint du build sont historiques, dont restitutionAccessLabel inutilisé déjà présent.
CI: CI NOT RUN — BY MANDATE.

## Preuves différées

| ID | Capacité | Résultat attendu | Preuve obtenue | Preuve restante | Motif | Impact C2 | Cible | Responsable | Clôture |
|---|---|---|---|---|---|---|---|---|---|
| C1-F | Inventaires contradictoires | Déclaré et observé restent distincts | Prédicat empty/unknown | Parcours métier complet | Mieux qualifié avec les pièces réelles du Pilote | Aucun: le contrat distingue déjà les états | RECETTE | Morris | NOT RUN — DEFERRED TO RECETTE |
| C1-G | Révocation et confinement | Aucun accès hors propriétaire | GET filtré par pilote, projet et tentative | Révocation réelle pendant consultation | Interaction réelle | Aucun si le lecteur existant reste le seul accès | RECETTE | Morris | NOT RUN — DEFERRED TO RECETTE |
| C1-H | Concurrence de collecte | Claim obsolète refusé | Mécanisme de lot 2 non modifié | Deux collectes simultanées rejouées | Le cycle ne modifie pas le claim | Aucun: C2 ne dépend pas d'un nouveau claim | C2 si le claim est touché, sinon non requis | Cursor | NOT RUN — mécanisme existant non rejoué |
| C1-J visuel | F2 | Finition graphique | Consultation fonctionnelle DEV | Qualification visuelle globale | Réservée au cycle 4 | Aucun pour le contrat de données | C4 | Morris | NOT RUN — DEFERRED TO C4 |

## Réserves

- Qualification D8 et analyse Nora non implémentées, volontairement.
- Pipeline historique PARTIAL conservé.
- Comparaison Git bornée.
- Format SDK normalisé historique.
- ux004 hors surface.
- Dette TypeScript: 16 diagnostics.
- CI non exécutée.
- Le SHA de travail n'est pas recopié sur la carte lorsque le manifeste ne le porte pas.
- Aucune campagne LIVE nouvelle.

## Verdict du pack

REVIEW PACK FULL. Mono-cycle: oui. Réinitialisé: oui. Stub: non. Créations complètes: oui. Diff utile: oui. Synthesis only: non.

LOT 3 / C1 — READY WITH DOCUMENTED RESERVES

## Fichier créé — realization-dossier.ts

```ts
type DossierLive = {
  terminalStatus?: string | null;
  restitutionPipelineStatus?: string | null;
  restitutionHandoffId?: string | null;
  sdkOriginalReport?: { contentFingerprint?: string | null } | null;
  tripleRestitution?: {
    sdk?: { availability?: string | null; contentFingerprint?: string | null } | null;
    handoff?: { availability?: string | null; commitSha?: string | null } | null;
    productions?: { availability?: string | null; bounded?: boolean | null } | null;
    productionRefs?: Array<{ availability?: string | null }> | null;
  } | null;
  providerInvokedAt?: string | null;
};

/** Consultable realization dossier. Distinct from a D8 qualification and from Nora's avis. */
export type RealizationDossierAvailability = "none" | "forming" | "partial" | "available";

export type FactState = "listed" | "empty" | "unknown" | "not_applicable";

export type FactList<T> = {
  state: FactState;
  items: T[];
};

export type RealizationDossier = {
  attemptId: string;
  availability: RealizationDossierAvailability;
  contractId: string | null;
  contractVersion: number | null;
  contractFingerprint: string | null;
  interventionId: string | null;
  terminalStatus: string | null;
  pipelineStatus: string | null;
  qualification: "present" | "pending";
  noraAnalysis: "present" | "not_produced";
  restitutions: {
    sdk: { availability: string; fingerprint: string | null };
    handoff: { availability: string; commitSha: string | null };
    productions: { availability: string; bounded: boolean };
  };
  filesCreated: FactList<string>;
  filesModified: FactList<string>;
  filesDeleted: FactList<string>;
  filesMoved: FactList<string>;
  testsDeclared: FactList<string>;
  testsCaptured: FactList<string>;
  gaps: FactList<string>;
  limits: string[];
};

const HELD = new Set(["received", "accessible", "publication_observed", "format_incomplete"]);
const ESTABLISHED_TERMINAL = new Set(["finished", "error", "cancelled"]);

function factList<T>(value: T[] | null | undefined, known: boolean): FactList<T> {
  if (!known || value == null) return { state: "unknown", items: [] };
  if (value.length === 0) return { state: "empty", items: [] };
  return { state: "listed", items: value };
}

function held(availability: string | null | undefined): boolean {
  return HELD.has(availability ?? "");
}

export function assessRealizationDossier(input: {
  attemptId: string;
  status: string;
  contractId?: string | null;
  contractVersion?: number | null;
  contractFingerprint?: string | null;
  interventionId?: string | null;
  qualificationPresent?: boolean;
  noraAnalysisPresent?: boolean;
  manifest?: {
    filesCreated?: string[];
    filesModified?: string[];
    filesDeleted?: string[];
    filesMoved?: Array<string | { from: string; to: string }>;
    testsDeclared?: string[];
    testsCaptured?: string[];
    gaps?: string[];
  } | null;
  live: DossierLive;
}): RealizationDossier {
  const triple = input.live.tripleRestitution ?? null;
  const terminal = input.live.terminalStatus ?? null;
  const established =
    ESTABLISHED_TERMINAL.has(terminal ?? "") ||
    input.status === "COMPLETED" ||
    input.status === "FAILED";
  const sdkHeld =
    held(triple?.sdk?.availability) || Boolean(input.live.sdkOriginalReport?.contentFingerprint);
  const handoffHeld = held(triple?.handoff?.availability) || Boolean(input.live.restitutionHandoffId);
  const productionsHeld =
    held(triple?.productions?.availability) ||
    (triple?.productionRefs ?? []).some((item) => held(item.availability));
  const heldCount = [sdkHeld, handoffHeld, productionsHeld].filter(Boolean).length;
  const forming =
    !established &&
    (input.live.restitutionPipelineStatus === "COLLECTING" ||
      input.live.restitutionPipelineStatus === "QUALIFYING");
  let availability: RealizationDossierAvailability = "none";
  if (forming) availability = "forming";
  else if (established && heldCount === 3) availability = "available";
  else if (established) availability = "partial";
  const knownManifest = input.manifest != null;
  return {
    attemptId: input.attemptId,
    availability,
    contractId: input.contractId ?? null,
    contractVersion: input.contractVersion ?? null,
    contractFingerprint: input.contractFingerprint ?? null,
    interventionId: input.interventionId ?? null,
    terminalStatus: terminal,
    pipelineStatus: input.live.restitutionPipelineStatus ?? null,
    qualification: input.qualificationPresent ? "present" : "pending",
    noraAnalysis: input.noraAnalysisPresent ? "present" : "not_produced",
    restitutions: {
      sdk: {
        availability: triple?.sdk?.availability ?? (sdkHeld ? "received" : "not_received"),
        fingerprint: input.live.sdkOriginalReport?.contentFingerprint ?? triple?.sdk?.contentFingerprint ?? null,
      },
      handoff: {
        availability: triple?.handoff?.availability ?? (handoffHeld ? "received" : "not_received"),
        commitSha: triple?.handoff?.commitSha ?? null,
      },
      productions: {
        availability: triple?.productions?.availability ?? (productionsHeld ? "accessible" : "not_observed"),
        bounded: triple?.productions?.bounded === true,
      },
    },
    filesCreated: factList(input.manifest?.filesCreated, knownManifest),
    filesModified: factList(input.manifest?.filesModified, knownManifest),
    filesDeleted: factList(input.manifest?.filesDeleted, knownManifest),
    filesMoved: factList(
      input.manifest?.filesMoved?.map((item) =>
        typeof item === "string" ? item : `${item.from} → ${item.to}`,
      ),
      knownManifest,
    ),
    testsDeclared: factList(input.manifest?.testsDeclared, knownManifest),
    testsCaptured: factList(input.manifest?.testsCaptured, knownManifest),
    gaps: factList(input.manifest?.gaps, knownManifest),
    limits: [
      "QUALIFICATION_D8_NOT_THIS_CYCLE",
      "NORA_ANALYSIS_NOT_THIS_CYCLE",
      ...(triple?.productions?.bounded ? ["GIT_COMPARISON_BOUNDED"] : []),
    ],
  };
}

export function dossierIsListed(availability: RealizationDossierAvailability): boolean {
  return availability !== "none";
}
```

## Fichier créé — realization-dossier.test.ts

```ts
import { describe, expect, it } from "vitest";
import { assessRealizationDossier, dossierIsListed } from "../../src/domains/execution/realization-dossier";

const held = {
  sdk: { availability: "received" },
  handoff: { availability: "accessible", commitSha: "abc" },
  productions: { availability: "accessible", bounded: true },
};

describe("realization dossier", () => {
  it("does not invent a dossier for a prepared attempt", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_prepared",
      status: "PREPARED",
      contractId: "tctr_a",
      live: {},
    });
    expect(dossier.availability).toBe("none");
    expect(dossierIsListed(dossier.availability)).toBe(false);
    expect(dossier.qualification).toBe("pending");
    expect(dossier.filesCreated.state).toBe("unknown");
  });

  it("keeps a partial dossier when the report exists and the handoff does not", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_partial",
      status: "COMPLETED",
      contractId: "tctr_a",
      contractVersion: 1,
      live: {
        terminalStatus: "finished",
        sdkOriginalReport: { contentFingerprint: "sha" },
        tripleRestitution: {
          sdk: { availability: "received", contentFingerprint: "sha" },
          handoff: { availability: "not_received" },
          productions: { availability: "inaccessible" },
        },
      },
    });
    expect(dossier.availability).toBe("partial");
    expect(dossier.restitutions.sdk.availability).toBe("received");
    expect(dossier.restitutions.handoff.availability).toBe("not_received");
    expect(dossier.qualification).toBe("pending");
    expect(dossier.noraAnalysis).toBe("not_produced");
  });

  it("lists an available dossier from three held restitutions without a qualification", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_full",
      status: "COMPLETED",
      contractId: "tctr_b",
      contractVersion: 2,
      contractFingerprint: "fp",
      live: { terminalStatus: "finished", tripleRestitution: held },
      manifest: { filesCreated: ["a.ts"], filesModified: [], testsDeclared: ["vitest"], testsCaptured: [] },
    });
    expect(dossier.availability).toBe("available");
    expect(dossier.filesCreated).toEqual({ state: "listed", items: ["a.ts"] });
    expect(dossier.filesModified.state).toBe("empty");
    expect(dossier.testsCaptured.state).toBe("empty");
    expect(dossier.qualification).toBe("pending");
  });

  it("does not treat an ambiguous run as a finished or failed dossier", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_ambiguous",
      status: "AMBIGUOUS",
      live: {},
    });
    expect(dossier.availability).toBe("none");
  });

  it("keeps a failed established attempt consultable from the pieces received", () => {
    const dossier = assessRealizationDossier({
      attemptId: "efx_failed",
      status: "FAILED",
      live: { terminalStatus: "error", tripleRestitution: { sdk: { availability: "received" }, handoff: { availability: "not_received" }, productions: { availability: "not_observed" } } },
    });
    expect(dossier.availability).toBe("partial");
    expect(dossier.terminalStatus).toBe("error");
  });

  it("does not merge two attempts", () => {
    const first = assessRealizationDossier({ attemptId: "efx_1", status: "COMPLETED", contractId: "tctr_1", contractVersion: 1, live: { terminalStatus: "finished", tripleRestitution: held } });
    const second = assessRealizationDossier({ attemptId: "efx_2", status: "COMPLETED", contractId: "tctr_1", contractVersion: 2, live: { terminalStatus: "finished" } });
    expect(first.attemptId).not.toBe(second.attemptId);
    expect(first.contractVersion).toBe(1);
    expect(second.contractVersion).toBe(2);
    expect(second.availability).toBe("partial");
  });
});
```

## Diff publié 519a9bfc..cc8a429b

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 0b1d6a11..9733b592 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,23 @@
+## delivery_id: DELIV-2026-12-01-ML5-L3-C1-REALIZATION-DOSSIER
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — cycle 1, consolidation du dossier de réalisation
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `519a9bfcb39ebf90cdb4d55b6bd9446da1485957`
+- **commit**: `feat(next): consolidate realization dossier and evidence access`. Le SHA résultant est consigné dans le handoff, pas dans ce journal.
+- **schema_revision**: inchangé, `031`. Aucune migration. Aucune nouvelle table.
+- **runtime**: le runtime DEV est actualisé après publication. La corrélation SHA/build figure dans le handoff.
+- **scope**: projection du dossier sur les restitutions existantes, sans qualification D8 fictive. Liste, compteur et consultation partagent la même disponibilité.
+- **reserves**: qualification D8 et analyse Nora restent au cycle 2. Comparaison Git bornée. CI non exécutée. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
+## delivery_id: DELIV-2026-12-01-ML5-LOT2-PUBLISHED
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV
+- **constat**: le candidat `519a9bfcb39ebf90cdb4d55b6bd9446da1485957` a été publié et accepté en DEV avec les réserves documentées du lot 2. Les preuves historiques ci-dessous ne sont pas réécrites.
+- **classe**: NO RELEASE
+
 ## delivery_id: DELIV-2026-12-01-ML5-LOT2-AUTHORITY
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index a64028b2..99c97925 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,4 +1,8 @@
[blank-context]
+## Dossier de réalisation — 1er décembre 2026
+
+Le dossier consultable est une projection des restitutions déjà conservées. Une tentative préparée ou seulement autorisée n'apparaît pas comme bilan. Une tentative terminée, arrêtée ou échouée dont l'état est établi reste consultable même si la qualification D8 et l'analyse Nora sont absentes. Un inventaire absent n'est pas affiché comme un zéro constaté. Aucune nouvelle table. Le cycle 2 n'est pas implémenté.
+
 ## Calque visuel — 1er décembre 2026
[blank-context]
 Le conteneur d'activité est fixé à 191 px et défile en interne. Les trois restitutions partagent une colonne d'état. Les commandes restent dans une zone distincte. Le vert n'est plus appliqué à tous les états. Le lot 2 n'est pas clos.
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
index be7f8f82..42a872e5 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
@@ -19,9 +19,93 @@ import {
   verifyNewProofRef,
 } from "@/domains/proofs/proof-ref-verify";
 import { listEvidenceCapturesForAttempt } from "@/domains/proofs/evidence-captures";
+import { assessRealizationDossier } from "@/domains/execution/realization-dossier";
 import { requireStudioSession } from "@/domains/identity/session";
 import { newId } from "@/lib/ids";
 import { studioErrorResponse, StudioError } from "@/lib/http-errors";
+import type { CursorLiveProjection } from "@/domains/execution/types";
+
+function assessDossierForRow(
+  attemptId: string,
+  row: { status: string; planJson: string; resultJson: string } | undefined,
+  qualificationPresent: boolean,
+  noraAnalysisPresent: boolean,
+  manifest: HandoffManifest | null,
+) {
+  let live: CursorLiveProjection = {};
+  let plan: { contractId?: string; contractVersion?: number; contractFingerprint?: string; interventionId?: string } = {};
+  try {
+    live = JSON.parse(row?.resultJson || "{}") as CursorLiveProjection;
+  } catch {
+    live = {};
+  }
+  try {
+    plan = JSON.parse(row?.planJson || "{}") as typeof plan;
+  } catch {
+    plan = {};
+  }
+  return assessRealizationDossier({
+    attemptId,
+    status: row?.status ?? "UNKNOWN",
+    contractId: plan.contractId ?? null,
+    contractVersion: plan.contractVersion ?? null,
+    contractFingerprint: plan.contractFingerprint ?? null,
+    interventionId: plan.interventionId ?? null,
+    qualificationPresent,
+    noraAnalysisPresent,
+    manifest,
+    live,
+  });
+}
+
+function consultationDossier(input: {
+  attemptId: string;
+  assessed: ReturnType<typeof assessDossierForRow>;
+  handoff: { id: string; status: string; integrityHash: string | null } | undefined;
+  manifest: HandoffManifest | null;
+  live: Record<string, unknown>;
+  planContractId: string | null;
+}) {
+  const listed = (state: string, items: string[] | undefined) =>
+    state === "unknown" ? undefined : items ?? [];
+  return {
+    attemptId: input.attemptId,
+    contractId: input.planContractId,
+    handoffId: input.handoff?.id ?? null,
+    handoffStatus: input.handoff?.status ?? "MISSING",
+    dossierVersion:
+      typeof input.live.restitutionDossierVersion === "number" ? input.live.restitutionDossierVersion : null,
+    integrityHash: input.handoff?.integrityHash ?? null,
+    filesCreated: listed(input.assessed.filesCreated.state, input.manifest?.filesCreated),
+    filesModified: listed(input.assessed.filesModified.state, input.manifest?.filesModified),
+    filesObserved: input.manifest?.filesObserved,
+    filesConsulted: input.manifest?.filesConsulted,
+    testsDeclared: listed(input.assessed.testsDeclared.state, input.manifest?.testsDeclared),
+    testsCaptured: listed(input.assessed.testsCaptured.state, input.manifest?.testsCaptured),
+    gaps: listed(input.assessed.gaps.state, input.manifest?.gaps),
+    sourcesConsulted: input.manifest?.sourcesConsulted,
+    git: input.manifest?.git
+      ? {
+          branch: input.manifest.git.branch ?? null,
+          baseRef: input.manifest.git.baseSha ?? null,
+          tipSha: input.manifest.git.tipSha ?? null,
+          remoteSha: null,
+        }
+      : null,
+    terminalStatus: typeof input.live.terminalStatus === "string" ? input.live.terminalStatus : null,
+    pipelineStatus:
+      typeof input.live.restitutionPipelineStatus === "string" ? input.live.restitutionPipelineStatus : null,
+    availability: input.assessed.availability,
+    qualificationState: input.assessed.qualification,
+    noraAnalysis: input.assessed.noraAnalysis,
+    restitutions: input.assessed.restitutions,
+    filesCreatedState: input.assessed.filesCreated.state,
+    filesModifiedState: input.assessed.filesModified.state,
+    testsDeclaredState: input.assessed.testsDeclared.state,
+    testsCapturedState: input.assessed.testsCaptured.state,
+    limits: input.assessed.limits,
+  };
+}
[blank-context]
 export async function GET(
   _req: Request,
@@ -48,36 +132,45 @@ export async function GET(
         )
         .limit(1)
     )[0];
-    if (!row) return NextResponse.json({ status: "MISSING", qualification: null });
-    const markdown = row.noraAnalysisMarkdown;
-    let history: unknown[] = [];
-    try {
-      history = JSON.parse(row.historyJson || "[]") as unknown[];
-    } catch {
-      history = [];
-    }
+    const attemptRow = (
+      await db
+        .select()
+        .from(effectAttempts)
+        .where(
+          and(
+            eq(effectAttempts.id, attemptId),
+            eq(effectAttempts.projectId, projectId),
+            eq(effectAttempts.pilotId, session.pilotId),
+          ),
+        )
+        .limit(1)
+    )[0];
     const handoff = (
       await db
         .select()
         .from(realizationHandoffs)
-        .where(eq(realizationHandoffs.attemptId, attemptId))
+        .where(
+          and(
+            eq(realizationHandoffs.attemptId, attemptId),
+            eq(realizationHandoffs.projectId, projectId),
+            eq(realizationHandoffs.pilotId, session.pilotId),
+          ),
+        )
         .limit(1)
     )[0];
     let manifest: HandoffManifest | null = null;
     try {
-      manifest = handoff
-        ? (JSON.parse(handoff.manifestJson || "{}") as HandoffManifest)
-        : null;
+      manifest = handoff ? (JSON.parse(handoff.manifestJson || "{}") as HandoffManifest) : null;
     } catch {
       manifest = null;
     }
-    const attemptRow = (
-      await db
-        .select()
-        .from(effectAttempts)
-        .where(eq(effectAttempts.id, attemptId))
-        .limit(1)
-    )[0];
+    const assessed = assessDossierForRow(
+      attemptId,
+      attemptRow,
+      Boolean(row),
+      Boolean(row?.noraAnalysisMarkdown),
+      manifest,
+    );
     let live: Record<string, unknown> = {};
     let planContractId: string | null = null;
     try {
@@ -86,17 +179,28 @@ export async function GET(
       live = {};
     }
     try {
-      const plan = JSON.parse(attemptRow?.planJson || "{}") as {
-        contractId?: string;
-      };
-      planContractId = plan.contractId ?? null;
+      planContractId = (JSON.parse(attemptRow?.planJson || "{}") as { contractId?: string }).contractId ?? null;
     } catch {
       planContractId = null;
     }
-    const dossierVersion =
-      typeof live.restitutionDossierVersion === "number"
-        ? live.restitutionDossierVersion
-        : null;
+    const dossier = consultationDossier({
+      attemptId,
+      assessed,
+      handoff,
+      manifest,
+      live,
+      planContractId,
+    });
+    if (!row) {
+      return NextResponse.json({ status: "MISSING", qualification: null, dossier });
+    }
+    const markdown = row.noraAnalysisMarkdown;
+    let history: unknown[] = [];
+    try {
+      history = JSON.parse(row.historyJson || "[]") as unknown[];
+    } catch {
+      history = [];
+    }
     return NextResponse.json({
       status: row.status,
       qualification: {
@@ -109,30 +213,7 @@ export async function GET(
         limits: JSON.parse(row.limitsJson || "[]"),
         history,
         updatedAt: row.updatedAt?.toISOString() ?? null,
-        // C23 — structured dossier projection for Figma 12.08–12.13 (honest MISSING/N/A).
-        dossier: {
-          attemptId,
-          contractId: planContractId,
-          handoffId: handoff?.id ?? null,
-          handoffStatus: handoff?.status ?? "MISSING",
-          dossierVersion,
-          integrityHash: handoff?.integrityHash ?? null,
-          filesCreated: manifest?.filesCreated ?? [],
-          filesModified: manifest?.filesModified ?? [],
-          filesObserved: manifest?.filesObserved ?? [],
-          filesConsulted: manifest?.filesConsulted ?? [],
-          testsDeclared: manifest?.testsDeclared ?? [],
-          testsCaptured: manifest?.testsCaptured ?? [],
-          gaps: manifest?.gaps ?? [],
-          sourcesConsulted: manifest?.sourcesConsulted ?? [],
-          git: manifest?.git ?? null,
-          terminalStatus:
-            typeof live.terminalStatus === "string" ? live.terminalStatus : null,
-          pipelineStatus:
-            typeof live.restitutionPipelineStatus === "string"
-              ? live.restitutionPipelineStatus
-              : null,
-        },
+        dossier,
       },
     });
   } catch (e) {
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 9a3617ed..151c9410 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -36,6 +36,7 @@ import {
   type BilanTab,
 } from "./RealizationBilan";
 import type { D8Rubric } from "@/domains/proofs/cursor-qualify";
+import { assessRealizationDossier, dossierIsListed } from "@/domains/execution/realization-dossier";
[blank-context]
 type AttemptRow = {
   attemptId: string;
@@ -51,6 +52,7 @@ type AttemptRow = {
     runId?: string | null;
     limits?: string[];
     restitutionHandoffId?: string | null;
+    restitutionPipelineStatus?: string | null;
     stopRequestedAt?: string | null;
     stopObservedAt?: string | null;
     sendRequestedAt?: string | null;
@@ -185,6 +187,16 @@ function restitutionAvailabilityLabel(value: string | undefined): string {
   return labels[value ?? ""] ?? "non reçu";
 }
[blank-context]
+function dossierAvailability(attempt: AttemptRow) {
+  return assessRealizationDossier({
+    attemptId: attempt.attemptId,
+    status: attempt.status,
+    contractId: attempt.plan.contractId,
+    contractVersion: attempt.plan.contractVersion,
+    live: attempt.live,
+  }).availability;
+}
+
 export function CursorRealizationSurface(props: {
   projectId: string;
   projectName?: string | null;
@@ -649,6 +661,7 @@ export function CursorRealizationSurface(props: {
       );
       const j = (await res.json().catch(() => ({}))) as {
         status?: string;
+        dossier?: BilanDossierStructured | null;
         qualification?: {
           id?: string;
           verdict: string;
@@ -670,6 +683,26 @@ export function CursorRealizationSurface(props: {
         handoffReceived &&
         resumeMissing(j.qualification?.rubrics);
[blank-context]
+      const readableDossier = j.dossier ?? j.qualification?.dossier ?? null;
+      if (
+        needsFirstCreate &&
+        readableDossier &&
+        (readableDossier.availability === "partial" ||
+          readableDossier.availability === "available" ||
+          readableDossier.availability === "forming")
+      ) {
+        setBilan({
+          verdict: "Qualification en attente",
+          rubrics: [],
+          limits: ["QUALIFICATION_NOT_RUN"],
+          noraAnalysisMarkdown: null,
+          noraAnalysisKind: null,
+          dossier: readableDossier,
+        });
+        setPendingRequalify(null);
+        setStatus("Dossier consultable. La qualification D8 et l'analyse Nora ne sont pas produites dans cette lecture.");
+        return;
+      }
       if (needsFirstCreate) {
         // If handoff is already RECEIVED, allow explicit qualify CTA; otherwise
         // keep selected attempt visible and surface honest in-progress status.
@@ -874,7 +907,8 @@ export function CursorRealizationSurface(props: {
     contracts.map((contract) => contract.interventionId).filter((id): id is string => !!id),
   ).size;
   const logicalContractCount = new Set(contracts.map((contract) => contract.contractKey)).size;
-  const dossierCount = attempts.filter((attempt) => !!attempt.live.restitutionHandoffId).length;
+  const listedDossiers = attempts.filter((attempt) => dossierIsListed(dossierAvailability(attempt)));
+  const dossierCount = listedDossiers.length;
   const interventionTitle = new Map(interventions.map((item) => [item.id, item.title]));
   const contractGroups = new Map<string, ContractRow[]>();
   for (const contract of contracts) {
@@ -1349,7 +1383,7 @@ export function CursorRealizationSurface(props: {
                   const bilanCount = attempts.filter(
                     (attempt) =>
                       visibleRows.some((contract) => contract.id === attempt.plan.contractId) &&
-                      attempt.live.restitutionHandoffId,
+                      dossierIsListed(dossierAvailability(attempt)),
                   ).length;
                   return (
                   <li key={`iv-${interventionId}`} className="fig-tree-item">
@@ -1967,11 +2001,11 @@ export function CursorRealizationSurface(props: {
             <p className="fig-travail-viewer-meta">
               Bilans et preuves qualifiées par intervention
             </p>
-            {attempts.length === 0 ? (
-              <p className="muted">Aucune tentative Cursor pour ce projet.</p>
+            {listedDossiers.length === 0 ? (
+              <p className="muted">Aucun dossier de réalisation pour ce projet.</p>
             ) : (
               <ul className="fig-results-bilans-ul">
-                {attempts.map((a) => {
+                {listedDossiers.map((a) => {
                   const selected = selectedAttempt?.attemptId === a.attemptId;
                   return (
                     <li
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
index 67ebf75e..dd4c70db 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationBilan.tsx
@@ -39,12 +39,31 @@ export type BilanDossierStructured = {
     baseRef?: string | null;
     remoteSha?: string | null;
   } | null;
+  restitutions?: {
+    sdk?: { availability?: string; fingerprint?: string | null };
+    handoff?: { availability?: string; commitSha?: string | null };
+    productions?: { availability?: string; bounded?: boolean };
+  };
   terminalStatus?: string | null;
   pipelineStatus?: string | null;
+  availability?: "none" | "forming" | "partial" | "available";
+  qualificationState?: "present" | "pending";
+  noraAnalysis?: "present" | "not_produced";
+  filesCreatedState?: "listed" | "empty" | "unknown" | "not_applicable";
+  filesModifiedState?: "listed" | "empty" | "unknown" | "not_applicable";
+  testsDeclaredState?: "listed" | "empty" | "unknown" | "not_applicable";
+  testsCapturedState?: "listed" | "empty" | "unknown" | "not_applicable";
 };
[blank-context]
-function listOrMissing(items: string[] | undefined, emptyLabel = "MISSING"): string {
-  if (!items || items.length === 0) return emptyLabel;
+function listOrMissing(
+  items: string[] | undefined,
+  emptyLabel = "non établi",
+  state?: "listed" | "empty" | "unknown" | "not_applicable",
+): string {
+  if (state === "empty") return "aucun élément constaté";
+  if (state === "not_applicable") return "non applicable";
+  if (state === "unknown" || !items) return "non établi";
+  if (items.length === 0) return emptyLabel;
   return items.join(", ");
 }
[blank-context]
@@ -112,12 +131,16 @@ export function RealizationBilan(props: {
       ? "Conformité démontrée"
       : props.verdict === "PARTIAL"
         ? "Preuves incomplètes"
-        : props.verdict || "UNKNOWN";
+        : props.verdict === "Qualification en attente"
+      ? "Qualification en attente"
+      : props.verdict || "UNKNOWN";
   const noraLabel =
     props.noraAnalysisKind === "NORA_COGNITIVE"
       ? "Réservé · consultatif"
       : props.noraAnalysisKind === "DETERMINISTIC_SYNTHESIS"
         ? "Synthèse déterministe (≠ Nora LIVE)"
+        : d?.noraAnalysis === "not_produced"
+        ? "Non produite"
         : "Analyse absente";
[blank-context]
   const noraBody =
@@ -201,7 +224,7 @@ export function RealizationBilan(props: {
               facts={[
                 rubricText(byKey, "prevu", "Attendu : non renseigné"),
                 rubricText(byKey, "realise", "Réalisé déclaré : MISSING"),
-                `Créés ${listOrMissing(d?.filesCreated, "0")} · Modifiés ${listOrMissing(d?.filesModified, "0")}`,
+                `Créés ${listOrMissing(d?.filesCreated, "non établi", d?.filesCreatedState)} · Modifiés ${listOrMissing(d?.filesModified, "non établi", d?.filesModifiedState)}`,
                 `Portée : ${d?.contractId ?? "contrat UNKNOWN"}`,
               ]}
             />
@@ -209,8 +232,8 @@ export function RealizationBilan(props: {
               testId="bilan-rubric-evaluation"
               rubrique="TESTS ET VALIDATIONS"
               facts={[
-                `Déclarés : ${listOrMissing(d?.testsDeclared)}`,
-                `Capturés : ${listOrMissing(d?.testsCaptured)}`,
+                `Déclarés : ${listOrMissing(d?.testsDeclared, "non établi", d?.testsDeclaredState)}`,
+                `Capturés : ${listOrMissing(d?.testsCaptured, "non établi", d?.testsCapturedState)}`,
                 rubricText(
                   byKey,
                   "evaluation",
@@ -224,7 +247,8 @@ export function RealizationBilan(props: {
               rubrique="GIT ET CONTINUITÉ"
               facts={[
                 `Branche / base : ${d?.git?.branch ?? "N/A"} / ${d?.git?.baseRef ?? "N/A"}`,
-                `SHA local déclaré : ${d?.git?.tipSha ?? "N/A"}`,
+                `SHA de travail : ${d?.git?.tipSha ?? "non établi"}`,
+                `Handoff : ${d?.restitutions?.handoff?.commitSha ?? "non établi"}`,
                 `SHA distant vérifié : ${d?.git?.remoteSha ?? "non constaté"}`,
                 "Aucun PR, merge ni promotion induits",
               ]}
@@ -357,10 +381,14 @@ export function RealizationBilan(props: {
               })}
               {!d?.testsDeclared?.length ? (
                 <div className="fig-bilan-table-row is-empty">
-                  <span>Aucun test déclaré</span>
+                  <span>
+                    {d?.testsDeclaredState === "empty"
+                      ? "Aucun test déclaré"
+                      : "Inventaire des tests non établi"}
+                  </span>
                   <span>—</span>
                   <span>—</span>
-                  <span>UNKNOWN</span>
+                  <span>{d?.testsDeclaredState === "empty" ? "constaté" : "non établi"}</span>
                 </div>
               ) : null}
             </div>
@@ -395,9 +423,9 @@ export function RealizationBilan(props: {
             <ProofCard
               rubrique="TESTS ET LOGS"
               facts={[
-                `Déclarés : ${listOrMissing(d?.testsDeclared)}`,
-                `Capturés : ${listOrMissing(d?.testsCaptured)}`,
-                rubricText(byKey, "sources", "Sources : MISSING"),
+                `Déclarés : ${listOrMissing(d?.testsDeclared, "non établi", d?.testsDeclaredState)}`,
+                `Capturés : ${listOrMissing(d?.testsCaptured, "non établi", d?.testsCapturedState)}`,
+                rubricText(byKey, "sources", "Sources : non établies"),
                 "Logs : accessibles selon droits",
               ]}
             />
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-dossier.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-dossier.ts
new file mode 100644
index 00000000..0d58fbfe
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-dossier.ts
@@ -0,0 +1,153 @@
+type DossierLive = {
+  terminalStatus?: string | null;
+  restitutionPipelineStatus?: string | null;
+  restitutionHandoffId?: string | null;
+  sdkOriginalReport?: { contentFingerprint?: string | null } | null;
+  tripleRestitution?: {
+    sdk?: { availability?: string | null; contentFingerprint?: string | null } | null;
+    handoff?: { availability?: string | null; commitSha?: string | null } | null;
+    productions?: { availability?: string | null; bounded?: boolean | null } | null;
+    productionRefs?: Array<{ availability?: string | null }> | null;
+  } | null;
+  providerInvokedAt?: string | null;
+};
+
+/** Consultable realization dossier. Distinct from a D8 qualification and from Nora's avis. */
+export type RealizationDossierAvailability = "none" | "forming" | "partial" | "available";
+
+export type FactState = "listed" | "empty" | "unknown" | "not_applicable";
+
+export type FactList<T> = {
+  state: FactState;
+  items: T[];
+};
+
+export type RealizationDossier = {
+  attemptId: string;
+  availability: RealizationDossierAvailability;
+  contractId: string | null;
+  contractVersion: number | null;
+  contractFingerprint: string | null;
+  interventionId: string | null;
+  terminalStatus: string | null;
+  pipelineStatus: string | null;
+  qualification: "present" | "pending";
+  noraAnalysis: "present" | "not_produced";
+  restitutions: {
+    sdk: { availability: string; fingerprint: string | null };
+    handoff: { availability: string; commitSha: string | null };
+    productions: { availability: string; bounded: boolean };
+  };
+  filesCreated: FactList<string>;
+  filesModified: FactList<string>;
+  filesDeleted: FactList<string>;
+  filesMoved: FactList<string>;
+  testsDeclared: FactList<string>;
+  testsCaptured: FactList<string>;
+  gaps: FactList<string>;
+  limits: string[];
+};
+
+const HELD = new Set(["received", "accessible", "publication_observed", "format_incomplete"]);
+const ESTABLISHED_TERMINAL = new Set(["finished", "error", "cancelled"]);
+
+function factList<T>(value: T[] | null | undefined, known: boolean): FactList<T> {
+  if (!known || value == null) return { state: "unknown", items: [] };
+  if (value.length === 0) return { state: "empty", items: [] };
+  return { state: "listed", items: value };
+}
+
+function held(availability: string | null | undefined): boolean {
+  return HELD.has(availability ?? "");
+}
+
+export function assessRealizationDossier(input: {
+  attemptId: string;
+  status: string;
+  contractId?: string | null;
+  contractVersion?: number | null;
+  contractFingerprint?: string | null;
+  interventionId?: string | null;
+  qualificationPresent?: boolean;
+  noraAnalysisPresent?: boolean;
+  manifest?: {
+    filesCreated?: string[];
+    filesModified?: string[];
+    filesDeleted?: string[];
+    filesMoved?: Array<string | { from: string; to: string }>;
+    testsDeclared?: string[];
+    testsCaptured?: string[];
+    gaps?: string[];
+  } | null;
+  live: DossierLive;
+}): RealizationDossier {
+  const triple = input.live.tripleRestitution ?? null;
+  const terminal = input.live.terminalStatus ?? null;
+  const established =
+    ESTABLISHED_TERMINAL.has(terminal ?? "") ||
+    input.status === "COMPLETED" ||
+    input.status === "FAILED";
+  const sdkHeld =
+    held(triple?.sdk?.availability) || Boolean(input.live.sdkOriginalReport?.contentFingerprint);
+  const handoffHeld = held(triple?.handoff?.availability) || Boolean(input.live.restitutionHandoffId);
+  const productionsHeld =
+    held(triple?.productions?.availability) ||
+    (triple?.productionRefs ?? []).some((item) => held(item.availability));
+  const heldCount = [sdkHeld, handoffHeld, productionsHeld].filter(Boolean).length;
+  const forming =
+    !established &&
+    (input.live.restitutionPipelineStatus === "COLLECTING" ||
+      input.live.restitutionPipelineStatus === "QUALIFYING");
+  let availability: RealizationDossierAvailability = "none";
+  if (forming) availability = "forming";
+  else if (established && heldCount === 3) availability = "available";
+  else if (established) availability = "partial";
+  const knownManifest = input.manifest != null;
+  return {
+    attemptId: input.attemptId,
+    availability,
+    contractId: input.contractId ?? null,
+    contractVersion: input.contractVersion ?? null,
+    contractFingerprint: input.contractFingerprint ?? null,
+    interventionId: input.interventionId ?? null,
+    terminalStatus: terminal,
+    pipelineStatus: input.live.restitutionPipelineStatus ?? null,
+    qualification: input.qualificationPresent ? "present" : "pending",
+    noraAnalysis: input.noraAnalysisPresent ? "present" : "not_produced",
+    restitutions: {
+      sdk: {
+        availability: triple?.sdk?.availability ?? (sdkHeld ? "received" : "not_received"),
+        fingerprint: input.live.sdkOriginalReport?.contentFingerprint ?? triple?.sdk?.contentFingerprint ?? null,
+      },
+      handoff: {
+        availability: triple?.handoff?.availability ?? (handoffHeld ? "received" : "not_received"),
+        commitSha: triple?.handoff?.commitSha ?? null,
+      },
+      productions: {
+        availability: triple?.productions?.availability ?? (productionsHeld ? "accessible" : "not_observed"),
+        bounded: triple?.productions?.bounded === true,
+      },
+    },
+    filesCreated: factList(input.manifest?.filesCreated, knownManifest),
+    filesModified: factList(input.manifest?.filesModified, knownManifest),
+    filesDeleted: factList(input.manifest?.filesDeleted, knownManifest),
+    filesMoved: factList(
+      input.manifest?.filesMoved?.map((item) =>
+        typeof item === "string" ? item : `${item.from} → ${item.to}`,
+      ),
+      knownManifest,
+    ),
+    testsDeclared: factList(input.manifest?.testsDeclared, knownManifest),
+    testsCaptured: factList(input.manifest?.testsCaptured, knownManifest),
+    gaps: factList(input.manifest?.gaps, knownManifest),
+    limits: [
+      "QUALIFICATION_D8_NOT_THIS_CYCLE",
+      "NORA_ANALYSIS_NOT_THIS_CYCLE",
+      ...(triple?.productions?.bounded ? ["GIT_COMPARISON_BOUNDED"] : []),
+    ],
+  };
+}
+
+export function dossierIsListed(availability: RealizationDossierAvailability): boolean {
+  return availability !== "none";
+}
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-dossier.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-dossier.test.ts
new file mode 100644
index 00000000..cf68c558
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/realization-dossier.test.ts
@@ -0,0 +1,91 @@
+import { describe, expect, it } from "vitest";
+import { assessRealizationDossier, dossierIsListed } from "../../src/domains/execution/realization-dossier";
+
+const held = {
+  sdk: { availability: "received" },
+  handoff: { availability: "accessible", commitSha: "abc" },
+  productions: { availability: "accessible", bounded: true },
+};
+
+describe("realization dossier", () => {
+  it("does not invent a dossier for a prepared attempt", () => {
+    const dossier = assessRealizationDossier({
+      attemptId: "efx_prepared",
+      status: "PREPARED",
+      contractId: "tctr_a",
+      live: {},
+    });
+    expect(dossier.availability).toBe("none");
+    expect(dossierIsListed(dossier.availability)).toBe(false);
+    expect(dossier.qualification).toBe("pending");
+    expect(dossier.filesCreated.state).toBe("unknown");
+  });
+
+  it("keeps a partial dossier when the report exists and the handoff does not", () => {
+    const dossier = assessRealizationDossier({
+      attemptId: "efx_partial",
+      status: "COMPLETED",
+      contractId: "tctr_a",
+      contractVersion: 1,
+      live: {
+        terminalStatus: "finished",
+        sdkOriginalReport: { contentFingerprint: "sha" },
+        tripleRestitution: {
+          sdk: { availability: "received", contentFingerprint: "sha" },
+          handoff: { availability: "not_received" },
+          productions: { availability: "inaccessible" },
+        },
+      },
+    });
+    expect(dossier.availability).toBe("partial");
+    expect(dossier.restitutions.sdk.availability).toBe("received");
+    expect(dossier.restitutions.handoff.availability).toBe("not_received");
+    expect(dossier.qualification).toBe("pending");
+    expect(dossier.noraAnalysis).toBe("not_produced");
+  });
+
+  it("lists an available dossier from three held restitutions without a qualification", () => {
+    const dossier = assessRealizationDossier({
+      attemptId: "efx_full",
+      status: "COMPLETED",
+      contractId: "tctr_b",
+      contractVersion: 2,
+      contractFingerprint: "fp",
+      live: { terminalStatus: "finished", tripleRestitution: held },
+      manifest: { filesCreated: ["a.ts"], filesModified: [], testsDeclared: ["vitest"], testsCaptured: [] },
+    });
+    expect(dossier.availability).toBe("available");
+    expect(dossier.filesCreated).toEqual({ state: "listed", items: ["a.ts"] });
+    expect(dossier.filesModified.state).toBe("empty");
+    expect(dossier.testsCaptured.state).toBe("empty");
+    expect(dossier.qualification).toBe("pending");
+  });
+
+  it("does not treat an ambiguous run as a finished or failed dossier", () => {
+    const dossier = assessRealizationDossier({
+      attemptId: "efx_ambiguous",
+      status: "AMBIGUOUS",
+      live: {},
+    });
+    expect(dossier.availability).toBe("none");
+  });
+
+  it("keeps a failed established attempt consultable from the pieces received", () => {
+    const dossier = assessRealizationDossier({
+      attemptId: "efx_failed",
+      status: "FAILED",
+      live: { terminalStatus: "error", tripleRestitution: { sdk: { availability: "received" }, handoff: { availability: "not_received" }, productions: { availability: "not_observed" } } },
+    });
+    expect(dossier.availability).toBe("partial");
+    expect(dossier.terminalStatus).toBe("error");
+  });
+
+  it("does not merge two attempts", () => {
+    const first = assessRealizationDossier({ attemptId: "efx_1", status: "COMPLETED", contractId: "tctr_1", contractVersion: 1, live: { terminalStatus: "finished", tripleRestitution: held } });
+    const second = assessRealizationDossier({ attemptId: "efx_2", status: "COMPLETED", contractId: "tctr_1", contractVersion: 2, live: { terminalStatus: "finished" } });
+    expect(first.attemptId).not.toBe(second.attemptId);
+    expect(first.contractVersion).toBe(1);
+    expect(second.contractVersion).toBe(2);
+    expect(second.availability).toBe("partial");
+  });
+});
```
