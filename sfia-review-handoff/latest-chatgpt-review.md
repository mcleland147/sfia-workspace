# Review Pack Full — N08 publication documentaire nominale

- Date/heure : 2026-12-17 09:22 CET
- Cycle : 8 — INC — N08 IN PROGRESS — NO RELEASE
- Verdict cycle : READY FOR MORRIS DEV ACCEPTANCE

## Git Truth

| Élément | Valeur |
|---------|--------|
| Dépôt | mcleland147/sfia-workspace |
| Branche projet | fix/next-git-native-capabilities (non poussée) |
| Candidat applicatif | 7536eab5e81d224cd470965632dac6371adca15a |
| Doc local préservé | 3bcf5719364241e10c23a9cd7e600bad76fcc160 + c0eaab809 (N08 doc) |
| origin/main | 2f075779b77af35524445ef643998c69caa745c5 |
| Précédent RECETTE/DEV | 2b3c8771a7201fe5e3ee2728ab0fb4c4072ee001 |
| Arbre web (git) | c9fe51d4993922ac89881fdbb28a1fb22d3f592d |
| Worktree DEV | /Users/morris/Projects/sfia-wt-next-git-native-capabilities |
| RECETTE | :3200 — 2b3c8771 — lecture seule — non mutée |

## Diagnostic causal (Axe A)

**Scénario** : publication « Système documentaire » V1 sur branche existante `docs/atlas-documentation`, chemin `atlas/architecture/systeme-documentaire/v1.md`, sans PR (message Pilote ~08:51 CET).

**Preuve RECETTE (lecture seule)** :
- `effect_attempts` `efx_83572005-20c1-4324-836c-06223cc05ac1`, status `AMBIGUOUS`, correlation `pub:mission:turn-45336cd5-9782-46e6-8414-ed4367472055`
- Plan JSON : `targetBranch=main`, `publicationBranch=docs/atlas-documentation`, steps `CREATE_BRANCH,PUBLISH_FILE,OPEN_PR`
- Progress : `branchCreated=true`, `branchSha=632fecd…`, pas de `filePublished`, `prCurrentState=ABSENT`
- Fichier absent au chemin demandé ; HEAD distant branche `755b2bda` (preuve Git externe)

**Chaîne causale** :
1. Nora qualifie `publicationBranch` mais pas `baseBranch` → mission utilise `main` comme base d'inspection.
2. `preparePublication` dérive toujours la séquence nominale complète avec OPEN_PR.
3. Dispatch exécute CREATE_BRANCH depuis `main` vers ref déjà existante, puis échoue la preuve PR → AMBIGUOUS sans commit fichier.
4. `git_native` écrasait le statut D7 par `AVAILABLE`, masquant l'état réel en restitution.

**Non retenu comme cause unique** : seuls les constats ChatGPT sur publication-steps (investigation, pas preuve RECETTE isolée).

## Architecture corrigée (Axe B)

- `resolvePublicationBinding` : séquences admises `PUBLISH_FILE` | `CREATE_BRANCH+PUBLISH_FILE` | nominale avec OPEN_PR.
- Head = base (branche existante) → `PUBLISH_FILE` seul, `allowHeadEqualsTarget`.
- Mission : si seule `publicationBranch` qualifiée → `targetBranch` alignée.
- Qualification : `openPullRequest` (`true`/`false`) pour exclure OPEN_PR explicite.
- `git_native` : propage `status` D7 (PREPARED/COMPLETED/AMBIGUOUS/…).

## Runtime DEV

- URL : http://127.0.0.1:3100/login → HTTP 200
- BUILD_ID : dL5hy9iGcx5IJhxU82b--7536eab5e81d224cd470965632dac6371adca15a
- Version : 0.0.0-dev

## Tests

- `publication-steps.test.ts`, `publication-branch-mandate.test.ts` : PASS
- `git-collaboration.pg.test.ts` T12b : PASS
- `npm run build` : PASS
- Réserves : suite unitaire globale non rejouée intégralement ; pas de mutation GitHub REAL ; pas de retest navigateur Atlas LIVE sur ce candidat.

## Consolidation N08

- ATLAS-018 ajoutée (publication V1 non aboutie, distinct ATLAS-011).
- ATLAS-011–017 : états conservés selon mandat ; réconciliation V2 non exécutée.

## Preuves non disponibles

- Parcours Morris LIVE/REAL post-correctif sur RECETTE.
- Push branche projet / promotion RECETTE.

## Diff applicatif (3bcf571..7536eab5e)

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
index 91651f643..99ab701ca 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/git-native-tool.ts
@@ -150,7 +150,16 @@ export function buildNoraGitNativeTool(scope: GitToolScope) {
           correlationKey,
           mandateStatement: args.mandateStatement,
         });
-        return { operation: args.operation, ...outcome, status: "AVAILABLE" as const };
+        const status =
+          outcome.status === "COMPLETED" ||
+          outcome.status === "DISPATCHED" ||
+          outcome.status === "PREPARED" ||
+          outcome.status === "AUTHORIZED" ||
+          outcome.status === "AMBIGUOUS" ||
+          outcome.status === "FAILED"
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
index ec704d233..eae52b108 100644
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
+  const binding = resolvePublicationBinding({
+    correlationKey: input.correlationKey,
+    targetBranch: input.targetBranch,
+    publicationBranch: input.publicationBranch,
+    steps: input.steps,
+    openPullRequest: input.openPullRequest,
+  });
+  const targetBranch = binding.targetBranch;
+  const steps = binding.steps;
   const policy = classifyPublicationPath(input.targetPath);
   if (!policy.allowed || !policy.normalizedPath) {
     throw new StudioError("ACCESS_DENIED", `Chemin refusé: ${policy.reason}`, { exposeMessage: true });
@@ -850,13 +860,13 @@ export async function preparePublication(input: {
     input.repositoryId,
   );
   const provider = resolveGitHubProvider();
-  const baseSha = await provider.getRefSha(input.pilotId, repo.fullName, input.targetBranch);
+  const baseSha = await provider.getRefSha(input.pilotId, repo.fullName, targetBranch);
   const revisionFp = revisionContentFingerprint(rev.contentMarkdown);
   const inspection = await buildInspection({
     pilotId: input.pilotId,
     fullName: repo.fullName,
     targetPath,
-    baseRef: input.targetBranch,
+    baseRef: targetBranch,
     baseSha,
     revisionId: input.revisionId,
     revisionFingerprint: revisionFp,
@@ -865,8 +875,9 @@ export async function preparePublication(input: {
 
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
@@ -890,9 +901,9 @@ export async function preparePublication(input: {
     actorLogin: authz.accountLogin,
     permissions,
     targetPath,
-    targetBranch: input.targetBranch,
+    targetBranch,
     publicationBranch,
-    baseRef: input.targetBranch,
+    baseRef: targetBranch,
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
index 64c106058..272c75a48 100644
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
@@ -56,6 +66,74 @@ export function assertPlanPublicationSteps(plan: Pick<PublicationPlan, "steps">)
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
+  if (input.steps != null && Array.isArray(input.steps) && input.steps.length > 0) {
+    const steps = validatePublicationSteps(input.steps);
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
+    const wantPr = input.openPullRequest !== false;
+    return {
+      targetBranch: base,
+      publicationBranch: explicitHead,
+      steps: wantPr
+        ? ["CREATE_BRANCH", "PUBLISH_FILE", "OPEN_PR"]
+        : ["CREATE_BRANCH", "PUBLISH_FILE"],
+    };
+  }
+
+  const publicationBranch = publicationBranchFromCorrelationKey(input.correlationKey);
+  const wantPr = input.openPullRequest !== false;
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
@@ -120,4 +198,4 @@ export function assertPublicationEffectProof(input: {
       );
     }
   }
-}
+}
\ No newline at end of file
diff --git a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
index d6d2c486c..1beaefd34 100644
--- a/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/git-collaboration.pg.test.ts
@@ -3481,6 +3481,42 @@ describe("PostgreSQL ML4 publication integrity T01–T20 (SCRIPTED)", () => {
     expect(refs[0]!.headSha).not.toBe(prepared.plan.baseSha);
   });
 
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
index 2feb13adf..61e9a6900 100644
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
@@ -110,6 +122,38 @@ describe("publication steps validation (T01–T08 helpers)", () => {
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
+  it("head distinct sans openPullRequest false → séquence nominale", () => {
+    const b = resolvePublicationBinding({
+      correlationKey: "pub:mission:turn-y",
+      targetBranch: "main",
+      publicationBranch: "sfia/pub-test",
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
@@ -141,6 +185,23 @@ describe("publication effect proof (T11–T12 helpers)", () => {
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
