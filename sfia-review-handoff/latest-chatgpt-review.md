# Review Pack — C1 Contrat et obligations de restitution

Date : 2026-11-30 10:10 Europe/Paris
Autorité : Morris
Exécutant : Cursor
Profil : Critical
Cycle : 8 Delivery
Périmètre : projects/sfia-studio-next
Branche : sfia/next-ml5-integrated-delivery-20261123

## Verdict

C1 — READY FOR CRITICAL REVIEW WITH DOCUMENTED RESERVES

C2 n'est pas construit et n'est pas autorisé.

## Git Truth

Initial
- HEAD local et distant : 50247ab226ec7c9eb894cbc2dee89409e6cd251b
- Tree : a32bb6b36ea3d9b1a58c84699ad5e6095cd83862
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Branche documentaire : 078510876986d1cbacc65f3656a909d5f6f5fbc7
- Handoff d'entrée : c054dd634da9e391ca5a36c929d788c7a25622c3
- Blob handoff d'entrée : 6e198d30fe3ae5a3ad23d9e9da5e842bb237a2da
- Worktree : /Users/morris/Projects/sfia-wt-next-ml5-20261123
- Aucun staged. Temporaires historiques non commités.

Final
- HEAD : 69f36cb4ae0b2acf5d66feb461d1a6c106342dab
- Tree : 4b777cb65251f6c0c29fc50688053f1da6f3eab8
- Parent : 50247ab226ec7c9eb894cbc2dee89409e6cd251b
- Push fast-forward vérifié par ls-remote.
- Aucune PR. Aucun push de main. CI NOT RUN — BY MANDATE.

## Environnement

DEV observé avant le cycle : node 97432, 127.0.0.1:3100, build MHsAhKIEKi6qKeVIKB1ap, source 50247ab2. Ce build n'a pas été redémarré. Il ne sert pas le commit C1.
RECETTE observée : node 68594, 127.0.0.1:3200, worktree sfia-workspace-next-ml5-recette-build-61976b98be2d. Aucune action.
PostgreSQL : 5433 et 5434 en écoute. Schéma attendu 031, confirmé par le test de dispatch.
Versioning : 0.0.0-dev, NO RELEASE. product-version.ts non modifié.

## Ce qui est construit

Nora continue de produire la mission, les critères et les preuves. Studio ajoute ensuite, dans les structures déjà persistées :

- acceptance.commonObligations : rapport SDK, Review Handoff produit, productions Git. Les trois textes sont canoniques. Une paraphrase client ne qualifie pas.
- gitScope : dépôt, référence de base, SHA de base, branche de restitution sfia/restitution, règle de dossier restitution/<contractKey>/<attemptId>, opérations create_branch, commit, push. Pull request, merge et force-push ne font pas partie des opérations.
- Une mission en lecture conserve required et businessMutation à faux. La restitution reste exigée.
- READY est refusé si une obligation manque, si la destination est incomplète, ou si elle est contradictoire.
- Un contrat historique sans ces champs garde son empreinte. S'il est encore READY, une nouvelle préparation est refusée.
- dispatchCursorRun refuse LIVE avant l'import du SDK. dispatchCursorExecution refuse un plan LIVE, un mode résolu LIVE, ou une divergence, avant l'appel fournisseur. Aucun succès fictif n'est écrit dans ce refus.

La transmission vers Cursor reste l'instruction seule. C'est la dette assumée. Sa sortie est C2.

## Réserves

1. Le SHA de base n'est pas observé. resolve laisse baseSha nul. Un contrat Nora rattaché à un dépôt réel reste donc DRAFT, cause GIT_DESTINATION_ABSENT, même lorsque le dépôt, la branche et la règle de dossier sont inscrits. Exit : observer le SHA par le chemin de lecture déjà existant, sans l'inventer.
2. Les six frames Figma 12.02c, 12.04c, 12.04d, 12.05c, 12.14c et 12.16c n'ont pas été extraites ni comparées au runtime. Le viewer affiche les obligations et la destination avec les composants existants. Ce n'est pas une preuve visuelle.
3. Les réserves du lot 1 restent ouvertes : requalification cognitive positive, parcours navigateur Q1 vers Q2, campagne métier neuve, traçabilité du manifeste, unicité d'autorité.
4. Le build DEV servi est encore MHsAhKIEKi6qKeVIKB1ap. Il ne contient pas C1.
5. DETERMINISTIC PROVEN n'est pas READY FOR REAL. Aucun Nora LIVE, aucun Cursor LIVE, aucun GitHub métier.

## Preuves exécutées

Unitaires, 30 tests au premier passage vert, puis 6 tests du fichier de restitution :
- tests/unit/ml5-restitution-obligations.test.ts
- tests/unit/ml5-contract-readiness.test.ts
- tests/unit/ml5-technical-contract.test.ts
- tests/unit/ml5-nora-contract-bridge.test.ts
- tests/unit/realization-presentation.test.ts

PostgreSQL, 36 puis le dispatch rejoué à 10 dont le refus d'un READY historique :
- tests/integration/ml5-cursor-dispatch.pg.test.ts
- tests/integration/ml5-contract-authority-requalification.pg.test.ts
- tests/integration/realization-contract-continuity.pg.test.ts
- tests/integration/realization-continuity-corrective.pg.test.ts

Non exécutés dans ce cycle : Playwright, comparaison Figma, build Next du commit C1, suites C21 à C24 rejouées seulement par compilation des fixtures. Les fixtures SCRIPTED passent par withScriptedRestitution, qui est le même applyCommonRestitution, avec une destination explicite de test. Ce n'est pas un dépôt produit.

tsc signale encore deux erreurs préexistantes dans le bloc LIVE désormais inatteignable de cursor-sdk-adapter.ts. Aucune erreur nouvelle sur les fichiers C1 après correction du rétrécissement de type.

## Matrice courte

- C1-01 à C1-03 : Nora inchangée, obligations ajoutées à côté. Prouvé par le test unitaire.
- C1-04 à C1-06 : destination structurée, mutation métier distinguée, dossier par tentative sous forme de règle. SHA réel non observé. Réserve 1.
- C1-07 à C1-11 : READY et nouvel effet refusés sans obligations. Empreinte historique stable. Prouvé.
- C1-12 à C1-13 : viewer et libellés. Pas de comparaison Figma. Réserve 2.
- C1-14 : applicabilité existante conservée. Les tests d'autorité passent.
- C1-15 : LIVE refusé avant fournisseur. Prouvé par dispatchCursorRun en mode LIVE.
- C1-16 : pas de reprise des finitions du lot 1.
- C1-17 : non démontré. Réserve 2.
- C1-18 : delivery-history et as-built mis à jour. Conception v0.10 et suivi ML5 de la branche documentaire non modifiés.
- C1-19 : pas de taux global. T-03 n'est pas démontré. La transmission intégrale est absente.
- C1-20 : candidat DEV 69f36cb4. Pas de promotion RECETTE.

## Fichiers créés

### restitution-obligations.ts

```
import type { TechnicalContractBody } from "./types";

/**
 * Canonical restitution obligations (C1).
 * Studio writes these texts. Nora's criteria and proofs stay beside them.
 * A client-supplied paraphrase is not accepted as the obligation.
 */
export const COMMON_RESTITUTION_OBLIGATIONS = {
  sdkReport:
    "Rapport SDK : synthèse avec les identités de corrélation, le réalisé et le non réalisé, le verdict déclaré, les tests et leurs résultats, les blocages et les réserves, l'état des publications, le dépôt, la branche, le SHA de base et le SHA de travail, ainsi que la référence immuable du Review Handoff et les pièces déterminantes.",
  reviewHandoff:
    "Review Handoff produit sur Git : mission, contrat, version et tentative, sources consultées, travaux détaillés, inventaire des créations, modifications, suppressions et déplacements, contenus ou références exactes, diffs et sections modifiées, commandes, tests et résultats, captures et pièces, écarts, risques, dette et condition de sortie, verdict déclaré et limites, manifeste exploitable pour une collecte ultérieure.",
  gitProductions:
    "Productions Git : publier les productions versionnables sur la destination autorisée. Pour un outil externe, conserver l'artefact natif dans son outil et publier sa référence exacte et ses preuves. Cette publication ne remplace ni le rapport SDK ni le Review Handoff.",
} as const;

export type RestitutionDestination = {
  repositoryFullName: string;
  baseRef: string;
  baseSha: string | null;
  workBranch: string;
  businessMutation: boolean;
  contradictory: boolean;
};

const RESTITUTION_BRANCH = "sfia/restitution";

export function restitutionFolderRule(contractKey: string): string {
  return `restitution/${contractKey}/<attemptId>`;
}

export function obligationsMatchCanonical(
  obligations: TechnicalContractBody["acceptance"]["commonObligations"],
): boolean {
  if (!obligations) return false;
  return (
    obligations.sdkReport === COMMON_RESTITUTION_OBLIGATIONS.sdkReport &&
    obligations.reviewHandoff === COMMON_RESTITUTION_OBLIGATIONS.reviewHandoff &&
    obligations.gitProductions === COMMON_RESTITUTION_OBLIGATIONS.gitProductions
  );
}

/**
 * Adds the three obligations and the resolved destination.
 * Does not invent a repository. Does not drop Nora's criteria or proofs.
 * Does not turn a read-only mission into a business-repository mutation.
 */
export function applyCommonRestitution(
  body: TechnicalContractBody,
  destination: RestitutionDestination | null,
  contractKey: string,
): TechnicalContractBody {
  const businessMutation = body.gitScope?.required === true;
  const proposed = body.gitScope?.repositoryFullName?.trim() || null;
  const contradicts =
    Boolean(destination?.contradictory) ||
    Boolean(proposed && destination && proposed !== destination.repositoryFullName);
  const established = destination && !contradicts ? destination : null;
  return {
    ...body,
    acceptance: {
      criteria: [...body.acceptance.criteria],
      expectedProofs: [...body.acceptance.expectedProofs],
      commonObligations: { ...COMMON_RESTITUTION_OBLIGATIONS },
    },
    gitScope: {
      required: businessMutation,
      determinantUnknown: false,
      repositoryFullName: established?.repositoryFullName ?? null,
      baseRef: established?.baseRef ?? null,
      baseSha: established?.baseSha ?? null,
      workBranch: established ? RESTITUTION_BRANCH : null,
      restitutionFolderRule: restitutionFolderRule(contractKey),
      publicationOps: ["create_branch", "commit", "push"],
      businessMutation,
      contradictory: contradicts,
    },
  };
}

export function restitutionBlockedReasons(body: TechnicalContractBody): string[] {
  const reasons: string[] = [];
  if (!obligationsMatchCanonical(body.acceptance.commonObligations)) {
    reasons.push("COMMON_OBLIGATIONS_ABSENT");
  }
  const git = body.gitScope;
  const repo = git?.repositoryFullName?.trim() ?? "";
  const baseRef = git?.baseRef?.trim() ?? "";
  const workBranch = git?.workBranch?.trim() ?? "";
  const baseSha = git?.baseSha?.trim() ?? "";
  const folder = git?.restitutionFolderRule?.trim() ?? "";
  if (!repo || !baseRef || !workBranch || !baseSha || !folder) {
    reasons.push("GIT_DESTINATION_ABSENT");
  }
  if (workBranch === "main" || workBranch === "master" || git?.contradictory) {
    reasons.push("GIT_DESTINATION_CONTRADICTORY");
  }
  const ops = git?.publicationOps ?? [];
  if (ops.some((op) => op !== "create_branch" && op !== "commit" && op !== "push")) {
    reasons.push("GIT_DESTINATION_CONTRADICTORY");
  }
  return reasons;
}

/** Explicit destination for SCRIPTED regression contracts. Not a product default. */
export function withScriptedRestitution(
  body: TechnicalContractBody,
  contractKey = "scripted",
): TechnicalContractBody {
  return applyCommonRestitution(
    body,
    {
      repositoryFullName: "local-bare/scripted-restitution",
      baseRef: "main",
      baseSha: "0000000000000000000000000000000000000001",
      workBranch: RESTITUTION_BRANCH,
      businessMutation: body.gitScope?.required === true,
      contradictory: false,
    },
    contractKey,
  );
}

```

### ml5-restitution-obligations.test.ts

```
import { describe, expect, it } from "vitest";
import { dispatchCursorRun } from "@/domains/execution/cursor-sdk-adapter";
import { evaluateContractReadiness } from "@/domains/execution/technical-contract";
import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
import {
  applyCommonRestitution,
  COMMON_RESTITUTION_OBLIGATIONS,
  restitutionBlockedReasons,
  withScriptedRestitution,
} from "@/domains/execution/restitution-obligations";
import type { TechnicalContractBody } from "@/domains/execution/types";

function noraBody(): TechnicalContractBody {
  return {
    title: "Audit du module",
    engagements: {
      willDo: "Lire le module et rendre un constat",
      willNotDo: "Ne pas modifier le dépôt métier",
      expectedResult: "Un constat vérifiable",
      pilotControl: "Le Pilote autorise",
    },
    volets: {
      mission: "Auditer le module",
      perimeter: "lecture seule",
      capabilitiesAuthority: "Cursor local",
      stopConditions: "STOP",
      proofsSources: "sources Nora",
      integrity: "empreinte",
    },
    instructionText: "Auditer sans commit de code.",
    risks: ["lecture incomplète"],
    exclusions: ["pas de correctif"],
    acceptance: {
      criteria: ["le constat cite le fichier lu"],
      expectedProofs: ["note Nora: capture de l'écran d'audit"],
    },
    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: ["lecture"], permissionsNeeded: [] },
    stopConditions: ["STOP"],
    reversibilityLimits: ["aucun fichier métier modifié"],
    gitScope: { required: false },
  };
}

describe("C1 restitution obligations", () => {
  it("adds the three obligations even when Nora did not ask, and keeps her proofs", () => {
    const enriched = applyCommonRestitution(noraBody(), null, "rctr_audit");
    expect(enriched.acceptance.criteria).toEqual(["le constat cite le fichier lu"]);
    expect(enriched.acceptance.expectedProofs).toEqual(["note Nora: capture de l'écran d'audit"]);
    expect(enriched.acceptance.commonObligations).toEqual(COMMON_RESTITUTION_OBLIGATIONS);
    expect(enriched.gitScope?.businessMutation).toBe(false);
    expect(enriched.gitScope?.restitutionFolderRule).toBe("restitution/rctr_audit/<attemptId>");
    expect(enriched.gitScope?.required).toBe(false);
  });

  it("keeps a code mission as a business mutation and a complete destination ready", () => {
    const source = noraBody();
    source.gitScope = { required: true, repositoryFullName: "equipe/produit" };
    const enriched = applyCommonRestitution(
      source,
      {
        repositoryFullName: "equipe/produit",
        baseRef: "main",
        baseSha: "abc123",
        workBranch: "sfia/restitution",
        businessMutation: true,
        contradictory: false,
      },
      "rctr_code",
    );
    expect(enriched.gitScope?.businessMutation).toBe(true);
    expect(enriched.gitScope?.required).toBe(true);
    expect(enriched.gitScope?.workBranch).toBe("sfia/restitution");
    expect(restitutionBlockedReasons(enriched)).toEqual([]);
  });

  it("refuses a missing destination and a contradictory proposal", () => {
    const missing = applyCommonRestitution(noraBody(), null, "rctr_audit");
    expect(evaluateContractReadiness({ body: missing, sourcesSufficient: true }).ready).toBe(false);
    expect(restitutionBlockedReasons(missing)).toContain("GIT_DESTINATION_ABSENT");

    const source = noraBody();
    source.gitScope = { required: false, repositoryFullName: "autre/depot" };
    const conflict = applyCommonRestitution(
      source,
      {
        repositoryFullName: "equipe/produit",
        baseRef: "main",
        baseSha: "abc123",
        workBranch: "sfia/restitution",
        businessMutation: false,
        contradictory: false,
      },
      "rctr_audit",
    );
    expect(restitutionBlockedReasons(conflict)).toContain("GIT_DESTINATION_CONTRADICTORY");
    expect(conflict.gitScope?.repositoryFullName).toBeNull();
  });

  it("does not accept a client paraphrase as the obligation", () => {
    const enriched = withScriptedRestitution(noraBody());
    enriched.acceptance.commonObligations = {
      ...COMMON_RESTITUTION_OBLIGATIONS,
      sdkReport: "rapport libre rédigé par le client",
    };
    expect(restitutionBlockedReasons(enriched)).toContain("COMMON_OBLIGATIONS_ABSENT");
  });

  it("refuses a LIVE provider call before any SDK send", async () => {
    await expect(
      dispatchCursorRun(
        {
          attemptId: "efx_test",
          instructionText: "ne pas envoyer",
          instructionFingerprint: "fp",
          workspaceCwd: "/tmp/unused",
          idempotencyKey: "efx_test",
        },
        "LIVE",
      ),
    ).rejects.toThrow(/CURSOR_LIVE_DISPATCH_FORBIDDEN/);
  });

  it("keeps a historical body fingerprint stable and changes it when the destination changes", () => {
    const historical = noraBody();
    const first = technicalContractFingerprint(historical);
    const second = technicalContractFingerprint(historical);
    expect(second).toBe(first);
    const enriched = withScriptedRestitution(historical);
    expect(technicalContractFingerprint(enriched)).not.toBe(first);
    const moved = withScriptedRestitution(historical);
    moved.gitScope = { ...moved.gitScope!, repositoryFullName: "local-bare/autre" };
    expect(technicalContractFingerprint(moved)).not.toBe(technicalContractFingerprint(enriched));
    expect(technicalContractFingerprint(enriched)).toBe(technicalContractFingerprint(withScriptedRestitution(noraBody())));
  });
});

```

## Diff 50247ab2..69f36cb4

```
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 43102bc7..60b1a41f 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -5980,3 +5980,14 @@ Cette synchronisation ne modifie ni code ni RECETTE/STABLE, ne clôt pas les ré
 - **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
 - **Statut** : SHA consigné dans le Review Pack · LOT 1 NOT ACCEPTED · LOT 2 NOT STARTED — NOT ADOPTED

+## DELIV-2026-11-30-ML5-C1-RESTITUTION-CONTRACT
+
+- **Date** : 2026-11-30
+- **Cycle** : 08 Delivery / Critical · lot 2 · C1 contrat et obligations de restitution
+- **Base** : `50247ab226ec7c9eb894cbc2dee89409e6cd251b`
+- **Nature** : trois obligations communes canoniques dans `acceptanceJson`, destination de restitution dans `gitScopeJson`, refus READY si l'une manque, aucun dispatch Cursor LIVE. La transmission intégrale reste C2.
+- **Schéma** : 031 inchangé · aucune migration
+- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
+- **Réserve** : le SHA de base n'est pas observé dans ce cycle. Un contrat Nora dont le dépôt est rattaché reste DRAFT tant que ce SHA n'est pas établi. Les six frames Figma C1 ne sont pas encore comparées au runtime.
+- **Statut** : SHA consigné dans le Review Pack · C2 NON AUTORISÉ · LOT 1 NOT ACCEPTED — NOT ADOPTED
+
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index e79fd6ef..47eb0e09 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -175,3 +175,9 @@ Conformité globale : **0 VÉRIFIÉ** — preuves BROWSER/F2/LIVE/REAL absentes.
 | T3 | next build + next start :3100; RECETTE inchangée |
 | WEB LIVE | flag-gated; search DNS = provider-hosted KNOWN GAP; open LIVE = Studio DNS pin |

+## C1 — obligations de restitution (2026-11-30)
+
+Les trois obligations communes sont écrites par Studio dans `acceptance.commonObligations`. La destination de restitution est portée par `gitScope`. Aucune table nouvelle. Un contrat historique sans ces champs conserve son empreinte. Un tel contrat, même encore marqué READY, ne peut plus préparer d'effet. Le dispatch Cursor LIVE est refusé avant l'appel fournisseur. L'instruction seule reste ce qui serait transmis : cette transmission intégrale est C2, non construit ici.
+
+Limite : le SHA de base n'est pas lu sur le dépôt distant. Tant qu'il manque, la qualification reste DRAFT avec la cause `GIT_DESTINATION_ABSENT`. Le dépôt, la branche de restitution `sfia/restitution` et la règle de dossier sont néanmoins inscrits lorsqu'un seul dépôt rattaché est résolu.
+
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
index 085b40d1..3d9e401c 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
@@ -5,6 +5,8 @@ import {
   listTechnicalContracts,
 } from "@/domains/execution/technical-contract";
 import { prepareTechnicalContractFromNora } from "@/domains/execution/nora-contract-prepare";
+import { applyCommonRestitution } from "@/domains/execution/restitution-obligations";
+import { listProjectGitLinks } from "@/domains/integrations/project-link-service";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import { requireStudioSession } from "@/domains/identity/session";
 import { studioErrorResponse } from "@/lib/http-errors";
@@ -75,12 +77,31 @@ export async function POST(req: Request, ctx: { params: Promise<{ projectId: str
     }

     // Manual/API create: always DRAFT. READY only via server-side /ready route (CF-02).
+    // Obligations are rewritten canonically. A client text cannot add or remove them.
+    const links = await listProjectGitLinks(session.pilotId, projectId);
+    const proposed = body.body.gitScope?.repositoryFullName?.trim() || null;
+    const usable = links.filter((link) => link.fullName.trim() && link.defaultBranch?.trim());
+    const matched = proposed ? usable.filter((link) => link.fullName === proposed) : usable;
+    const normalized = applyCommonRestitution(
+      body.body,
+      matched.length === 1
+        ? {
+            repositoryFullName: matched[0].fullName,
+            baseRef: matched[0].defaultBranch!.trim(),
+            baseSha: null,
+            workBranch: "sfia/restitution",
+            businessMutation: body.body.gitScope?.required === true,
+            contradictory: false,
+          }
+        : null,
+      body.contractKey,
+    );
     const result = await createTechnicalContract({
       pilotId: session.pilotId,
       projectId,
       contractKey: body.contractKey,
       preparationId: body.preparationId,
-      body: body.body,
+      body: normalized,
       sourceTurnCommandId: body.sourceTurnCommandId,
       supersedesContractId: body.supersedesContractId,
       markReady: false,
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index b702532f..51d00708 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -43,7 +43,15 @@ export type ContractViewerModel = {
   instructionText: string;
   risks: string[];
   exclusions: string[];
-  acceptance?: { criteria: string[]; expectedProofs: string[] };
+  acceptance?: {
+    criteria: string[];
+    expectedProofs: string[];
+    commonObligations?: {
+      sdkReport: string;
+      reviewHandoff: string;
+      gitProductions: string;
+    };
+  };
   executor?: { capabilities: string[]; permissionsNeeded: string[] };
   stopConditions?: string[];
   reversibilityLimits?: string[];
@@ -51,6 +59,12 @@ export type ContractViewerModel = {
     required: boolean;
     determinantUnknown?: boolean;
     repositoryFullName?: string | null;
+    baseRef?: string | null;
+    workBranch?: string | null;
+    baseSha?: string | null;
+    restitutionFolderRule?: string | null;
+    publicationOps?: string[];
+    businessMutation?: boolean;
   } | null;
   blockedReasons?: string[];
   supersedesContractId?: string | null;
@@ -283,7 +297,26 @@ export function ContractViewer(props: {
                         empty="Aucune preuve attendue n'est indiquée."
                         testId="contract-proofs"
                       />
+                      <Lines
+                        title="Obligations de restitution"
+                        items={
+                          c.acceptance?.commonObligations
+                            ? [
+                                c.acceptance.commonObligations.sdkReport,
+                                c.acceptance.commonObligations.reviewHandoff,
+                                c.acceptance.commonObligations.gitProductions,
+                              ]
+                            : []
+                        }
+                        empty="Les obligations de restitution ne sont pas au contrat. Reprenez-le avec Nora."
+                        testId="contract-restitution"
+                      />
                       <p data-testid="contract-git">{gitScopeLabel(c.gitScope)}</p>
+                      <p data-testid="contract-git-ops">
+                        {c.gitScope?.publicationOps?.length
+                          ? `Opérations prévues : ${c.gitScope.publicationOps.join(", ")}. Pull request, merge et force-push sont exclus.`
+                          : "Aucune opération de publication n'est encore établie."}
+                      </p>
                     </>
                   ) : null}
                   {v.key === "integrity" ? (
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index 93e32eae..fa2051f2 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -27,6 +27,9 @@ const BLOCKED_REASON: Record<string, string> = {
   CRITERIA_ABSENT: "Les critères d'acceptation ne sont pas encore établis.",
   GIT_UNKNOWN: "Le besoin d'un dépôt n'est pas encore établi.",
   SOURCES_INSUFFICIENT: "Les sources ne suffisent pas encore à préparer la réalisation.",
+  COMMON_OBLIGATIONS_ABSENT: "Les obligations de restitution ne sont pas au contrat. Reprenez-le avec Nora.",
+  GIT_DESTINATION_ABSENT: "La destination Git de restitution n'est pas établie.",
+  GIT_DESTINATION_CONTRADICTORY: "La destination Git est contradictoire.",
 };

 const INTERVENTION_STATUS: Record<string, string> = {
@@ -100,9 +103,18 @@ export function gitScopeLabel(scope: {
   required: boolean;
   determinantUnknown?: boolean;
   repositoryFullName?: string | null;
+  restitutionFolderRule?: string | null;
+  businessMutation?: boolean;
 } | null | undefined): string {
   if (!scope) return "Le besoin d'un dépôt n'a pas été indiqué.";
   if (scope.determinantUnknown) return "Le besoin d'un dépôt n'est pas encore établi.";
+  if ("restitutionFolderRule" in scope && scope.restitutionFolderRule) {
+    const name = scope.repositoryFullName?.trim();
+    const mutation = "businessMutation" in scope && scope.businessMutation;
+    return name
+      ? `Restitution Git : ${name}. ${mutation ? "La mission modifie aussi le dépôt." : "La mission ne modifie pas le dépôt métier."} Dossier : ${scope.restitutionFolderRule}.`
+      : "La restitution Git est exigée. Le dépôt de destination n'est pas encore établi.";
+  }
   if (!scope.required) return "Aucun dépôt n'est requis pour cette réalisation.";
   const name = scope.repositoryFullName?.trim();
   return name
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 20611130..1d89398c 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -118,6 +118,25 @@ export async function prepareCursorExecution(input: {
       { exposeMessage: true },
     );
   }
+  const { restitutionBlockedReasons } = await import("./restitution-obligations");
+  const restitutionGaps = restitutionBlockedReasons({
+    acceptance: JSON.parse(contract.acceptanceJson || "{}"),
+    gitScope: contract.gitScopeJson ? JSON.parse(contract.gitScopeJson) : null,
+  } as import("./types").TechnicalContractBody);
+  if (restitutionGaps.length > 0) {
+    throw new StudioError(
+      "REQUIRES_REQUALIFICATION",
+      `Ce contrat ne peut plus produire d'effet : ${restitutionGaps.join(", ")}. Reprenez-le avec Nora.`,
+      { exposeMessage: true },
+    );
+  }
+  if (resolveCursorAdapterMode() === "LIVE") {
+    throw new StudioError(
+      "INVALID_REQUEST",
+      "Préparation Cursor LIVE refusée jusqu'à la transmission intégrale du contrat.",
+      { exposeMessage: true },
+    );
+  }
   // C19: READY historique ≠ applicabilité actuelle au point d'effet.
   const { assertTechnicalContractMandateApplicable } = await import(
     "./mandate-applicability"
@@ -807,6 +826,15 @@ export async function dispatchCursorExecution(input: {
   });

   const plan = JSON.parse(row.planJson) as CursorExecutionPlan;
+  const resolvedMode = resolveCursorAdapterMode();
+  const { cursorLiveDispatchBlocked } = await import("./cursor-sdk-adapter");
+  if (cursorLiveDispatchBlocked(plan.effectProviderMode, resolvedMode)) {
+    throw new StudioError(
+      "INVALID_REQUEST",
+      "Dispatch Cursor LIVE refusé jusqu'à la transmission intégrale du contrat.",
+      { exposeMessage: true },
+    );
+  }
   if (plan.contractFingerprint !== row.fingerprint) {
     throw new StudioError("REQUIRES_REQUALIFICATION", "Plan ≠ fingerprint tentative");
   }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index 871d7207..b9d224db 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -294,6 +294,11 @@ function buildScriptedReport(
   ].join("\n");
 }

+/** C1 guard. True when a provider call would be LIVE or the modes disagree. */
+export function cursorLiveDispatchBlocked(planMode: string, resolvedMode: string): boolean {
+  return planMode === "LIVE" || resolvedMode === "LIVE" || planMode !== resolvedMode;
+}
+
 export async function dispatchCursorRun(
   input: CursorDispatchInput,
   mode = resolveCursorAdapterMode(),
@@ -366,6 +371,11 @@ export async function dispatchCursorRun(
     };
   }

+  // C1 — integral transmission does not exist yet. No LIVE provider call.
+  throw new Error(
+    "CURSOR_LIVE_DISPATCH_FORBIDDEN — transmission intégrale absente, aucun appel fournisseur",
+  );
+
   // LIVE path — dynamic import so unit tests without entitlement still load.
   const keyResolved = await resolveCursorApiKey();
   if (!keyResolved.apiKey) {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts b/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
index 87852da7..069afde6 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
@@ -4,6 +4,8 @@
  */

 import { StudioError } from "@/lib/http-errors";
+import { listProjectGitLinks } from "@/domains/integrations/project-link-service";
+import { applyCommonRestitution, type RestitutionDestination } from "./restitution-obligations";
 import {
   loadInvestigationSnapshot,
   saveInvestigationSnapshot,
@@ -86,8 +88,33 @@ export async function prepareTechnicalContractFromNora(
       : []),
   ];

+  const links = await listProjectGitLinks(input.pilotId, input.projectId);
+  const proposed = input.body.gitScope?.repositoryFullName?.trim() || null;
+  const usable = links.filter((link) => link.fullName.trim() && link.defaultBranch?.trim());
+  const matched = proposed ? usable.filter((link) => link.fullName === proposed) : usable;
+  const destination: RestitutionDestination | null =
+    matched.length === 1
+      ? {
+          repositoryFullName: matched[0].fullName,
+          baseRef: matched[0].defaultBranch!.trim(),
+          baseSha: null,
+          workBranch: "sfia/restitution",
+          businessMutation: input.body.gitScope?.required === true,
+          contradictory: false,
+        }
+      : usable.length > 1
+        ? {
+            repositoryFullName: proposed ?? "",
+            baseRef: "",
+            baseSha: null,
+            workBranch: "sfia/restitution",
+            businessMutation: input.body.gitScope?.required === true,
+            contradictory: true,
+          }
+        : null;
+  const body = applyCommonRestitution(input.body, destination, input.contractKey);
   const docReadiness = evaluateContractReadiness({
-    body: input.body,
+    body,
     unknownRestrictions: unknownFromInvestigation,
     // Sources judged from investigation, never from client boolean.
     sourcesSufficient: evaluated.contractReady && evaluated.sufficiency === "SUFFICIENT",
@@ -98,7 +125,7 @@ export async function prepareTechnicalContractFromNora(
     projectId: input.projectId,
     preparationId: input.preparationId,
     contractKey: input.contractKey,
-    body: input.body,
+    body,
     sourceTurnCommandId: input.sourceTurnCommandId,
     markReady: false, // always DRAFT from Nora prepare — READY is a separate server act
     unknownRestrictions: unknownFromInvestigation,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
new file mode 100644
index 00000000..9d367f24
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
@@ -0,0 +1,122 @@
+import type { TechnicalContractBody } from "./types";
+
+/**
+ * Canonical restitution obligations (C1).
+ * Studio writes these texts. Nora's criteria and proofs stay beside them.
+ * A client-supplied paraphrase is not accepted as the obligation.
+ */
+export const COMMON_RESTITUTION_OBLIGATIONS = {
+  sdkReport:
+    "Rapport SDK : synthèse avec les identités de corrélation, le réalisé et le non réalisé, le verdict déclaré, les tests et leurs résultats, les blocages et les réserves, l'état des publications, le dépôt, la branche, le SHA de base et le SHA de travail, ainsi que la référence immuable du Review Handoff et les pièces déterminantes.",
+  reviewHandoff:
+    "Review Handoff produit sur Git : mission, contrat, version et tentative, sources consultées, travaux détaillés, inventaire des créations, modifications, suppressions et déplacements, contenus ou références exactes, diffs et sections modifiées, commandes, tests et résultats, captures et pièces, écarts, risques, dette et condition de sortie, verdict déclaré et limites, manifeste exploitable pour une collecte ultérieure.",
+  gitProductions:
+    "Productions Git : publier les productions versionnables sur la destination autorisée. Pour un outil externe, conserver l'artefact natif dans son outil et publier sa référence exacte et ses preuves. Cette publication ne remplace ni le rapport SDK ni le Review Handoff.",
+} as const;
+
+export type RestitutionDestination = {
+  repositoryFullName: string;
+  baseRef: string;
+  baseSha: string | null;
+  workBranch: string;
+  businessMutation: boolean;
+  contradictory: boolean;
+};
+
+const RESTITUTION_BRANCH = "sfia/restitution";
+
+export function restitutionFolderRule(contractKey: string): string {
+  return `restitution/${contractKey}/<attemptId>`;
+}
+
+export function obligationsMatchCanonical(
+  obligations: TechnicalContractBody["acceptance"]["commonObligations"],
+): boolean {
+  if (!obligations) return false;
+  return (
+    obligations.sdkReport === COMMON_RESTITUTION_OBLIGATIONS.sdkReport &&
+    obligations.reviewHandoff === COMMON_RESTITUTION_OBLIGATIONS.reviewHandoff &&
+    obligations.gitProductions === COMMON_RESTITUTION_OBLIGATIONS.gitProductions
+  );
+}
+
+/**
+ * Adds the three obligations and the resolved destination.
+ * Does not invent a repository. Does not drop Nora's criteria or proofs.
+ * Does not turn a read-only mission into a business-repository mutation.
+ */
+export function applyCommonRestitution(
+  body: TechnicalContractBody,
+  destination: RestitutionDestination | null,
+  contractKey: string,
+): TechnicalContractBody {
+  const businessMutation = body.gitScope?.required === true;
+  const proposed = body.gitScope?.repositoryFullName?.trim() || null;
+  const contradicts =
+    Boolean(destination?.contradictory) ||
+    Boolean(proposed && destination && proposed !== destination.repositoryFullName);
+  const established = destination && !contradicts ? destination : null;
+  return {
+    ...body,
+    acceptance: {
+      criteria: [...body.acceptance.criteria],
+      expectedProofs: [...body.acceptance.expectedProofs],
+      commonObligations: { ...COMMON_RESTITUTION_OBLIGATIONS },
+    },
+    gitScope: {
+      required: businessMutation,
+      determinantUnknown: false,
+      repositoryFullName: established?.repositoryFullName ?? null,
+      baseRef: established?.baseRef ?? null,
+      baseSha: established?.baseSha ?? null,
+      workBranch: established ? RESTITUTION_BRANCH : null,
+      restitutionFolderRule: restitutionFolderRule(contractKey),
+      publicationOps: ["create_branch", "commit", "push"],
+      businessMutation,
+      contradictory: contradicts,
+    },
+  };
+}
+
+export function restitutionBlockedReasons(body: TechnicalContractBody): string[] {
+  const reasons: string[] = [];
+  if (!obligationsMatchCanonical(body.acceptance.commonObligations)) {
+    reasons.push("COMMON_OBLIGATIONS_ABSENT");
+  }
+  const git = body.gitScope;
+  const repo = git?.repositoryFullName?.trim() ?? "";
+  const baseRef = git?.baseRef?.trim() ?? "";
+  const workBranch = git?.workBranch?.trim() ?? "";
+  const baseSha = git?.baseSha?.trim() ?? "";
+  const folder = git?.restitutionFolderRule?.trim() ?? "";
+  if (!repo || !baseRef || !workBranch || !baseSha || !folder) {
+    reasons.push("GIT_DESTINATION_ABSENT");
+  }
+  if (workBranch === "main" || workBranch === "master" || git?.contradictory) {
+    reasons.push("GIT_DESTINATION_CONTRADICTORY");
+  }
+  const ops = git?.publicationOps ?? [];
+  if (ops.some((op) => op !== "create_branch" && op !== "commit" && op !== "push")) {
+    reasons.push("GIT_DESTINATION_CONTRADICTORY");
+  }
+  return reasons;
+}
+
+/** Explicit destination for SCRIPTED regression contracts. Not a product default. */
+export function withScriptedRestitution(
+  body: TechnicalContractBody,
+  contractKey = "scripted",
+): TechnicalContractBody {
+  return applyCommonRestitution(
+    body,
+    {
+      repositoryFullName: "local-bare/scripted-restitution",
+      baseRef: "main",
+      baseSha: "0000000000000000000000000000000000000001",
+      workBranch: RESTITUTION_BRANCH,
+      businessMutation: body.gitScope?.required === true,
+      contradictory: false,
+    },
+    contractKey,
+  );
+}
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index 24c03ea9..1fed0bbd 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -8,6 +8,7 @@ import {
   technicalContractFingerprint,
 } from "./technical-contract-fingerprint";
 import { persistRealizationContractVersion } from "./realization-continuity";
+import { restitutionBlockedReasons } from "./restitution-obligations";

 export {
   instructionFingerprint,
@@ -74,6 +75,10 @@ export function projectIntegralContract(input: {
         `Référence de base : ${git.baseRef ?? "non établie"}`,
         `Branche : ${git.workBranch ?? "non établie"}`,
         `SHA de base : ${git.baseSha ?? "non établi"}`,
+        `Branche de restitution : ${git.workBranch ?? "non établie"}`,
+        `Dossier de restitution : ${git.restitutionFolderRule ?? "non établi"}`,
+        `Opérations : ${(git.publicationOps ?? []).join(", ") || "non établies"}`,
+        `Modification du dépôt métier : ${git.businessMutation ? "oui" : "non"}`,
       ]
     : ["Git : besoin non établi"];
   const lines = [
@@ -116,6 +121,16 @@ export function projectIntegralContract(input: {
     "",
     ...input.body.acceptance.expectedProofs.map((item) => `- ${item}`),
     "",
+    "## Obligations de restitution",
+    "",
+    ...(input.body.acceptance.commonObligations
+      ? [
+          `- ${input.body.acceptance.commonObligations.sdkReport}`,
+          `- ${input.body.acceptance.commonObligations.reviewHandoff}`,
+          `- ${input.body.acceptance.commonObligations.gitProductions}`,
+        ]
+      : ["- Aucune obligation commune n'est enregistrée sur cette version."]),
+    "",
     "## Exclusions",
     "",
     ...input.body.exclusions.map((item) => `- ${item}`),
@@ -178,6 +193,7 @@ export function evaluateContractReadiness(input: {
   }
   if (input.body.gitScope?.determinantUnknown) blockedReasons.push("GIT_UNKNOWN");
   if (!sourcesSufficient) blockedReasons.push("SOURCES_INSUFFICIENT");
+  blockedReasons.push(...restitutionBlockedReasons(input.body));
   if (unknownRestrictions.length > 0) {
     blockedReasons.push(`UNKNOWN_RESTRICTIONS:${unknownRestrictions.join(",")}`);
   }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 5da0b846..07e6d605 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -39,6 +39,16 @@ export type TechnicalContractBody = {
   acceptance: {
     criteria: string[];
     expectedProofs: string[];
+    /**
+     * Studio-owned restitution obligations. Absent on historical contracts.
+     * Present values are part of the contract fingerprint. Never defaulted
+     * into a historical fingerprint.
+     */
+    commonObligations?: {
+      sdkReport: string;
+      reviewHandoff: string;
+      gitProductions: string;
+    };
   };
   executor: {
     kind: "CURSOR_SDK_LOCAL";
@@ -55,6 +65,13 @@ export type TechnicalContractBody = {
     baseRef?: string | null;
     workBranch?: string | null;
     baseSha?: string | null;
+    /** Canonical per-attempt folder rule. The attempt id is bound in C2. */
+    restitutionFolderRule?: string | null;
+    publicationOps?: Array<"create_branch" | "commit" | "push">;
+    /** True when the mission itself modifies the business repository. */
+    businessMutation?: boolean;
+    /** Nora proposed a repository that does not match the attached one. */
+    contradictory?: boolean;
   } | null;
 };

diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts
index 78e4588b..580970a7 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts
@@ -25,6 +25,7 @@ import {
 } from "@/domains/execution/cursor-attempt-service";
 import { createTechnicalContract } from "@/domains/execution/technical-contract";
 import type { TechnicalContractBody } from "@/domains/execution/types";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
 import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
 import {
   createEmptyInvestigation,
@@ -35,7 +36,7 @@ import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/se
 import { newId } from "@/lib/ids";

 function sampleBody(): TechnicalContractBody {
-  return {
+  return withScriptedRestitution({
     title: "C21 autonomous restitution",
     engagements: {
       willDo: "scripted finish + auto handoff",
@@ -66,7 +67,7 @@ function sampleBody(): TechnicalContractBody {
     stopConditions: ["STOP"],
     reversibilityLimits: ["no rollback"],
     gitScope: null,
-  };
+  });
 }

 async function seedWithCognitiveFiliation(label = `c21-${newId("nm").slice(-8)}`) {
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c22-d8-conforming.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c22-d8-conforming.pg.test.ts
index edfc52a4..b22533f4 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c22-d8-conforming.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c22-d8-conforming.pg.test.ts
@@ -22,9 +22,10 @@ import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sd
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
 import { newId } from "@/lib/ids";
 import type { TechnicalContractBody } from "@/domains/execution/types";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";

 function body(): TechnicalContractBody {
-  return {
+  return withScriptedRestitution({
     title: "C22 D8 conforming product path",
     engagements: {
       willDo: "add.ts + capture",
@@ -56,7 +57,7 @@ function body(): TechnicalContractBody {
     stopConditions: ["STOP"],
     reversibilityLimits: ["no rollback"],
     gitScope: null,
-  };
+  });
 }

 describe("C22 D8 CONFORMING product path", () => {
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c22-d8-contradiction.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c22-d8-contradiction.pg.test.ts
index 6a18408d..bf5fe0ae 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c22-d8-contradiction.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c22-d8-contradiction.pg.test.ts
@@ -21,9 +21,10 @@ import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sd
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
 import { newId } from "@/lib/ids";
 import type { TechnicalContractBody } from "@/domains/execution/types";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";

 function body(): TechnicalContractBody {
-  return {
+  return withScriptedRestitution({
     title: "C22 D8 contradiction",
     engagements: {
       willDo: "claim success",
@@ -54,7 +55,7 @@ function body(): TechnicalContractBody {
     stopConditions: ["STOP"],
     reversibilityLimits: ["no rollback"],
     gitScope: null,
-  };
+  });
 }

 describe("C22 D8 contradiction", () => {
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c22-live-director.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c22-live-director.pg.test.ts
index 702f905a..adf70ec0 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c22-live-director.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c22-live-director.pg.test.ts
@@ -28,11 +28,12 @@ import { resolveCursorApiKey } from "@/domains/execution/cursor-sdk-adapter";
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
 import { newId } from "@/lib/ids";
 import type { TechnicalContractBody } from "@/domains/execution/types";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";

 const LIVE = (process.env.SFIA_CURSOR_EFFECT_MODE || "").toUpperCase() === "LIVE";

 function missionBody(wsHint: string): TechnicalContractBody {
-  return {
+  return withScriptedRestitution({
     title: "C22 LIVE add(a,b) isolé",
     engagements: {
       willDo: "Créer src/add.ts exportant add(a:number,b:number)=>a+b et un test exit capture",
@@ -73,7 +74,7 @@ function missionBody(wsHint: string): TechnicalContractBody {
     stopConditions: ["STOP"],
     reversibilityLimits: ["pas de rollback auto"],
     gitScope: null,
-  };
+  });
 }

 describe("C22 DEV LIVE director (bounded)", () => {
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c22-restitution-cas.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c22-restitution-cas.pg.test.ts
index 84b321b7..d40523e0 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c22-restitution-cas.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c22-restitution-cas.pg.test.ts
@@ -22,9 +22,10 @@ import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sd
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
 import { newId } from "@/lib/ids";
 import type { TechnicalContractBody } from "@/domains/execution/types";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";

 function body(): TechnicalContractBody {
-  return {
+  return withScriptedRestitution({
     title: "C22 CAS",
     engagements: {
       willDo: "cas",
@@ -52,7 +53,7 @@ function body(): TechnicalContractBody {
     stopConditions: ["STOP"],
     reversibilityLimits: ["no rollback"],
     gitScope: null,
-  };
+  });
 }

 describe("C22 restitution CAS concurrency", () => {
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c24-fencing-lease.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c24-fencing-lease.pg.test.ts
index 11e6b303..54122ecd 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c24-fencing-lease.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c24-fencing-lease.pg.test.ts
@@ -26,9 +26,10 @@ import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sd
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
 import { newId } from "@/lib/ids";
 import type { TechnicalContractBody } from "@/domains/execution/types";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";

 function body(): TechnicalContractBody {
-  return {
+  return withScriptedRestitution({
     title: "C24 fencing",
     engagements: {
       willDo: "fence",
@@ -56,7 +57,7 @@ function body(): TechnicalContractBody {
     stopConditions: ["STOP"],
     reversibilityLimits: ["no rollback"],
     gitScope: null,
-  };
+  });
 }

 describe("C24 restitution lease fencing", () => {
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c24-nora-avis-resume.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c24-nora-avis-resume.pg.test.ts
index 1cc02e6a..03ba285d 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c24-nora-avis-resume.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c24-nora-avis-resume.pg.test.ts
@@ -26,9 +26,10 @@ import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sd
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
 import { newId } from "@/lib/ids";
 import type { TechnicalContractBody } from "@/domains/execution/types";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";

 function body(): TechnicalContractBody {
-  return {
+  return withScriptedRestitution({
     title: "C24 nora resume",
     engagements: {
       willDo: "resume avis",
@@ -56,7 +57,7 @@ function body(): TechnicalContractBody {
     stopConditions: ["STOP"],
     reversibilityLimits: ["no rollback"],
     gitScope: null,
-  };
+  });
 }

 describe("C24 cognitive avis resume from technical COMPLETE", () => {
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
index b2abfff6..189d36c8 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
@@ -30,11 +30,12 @@ import {
 } from "@/domains/execution/technical-contract";
 import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
 import type { TechnicalContractBody } from "@/domains/execution/types";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
 import { newId } from "@/lib/ids";

 function body(mission: string): TechnicalContractBody {
-  return {
+  return withScriptedRestitution({
     title: mission,
     engagements: {
       willDo: mission,
@@ -62,7 +63,7 @@ function body(mission: string): TechnicalContractBody {
     stopConditions: ["STOP si une donnée client apparaît"],
     reversibilityLimits: ["suppression des fichiers locaux"],
     gitScope: { required: false },
-  };
+  });
 }

 async function turn(
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
index 4e4dccc0..ea730929 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
@@ -11,7 +11,7 @@ import { tmpdir } from "os";
 import { join } from "path";
 import { eq } from "drizzle-orm";
 import { db } from "@/db/client";
-import { effectAttempts, schemaRevision } from "@/db/schema";
+import { effectAttempts, schemaRevision, technicalContracts } from "@/db/schema";
 import {
   authorizeCursorExecution,
   dispatchCursorExecution,
@@ -21,6 +21,7 @@ import {
 import { claimCursorAttempt, persistCursorOwnedResult } from "@/domains/execution/cursor-claim";
 import { createTechnicalContract } from "@/domains/execution/technical-contract";
 import type { TechnicalContractBody } from "@/domains/execution/types";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
 import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
 import { newId } from "@/lib/ids";
@@ -28,7 +29,7 @@ import { StudioError } from "@/lib/http-errors";
 import { readClaim, writeClaimInto, mintClaim } from "@/domains/execution/claim-lease";

 function sampleBody(): TechnicalContractBody {
-  return {
+  return withScriptedRestitution({
     title: "PG concurrent",
     engagements: {
       willDo: "noop",
@@ -56,7 +57,7 @@ function sampleBody(): TechnicalContractBody {
     stopConditions: ["STOP"],
     reversibilityLimits: ["no rollback"],
     gitScope: null,
-  };
+  });
 }

 async function seed(label = `ml5-${newId("nm").slice(-8)}`) {
@@ -133,6 +134,48 @@ describe("PostgreSQL ML5 Cursor dispatch concurrency (SCRIPTED)", () => {
     expect(got.fingerprint).toBe(ready.fingerprint);
   });

+  it("refuses a new effect on a historical READY contract that has no restitution", async () => {
+    const s = await seed();
+    const historical = sampleBody();
+    delete historical.acceptance.commonObligations;
+    historical.gitScope = null;
+    await expect(
+      createTechnicalContract({
+        pilotId: s.pilotId,
+        projectId: s.projectId,
+        preparationId: s.preparationId,
+        contractKey: "c-historical-ready",
+        body: historical,
+        markReady: true,
+        sourcesSufficient: true,
+        cognitiveWorkId: s.cognitiveWorkId,
+        cognitiveRevision: s.cognitiveRevision,
+      }),
+    ).rejects.toBeInstanceOf(StudioError);
+    const draft = await createTechnicalContract({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      preparationId: s.preparationId,
+      contractKey: "c-historical-kept",
+      body: historical,
+      markReady: false,
+      sourcesSufficient: true,
+    });
+    await db
+      .update(technicalContracts)
+      .set({ status: "READY" })
+      .where(eq(technicalContracts.id, draft.contractId));
+    await expect(
+      prepareCursorExecution({
+        pilotId: s.pilotId,
+        projectId: s.projectId,
+        contractId: draft.contractId,
+        correlationKey: newId("corr"),
+        workspaceKey: "default",
+      }),
+    ).rejects.toThrow(/COMMON_OBLIGATIONS_ABSENT/);
+  });
+
   it("concurrent dispatch: at most one send wins claim", async () => {
     const s = await seed();
     const { pilotId, projectId } = s;
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-continuity-corrective.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-continuity-corrective.pg.test.ts
index cee4642e..3f9f4884 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-continuity-corrective.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-continuity-corrective.pg.test.ts
@@ -22,6 +22,7 @@ import {
 import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
 import { createTechnicalContract, getTechnicalContract } from "@/domains/execution/technical-contract";
 import type { TechnicalContractBody } from "@/domains/execution/types";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
 import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
 import { newId } from "@/lib/ids";
@@ -36,7 +37,7 @@ import { POST as postReady } from "@/app/api/projects/[projectId]/realization/co
 import { POST as postClose } from "@/app/api/projects/[projectId]/realization/interventions/[interventionId]/route";

 function body(instruction: string, title = "Réalisation"): TechnicalContractBody {
-  return {
+  return withScriptedRestitution({
     title,
     engagements: { willDo: "qualifier", willNotDo: "effet", expectedResult: "version", pilotControl: "D6" },
     volets: { mission: "continuité", perimeter: "sandbox", capabilitiesAuthority: "scripted", stopConditions: "STOP", proofsSources: "empreinte", integrity: "fingerprint" },
@@ -48,7 +49,7 @@ function body(instruction: string, title = "Réalisation"): TechnicalContractBod
     stopConditions: ["STOP"],
     reversibilityLimits: ["pas de rollback automatique"],
     gitScope: null,
-  };
+  });
 }

 async function executedAttempt(input: {
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-contract-continuity.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-contract-continuity.pg.test.ts
index 172e1504..85e077ab 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-contract-continuity.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-contract-continuity.pg.test.ts
@@ -21,13 +21,14 @@ import {
   markTechnicalContractReady,
 } from "@/domains/execution/technical-contract";
 import type { TechnicalContractBody } from "@/domains/execution/types";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
 import { __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
 import { newId } from "@/lib/ids";
 import { StudioError } from "@/lib/http-errors";

 function body(instruction: string, title = "Réalisation"): TechnicalContractBody {
-  return {
+  return withScriptedRestitution({
     title,
     engagements: {
       willDo: "qualifier le socle",
@@ -51,7 +52,7 @@ function body(instruction: string, title = "Réalisation"): TechnicalContractBod
     stopConditions: ["STOP"],
     reversibilityLimits: ["pas de rollback automatique"],
     gitScope: null,
-  };
+  });
 }

 describe("realization contract continuity", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts
index 59a64b07..08fae350 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-contract-readiness.test.ts
@@ -6,6 +6,7 @@ import {
 import { mandateCitesCurrentQualification } from "@/domains/execution/mandate-applicability";
 import { contractConfirmationApplies } from "@/domains/conversation/investigation-state";
 import type { TechnicalContractBody } from "@/domains/execution/types";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
 import {
   buildNoraFinalAnalysisBrief,
   classifyAttachedNoraPayload,
@@ -57,8 +58,18 @@ describe("ML5 P1 — contract readiness + Nora brief distinction", () => {
     expect(r.blockedReasons.some((b) => b.includes("UNKNOWN_RESTRICTIONS"))).toBe(true);
   });

-  it("ready only when document complete and no unknowns", () => {
+  it("refuses READY when the common obligations or the Git destination are absent", () => {
     const r = evaluateContractReadiness({ body: sampleBody(), sourcesSufficient: true });
+    expect(r.ready).toBe(false);
+    expect(r.blockedReasons).toContain("COMMON_OBLIGATIONS_ABSENT");
+    expect(r.blockedReasons).toContain("GIT_DESTINATION_ABSENT");
+  });
+
+  it("ready only when document, obligations and destination are established", () => {
+    const r = evaluateContractReadiness({
+      body: withScriptedRestitution(sampleBody()),
+      sourcesSufficient: true,
+    });
     expect(r.ready).toBe(true);
   });

diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
new file mode 100644
index 00000000..66a87c4d
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
@@ -0,0 +1,135 @@
+import { describe, expect, it } from "vitest";
+import { dispatchCursorRun } from "@/domains/execution/cursor-sdk-adapter";
+import { evaluateContractReadiness } from "@/domains/execution/technical-contract";
+import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
+import {
+  applyCommonRestitution,
+  COMMON_RESTITUTION_OBLIGATIONS,
+  restitutionBlockedReasons,
+  withScriptedRestitution,
+} from "@/domains/execution/restitution-obligations";
+import type { TechnicalContractBody } from "@/domains/execution/types";
+
+function noraBody(): TechnicalContractBody {
+  return {
+    title: "Audit du module",
+    engagements: {
+      willDo: "Lire le module et rendre un constat",
+      willNotDo: "Ne pas modifier le dépôt métier",
+      expectedResult: "Un constat vérifiable",
+      pilotControl: "Le Pilote autorise",
+    },
+    volets: {
+      mission: "Auditer le module",
+      perimeter: "lecture seule",
+      capabilitiesAuthority: "Cursor local",
+      stopConditions: "STOP",
+      proofsSources: "sources Nora",
+      integrity: "empreinte",
+    },
+    instructionText: "Auditer sans commit de code.",
+    risks: ["lecture incomplète"],
+    exclusions: ["pas de correctif"],
+    acceptance: {
+      criteria: ["le constat cite le fichier lu"],
+      expectedProofs: ["note Nora: capture de l'écran d'audit"],
+    },
+    executor: { kind: "CURSOR_SDK_LOCAL", capabilities: ["lecture"], permissionsNeeded: [] },
+    stopConditions: ["STOP"],
+    reversibilityLimits: ["aucun fichier métier modifié"],
+    gitScope: { required: false },
+  };
+}
+
+describe("C1 restitution obligations", () => {
+  it("adds the three obligations even when Nora did not ask, and keeps her proofs", () => {
+    const enriched = applyCommonRestitution(noraBody(), null, "rctr_audit");
+    expect(enriched.acceptance.criteria).toEqual(["le constat cite le fichier lu"]);
+    expect(enriched.acceptance.expectedProofs).toEqual(["note Nora: capture de l'écran d'audit"]);
+    expect(enriched.acceptance.commonObligations).toEqual(COMMON_RESTITUTION_OBLIGATIONS);
+    expect(enriched.gitScope?.businessMutation).toBe(false);
+    expect(enriched.gitScope?.restitutionFolderRule).toBe("restitution/rctr_audit/<attemptId>");
+    expect(enriched.gitScope?.required).toBe(false);
+  });
+
+  it("keeps a code mission as a business mutation and a complete destination ready", () => {
+    const source = noraBody();
+    source.gitScope = { required: true, repositoryFullName: "equipe/produit" };
+    const enriched = applyCommonRestitution(
+      source,
+      {
+        repositoryFullName: "equipe/produit",
+        baseRef: "main",
+        baseSha: "abc123",
+        workBranch: "sfia/restitution",
+        businessMutation: true,
+        contradictory: false,
+      },
+      "rctr_code",
+    );
+    expect(enriched.gitScope?.businessMutation).toBe(true);
+    expect(enriched.gitScope?.required).toBe(true);
+    expect(enriched.gitScope?.workBranch).toBe("sfia/restitution");
+    expect(restitutionBlockedReasons(enriched)).toEqual([]);
+  });
+
+  it("refuses a missing destination and a contradictory proposal", () => {
+    const missing = applyCommonRestitution(noraBody(), null, "rctr_audit");
+    expect(evaluateContractReadiness({ body: missing, sourcesSufficient: true }).ready).toBe(false);
+    expect(restitutionBlockedReasons(missing)).toContain("GIT_DESTINATION_ABSENT");
+
+    const source = noraBody();
+    source.gitScope = { required: false, repositoryFullName: "autre/depot" };
+    const conflict = applyCommonRestitution(
+      source,
+      {
+        repositoryFullName: "equipe/produit",
+        baseRef: "main",
+        baseSha: "abc123",
+        workBranch: "sfia/restitution",
+        businessMutation: false,
+        contradictory: false,
+      },
+      "rctr_audit",
+    );
+    expect(restitutionBlockedReasons(conflict)).toContain("GIT_DESTINATION_CONTRADICTORY");
+    expect(conflict.gitScope?.repositoryFullName).toBeNull();
+  });
+
+  it("does not accept a client paraphrase as the obligation", () => {
+    const enriched = withScriptedRestitution(noraBody());
+    enriched.acceptance.commonObligations = {
+      ...COMMON_RESTITUTION_OBLIGATIONS,
+      sdkReport: "rapport libre rédigé par le client",
+    };
+    expect(restitutionBlockedReasons(enriched)).toContain("COMMON_OBLIGATIONS_ABSENT");
+  });
+
+  it("refuses a LIVE provider call before any SDK send", async () => {
+    await expect(
+      dispatchCursorRun(
+        {
+          attemptId: "efx_test",
+          instructionText: "ne pas envoyer",
+          instructionFingerprint: "fp",
+          workspaceCwd: "/tmp/unused",
+          idempotencyKey: "efx_test",
+        },
+        "LIVE",
+      ),
+    ).rejects.toThrow(/CURSOR_LIVE_DISPATCH_FORBIDDEN/);
+  });
+
+  it("keeps a historical body fingerprint stable and changes it when the destination changes", () => {
+    const historical = noraBody();
+    const first = technicalContractFingerprint(historical);
+    const second = technicalContractFingerprint(historical);
+    expect(second).toBe(first);
+    const enriched = withScriptedRestitution(historical);
+    expect(technicalContractFingerprint(enriched)).not.toBe(first);
+    const moved = withScriptedRestitution(historical);
+    moved.gitScope = { ...moved.gitScope!, repositoryFullName: "local-bare/autre" };
+    expect(technicalContractFingerprint(moved)).not.toBe(technicalContractFingerprint(enriched));
+    expect(technicalContractFingerprint(enriched)).toBe(technicalContractFingerprint(withScriptedRestitution(noraBody())));
+  });
+});

```

## Instruction ChatGPT obligatoire

Avant de répondre à Morris sur ce rapport, ChatGPT doit consulter le fichier Git suivant :

branche : sfia/review-handoff
fichier : sfia-review-handoff/latest-chatgpt-review.md

ChatGPT doit vérifier sa cohérence avec le rapport Cursor, notamment le cycle et le profil, la branche projet, le HEAD initial 50247ab226ec7c9eb894cbc2dee89409e6cd251b et le HEAD final 69f36cb4ae0b2acf5d66feb461d1a6c106342dab, la base main 997897fd7cf914771e7d08e8030dc7123fab7d25, les fichiers créés ou modifiés, le diff, les validations, les réserves, et le commit du handoff.

Après cette vérification, ChatGPT produit une synthèse globale du cycle pour Morris : objectif, changements réels, validations, réserves, distinction entre observation et décision, verdict, prochaine décision attendue de Morris.

Si le handoff est absent, obsolète ou incomplet : REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING.

C2 attend un GO Morris distinct.
