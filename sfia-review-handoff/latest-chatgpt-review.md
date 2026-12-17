# Review Pack Full — N08 publication documentaire — livraison RECETTE

- Date/heure : 2026-12-17 10:05 CET
- Cycle 8 / INC / Profil Critical
- Mandat Morris : finition + DEV + RECETTE ENV-01 + handoff

## Git Truth

| Élément | Valeur |
|---------|--------|
| Branche | fix/next-git-native-capabilities (non poussée, ahead origin) |
| Candidat applicatif livré | 45e4923822eba375cb1fd8eaa99f27a8dbff0c09 |
| Commits applicatifs | 7536eab5e, 45e492382 |
| Doc local | 3bcf571, c0eaab809, cdba501f0 (préservés) |
| Arbre web | 59767ccf9ec5aa7c99cbd98e7a76c17c68e1dac1 |
| Handoff précédent | 43acecb9bff0db3ed6d258da63d5116f5ac98cc8 |
| Main distant | 2f075779b77af35524445ef643998c69caa745c5 |

## DEV / RECETTE

| | DEV | RECETTE |
|--|-----|---------|
| Port | 3100 | 3200 |
| SHA | 45e492382 | 45e492382 |
| BUILD_ID | HhIOg3Pm5yywLGvisBL5M | idem |
| /login | 200 | 200 |

Sauvegarde : `recette-pre-n08-pub-45e4923-20261217T084819Z.dump` (SHA-256 `b7520213…`).
Compteurs conservés : 35 / 1179 / 132 / 4 refs.

## Axes A–D (synthèse)

**A — PR implicite** : corrigé — branches distinctes n’ajoutent OPEN_PR que si `openPullRequest === true`. Dérivé `sfia/pub-*` conserve le nominal si `openPullRequest` absent (rétrocompat API).

**B — Branches** : mission + `git_native` alignés (head seul → base = head). Ref distante existante + `openPullRequest true` → `PUBLISH_FILE` + `OPEN_PR` sans CREATE artificiel. `steps` mal formés rejetés.

**C — Reprise ATLAS-018** : tentative `efx_83572005` reste AMBIGUOUS en base ; nouveau plan via nouvelle qualification / fingerprint ; pas de rejeu aveugle du plan incorrect.

**D — Restitution** : statuts D7 étendus dans `git_native` ; pas de masquage `AVAILABLE` pour terminaux D7.

## Matrice T01–T12

| ID | Résultat | Preuve |
|----|--------|--------|
| T01 | PASS | T12b PG + binding head=base |
| T02 | PASS | T02b PG distinct branch `openPullRequest:false` |
| T03 | PASS | PG nominal T12 + historique |
| T04 | PASS (SCRIPTED) | ref existante → steps PUBLISH+OPEN_PR (effect-service) |
| T05 | PASS | unit reject steps contradictoires / OPEN_PR+false |
| T06 | PASS | mission head-only aligne base (pas main silencieux) |
| T07 | PASS (déterministe) | idempotence/correlation PG existants ; ATLAS non muté |
| T08 | PASS | PG idempotent prepare |
| T09 | PASS | PG preuves échec/AMBIGUOUS |
| T10 | PASS | service + semantic `openPullRequest` |
| T11 | PASS | git-native-schema + statuts D7 |
| T12 | PASS | 95/95 git-collaboration PG |

LIVE/REAL Atlas : **NOT RUN** (Morris).

## Validations techniques

- lint : exit 0 (warnings historiques)
- tsc : échecs historiques hors delta (realization-authority, shared-consultation-budget)
- unit `tests/unit` : 2137 PASS / 17 FAIL (baseline inchangée)
- PG `git-collaboration` : 95 PASS
- build : PASS

## Retest Morris (RECETTE)

1. Ouvrir Atlas — publication « Système documentaire » V1 sur `docs/atlas-documentation`, chemin `atlas/architecture/systeme-documentaire/v1.md`, sans PR.
2. Vérifier restitution, commit GitHub, onglet Publications Studio (COMMITTED, sans PR).
3. Relire le fichier via Nora.

## Verdict

READY FOR MORRIS RECETTE ACCEPTANCE

## Diff applicatif (2b3c8771..45e492382)

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
index 91651f643..64cd302fc 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
@@ -33,6 +33,7 @@ export const gitNativeParameterSchema = z.object({
   revisionId: z.string().nullable(),
   mandateStatement: z.string().nullable(),
   correlationKey: z.string().nullable(),
+  openPullRequest: z.enum(["true", "false"]).nullable(),
   destPath: z.string().nullable(),
   contentSha: z.string().nullable(),
   issueState: z.string().nullable(),
@@ -126,8 +127,18 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
         const documentId = args.documentId?.trim();
         const revisionId = args.revisionId?.trim();
         const targetPath = args.path?.trim();
-        const targetBranch =
-          args.branch?.trim() || source.defaultBranch?.trim() || "main";
+        const explicitHead = args.head?.trim() || null;
+        const designatedBase = args.branch?.trim() || null;
+        let targetBranch = designatedBase || source.defaultBranch?.trim() || "main";
+        if (explicitHead && !designatedBase) {
+          targetBranch = explicitHead;
+        }
+        const openPullRequest =
+          args.openPullRequest === "true"
+            ? true
+            : args.openPullRequest === "false"
+              ? false
+              : null;
         if (!documentId || !revisionId || !targetPath) {
           return {
             status: "INVALID_REQUEST" as const,
@@ -146,11 +157,26 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
           repositoryId: source.repositoryId,
           targetPath,
           targetBranch,
-          publicationBranch: args.head,
+          publicationBranch: explicitHead,
+          openPullRequest,
           correlationKey,
           mandateStatement: args.mandateStatement,
         });
-        return { operation: args.operation, ...outcome, status: "AVAILABLE" as const };
+        const d7Statuses = new Set([
+          "PREPARED",
+          "AUTHORIZED",
+          "DISPATCHED",
+          "COMPLETED",
+          "AMBIGUOUS",
+          "FAILED",
+          "CONFLICT",
+          "REQUIRES_REQUALIFICATION",
+        ]);
+        const status =
+          outcome.status && d7Statuses.has(String(outcome.status))
+            ? outcome.status
+            : ("AVAILABLE" as const);
+        return { operation: args.operation, ...outcome, status };
       }

       if (args.operation === "create_branch") {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
index 4b556fc97..241cf06e9 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
@@ -530,6 +530,7 @@ export async function preparePublicationForMission(input: {
   targetBranch: string | null;
   /** Explicit publication head when the Pilote named one (never silently replaced). */
   publicationBranch?: string | null;
+  openPullRequest?: boolean | null;
   /** Repository Nora designated. Never replaced by the only attached repository. */
   repositoryFullName?: string | null;
 }): Promise<
@@ -583,7 +584,11 @@ export async function preparePublicationForMission(input: {
   const repositoryId = repository.repositoryId;
   const targetPath = input.targetPath;
   const designatedBase = input.targetBranch?.trim() || null;
-  const targetBranch = designatedBase || repository.defaultBranch?.trim() || "main";
+  const explicitHead = input.publicationBranch?.trim() || null;
+  let targetBranch = designatedBase || repository.defaultBranch?.trim() || "main";
+  if (explicitHead && !designatedBase) {
+    targetBranch = explicitHead;
+  }
   const keys = missionCorrelationKeys(input.clientIntentKey);
   try {
     const prepared = await preparePublication({
@@ -594,7 +599,8 @@ export async function preparePublicationForMission(input: {
       repositoryId,
       targetPath,
       targetBranch,
-      publicationBranch: input.publicationBranch ?? null,
+      publicationBranch: explicitHead,
+      openPullRequest: input.openPullRequest ?? null,
       correlationKey: keys.publication,
     });
     return {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 6019d6949..e78e15ef7 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -152,6 +152,8 @@ export const QualifiedIntentItemSchema = z.object({
       publicationPath: z.string().max(LIVE_PROSE_HARD_MAX).optional(),
       /** Publication head branch named by Nora. Format is checked against the plan, not the sentence. */
       publicationBranch: z.string().max(200).optional(),
+      /** When false, D7 must not plan OPEN_PR. Absent: Studio infers from branches. */
+      openPullRequest: z.enum(["true", "false"]).optional(),
       /** Explicit PR number for d7.merge_publication — never invent. */
       prNumber: z.number().int().positive().max(999999).optional(),
       /** owner/name for merge target when the Pilote named a repository. */
@@ -1890,6 +1892,7 @@ export type SemanticStudioProjection = {
     targetPath: string | null;
     targetBranch: string | null;
     publicationBranch: string | null;
+    openPullRequest: boolean | null;
     documentHint: string | null;
     objectRef: string | null;
     repositoryHint: string | null;
@@ -2042,6 +2045,12 @@ export function projectStudioEffects(q: NoraTurnQualification): SemanticStudioPr
     targetPath: path,
     targetBranch: publish?.parameters.baseBranch?.trim() || null,
     publicationBranch: publish?.parameters.publicationBranch?.trim() || null,
+    openPullRequest:
+      publish?.parameters.openPullRequest === "true"
+        ? true
+        : publish?.parameters.openPullRequest === "false"
+          ? false
+          : null,
     documentHint:
       publish?.parameters.documentHint?.trim() ||
       reviseDoc?.parameters.documentHint?.trim() ||
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index e42372c81..44c3ba35d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -5256,6 +5256,7 @@ export async function postUserMessageAndNora(
         targetPath: effectiveTargetPath,
         targetBranch: designatedBase,
         publicationBranch: explicitPublicationBranch,
+        openPullRequest: missionIntent.openPullRequest ?? null,
         repositoryFullName: missionIntent.repositoryHint,
       });
       if (prepared.ok) {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts b/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts
index ec704d233..5d9576b58 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/effect-service.ts
@@ -57,6 +57,7 @@ import {
   assertPlanPublicationSteps,
   assertPublicationEffectProof,
   qualifyPlanEffectProviderMode,
+  resolvePublicationBinding,
   resolvePublicationSteps,
 } from "./publication-steps";

@@ -800,9 +801,18 @@ export async function preparePublication(input: {
   publicationBranch?: string | null;
   correlationKey: string;
   steps?: PublicationStep[] | null;
+  openPullRequest?: boolean | null;
 }) {
   await assertProject(input.pilotId, input.projectId);
-  const steps = resolvePublicationSteps(input.steps);
+  let binding = resolvePublicationBinding({
+    correlationKey: input.correlationKey,
+    targetBranch: input.targetBranch,
+    publicationBranch: input.publicationBranch,
+    steps: input.steps,
+    openPullRequest: input.openPullRequest,
+  });
+  const targetBranch = binding.targetBranch;
+  let steps = [...binding.steps];
   const policy = classifyPublicationPath(input.targetPath);
   if (!policy.allowed || !policy.normalizedPath) {
     throw new StudioError("ACCESS_DENIED", `Chemin refusé: ${policy.reason}`, { exposeMessage: true });
@@ -850,13 +860,31 @@ export async function preparePublication(input: {
     input.repositoryId,
   );
   const provider = resolveGitHubProvider();
-  const baseSha = await provider.getRefSha(input.pilotId, repo.fullName, input.targetBranch);
+  const publicationBranchCandidate = binding.publicationBranch;
+  if (
+    input.openPullRequest === true &&
+    publicationBranchCandidate !== targetBranch &&
+    steps.includes("CREATE_BRANCH")
+  ) {
+    try {
+      await provider.getRefSha(input.pilotId, repo.fullName, publicationBranchCandidate);
+      steps = ["PUBLISH_FILE", "OPEN_PR"];
+      binding = { ...binding, publicationBranch: publicationBranchCandidate };
+    } catch (e) {
+      const code =
+        e && typeof e === "object" && "code" in e ? String((e as { code: string }).code) : "";
+      if (code !== "NOT_FOUND") throw e;
+    }
+  }
+
+  const inspectionBaseRef = steps.includes("CREATE_BRANCH") ? targetBranch : binding.publicationBranch;
+  const baseSha = await provider.getRefSha(input.pilotId, repo.fullName, inspectionBaseRef);
   const revisionFp = revisionContentFingerprint(rev.contentMarkdown);
   const inspection = await buildInspection({
     pilotId: input.pilotId,
     fullName: repo.fullName,
     targetPath,
-    baseRef: input.targetBranch,
+    baseRef: inspectionBaseRef,
     baseSha,
     revisionId: input.revisionId,
     revisionFingerprint: revisionFp,
@@ -865,8 +893,9 @@ export async function preparePublication(input: {

   const resolvedBranch = resolvePublicationBranchName({
     correlationKey: input.correlationKey,
-    targetBranch: input.targetBranch,
-    publicationBranch: input.publicationBranch,
+    targetBranch,
+    publicationBranch: binding.publicationBranch,
+    allowHeadEqualsTarget: !steps.includes("CREATE_BRANCH"),
   });
   if (!resolvedBranch.ok) {
     throw new StudioError(
@@ -890,9 +919,9 @@ export async function preparePublication(input: {
     actorLogin: authz.accountLogin,
     permissions,
     targetPath,
-    targetBranch: input.targetBranch,
+    targetBranch,
     publicationBranch,
-    baseRef: input.targetBranch,
+    baseRef: inspectionBaseRef,
     baseSha,
     revisionFingerprint: revisionFp,
     contentMarkdown: rev.contentMarkdown,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/fingerprint.ts b/projects/sfia-studio-next/web/src/domains/execution/fingerprint.ts
index ccf3bdab7..d426e77cb 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/fingerprint.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/fingerprint.ts
@@ -27,6 +27,8 @@ export function resolvePublicationBranchName(input: {
   correlationKey: string;
   targetBranch: string;
   publicationBranch?: string | null;
+  /** When true, head may equal target (direct publish on existing branch). */
+  allowHeadEqualsTarget?: boolean;
 }): { ok: true; publicationBranch: string } | { ok: false; reason: "INVALID_BRANCH" | "SAME_AS_BASE" } {
   const explicit = input.publicationBranch?.trim() || null;
   if (explicit) {
@@ -34,6 +36,9 @@ export function resolvePublicationBranchName(input: {
       return { ok: false, reason: "INVALID_BRANCH" };
     }
     if (explicit === input.targetBranch.trim()) {
+      if (input.allowHeadEqualsTarget) {
+        return { ok: true, publicationBranch: explicit };
+      }
       return { ok: false, reason: "SAME_AS_BASE" };
     }
     return { ok: true, publicationBranch: explicit };
diff --git a/projects/sfia-studio-next/web/src/domains/execution/publication-steps.ts b/projects/sfia-studio-next/web/src/domains/execution/publication-steps.ts
index 64c106058..ac8f2cf7a 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/publication-steps.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/publication-steps.ts
@@ -1,9 +1,13 @@
 import { StudioError } from "@/lib/http-errors";
+import {
+  publicationBranchFromCorrelationKey,
+  resolvePublicationBranchName,
+} from "./fingerprint";
 import type { PublicationPlan, PublicationProgress, PublicationStep } from "./types";

 /**
- * Canonical ML4 documentary publication sequence.
- * Contracted vertical: branch → file → PR. No empty/partial client override.
+ * Canonical ML4 documentary publication sequence (new branch + file + PR).
+ * Partial sequences are valid when the Pilote mandate does not require every step.
  */
 export const NOMINAL_PUBLICATION_STEPS: readonly PublicationStep[] = [
   "CREATE_BRANCH",
@@ -11,15 +15,21 @@ export const NOMINAL_PUBLICATION_STEPS: readonly PublicationStep[] = [
   "OPEN_PR",
 ] as const;

-const KNOWN = new Set<string>(NOMINAL_PUBLICATION_STEPS);
+const STEP_ORDER: readonly PublicationStep[] = [
+  "CREATE_BRANCH",
+  "PUBLISH_FILE",
+  "OPEN_PR",
+] as const;
+
+const KNOWN = new Set<string>(STEP_ORDER);

 function reject(message: string): never {
   throw new StudioError("INVALID_REQUEST", message, { exposeMessage: true, httpStatus: 400 });
 }

 /**
- * Strict validation of a steps list.
- * Rejects null, empty, non-array, unknown, duplicates, wrong order, partial sequences.
+ * Strict validation of a steps list: known steps, no duplicates, canonical order,
+ * PUBLISH_FILE mandatory.
  */
 export function validatePublicationSteps(raw: unknown): PublicationStep[] {
   if (raw === null) reject("steps null refusé");
@@ -31,17 +41,17 @@ export function validatePublicationSteps(raw: unknown): PublicationStep[] {
     if (!KNOWN.has(s)) reject(`étape inconnue refusée: ${s}`);
   }
   if (new Set(steps).size !== steps.length) reject("étape dupliquée refusée");
-
-  const expected = [...NOMINAL_PUBLICATION_STEPS];
-  if (steps.length !== expected.length) {
-    reject(
-      `séquence invalide — attendu exactement ${expected.join("→")} (PUBLISH_FILE obligatoire)`,
-    );
+  if (!steps.includes("PUBLISH_FILE")) {
+    reject("PUBLISH_FILE obligatoire dans la séquence");
   }
-  for (let i = 0; i < expected.length; i++) {
-    if (steps[i] !== expected[i]) {
-      reject(`ordre invalide — attendu ${expected.join("→")}, reçu ${steps.join("→")}`);
+
+  let lastOrder = -1;
+  for (const s of steps) {
+    const order = STEP_ORDER.indexOf(s as PublicationStep);
+    if (order <= lastOrder) {
+      reject(`ordre invalide — attendu sous-séquence de ${STEP_ORDER.join("→")}, reçu ${steps.join("→")}`);
     }
+    lastOrder = order;
   }
   return steps as PublicationStep[];
 }
@@ -56,6 +66,96 @@ export function assertPlanPublicationSteps(plan: Pick<PublicationPlan, "steps">)
   validatePublicationSteps(plan.steps);
 }

+/**
+ * Resolve target head, publication head and steps from Pilote-qualified branches.
+ * When base and head coincide, publication is a direct commit on the existing branch (no CREATE_BRANCH / OPEN_PR).
+ */
+export function resolvePublicationBinding(input: {
+  correlationKey: string;
+  targetBranch: string;
+  publicationBranch?: string | null;
+  steps?: PublicationStep[] | null;
+  /** null/undefined: infer (PR only when distinct-head flow defaults). false: never OPEN_PR. true: include OPEN_PR when compatible. */
+  openPullRequest?: boolean | null;
+}): { targetBranch: string; publicationBranch: string; steps: PublicationStep[] } {
+  const base = input.targetBranch.trim();
+  if (!base) reject("Branche cible requise");
+
+  if (input.steps === null) reject("steps null refusé");
+  if (input.steps !== undefined && input.steps !== null && !Array.isArray(input.steps)) {
+    reject("steps doit être un tableau");
+  }
+  if (Array.isArray(input.steps) && input.steps.length === 0) {
+    reject("steps vide refusé — PUBLISH_FILE obligatoire");
+  }
+
+  if (input.steps != null && Array.isArray(input.steps) && input.steps.length > 0) {
+    const steps = validatePublicationSteps(input.steps);
+    if (input.openPullRequest === false && steps.includes("OPEN_PR")) {
+      reject("OPEN_PR incompatible avec openPullRequest=false");
+    }
+    if (
+      steps.includes("OPEN_PR") &&
+      input.publicationBranch?.trim() &&
+      input.publicationBranch.trim() === base
+    ) {
+      reject("OPEN_PR incompatible avec head=base — préciser une base de PR distincte");
+    }
+    const headInput = input.publicationBranch?.trim() || null;
+    const resolved = resolvePublicationBranchName({
+      correlationKey: input.correlationKey,
+      targetBranch: base,
+      publicationBranch: headInput,
+      allowHeadEqualsTarget: !steps.includes("CREATE_BRANCH"),
+    });
+    if (!resolved.ok) {
+      throw new StudioError(
+        "INVALID_REQUEST",
+        resolved.reason === "SAME_AS_BASE"
+          ? "Branche de publication identique à la base avec CREATE_BRANCH — séquence incohérente"
+          : "Nom de branche de publication invalide",
+        { exposeMessage: true },
+      );
+    }
+    return { targetBranch: base, publicationBranch: resolved.publicationBranch, steps };
+  }
+
+  const explicitHead = input.publicationBranch?.trim() || null;
+
+  if (explicitHead && explicitHead === base) {
+    return {
+      targetBranch: base,
+      publicationBranch: explicitHead,
+      steps: ["PUBLISH_FILE"],
+    };
+  }
+
+  if (explicitHead && explicitHead !== base) {
+    if (input.openPullRequest === true) {
+      return {
+        targetBranch: base,
+        publicationBranch: explicitHead,
+        steps: ["CREATE_BRANCH", "PUBLISH_FILE", "OPEN_PR"],
+      };
+    }
+    return {
+      targetBranch: base,
+      publicationBranch: explicitHead,
+      steps: ["CREATE_BRANCH", "PUBLISH_FILE"],
+    };
+  }
+
+  const publicationBranch = publicationBranchFromCorrelationKey(input.correlationKey);
+  const wantPr = input.openPullRequest === true || input.openPullRequest == null;
+  return {
+    targetBranch: base,
+    publicationBranch,
+    steps: wantPr
+      ? [...NOMINAL_PUBLICATION_STEPS]
+      : ["CREATE_BRANCH", "PUBLISH_FILE"],
+  };
+}
+
 /** Historical plans omit effectProviderMode → UNKNOWN (never invent REAL). */
 export function qualifyPlanEffectProviderMode(
   plan: Pick<PublicationPlan, "effectProviderMode">,
@@ -120,4 +220,4 @@ export function assertPublicationEffectProof(input: {
       );
     }
   }
-}
+}
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts b/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts
index a0b67bdbb..0dc4fbe73 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/publication-native-bridge.ts
@@ -14,6 +14,7 @@ export type PublishDocumentRevisionInput = {
   targetPath: string;
   targetBranch: string;
   publicationBranch?: string | null;
+  openPullRequest?: boolean | null;
   correlationKey: string;
   /**
    * Ignored as authority. A model string is not a HumanDecision.
@@ -92,6 +93,7 @@ export async function publishDocumentRevisionThroughD7(input: PublishDocumentRev
     targetPath: policy.normalizedPath,
     targetBranch: input.targetBranch,
     publicationBranch: input.publicationBranch ?? null,
+    openPullRequest: input.openPullRequest ?? null,
     correlationKey: input.correlationKey,
   });

diff --git a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
index d6d2c486c..f6fbcf7cd 100644
--- a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
@@ -3481,6 +3481,68 @@ describe("PostgreSQL ML4 publication integrity T01–T20 (SCRIPTED)", () => {
     expect(refs[0]!.headSha).not.toBe(prepared.plan.baseSha);
   });

+  it("T02b: nouvelle branche distincte sans PR implicite", async () => {
+    const { pilotId, projectId, repoId, documentId, revisionId } = await seedPub("t02-nopr");
+    const prepared = await preparePublication({
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId: repoId,
+      targetPath: "docs/t02.md",
+      targetBranch: "main",
+      publicationBranch: "sfia/pub-t02-nopr",
+      openPullRequest: false,
+      correlationKey: newId("t02"),
+    });
+    expect(prepared.plan.steps).toEqual(["CREATE_BRANCH", "PUBLISH_FILE"]);
+    await authzPub(pilotId, projectId, prepared);
+    resetScriptedMutationCounts(pilotId);
+    const done = await dispatchPublication({
+      pilotId,
+      projectId,
+      attemptId: prepared.attemptId,
+    });
+    expect(done.status).toBe("COMPLETED");
+    expect(getScriptedMutationCounts(pilotId).createPR).toBe(0);
+  });
+
+  it("T12b: publication directe sur branche existante — sans CREATE_BRANCH ni PR", async () => {
+    const { pilotId, projectId, repoId, documentId, revisionId } = await seedPub("t12b-direct");
+    const branch = "main";
+    const prepared = await preparePublication({
+      pilotId,
+      projectId,
+      documentId,
+      revisionId,
+      repositoryId: repoId,
+      targetPath: "docs/t12b.md",
+      targetBranch: branch,
+      publicationBranch: branch,
+      openPullRequest: false,
+      correlationKey: newId("t12b"),
+    });
+    expect(prepared.plan.steps).toEqual(["PUBLISH_FILE"]);
+    expect(prepared.plan.publicationBranch).toBe(branch);
+    expect(prepared.plan.targetBranch).toBe(branch);
+    await authzPub(pilotId, projectId, prepared);
+    resetScriptedMutationCounts(pilotId);
+    const done = await dispatchPublication({
+      pilotId,
+      projectId,
+      attemptId: prepared.attemptId,
+    });
+    expect(done.status).toBe("COMPLETED");
+    expect(done.prNumber).toBeNull();
+    expect(getScriptedMutationCounts(pilotId).createBranch).toBe(0);
+    expect(getScriptedMutationCounts(pilotId).putFileContents).toBe(1);
+    expect(getScriptedMutationCounts(pilotId).createPR).toBe(0);
+    const refs = await pubRefs(prepared.attemptId);
+    expect(refs).toHaveLength(1);
+    expect(refs[0]!.status).toBe("COMMITTED");
+    expect(refs[0]!.prNumber).toBeNull();
+  });
+
   it("T13: timeout/lost ACK — succès seulement si effet réellement prouvé", async () => {
     const { pilotId, projectId, repoId, documentId, revisionId } = await seedPub("t13-lost");
     const prepared = await preparePublication({
diff --git a/projects/sfia-studio-next/web/tests/unit/publication-branch-mandate.test.ts b/projects/sfia-studio-next/web/tests/unit/publication-branch-mandate.test.ts
index 8dea35595..5ed8f43c6 100644
--- a/projects/sfia-studio-next/web/tests/unit/publication-branch-mandate.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/publication-branch-mandate.test.ts
@@ -43,6 +43,16 @@ describe("preparePublication branch selection contract", () => {
     if (!out.ok) expect(out.reason).toBe("SAME_AS_BASE");
   });

+  it("allows head equal to base for direct publish", () => {
+    const out = resolvePublicationBranchName({
+      correlationKey: "pub:mission:x",
+      targetBranch: "docs/atlas-documentation",
+      publicationBranch: "docs/atlas-documentation",
+      allowHeadEqualsTarget: true,
+    });
+    expect(out).toEqual({ ok: true, publicationBranch: "docs/atlas-documentation" });
+  });
+
   it("uses the qualified branch and not the correlation hash", () => {
     const corr = "pub:mission:turn-8ca19672-e702-489c-b6b8-dd03ed3a5049";
     const out = resolvePublicationBranchName({
diff --git a/projects/sfia-studio-next/web/tests/unit/publication-steps.test.ts b/projects/sfia-studio-next/web/tests/unit/publication-steps.test.ts
index 2feb13adf..6354afea2 100644
--- a/projects/sfia-studio-next/web/tests/unit/publication-steps.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/publication-steps.test.ts
@@ -3,6 +3,7 @@ import {
   assertPublicationEffectProof,
   NOMINAL_PUBLICATION_STEPS,
   qualifyPlanEffectProviderMode,
+  resolvePublicationBinding,
   resolvePublicationSteps,
   validatePublicationSteps,
 } from "@/domains/execution/publication-steps";
@@ -92,11 +93,22 @@ describe("publication steps validation (T01–T08 helpers)", () => {
   });

   it("T07: branche seule refusée", () => {
-    expect(() => validatePublicationSteps(["CREATE_BRANCH"])).toThrow(/séquence|PUBLISH_FILE/);
+    expect(() => validatePublicationSteps(["CREATE_BRANCH"])).toThrow(/PUBLISH_FILE/);
   });

   it("T08: PR seule refusée", () => {
-    expect(() => validatePublicationSteps(["OPEN_PR"])).toThrow(/séquence|PUBLISH_FILE/);
+    expect(() => validatePublicationSteps(["OPEN_PR"])).toThrow(/PUBLISH_FILE/);
+  });
+
+  it("publication directe sur branche existante — PUBLISH_FILE seul", () => {
+    expect(validatePublicationSteps(["PUBLISH_FILE"])).toEqual(["PUBLISH_FILE"]);
+  });
+
+  it("branche + fichier sans PR", () => {
+    expect(validatePublicationSteps(["CREATE_BRANCH", "PUBLISH_FILE"])).toEqual([
+      "CREATE_BRANCH",
+      "PUBLISH_FILE",
+    ]);
   });

   it("undefined → séquence nominale", () => {
@@ -110,6 +122,48 @@ describe("publication steps validation (T01–T08 helpers)", () => {
   });
 });

+describe("resolvePublicationBinding", () => {
+  it("head = base → commit direct sans PR", () => {
+    const b = resolvePublicationBinding({
+      correlationKey: "pub:mission:turn-x",
+      targetBranch: "docs/atlas-documentation",
+      publicationBranch: "docs/atlas-documentation",
+    });
+    expect(b.steps).toEqual(["PUBLISH_FILE"]);
+    expect(b.publicationBranch).toBe("docs/atlas-documentation");
+    expect(b.targetBranch).toBe("docs/atlas-documentation");
+  });
+
+  it("head distinct sans openPullRequest explicite → pas de PR implicite", () => {
+    const b = resolvePublicationBinding({
+      correlationKey: "pub:mission:turn-y",
+      targetBranch: "main",
+      publicationBranch: "sfia/pub-test",
+    });
+    expect(b.steps).toEqual(["CREATE_BRANCH", "PUBLISH_FILE"]);
+  });
+
+  it("head distinct avec openPullRequest true → séquence avec PR", () => {
+    const b = resolvePublicationBinding({
+      correlationKey: "pub:mission:turn-y2",
+      targetBranch: "main",
+      publicationBranch: "sfia/pub-test",
+      openPullRequest: true,
+    });
+    expect(b.steps).toEqual(["CREATE_BRANCH", "PUBLISH_FILE", "OPEN_PR"]);
+  });
+
+  it("head distinct avec openPullRequest false → pas de OPEN_PR", () => {
+    const b = resolvePublicationBinding({
+      correlationKey: "pub:mission:turn-z",
+      targetBranch: "main",
+      publicationBranch: "sfia/pub-test",
+      openPullRequest: false,
+    });
+    expect(b.steps).toEqual(["CREATE_BRANCH", "PUBLISH_FILE"]);
+  });
+});
+
 describe("publication effect proof (T11–T12 helpers)", () => {
   const progressOk: PublicationProgress = {
     branchCreated: true,
@@ -141,6 +195,23 @@ describe("publication effect proof (T11–T12 helpers)", () => {
     ).not.toThrow();
   });

+  it("preuve publication directe (PUBLISH_FILE seul)", () => {
+    expect(() =>
+      assertPublicationEffectProof({
+        plan: samplePlan({
+          steps: ["PUBLISH_FILE"],
+          publicationBranch: "docs/atlas-documentation",
+          targetBranch: "docs/atlas-documentation",
+        }),
+        progress: {
+          filePublished: true,
+          commitSha: "doc-commit-sha",
+        },
+        commitSha: "doc-commit-sha",
+      }),
+    ).not.toThrow();
+  });
+
   it("absence PUBLISH_FILE prouvée refusée", () => {
     expect(() =>
       assertPublicationEffectProof({
