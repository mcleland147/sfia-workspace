# Review Pack FULL — Publication du lot 2 — 1er décembre 2026

Cycle 8, delivery, profil Critical, NO RELEASE. Mono-cycle. Le pack précédent est remplacé.

## Git Truth

Entrée : HEAD `cb21d99305d398a19487d3af53bb83ec62efabf4`, arbre `6e7f67f8e7ae5d66fdecc0e12142bae93747cbf5`, main `997897fd7cf914771e7d08e8030dc7123fab7d25`.
21 fichiers, 931 insertions, 51 suppressions. SHA-256 du diff d'entrée `4c5cd463327cb613a9db22e26d318e0cd52fb2dace7bb1045c039f49bf8e7581`.
Documentaire `7356ee5c044169edf2d45f3bd7742aa82f7d9f21`. Handoff d'entrée `1a8e2a7fdbbd0747c7f07ab00ee1205a3fb7f6c8`, blob `d2d45bf8775746719311f90b5fc6e8af68bb0f24`.

Sortie : commit `519a9bfcb39ebf90cdb4d55b6bd9446da1485957`. Parent `cb21d99305d398a19487d3af53bb83ec62efabf4`. Arbre `b22794f8e8db070fd22e9cd8c7c1d589e74f29fb`. Arbre web `2401c7ca6562a32b81de2898a3220d4e9cbc6a15`.
Distant identique. Main inchangée. Fast-forward. 21 fichiers, 1053 insertions, 51 suppressions.

Liens :
- https://github.com/mcleland147/sfia-workspace/commit/519a9bfcb39ebf90cdb4d55b6bd9446da1485957
- https://github.com/mcleland147/sfia-workspace/tree/519a9bfcb39ebf90cdb4d55b6bd9446da1485957
- https://github.com/mcleland147/sfia-workspace/compare/cb21d99305d398a19487d3af53bb83ec62efabf4...519a9bfcb39ebf90cdb4d55b6bd9446da1485957

## Sources

Routage §4.3.0b, template §9.1, SEF v0.2 sur main, conception v0.18 §5.20 et suivi §7.12 au commit documentaire `7356ee5c`. ENV-01 blob `14b61f0d1265cf85fcca09b028dd09bd8c71597f`. Versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`. Version `0.0.0-dev`. STABLE NOT AVAILABLE. Schéma 031. SDK 1.4.2.

## D4

`savePreparationDocument` et `reviseDocument` verrouillent la ligne `documents` avant d'insérer une révision et de la passer AVAILABLE. L'engagement verrouille la même ligne avant de lire la révision déterminante. Aucun protocole nouveau.

Preuve A : V1 créée par `savePreparationDocument`, mandat autorisé, V2 écrite par `reviseDocument` avant l'engagement. Résultat : refus, claim libéré, V1 et V2 AVAILABLE, zéro invocation, zéro run, zéro rejeu.

Preuve B : `reviseDocument` démarre après la décision, pendant que la transaction tient le verrou. L'oracle est `pg_stat_activity.wait_event_type = Lock` sur la requête `documents`, pas un délai. Après libération, V2 est AVAILABLE. Une invocation, un run, zéro rejeu.

## Validations

69 tests passés : dispatch 28, supervision 5, suivi 9, transmission 6, C1 5, C4 16.
TypeScript : 16 diagnostics historiques, aucun nouveau.
ESLint : avertissement historique `mkdirSync` seulement.
Build DEV `unUn6lgkB-FA-IrOLxbGY`. `git diff --check` propre. Aucun secret dans le diff. CI NOT RUN — BY MANDATE.

## DEV

Avant : PID 20764, build `lWbzC2_NZjm0N90URjlcP`, source `cb21d993`. Build conservé dans `/Users/morris/Projects/sfia-dev-runtime-rollback-cb21d993`.
Après : PID 74567, port 3100, source `519a9bfcb39ebf90cdb4d55b6bd9446da1485957`, build `unUn6lgkB-FA-IrOLxbGY`, `cursor=LIVE github=REAL lane=DEV`.
RECETTE PID 68594, port 3200, non touchée.
Le rapport Chantiers360 reste à 4697 octets, empreinte `261571ec9439590f22d4e35558ef660033cae5dcc099ffa99d435063aa0f508c`, handoff `7b1f2281352bad34eb195054d9a6fd5c88e7d929`. Les statuts ouverts restent 2 AMBIGUOUS et 1 AUTHORIZED. Aucun nouvel envoi.

## Consultation

Registre : intervention, contrat, version 1 actuelle, tentative `efx_33074063` terminée.
Suivi ouvert par le bouton de la ligne. URL `surface=execution&attempt=efx_33074063-69f2-4a12-bbbe-f31074948a46&suivi=1`.
Rapport en lecture seule, empreinte affichée, work SHA `3580257288630c6a29378753efd4d0f1dc1f8388`, handoff `7b1f2281`, productions observées. Restrictions de mandat visibles. Retour au registre effectué. Actualiser, Reprendre et le bilan D8 n'ont pas été actionnés.

Captures, volet navigateur étroit, pas un claim pixel-perfect :
- `.tmp-sfia-review/history/lot2-registry-12-04e.png`
- `.tmp-sfia-review/history/lot2-followup-12-17.png`

## Réserves

Atomicité PostgreSQL, SDK et GitHub non promise. Le redémarrage DEV réutilise le superviseur existant, qui observe deux tentatives AMBIGUOUS scriptées sans nouvel envoi. DETERMINISTIC PROVEN n'est pas READY FOR REAL.
LOT 1 NOT ACCEPTED. LOT 2 en attente de la décision de sortie Morris. LOT 3 et LOT 4 non commencés. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

## Delta de ce cycle

SHA-256 brut `b391a0a68bbed12b1bafe55fb6ff55428b886e2ee8b538afec2aab19729801fb`.
206 lignes. Lignes neutralisées : 6.

```diff
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1,7 +1,7 @@
[blank-context]
 ## Point d'engagement — 1er décembre 2026
[blank-context]
-Le verrou de réalisation et le verrou de la tentative sont le point de linéarisation. Sous ce verrou, le dispatch relit la décision, les restrictions actives, le contrat, le travail cognitif, l'intervention et les rattachements. L'ordre suivant est : autorisations d'intégration CONNECTED du Pilote, puis dépôt concerné. Le contrôle local reprend la sémantique de `gateRead` : projet du Pilote, dépôt ACTIVE, rattachement ATTACHED, intégration CONNECTED, identité exacte et droits du mandat. Aucun appel GitHub ne part sous la transaction. Une révocation, une restriction, un contrat qui n'est plus prêt, une révision cognitive ou une dépendance D4 devenue obsolète, un claim expiré, relâché ou d'une autre génération, ou un STOP déjà demandé, refusent l'appel. Le refus ferme le claim, pose `REQUIRES_REQUALIFICATION` et ne crée pas de statut terminal ni de refus pré-effet au sens du SDK. Le bail est relu immédiatement avant l'horodatage d'engagement. Une reprise pré-effet qualifiée passe par les mêmes contrôles et ne réécrit pas `providerInvokedAt`. Un effet déjà observable ne déclenche pas un nouvel envoi. La transaction se termine avant l'appel Cursor. La résolution d'un SHA Git distant reste hors de cette transaction : PostgreSQL et le SDK ne forment pas une atomicité distribuée. Une restriction nouvelle prend le même verrou de réalisation avant son insertion.
+Le verrou de réalisation et le verrou de la tentative sont le point de linéarisation. Sous ce verrou, le dispatch relit la décision, les restrictions actives, le contrat, le travail cognitif, l'intervention et les rattachements. L'ordre suivant est : autorisations d'intégration CONNECTED du Pilote, puis dépôt concerné. Le contrôle local reprend la sémantique de `gateRead` : projet du Pilote, dépôt ACTIVE, rattachement ATTACHED, intégration CONNECTED, identité exacte et droits du mandat. Aucun appel GitHub ne part sous la transaction. Une révocation, une restriction, un contrat qui n'est plus prêt, une révision cognitive ou une dépendance D4 devenue obsolète, un claim expiré, relâché ou d'une autre génération, ou un STOP déjà demandé, refusent l'appel. Le refus ferme le claim, pose `REQUIRES_REQUALIFICATION` et ne crée pas de statut terminal ni de refus pré-effet au sens du SDK. Le bail est relu immédiatement avant l'horodatage d'engagement. Une reprise pré-effet qualifiée passe par les mêmes contrôles et ne réécrit pas `providerInvokedAt`. Un effet déjà observable ne déclenche pas un nouvel envoi. La transaction se termine avant l'appel Cursor. La résolution d'un SHA Git distant reste hors de cette transaction : PostgreSQL et le SDK ne forment pas une atomicité distribuée. Une restriction nouvelle prend le même verrou de réalisation avant son insertion. `savePreparationDocument` et `reviseDocument` prennent la ligne `documents` avant d'insérer une révision et de la passer AVAILABLE. L'engagement prend cette même ligne avant de lire la révision déterminante. Les deux ordres sont donc sérialisés sans protocole supplémentaire.
[blank-context]
 ## Calque visuel — 1er décembre 2026
[blank-context]
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -4,10 +4,10 @@
 - **lane**: DEV only — finalisation CR-C5-05, candidat local
 - **branch**: `sfia/next-ml5-integrated-delivery-20261123`
 - **HEAD_base**: `cb21d99305d398a19487d3af53bb83ec62efabf4`
-- **commit**: non publié. Le présent contrat n'autorise ni le commit produit, ni le push, ni l'actualisation DEV. Message préparé : `fix(next): enforce realization authority and complete qualification`.
+- **commit**: `fix(next): enforce realization authority and complete qualification`. Le SHA résultant est consigné dans le handoff de ce delivery, pas dans ce journal.
 - **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
 - **runtime**: PostgreSQL de test et provider Cursor SCRIPTED. DEV `127.0.0.1:3100` et RECETTE `127.0.0.1:3200` non touchés.
-- **scope**: CR-C5-05a dépôt local, CR-C5-05b mandat et révisions sous la transaction, CR-C5-05c claim clos sur refus, CR-C5-05d trois compteurs. Les travaux UX des cycles A, B et C et le candidat d'entrée restent inclus.
+- **scope**: CR-C5-05a dépôt local, CR-C5-05b mandat et révisions sous la transaction, y compris l'ordre concurrent avec `reviseDocument`, CR-C5-05c claim clos sur refus, CR-C5-05d trois compteurs. Les travaux UX des cycles A, B et C et le candidat d'entrée restent inclus.
 - **reserves**: atomicité PostgreSQL/SDK non promise. SHA Git distant hors transaction. Publication DEV en attente d'un GO Morris. DETERMINISTIC PROVEN n'est pas READY FOR REAL. Lot 2 ouvert. NO RELEASE.
 - **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
[blank-context]
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,4 +1,5 @@
-| 2026-12-01 | CR-C5-05a–d | Autorité Git locale, mandat sous la même transaction, refus pré-effet clos, trois compteurs | Candidat local, publication DEV en attente |
+| 2026-12-01 | CR-C5-05b D4 | Ordre concurrent avec reviseDocument, avant et pendant l'engagement | Publication du candidat DEV |
+| 2026-12-01 | CR-C5-05a–d | Autorité Git locale, mandat sous la même transaction, refus pré-effet clos, trois compteurs | Candidat inclus dans le même commit |
 | 2026-12-01 | Lot 2 qualification technique | Autorité au point d'engagement, fixtures des neuf états, consultation du rapport | Revue Morris de sortie ouverte |
 | 2026-12-01 | Calque visuel 12.17 / 12.04e / 12.21 | Overlay et Pixel Diff locaux | Revue Morris ouverte |
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -235,6 +235,7 @@
       );
       return "refused";
     }
+    if (continuityTestHooks.afterAuthorityHeld) await continuityTestHooks.afterAuthorityHeld();
     const decisionNow = continuityTestHooks.engagementClock?.() ?? Date.now();
     if (!isClaimActive(claim, decisionNow)) {
       await closePreEffectRefusal(tx, input.attemptId, live, claim, "CLAIM_LEASE_EXPIRED_BEFORE_PROVIDER");
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
@@ -67,6 +67,8 @@
   beforeProviderCall: null | (() => Promise<void>);
   /** Runs inside the engagement transaction, after its locks and before the decision. */
   duringEngagementLock: null | (() => Promise<void>);
+  /** Runs after the authority decision, while the engagement transaction still holds its locks. */
+  afterAuthorityHeld: null | (() => Promise<void>);
   /** Test clock used only for the final lease check. Production leaves it unset. */
   engagementClock: null | (() => number);
   afterProviderEngagement: null | (() => Promise<void>);
@@ -81,6 +83,7 @@
   afterClaimBeforeRecheck: null,
   beforeProviderCall: null,
   duringEngagementLock: null,
+  afterAuthorityHeld: null,
   engagementClock: null,
   afterProviderEngagement: null,
   duringProviderHandling: null,
--- a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
@@ -22,7 +22,7 @@
 import { createTechnicalContract } from "@/domains/execution/technical-contract";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
-import { __resetScriptedCursorRunsForTests, __setLocalSdkStoreReaderForTests, readScriptedAdapterInvocations, readScriptedDispatchCount } from "@/domains/execution/cursor-sdk-adapter";
+import { __resetScriptedCursorRunsForTests, __setLocalSdkStoreReaderForTests, readScriptedAdapterInvocations, readScriptedDispatchCount, readScriptedIdempotentReplayCount } from "@/domains/execution/cursor-sdk-adapter";
 import { continuityTestHooks } from "@/domains/execution/realization-continuity";
 import { insertRestriction, markDecisionState } from "@/domains/decisions/service";
 import { projectCursorTransmission, projectIntegralContract, technicalContractFromRow } from "@/domains/execution/technical-contract";
@@ -107,6 +107,7 @@
   afterEach(() => {
     continuityTestHooks.beforeProviderCall = null;
     continuityTestHooks.duringEngagementLock = null;
+    continuityTestHooks.afterAuthorityHeld = null;
     continuityTestHooks.engagementClock = null;
     continuityTestHooks.afterProviderEngagement = null;
     __resetScriptedCursorRunsForTests();
@@ -1060,6 +1061,122 @@
     expect(obsolete.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
   });
[blank-context]
+  async function applicableD4(key: string) {
+    const s = await seed();
+    const { savePreparationDocument } = await import("@/domains/document/service");
+    const created = await savePreparationDocument(
+      s.pilotId,
+      s.preparationId,
+      "Pièce déterminante",
+      "version une",
+      undefined,
+      { correlationKey: newId("corr") },
+    );
+    expect(created.status).toBe("AVAILABLE");
+    if (created.status !== "AVAILABLE") throw new Error("D4 V1 unavailable");
+    const { cognitiveWorks } = await import("@/db/schema");
+    const work = (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, s.cognitiveWorkId)).limit(1))[0]!;
+    const state = JSON.parse(work.stateJson || "{}") as { sources?: unknown[] };
+    state.sources = [
+      ...(state.sources ?? []),
+      { kind: "D4", ref: `${created.documentId}@${created.revisionId}`, versionOrSha: created.revisionId, coverage: "CONSULTED" },
+    ];
+    await db.update(cognitiveWorks).set({ stateJson: JSON.stringify(state) }).where(eq(cognitiveWorks.id, s.cognitiveWorkId));
+    const c = await readyContract(s, key);
+    const prep = await prepareCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      contractId: c.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    const authorized = await authorizeCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+      statement: "mandate",
+      inspectedFingerprint: c.fingerprint,
+      confirmed: true,
+    });
+    return { s, prep, authorized, documentId: created.documentId, revisionId: created.revisionId };
+  }
+
+  async function documentWriteIsWaiting(): Promise<boolean> {
+    const { sql } = await import("drizzle-orm");
+    for (let attempt = 0; attempt < 50; attempt += 1) {
+      const found = await db.execute(sql`
+        select pid
+        from pg_stat_activity
+        where wait_event_type = 'Lock'
+          and query ilike '%from documents%'
+          and pid <> pg_backend_pid()
+      `);
+      const rows = Array.isArray(found) ? found : (found as { rows?: unknown[] }).rows ?? [];
+      if (rows.length > 0) return true;
+      await new Promise((resolve) => setTimeout(resolve, 20));
+    }
+    return false;
+  }
+
+  it("refuses when the real document owner publishes a newer revision before engagement", async () => {
+    const linked = await applicableD4("c-d4-before");
+    const { reviseDocument } = await import("@/domains/document/service");
+    continuityTestHooks.beforeProviderCall = async () => {
+      const next = await reviseDocument(linked.s.pilotId, linked.s.preparationId, {
+        documentId: linked.documentId,
+        baseRevisionId: linked.revisionId,
+        contentMarkdown: "version deux",
+        correlationKey: newId("corr"),
+      });
+      expect(next.status).toBe("AVAILABLE");
+    };
+    const result = await dispatchCursorExecution({
+      pilotId: linked.s.pilotId,
+      projectId: linked.s.projectId,
+      attemptId: linked.prep.attemptId,
+    });
+    expect(readScriptedAdapterInvocations()).toBe(0);
+    expect(readScriptedDispatchCount()).toBe(0);
+    expect(readScriptedIdempotentReplayCount()).toBe(0);
+    expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
+    const stored = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, linked.prep.attemptId)).limit(1))[0]!;
+    expect(stored.status).toBe("REQUIRES_REQUALIFICATION");
+    expect(stored.decisionId).toBe(linked.authorized.decisionId);
+    expect(JSON.parse(stored.resultJson).claim.releasedAt).toBeTruthy();
+    const { documentRevisions } = await import("@/db/schema");
+    const revisions = await db.select().from(documentRevisions).where(eq(documentRevisions.documentId, linked.documentId));
+    expect(revisions.map((row) => row.revisionNumber).sort()).toEqual([1, 2]);
+    expect(revisions.every((row) => row.status === "AVAILABLE")).toBe(true);
+  });
+
+  it("keeps the engagement when the real document owner waits on the same row", async () => {
+    const linked = await applicableD4("c-d4-during");
+    const { reviseDocument } = await import("@/domains/document/service");
+    let waiting = false;
+    let revisionWrite: Promise<{ status: string; revisionNumber?: number }> = Promise.resolve({ status: "PENDING" });
+    continuityTestHooks.afterAuthorityHeld = async () => {
+      revisionWrite = reviseDocument(linked.s.pilotId, linked.s.preparationId, {
+        documentId: linked.documentId,
+        baseRevisionId: linked.revisionId,
+        contentMarkdown: "version deux après engagement",
+        correlationKey: newId("corr"),
+      }) as Promise<{ status: string; revisionNumber?: number }>;
+      waiting = await documentWriteIsWaiting();
+    };
+    await dispatchCursorExecution({
+      pilotId: linked.s.pilotId,
+      projectId: linked.s.projectId,
+      attemptId: linked.prep.attemptId,
+    });
+    const saved = await revisionWrite;
+    expect(waiting).toBe(true);
+    expect(saved.status).toBe("AVAILABLE");
+    expect(saved.revisionNumber).toBe(2);
+    expect(readScriptedAdapterInvocations()).toBe(1);
+    expect(readScriptedDispatchCount()).toBe(1);
+    expect(readScriptedIdempotentReplayCount()).toBe(0);
+  });
+
   it("keeps the locked decision when the cognitive revision changes during the check", async () => {
     const { s, prep } = await authorizedAttempt("c-revision-during-lock");
     const { cognitiveWorks } = await import("@/db/schema");
```

## Diff cumulatif publié depuis cb21d993

SHA-256 brut `7da7a2993ead663ff5e0a1cb5e8fb3d7053133dec3989a5d13b1159794074462`.
1646 lignes. Lignes neutralisées : 26.

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index c9959067..50b9aba8 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1,7 +1,11 @@
[blank-context]
+## Point d'engagement — 1er décembre 2026
+
+Le verrou de réalisation et le verrou de la tentative sont le point de linéarisation. Sous ce verrou, le dispatch relit la décision, les restrictions actives, le contrat, le travail cognitif, l'intervention et les rattachements. L'ordre suivant est : autorisations d'intégration CONNECTED du Pilote, puis dépôt concerné. Le contrôle local reprend la sémantique de `gateRead` : projet du Pilote, dépôt ACTIVE, rattachement ATTACHED, intégration CONNECTED, identité exacte et droits du mandat. Aucun appel GitHub ne part sous la transaction. Une révocation, une restriction, un contrat qui n'est plus prêt, une révision cognitive ou une dépendance D4 devenue obsolète, un claim expiré, relâché ou d'une autre génération, ou un STOP déjà demandé, refusent l'appel. Le refus ferme le claim, pose `REQUIRES_REQUALIFICATION` et ne crée pas de statut terminal ni de refus pré-effet au sens du SDK. Le bail est relu immédiatement avant l'horodatage d'engagement. Une reprise pré-effet qualifiée passe par les mêmes contrôles et ne réécrit pas `providerInvokedAt`. Un effet déjà observable ne déclenche pas un nouvel envoi. La transaction se termine avant l'appel Cursor. La résolution d'un SHA Git distant reste hors de cette transaction : PostgreSQL et le SDK ne forment pas une atomicité distribuée. Une restriction nouvelle prend le même verrou de réalisation avant son insertion. `savePreparationDocument` et `reviseDocument` prennent la ligne `documents` avant d'insérer une révision et de la passer AVAILABLE. L'engagement prend cette même ligne avant de lire la révision déterminante. Les deux ordres sont donc sérialisés sans protocole supplémentaire.
+
 ## Calque visuel — 1er décembre 2026
[blank-context]
-La lecture d'une production est annulée si la tentative ou le projet change avant la réponse. Le verrou de claim reste le point de linéarisation du jeton, de la génération, du bail et de STOP. L'autorisation et le contrat restent contrôlés plus tôt dans le dispatch.
+La lecture d'une production est annulée si la tentative ou le projet change avant la réponse. Le bouton de consultation et la ligne de restitution utilisent la même condition. Un bouton inactif ne remplace pas le contrôle du serveur.
 # SFIA Studio Next — Pré-analyse des écarts : cognition transverse de Nora et réalisation Cursor
[blank-context]
 > **Finalisation UX — 29 novembre 2026.** L'arborescence présente l'intervention, le contrat logique et la version. Une préparation dont la qualification a changé passe à `REQUIRES_REQUALIFICATION` sans décision humaine, puis une nouvelle préparation est possible. Les libellés du parcours sont métier. Les enums et les empreintes ne changent pas.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index fdc09024..136f6bca 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -1,4 +1,8 @@
[blank-context]
+## Engagement fournisseur — 1er décembre 2026
+
+Les contrôles d'autorité sont opposables au moment où l'appel fournisseur est décidé. Le verrou de réalisation sérialise cet instant avec une restriction nouvelle. Le dépôt local, le travail cognitif et les dépendances déterminantes sont relus dans cette même transaction. Un refus avant effet clôt le claim et ne compte pas comme une réalisation exécutée. La transaction ne reste pas ouverte pendant l'appel. Un accusé perdu ou un effet déjà possible ne produit pas un second envoi. La consultation d'un rapport suit la même condition que sa ligne de restitution.
+
 ## Calque visuel — 1er décembre 2026
[blank-context]
 La composition interne suit les hauteurs et grilles natives de 12.17, 12.04e et 12.21. Cette expérimentation n'adopte pas un nouveau protocole de fidélité.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index a6f7728d..0b1d6a11 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,29 @@
+## delivery_id: DELIV-2026-12-01-ML5-LOT2-AUTHORITY
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — finalisation CR-C5-05, candidat local
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `cb21d99305d398a19487d3af53bb83ec62efabf4`
+- **commit**: `fix(next): enforce realization authority and complete qualification`. Le SHA résultant est consigné dans le handoff de ce delivery, pas dans ce journal.
+- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
+- **runtime**: PostgreSQL de test et provider Cursor SCRIPTED. DEV `127.0.0.1:3100` et RECETTE `127.0.0.1:3200` non touchés.
+- **scope**: CR-C5-05a dépôt local, CR-C5-05b mandat et révisions sous la transaction, y compris l'ordre concurrent avec `reviseDocument`, CR-C5-05c claim clos sur refus, CR-C5-05d trois compteurs. Les travaux UX des cycles A, B et C et le candidat d'entrée restent inclus.
+- **reserves**: atomicité PostgreSQL/SDK non promise. SHA Git distant hors transaction. Publication DEV en attente d'un GO Morris. DETERMINISTIC PROVEN n'est pas READY FOR REAL. Lot 2 ouvert. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
+## delivery_id: DELIV-2026-12-01-ML5-LOT2-QUALIFICATION
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — qualification technique du lot 2
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `cb21d99305d398a19487d3af53bb83ec62efabf4`
+- **commit**: non publié. Message préparé : `fix(next): enforce realization authority and complete qualification`. Le GO de ce cycle couvre la préparation, pas le push produit.
+- **schema_revision**: inchangé, `031`. Aucune migration. SDK 1.4.2 inchangé.
+- **runtime**: qualification isolée sur `127.0.0.1:3110`, build `.next-e2e`, base fermée, provider scripté. Publication DEV seulement si le GO de commit est satisfait. RECETTE inchangée.
+- **scope**: relecture d'autorité sous le verrou de réalisation au point d'engagement, fixtures de restitution alignées sur les neuf états, consultation du rapport liée à la même condition que la ligne. 12.17 et les fondations conservées.
+- **reserves**: atomicité PostgreSQL/SDK non promise. Résolution distante d'un SHA Git hors transaction. Qualification LIVE/REAL non reprise. Lot 2 ouvert jusqu'à la décision Morris. ux004 hors surface. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-REALIZATION-JOURNEY
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 8f951345..08f57375 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,3 +1,6 @@
+| 2026-12-01 | CR-C5-05b D4 | Ordre concurrent avec reviseDocument, avant et pendant l'engagement | Publication du candidat DEV |
+| 2026-12-01 | CR-C5-05a–d | Autorité Git locale, mandat sous la même transaction, refus pré-effet clos, trois compteurs | Candidat inclus dans le même commit |
+| 2026-12-01 | Lot 2 qualification technique | Autorité au point d'engagement, fixtures des neuf états, consultation du rapport | Revue Morris de sortie ouverte |
 | 2026-12-01 | Calque visuel 12.17 / 12.04e / 12.21 | Overlay et Pixel Diff locaux | Revue Morris ouverte |
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement
[blank-context]
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index c72a3818..600cc526 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -113,6 +113,7 @@ export function RealizationFollowup(props: Props) {
   const contractRef = shortRef(props.contractKey, "contrat");
   const limitLine = mandateRestrictionLine(props.source.mandateRestrictions);
   const diagnostics = operationalDiagnosticsOf(props.source);
+  const reportItem = props.restitutions.find((item) => item.key === "report");
   const handoffItem = props.restitutions.find((item) => item.key === "handoff");
   const productionItem = props.restitutions.find((item) => item.key === "productions");
   const sameRepository = props.authorizedRepository && props.repository && props.authorizedRepository === props.repository;
@@ -174,11 +175,11 @@ export function RealizationFollowup(props: Props) {
               {props.interpretation ? <p className="fig-followup-limit">Réserve de format : {props.interpretation}. Le texte ci-dessous reste le texte reçu.</p> : null}
               {props.reportFingerprint ? <p className="fig-followup-meta">Empreinte {props.reportFingerprint}</p> : null}
               <div className="fig-followup-reader">
-                {props.reportText ? <SafeMarkdown content={props.reportText} /> : <p>Le rapport original est indisponible.</p>}
+                {reportItem?.consultable && props.reportText ? <SafeMarkdown content={props.reportText} /> : <p>Le rapport original reste non consultable.</p>}
               </div>
               <details>
                 <summary>Texte original brut</summary>
-                <pre className="fig-followup-raw">{props.reportText ?? ""}</pre>
+                <pre className="fig-followup-raw">{reportItem?.consultable ? props.reportText ?? "" : ""}</pre>
               </details>
               <button type="button" className="fig-followup-quiet" disabled={!handoffItem?.consultable} onClick={() => props.onPanel("handoff")}>Ouvrir le Review Handoff Git</button>
               <button type="button" className="fig-followup-quiet" disabled={!productionItem?.consultable} onClick={() => props.onPanel("productions")}>Consulter les productions</button>
@@ -191,7 +192,7 @@ export function RealizationFollowup(props: Props) {
               <h3 className="fig-followup-mission">Review Handoff</h3>
               <p className="fig-followup-meta">Commit {props.handoffSha ?? "non établi"}</p>
               <div className="fig-followup-reader">
-                {props.handoffText ? <SafeMarkdown content={props.handoffText} /> : <p>Le handoff collecté est indisponible.</p>}
+                {handoffItem?.consultable && props.handoffText ? <SafeMarkdown content={props.handoffText} /> : <p>Le handoff reste non consultable.</p>}
               </div>
               <button type="button" className="fig-followup-button" onClick={() => props.onPanel("activity")}>Retour à la tentative</button>
             </div>
@@ -298,7 +299,7 @@ export function RealizationFollowup(props: Props) {
                   <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-resume" disabled={props.busy} onClick={() => props.onAction("resume")}>Reprendre la réalisation</button>
                 ) : null}
                 {view.action === "report" ? (
-                  <button type="button" className="fig-followup-button fig-followup-button-accent" onClick={() => props.onPanel("report")}>Consulter le rapport</button>
+                  <button type="button" className="fig-followup-button fig-followup-button-accent" data-testid="followup-action-report" disabled={props.busy || !reportItem?.consultable} onClick={() => { if (reportItem?.consultable) props.onPanel("report"); }}>Consulter le rapport</button>
                 ) : null}
               </div>
               <div className="fig-followup-actions fig-followup-actions-secondary">
diff --git a/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
index 058aa08a..c2eae3d0 100644
--- a/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/VisualReferenceFrame.tsx
@@ -7,7 +7,7 @@ import { RealizationFollowup, type FollowupProduction } from "./RealizationFollo
 import { projectRealizationFollowup, type FollowupAction } from "./realization-followup";
 import {
   finishedReferenceIdentity,
-  finishedReferenceRestitutions,
+  referenceRestitutions,
   referenceSource,
 } from "./visual-reference-fixtures";
[blank-context]
@@ -17,11 +17,16 @@ import {
  */
 export function VisualReferenceFrame() {
   const [state, setState] = useState("finished_available");
+  const [volume, setVolume] = useState(false);
   useEffect(() => {
-    const requested = new URLSearchParams(window.location.search).get("state");
+    const params = new URLSearchParams(window.location.search);
+    const requested = params.get("state");
     if (requested) setState(requested);
+    if (params.get("volume") === "1") setVolume(true);
   }, []);
   const source = referenceSource(state);
+  const restitutions = referenceRestitutions(state);
+  const reportConsultable = restitutions.some((item) => item.key === "report" && item.consultable);
   const view = projectRealizationFollowup(source);
   const identity = finishedReferenceIdentity;
   const { setInfo } = useProjectSpace();
@@ -67,8 +72,8 @@ export function VisualReferenceFrame() {
         handoffSha={null}
         source={source}
         observations={source.observations ?? []}
-        restitutions={finishedReferenceRestitutions()}
-        reportText={"# Rapport original\n\nTexte illustratif du harness. Le rapport produit reste le texte reçu du SDK, en lecture seule."}
+        restitutions={restitutions}
+        reportText={reportConsultable ? (volume ? `# Rapport original\n\n${"Paragraphe de qualification, sans donnée métier. ".repeat(120)}` : "# Rapport original\n\nTexte illustratif du harness. Le rapport produit reste le texte reçu du SDK, en lecture seule.") : null}
         reportReceivedAt={null}
         reportFingerprint={null}
         handoffText={null}
diff --git a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
index 44e9dbf0..a0416e35 100644
--- a/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/visual-reference-fixtures.ts
@@ -91,26 +91,54 @@ export function referenceSource(state: string | null | undefined): FollowupSourc
     return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", runObservedAt: "2026-12-01T08:42:02.000Z", terminalObservedAt: null, sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [{ observedAt: "2026-12-01T08:43:10.000Z", source: "SDK", kind: "activity", summary: "Prise en charge observée." }], currentAccessAuthorized: false };
   }
   if (state === "blocked" || state === "12.06c") {
-    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", terminalObservedAt: null, observations: [{ observedAt: "2026-12-01T08:44:00.000Z", source: "SDK", kind: "blockage", summary: "Blocage constaté par la qualification." }], currentAccessAuthorized: false };
+    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", terminalObservedAt: null, sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [{ observedAt: "2026-12-01T08:44:00.000Z", source: "SDK", kind: "blockage", summary: "Blocage constaté par la qualification." }], currentAccessAuthorized: false };
   }
   if (state === "stop_requested" || state === "12.06d") {
-    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", stopRequestedAt: "2026-12-01T08:45:00.000Z", stopObservedAt: null, terminalObservedAt: null, observations: [], currentAccessAuthorized: false };
+    return { ...finished, status: "DISPATCHED", terminalStatus: null, runId: "run-horizon", stopRequestedAt: "2026-12-01T08:45:00.000Z", stopObservedAt: null, terminalObservedAt: null, sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [], currentAccessAuthorized: false };
   }
   if (state === "confirm" || state === "12.07c") {
-    return { ...finished, status: "AMBIGUOUS", terminalStatus: "unknown", observationState: "unavailable", runId: "run-horizon", terminalObservedAt: null, observations: [], currentAccessAuthorized: false };
+    return { ...finished, status: "AMBIGUOUS", terminalStatus: "unknown", observationState: "unavailable", runId: "run-horizon", terminalObservedAt: null, sdkAvailability: "expected", handoffAvailability: "not_observed", productionsAvailability: "not_observed", observations: [], currentAccessAuthorized: false };
   }
   if (state === "finished_partial" || state === "12.18") {
-    return { ...finished, handoffAvailability: "not_received", currentAccessAuthorized: false };
+    return { ...finished, handoffAvailability: "not_received", productionsAvailability: "not_observed", currentAccessAuthorized: false, observations: [{ observedAt: END, source: "SDK", kind: "natural_end", summary: "Fin observée · rapport reçu" }] };
   }
   if (state === "stopped" || state === "12.19") {
-    return { ...finished, status: "CANCELLED", terminalStatus: "cancelled", stopRequestedAt: "2026-12-01T08:50:00.000Z", stopObservedAt: "2026-12-01T08:51:00.000Z" };
+    return { ...finished, status: "CANCELLED", terminalStatus: "cancelled", terminalObservedAt: "2026-12-01T08:51:00.000Z", stopRequestedAt: "2026-12-01T08:50:00.000Z", stopObservedAt: "2026-12-01T08:51:00.000Z", handoffAvailability: "not_received", productionsAvailability: "not_observed", currentAccessAuthorized: false, observations: [{ observedAt: "2026-12-01T08:51:00.000Z", source: "SDK", kind: "stop_confirmed", summary: "Arrêt observé · rapport déjà reçu" }] };
   }
   if (state === "failed" || state === "12.20") {
-    return { ...finished, status: "FAILED", terminalStatus: "error", sdkAvailability: "received" };
+    return { ...finished, status: "FAILED", terminalStatus: "error", terminalObservedAt: "2026-12-01T08:48:00.000Z", sdkAvailability: "received", handoffAvailability: "not_received", productionsAvailability: "not_observed", currentAccessAuthorized: false, observations: [{ observedAt: "2026-12-01T08:48:00.000Z", source: "SDK", kind: "failure", summary: "Erreur terminale observée · rapport reçu" }] };
   }
   return finished;
 }
[blank-context]
+const pendingRestitution = (key: FollowupRestitution["key"], label: string): FollowupRestitution => ({
+  key,
+  label,
+  description: "Pas encore reçue",
+  availability: "Non reçue",
+  detail: null,
+  currentAccess: "not_collected",
+  consultable: false,
+});
+
+/** Restitution rows follow the same state as the follow-up source. */
+export function referenceRestitutions(state: string | null | undefined): FollowupRestitution[] {
+  const finished = finishedReferenceRestitutions();
+  if (!state || state === "finished_available" || state === "12.17") return finished;
+  if (state === "finished_partial" || state === "12.18" || state === "stopped" || state === "12.19" || state === "failed" || state === "12.20") {
+    return [
+      { ...finished[0]!, consultable: true, currentAccess: "authorized" },
+      pendingRestitution("handoff", "Review Handoff Git"),
+      pendingRestitution("productions", "Productions Git"),
+    ];
+  }
+  return [
+    pendingRestitution("report", "Rapport SDK"),
+    pendingRestitution("handoff", "Review Handoff Git"),
+    pendingRestitution("productions", "Productions Git"),
+  ];
+}
+
 export const finishedReferenceIdentity = {
   projectName: "Projet Horizon",
   interventionCode: "INT-01",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
index cc263407..3c22f59b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-work.ts
@@ -288,9 +288,11 @@ export async function openOrResumeCognitiveWork(input: {
 export async function getCognitiveWork(input: {
   pilotId: string;
   workId: string;
+  reader?: Pick<typeof db, "select">;
 }): Promise<CognitiveWorkRow> {
+  const reader = input.reader ?? db;
   const row = (
-    await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, input.workId)).limit(1)
+    await reader.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, input.workId)).limit(1)
   )[0];
   if (!row) throw new StudioError("NOT_FOUND", "Travail cognitif introuvable");
   if (row.ownerPilotId !== input.pilotId) {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-persistence.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-persistence.ts
index 2ac8ba1c..21343a70 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-persistence.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-persistence.ts
@@ -200,12 +200,14 @@ export async function loadInvestigationSnapshot(input: {
   preparationId: string;
   intentFallback?: string;
   workId?: string | null;
+  reader?: Pick<typeof db, "select">;
 }): Promise<InvestigationState | null> {
   // Prefer dedicated cognitive work.
   if (input.workId) {
     const work = await getCognitiveWork({
       pilotId: input.pilotId,
       workId: input.workId,
+      reader: input.reader,
     });
     return resumeInvestigation(
       work.state,
diff --git a/projects/sfia-studio-next/web/src/domains/decisions/service.ts b/projects/sfia-studio-next/web/src/domains/decisions/service.ts
index dcadf586..61eac99f 100644
--- a/projects/sfia-studio-next/web/src/domains/decisions/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/decisions/service.ts
@@ -1,4 +1,4 @@
-import { and, asc, eq } from "drizzle-orm";
+import { and, asc, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
 import { governanceRestrictions, humanDecisions, projects } from "@/db/schema";
 import type { DbTx } from "@/domains/pilotage/command-runner";
@@ -62,6 +62,10 @@ export async function insertRestriction(
     originDecisionId: string;
   },
 ): Promise<string> {
+  // Same advisory key as lockRealization. A new restriction waits for an
+  // engagement that already holds it, and the engagement sees a restriction
+  // that committed first. Locking existing rows cannot block this insert.
+  await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${`${input.projectId}:realization`}))`);
   const id = newId("grs");
   await tx.insert(governanceRestrictions).values({
     id,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 221e920f..5c5da593 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -1,6 +1,17 @@
-import { and, desc, eq } from "drizzle-orm";
+import { and, asc, desc, eq } from "drizzle-orm";
 import { db } from "@/db/client";
-import { effectAttempts, projects, technicalContracts } from "@/db/schema";
+import {
+  authorizedRepositories,
+  effectAttempts,
+  cognitiveWorks,
+  governanceRestrictions,
+  humanDecisions,
+  integrationAuthorizations,
+  projectGitLinks,
+  projects,
+  realizationInterventions,
+  technicalContracts,
+} from "@/db/schema";
 import { insertHumanDecision } from "@/domains/decisions/service";
 import { StudioError } from "@/lib/http-errors";
 import { newId } from "@/lib/ids";
@@ -15,8 +26,8 @@ import {
   stopCursorRun,
 } from "./cursor-sdk-adapter";
 import { historicalPreEffectCorrelation, startupRefusalFromPhase } from "./cursor-pre-effect";
-import { isClaimActive, readClaim } from "./claim-lease";
-import { continuityTestHooks } from "./realization-continuity";
+import { isClaimActive, readClaim, releaseClaim, writeClaimInto } from "./claim-lease";
+import { continuityTestHooks, lockRealization } from "./realization-continuity";
 import { mergeAttemptProjection, type AttemptObservation } from "./attempt-observation";
 import { restrictIncomingContent } from "./handoff-integrity";
 import { HANDOFF_MAX_BYTES, MANIFEST_MAX_BYTES, PRODUCTION_MAX_BYTES, SDK_REPORT_MAX_BYTES, canonicalGitHubRepository } from "./restitution-format";
@@ -100,22 +111,32 @@ function effectAlreadyObservable(live: CursorLiveProjection): boolean {
   );
 }
[blank-context]
-/** Lock the attempt and allow the provider call only when STOP has not won and no effect is already observable. */
-async function commitProviderCall(
-  attemptId: string,
-  expectedClaimToken: string,
-  expectedGeneration: number,
-): Promise<"call" | "stopped" | "already"> {
+/**
+ * Linearization point for one provider engagement.
+ * Lock order: realization advisory, then the attempt, the decision, the active
+ * restrictions, the contract, the intervention and the attached repository.
+ * The transaction ends before dispatchCursorRun. It does not cover the Cursor
+ * SDK, and it does not resolve a Git ref over the network.
+ */
+async function commitProviderCall(input: {
+  attemptId: string;
+  expectedClaimToken: string;
+  expectedGeneration: number;
+  pilotId: string;
+  projectId: string;
+  plan: CursorExecutionPlan;
+}): Promise<"call" | "stopped" | "already" | "refused"> {
   return db.transaction(async (tx) => {
+    await lockRealization(tx, input.projectId);
     const row = (
       await tx
         .select()
         .from(effectAttempts)
-        .where(eq(effectAttempts.id, attemptId))
+        .where(eq(effectAttempts.id, input.attemptId))
         .for("update")
         .limit(1)
     )[0];
-    if (!row) return "stopped";
+    if (!row || row.projectId !== input.projectId || row.pilotId !== input.pilotId) return "stopped";
     const live = parseLive(row.resultJson);
     const qualifiedResume =
       live.preEffectRefusal?.effectEstablished === false &&
@@ -125,10 +146,16 @@ async function commitProviderCall(
       !live.ackReceivedAt &&
       !live.runObservedAt;
     const claim = readClaim(row.resultJson);
-    const claimHeld = claim?.claimToken === expectedClaimToken
-      && claim.generation === expectedGeneration
+    const claimHeld = claim?.claimToken === input.expectedClaimToken
+      && claim.generation === input.expectedGeneration
       && isClaimActive(claim);
-    if (!claimHeld) return "stopped";
+    if (!claimHeld) {
+      if (claim && claim.claimToken === input.expectedClaimToken && claim.generation === input.expectedGeneration) {
+        await closePreEffectRefusal(tx, input.attemptId, live, claim, "CLAIM_NOT_ACTIVE_BEFORE_PROVIDER");
+        return "refused";
+      }
+      return "stopped";
+    }
     if (live.stopRequestedAt) {
       const next = mergeAttemptProjection(live, {
         limits: [...(live.limits ?? []), "STOP_WON_BEFORE_PROVIDER"],
@@ -136,20 +163,254 @@ async function commitProviderCall(
       await tx
         .update(effectAttempts)
         .set({ resultJson: JSON.stringify(next), updatedAt: new Date() })
-        .where(eq(effectAttempts.id, attemptId));
+        .where(eq(effectAttempts.id, input.attemptId));
       return "stopped";
     }
+    if (!qualifiedResume && effectAlreadyObservable(live)) return "already";
+    if (row.decisionId) {
+      await tx
+        .select({ id: humanDecisions.id })
+        .from(humanDecisions)
+        .where(eq(humanDecisions.id, row.decisionId))
+        .for("update");
+    }
+    await tx
+      .select({ id: governanceRestrictions.id })
+      .from(governanceRestrictions)
+      .where(
+        and(
+          eq(governanceRestrictions.projectId, input.projectId),
+          eq(governanceRestrictions.status, "ACTIVE"),
+        ),
+      )
+      .orderBy(asc(governanceRestrictions.id))
+      .for("update");
+    const contract = (
+      await tx
+        .select()
+        .from(technicalContracts)
+        .where(eq(technicalContracts.id, input.plan.contractId))
+        .for("update")
+        .limit(1)
+    )[0];
+    if (contract?.cognitiveWorkId) {
+      await tx
+        .select({ id: cognitiveWorks.id })
+        .from(cognitiveWorks)
+        .where(eq(cognitiveWorks.id, contract.cognitiveWorkId))
+        .for("update");
+    }
+    if (contract?.interventionId) {
+      await tx
+        .select({ id: realizationInterventions.id })
+        .from(realizationInterventions)
+        .where(eq(realizationInterventions.id, contract.interventionId))
+        .for("update");
+    }
+    await tx
+      .select({ id: projectGitLinks.id })
+      .from(projectGitLinks)
+      .where(and(eq(projectGitLinks.projectId, input.projectId), eq(projectGitLinks.status, "ATTACHED")))
+      .orderBy(asc(projectGitLinks.id))
+      .for("update");
+    if (continuityTestHooks.duringEngagementLock) await continuityTestHooks.duringEngagementLock();
+    try {
+      await assertEngagementStillAuthorized(tx, {
+        pilotId: input.pilotId,
+        projectId: input.projectId,
+        attemptId: input.attemptId,
+        decisionId: row.decisionId,
+        effectConditions: row.effectConditions,
+        plan: input.plan,
+        contract: contract ?? null,
+        stopRequested: Boolean(live.stopRequestedAt),
+      });
+    } catch (error) {
+      await closePreEffectRefusal(
+        tx,
+        input.attemptId,
+        live,
+        claim,
+        String((error as Error)?.message ?? "authority").slice(0, 160),
+      );
+      return "refused";
+    }
+    if (continuityTestHooks.afterAuthorityHeld) await continuityTestHooks.afterAuthorityHeld();
+    const decisionNow = continuityTestHooks.engagementClock?.() ?? Date.now();
+    if (!isClaimActive(claim, decisionNow)) {
+      await closePreEffectRefusal(tx, input.attemptId, live, claim, "CLAIM_LEASE_EXPIRED_BEFORE_PROVIDER");
+      return "refused";
+    }
     if (qualifiedResume) return "call";
-    if (effectAlreadyObservable(live)) return "already";
     const next = mergeAttemptProjection(live, { providerInvokedAt: new Date().toISOString() });
     await tx
       .update(effectAttempts)
       .set({ resultJson: JSON.stringify(next), updatedAt: new Date() })
-      .where(eq(effectAttempts.id, attemptId));
+      .where(eq(effectAttempts.id, input.attemptId));
     return "call";
   });
 }
[blank-context]
+async function closePreEffectRefusal(
+  tx: Parameters<Parameters<typeof db.transaction>[0]>[0],
+  attemptId: string,
+  live: CursorLiveProjection,
+  claim: NonNullable<ReturnType<typeof readClaim>>,
+  reason: string,
+) {
+  const next = mergeAttemptProjection(live, {
+    limits: [...(live.limits ?? []), "AUTHORITY_REFUSED_BEFORE_PROVIDER", reason],
+  });
+  await tx
+    .update(effectAttempts)
+    .set({
+      status: "REQUIRES_REQUALIFICATION",
+      resultJson: writeClaimInto(JSON.stringify(next), releaseClaim(claim)),
+      updatedAt: new Date(),
+    })
+    .where(eq(effectAttempts.id, attemptId));
+}
+
+async function assertEngagementStillAuthorized(
+  tx: Parameters<Parameters<typeof db.transaction>[0]>[0],
+  input: {
+    pilotId: string;
+    projectId: string;
+    attemptId: string;
+    decisionId: string | null;
+    effectConditions: string | null;
+    plan: CursorExecutionPlan;
+    contract: typeof technicalContracts.$inferSelect | null;
+    stopRequested: boolean;
+  },
+) {
+  if (!input.contract) throw new StudioError("NOT_FOUND", "Contrat disparu au point d'engagement");
+  const { assertTechnicalContractMandateApplicable, mandateCitesCurrentQualification, qualificationInspectionRef } =
+    await import("./mandate-applicability");
+  const { restitutionBlockedReasons } = await import("./restitution-obligations");
+  let attemptMandateFingerprint: string | null = null;
+  try {
+    attemptMandateFingerprint =
+      (JSON.parse(input.effectConditions || "null") as { fingerprint?: string } | null)?.fingerprint ?? null;
+  } catch {
+    attemptMandateFingerprint = null;
+  }
+  await assertCurrentCursorAuthority(
+    {
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      decisionId: input.decisionId,
+      attemptId: input.attemptId,
+      fingerprint: input.contract.fingerprint,
+      effectConditionsFingerprint: attemptMandateFingerprint,
+    },
+    tx,
+  );
+  await assertTechnicalContractMandateApplicable({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    contractId: input.contract.id,
+    preparationId: input.contract.preparationId,
+    reader: tx,
+  });
+  let readiness: unknown = null;
+  try {
+    readiness = JSON.parse(input.contract.readinessJson || "null");
+  } catch {
+    readiness = null;
+  }
+  const cited = mandateCitesCurrentQualification({
+    readiness,
+    effectConditions: input.effectConditions,
+  });
+  if (!cited.ok) throw new StudioError("REQUIRES_REQUALIFICATION", cited.reason);
+  const freshRef = qualificationInspectionRef({
+    contractId: input.contract.id,
+    version: input.contract.version,
+    fingerprint: input.contract.fingerprint,
+    readinessJson: input.contract.readinessJson,
+  });
+  if (input.plan.qualificationRef && input.plan.qualificationRef !== freshRef) {
+    throw new StudioError("REQUIRES_REQUALIFICATION", "La qualification a changé au point d'engagement");
+  }
+  if (input.contract.fingerprint !== input.plan.contractFingerprint || input.contract.status !== "READY") {
+    throw new StudioError("REQUIRES_REQUALIFICATION", "Le contrat applicable a changé au point d'engagement");
+  }
+  if (input.contract.interventionId) {
+    const intervention = (
+      await tx
+        .select({ status: realizationInterventions.status })
+        .from(realizationInterventions)
+        .where(eq(realizationInterventions.id, input.contract.interventionId))
+        .limit(1)
+    )[0];
+    if (!intervention || intervention.status !== "OPEN") {
+      throw new StudioError("ACCESS_DENIED", "Intervention non ouverte au point d'engagement");
+    }
+  }
+  const body = technicalContractFromRow(input.contract).body;
+  const blocked = restitutionBlockedReasons(body);
+  if (blocked.length > 0) {
+    throw new StudioError("REQUIRES_REQUALIFICATION", blocked.join(", "));
+  }
+  const repositoryId = body.gitScope?.repositoryId;
+  if (repositoryId) {
+    await tx
+      .select({ id: integrationAuthorizations.id })
+      .from(integrationAuthorizations)
+      .where(
+        and(
+          eq(integrationAuthorizations.pilotId, input.pilotId),
+          eq(integrationAuthorizations.status, "CONNECTED"),
+        ),
+      )
+      .orderBy(asc(integrationAuthorizations.id))
+      .for("update");
+    await tx
+      .select({ id: authorizedRepositories.id })
+      .from(authorizedRepositories)
+      .where(eq(authorizedRepositories.id, repositoryId))
+      .for("update");
+    const { readLocalGitEngagement } = await import("@/domains/integrations/resource-service");
+    const ops = body.gitScope?.publicationOps ?? [];
+    const needsWrite =
+      body.gitScope?.gitEffect === "mutate" || ops.includes("commit") || ops.includes("push");
+    const git = await readLocalGitEngagement(tx, {
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      repositoryId,
+      repositoryFullName: body.gitScope?.repositoryFullName ?? "",
+      needsWrite,
+    });
+    if (!git.ok) throw new StudioError("ACCESS_DENIED", git.reason);
+  }
+  const resolved = resolveCursorAdapterMode();
+  if (input.plan.effectProviderMode === "LIVE" || resolved === "LIVE") {
+    if (input.plan.effectProviderMode !== "LIVE" || resolved !== "LIVE") {
+      throw new StudioError("INVALID_REQUEST", "Mode divergent au point d'engagement");
+    }
+    const acceptance = JSON.parse(input.contract.acceptanceJson || "{}") as {
+      commonObligations?: { restitutionFormatText?: string | null };
+    };
+    const gate = evaluateRealQualificationGate({
+      projectId: input.projectId,
+      repositoryFullName: input.plan.gitScope?.repositoryFullName ?? null,
+      workspaceCwd: input.plan.workspaceCwd,
+      restitutionFormatText: acceptance.commonObligations?.restitutionFormatText ?? null,
+      contractId: input.plan.contractId,
+      contractFingerprint: input.plan.contractFingerprint,
+      attemptId: input.attemptId,
+      observedCursorIdentity: readObservedCursorIdentity(),
+      frozen: input.plan.qualificationGate ?? null,
+      requireFrozen: true,
+      stopRequested: input.stopRequested,
+    });
+    if (!gate.allowed) {
+      throw new StudioError("INVALID_REQUEST", `Qualification réelle fermée : ${gate.reasons.join(", ")}`);
+    }
+  }
+}
+
 const PREPARED_RELEASED_WITHOUT_DECISION = "PREPARED_RELEASED_WITHOUT_DECISION";
[blank-context]
 async function retirePreparedAttempt(
@@ -1408,13 +1669,20 @@ export async function dispatchCursorExecution(input: {
     throw mandateErr;
   }
[blank-context]
-  if (continuityTestHooks.beforeProviderCall) {
-    await continuityTestHooks.beforeProviderCall();
-  }
   const heldClaim = readClaim(
     (await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1))[0]?.resultJson,
   );
-  const gate = await commitProviderCall(row.id, claimToken, heldClaim?.generation ?? -1);
+  if (continuityTestHooks.beforeProviderCall) {
+    await continuityTestHooks.beforeProviderCall();
+  }
+  const gate = await commitProviderCall({
+    attemptId: row.id,
+    expectedClaimToken: claimToken,
+    expectedGeneration: heldClaim?.generation ?? -1,
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    plan,
+  });
   if (gate !== "call") {
     const current = (
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
@@ -2418,13 +2686,22 @@ async function presentLiveForConsultation(
   live: CursorLiveProjection,
   includeContent: boolean,
 ): Promise<CursorLiveProjection> {
-  const guardedReport = live.reportMarkdown
+  const reportAccess = live.tripleRestitution?.sdk.currentAccess;
+  const reportDenied =
+    reportAccess === "inaccessible" || reportAccess === "unidentified" || reportAccess === "not_collected";
+  const guardedReport = !reportDenied && live.reportMarkdown
     ? restrictIncomingContent(live.reportMarkdown, SDK_REPORT_MAX_BYTES)
     : null;
   const base = {
     ...live,
     reportMarkdown:
       guardedReport && !guardedReport.restricted && !guardedReport.tooLarge ? guardedReport.text : null,
+    sdkOriginalReport: live.sdkOriginalReport
+      ? {
+          ...live.sdkOriginalReport,
+          originalText: reportDenied ? null : live.sdkOriginalReport.originalText,
+        }
+      : live.sdkOriginalReport,
   };
   const triple = base.tripleRestitution;
   if (!triple) return base;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
index 3608fb78..949f823b 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-authority.ts
@@ -20,15 +20,18 @@ export type CurrentCursorAuthorityContext = {
  * Point-of-effect authority for Cursor execution.
  * Reuses D6 HumanDecision + governanceRestrictions — no second engine.
  */
+type AuthorityReader = Pick<typeof db, "select">;
+
 export async function assertCurrentCursorAuthority(
   ctx: CurrentCursorAuthorityContext,
+  reader: AuthorityReader = db,
 ): Promise<{ decisionId: string }> {
   if (!ctx.decisionId) {
     throw new StudioError("ACCESS_DENIED", "Mandat D6 Cursor absent");
   }
[blank-context]
   const decision = (
-    await db
+    await reader
       .select()
       .from(humanDecisions)
       .where(eq(humanDecisions.id, ctx.decisionId))
@@ -67,7 +70,7 @@ export async function assertCurrentCursorAuthority(
     );
   }
[blank-context]
-  const restrictionRows = await db
+  const restrictionRows = await reader
     .select()
     .from(governanceRestrictions)
     .where(
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index 8b3597c4..49eaf18e 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -402,14 +402,35 @@ const scriptedRuns = new Map<
 let scriptedObserveFaultsLeft: number | null = null;
[blank-context]
 const scriptedTransmissions = new Map<string, string>();
+let scriptedAdapterInvocations = 0;
+let scriptedDispatchCount = 0;
+let scriptedIdempotentReplays = 0;
[blank-context]
 export function readScriptedTransmission(attemptId: string): string | null {
   return scriptedTransmissions.get(attemptId) ?? null;
 }
[blank-context]
+/** Every entry into the provider adapter, including a refusal inside the adapter. */
+export function readScriptedAdapterInvocations(): number {
+  return scriptedAdapterInvocations;
+}
+
+/** New scripted runs. An idempotent replay does not increment it. */
+export function readScriptedDispatchCount(): number {
+  return scriptedDispatchCount;
+}
+
+/** Adapter entries that found an existing scripted run and did not create one. */
+export function readScriptedIdempotentReplayCount(): number {
+  return scriptedIdempotentReplays;
+}
+
 export function __resetScriptedCursorRunsForTests(): void {
   scriptedRuns.clear();
   scriptedTransmissions.clear();
+  scriptedAdapterInvocations = 0;
+  scriptedDispatchCount = 0;
+  scriptedIdempotentReplays = 0;
   scriptedObserveFaultsLeft = null;
   scriptedResultFactory = null;
   liveSdkBoundary = null;
@@ -632,6 +653,7 @@ export async function dispatchCursorRun(
   input: CursorDispatchInput,
   mode = resolveCursorAdapterMode(),
 ): Promise<CursorDispatchResult> {
+  scriptedAdapterInvocations += 1;
   const sendRequestedAt = new Date().toISOString();
   const resolved = resolveCursorAdapterMode();
   const scripted = mode === "SCRIPTED" && resolved === "SCRIPTED";
@@ -656,6 +678,7 @@ export async function dispatchCursorRun(
     scriptedTransmissions.set(input.attemptId, payload);
     const existing = scriptedRuns.get(input.idempotencyKey);
     if (existing) {
+      scriptedIdempotentReplays += 1;
       return {
         mode,
         sendRequestedAt,
@@ -670,6 +693,7 @@ export async function dispatchCursorRun(
         limits: ["SCRIPTED_MODE", "IDEMPOTENT_REPLAY"],
       };
     }
+    scriptedDispatchCount += 1;
     const agentId = `scripted-agent-${input.attemptId}`;
     const runId = `scripted-run-${input.attemptId}`;
     const resultText = scriptedResultFactory
diff --git a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
index 53d8e37a..6cd2d899 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
@@ -89,6 +89,7 @@ export type MandateApplicability = {
 async function assessDeterminingD4Dependencies(input: {
   pilotId: string;
   preparationId: string;
+  reader?: Pick<typeof db, "select">;
   sources: Array<{
     kind: string;
     ref: string;
@@ -96,6 +97,7 @@ async function assessDeterminingD4Dependencies(input: {
     coverage: string;
   }>;
 }): Promise<{ ok: true } | { ok: false; reason: string }> {
+  const reader = input.reader ?? db;
   const determining = input.sources.filter(
     (s) =>
       s.kind === "D4" &&
@@ -147,7 +149,7 @@ async function assessDeterminingD4Dependencies(input: {
[blank-context]
     if (revisionId && !documentId) {
       const rev = (
-        await db
+        await reader
           .select()
           .from(documentRevisions)
           .where(eq(documentRevisions.id, revisionId))
@@ -175,8 +177,15 @@ async function assessDeterminingD4Dependencies(input: {
       return { ok: false, reason: "Document D4 indéterminable — mandat non applicable" };
     }
[blank-context]
+    if (input.reader) {
+      await input.reader
+        .select({ id: documents.id })
+        .from(documents)
+        .where(eq(documents.id, documentId))
+        .for("update");
+    }
     const owned = (
-      await db
+      await reader
         .select()
         .from(documents)
         .where(
@@ -193,7 +202,7 @@ async function assessDeterminingD4Dependencies(input: {
     }
[blank-context]
     const latest = (
-      await db
+      await reader
         .select()
         .from(documentRevisions)
         .where(
@@ -227,7 +236,7 @@ async function assessDeterminingD4Dependencies(input: {
         src.versionOrSha === String(latest.revisionNumber);
       if (!boundStill && revisionId) {
         const bound = (
-          await db
+          await reader
             .select()
             .from(documentRevisions)
             .where(eq(documentRevisions.id, revisionId))
@@ -265,11 +274,13 @@ export async function assessTechnicalContractMandateApplicability(input: {
   projectId: string;
   contractId: string;
   preparationId?: string | null;
+  reader?: Pick<typeof db, "select">;
 }): Promise<MandateApplicability> {
   const row = await getTechnicalContract({
     pilotId: input.pilotId,
     projectId: input.projectId,
     contractId: input.contractId,
+    reader: input.reader,
   });
   if (row.status !== "READY") {
     return { ok: false, reason: `Contrat non READY (${row.status})` };
@@ -283,6 +294,7 @@ export async function assessTechnicalContractMandateApplicability(input: {
     projectId: input.projectId,
     contractKey: row.contractKey,
     version: row.version,
+    reader: input.reader,
   });
   if (!current) {
     return { ok: false, reason: "Version historique — mandat non applicable" };
@@ -295,6 +307,7 @@ export async function assessTechnicalContractMandateApplicability(input: {
   const work = await getCognitiveWork({
     pilotId: input.pilotId,
     workId,
+    reader: input.reader,
   });
   if (work.projectId && work.projectId !== input.projectId) {
     return { ok: false, reason: "Travail cognitif hors projet du contrat" };
@@ -333,6 +346,7 @@ export async function assessTechnicalContractMandateApplicability(input: {
     preparationId,
     intentFallback: row.body.title,
     workId,
+    reader: input.reader,
   });
   if (!snap) {
     return { ok: false, reason: "Investigation absente ou ambiguë" };
@@ -377,6 +391,7 @@ export async function assessTechnicalContractMandateApplicability(input: {
   const d4 = await assessDeterminingD4Dependencies({
     pilotId: input.pilotId,
     preparationId,
+    reader: input.reader,
     sources: inv.sources,
   });
   if (!d4.ok) return d4;
@@ -430,6 +445,7 @@ export async function assertTechnicalContractMandateApplicable(input: {
   projectId: string;
   contractId: string;
   preparationId?: string | null;
+  reader?: Pick<typeof db, "select">;
 }): Promise<Extract<MandateApplicability, { ok: true }>> {
   const assessed = await assessTechnicalContractMandateApplicability(input);
   if (!assessed.ok) {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
index 0aaa13e8..29289367 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
@@ -65,6 +65,12 @@ export const continuityTestHooks: {
   beforeAuthorityLock: null | (() => Promise<void>);
   afterClaimBeforeRecheck: null | (() => Promise<void>);
   beforeProviderCall: null | (() => Promise<void>);
+  /** Runs inside the engagement transaction, after its locks and before the decision. */
+  duringEngagementLock: null | (() => Promise<void>);
+  /** Runs after the authority decision, while the engagement transaction still holds its locks. */
+  afterAuthorityHeld: null | (() => Promise<void>);
+  /** Test clock used only for the final lease check. Production leaves it unset. */
+  engagementClock: null | (() => number);
   afterProviderEngagement: null | (() => Promise<void>);
   duringProviderHandling: null | (() => Promise<void>);
   beforeStopOutcomeWrite: null | (() => Promise<void>);
@@ -76,6 +82,9 @@ export const continuityTestHooks: {
   beforeAuthorityLock: null,
   afterClaimBeforeRecheck: null,
   beforeProviderCall: null,
+  duringEngagementLock: null,
+  afterAuthorityHeld: null,
+  engagementClock: null,
   afterProviderEngagement: null,
   duringProviderHandling: null,
   beforeStopOutcomeWrite: null,
@@ -567,8 +576,9 @@ export async function contractVersionIsCurrent(input: {
   projectId: string;
   contractKey: string;
   version: number;
+  reader?: Pick<typeof db, "select">;
 }) {
-  const current = await latestVersion(db, input.projectId, input.contractKey);
+  const current = await latestVersion(input.reader ?? db, input.projectId, input.contractKey);
   return current != null && current === input.version;
 }
[blank-context]
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index 2de4ff48..e5325ab0 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -358,10 +358,12 @@ export async function getTechnicalContract(input: {
   pilotId: string;
   projectId: string;
   contractId: string;
+  reader?: Pick<typeof db, "select">;
 }) {
-  await assertProject(input.pilotId, input.projectId);
+  const reader = input.reader ?? db;
+  if (!input.reader) await assertProject(input.pilotId, input.projectId);
   const row = (
-    await db
+    await reader
       .select()
       .from(technicalContracts)
       .where(
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
index b01ea9c4..9dc101d8 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
@@ -84,6 +84,88 @@ async function gateRead(pilotId: string, projectId: string, repositoryId: string
   return repo;
 }
[blank-context]
+type GitReader = Pick<typeof db, "select">;
+
+/**
+ * Local Git facts used by listProjectGitSources and gateRead.
+ * No network. The caller holds the authorization row, then the repository row.
+ */
+export async function readLocalGitEngagement(
+  reader: GitReader,
+  input: {
+    pilotId: string;
+    projectId: string;
+    repositoryId: string;
+    repositoryFullName: string;
+    needsWrite: boolean;
+  },
+): Promise<{ ok: true } | { ok: false; reason: string }> {
+  const project = (
+    await reader
+      .select({ id: projects.id })
+      .from(projects)
+      .where(and(eq(projects.id, input.projectId), eq(projects.ownerPilotId, input.pilotId)))
+      .limit(1)
+  )[0];
+  if (!project) return { ok: false, reason: "Projet hors du Pilote" };
+  const repo = (
+    await reader
+      .select()
+      .from(authorizedRepositories)
+      .where(
+        and(
+          eq(authorizedRepositories.id, input.repositoryId),
+          eq(authorizedRepositories.pilotId, input.pilotId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!repo || repo.status !== "ACTIVE" || repo.fullName !== input.repositoryFullName) {
+    return { ok: false, reason: "Dépôt inactif ou identité différente" };
+  }
+  const link = (
+    await reader
+      .select({ id: projectGitLinks.id })
+      .from(projectGitLinks)
+      .where(
+        and(
+          eq(projectGitLinks.projectId, input.projectId),
+          eq(projectGitLinks.repositoryId, input.repositoryId),
+          eq(projectGitLinks.status, "ATTACHED"),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!link) return { ok: false, reason: "Dépôt non rattaché" };
+  const auth = (
+    await reader
+      .select({ id: integrationAuthorizations.id })
+      .from(integrationAuthorizations)
+      .where(
+        and(
+          eq(integrationAuthorizations.id, repo.authorizationId),
+          eq(integrationAuthorizations.pilotId, input.pilotId),
+          eq(integrationAuthorizations.status, "CONNECTED"),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!auth) return { ok: false, reason: "Intégration non connectée" };
+  let contents = "unknown";
+  try {
+    const parsed = JSON.parse(repo.permissionsJson || "{}") as { contents?: unknown };
+    contents = String(parsed.contents ?? "unknown").trim().toLowerCase();
+  } catch {
+    contents = "unknown";
+  }
+  const canRead = contents === "read" || contents === "write" || contents === "admin";
+  const canWrite = contents === "write" || contents === "admin";
+  if (input.needsWrite ? !canWrite : !canRead) {
+    return { ok: false, reason: "Droits locaux insuffisants pour le mandat" };
+  }
+  return { ok: true };
+}
+
 export async function listProjectGitSources(
   pilotId: string,
   projectId: string,
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts
index 9ac12e9a..75376943 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-attempt-supervision.pg.test.ts
@@ -23,7 +23,7 @@ import {
 import { persistCursorOwnedResult } from "@/domains/execution/cursor-claim";
 import { readClaim } from "@/domains/execution/claim-lease";
 import { continuityTestHooks } from "@/domains/execution/realization-continuity";
-import { readScriptedTransmission, __setScriptedObservationsLeftForTests } from "@/domains/execution/cursor-sdk-adapter";
+import { readScriptedDispatchCount, readScriptedTransmission, __setScriptedObservationsLeftForTests } from "@/domains/execution/cursor-sdk-adapter";
 import {
   __setCursorSupervisorClockForTests,
   __tickCursorLiveSupervisorForTests,
@@ -288,6 +288,7 @@ describe("PostgreSQL attempt supervision", () => {
     release();
     const result = await pending;
     expect(readScriptedTransmission(prepared.attemptId)).toBeNull();
+    expect(readScriptedDispatchCount()).toBe(0);
     expect(result.live.stopRequestedAt).toBeTruthy();
     expect(result.limits?.join(" ")).toContain("STOP_WON_BEFORE_PROVIDER");
   });
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
index b1f3bd10..802b3010 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-cursor-dispatch.pg.test.ts
@@ -22,7 +22,9 @@ import { claimCursorAttempt, claimPreEffectResume, persistCursorOwnedResult } fr
 import { createTechnicalContract } from "@/domains/execution/technical-contract";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
-import { __resetScriptedCursorRunsForTests, __setLocalSdkStoreReaderForTests } from "@/domains/execution/cursor-sdk-adapter";
+import { __resetScriptedCursorRunsForTests, __setLocalSdkStoreReaderForTests, readScriptedAdapterInvocations, readScriptedDispatchCount, readScriptedIdempotentReplayCount } from "@/domains/execution/cursor-sdk-adapter";
+import { continuityTestHooks } from "@/domains/execution/realization-continuity";
+import { insertRestriction, markDecisionState } from "@/domains/decisions/service";
 import { projectCursorTransmission, projectIntegralContract, technicalContractFromRow } from "@/domains/execution/technical-contract";
 import { transmissionFingerprint } from "@/domains/execution/technical-contract-fingerprint";
 import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
@@ -103,6 +105,11 @@ describe("PostgreSQL ML5 Cursor dispatch concurrency (SCRIPTED)", () => {
   });
[blank-context]
   afterEach(() => {
+    continuityTestHooks.beforeProviderCall = null;
+    continuityTestHooks.duringEngagementLock = null;
+    continuityTestHooks.afterAuthorityHeld = null;
+    continuityTestHooks.engagementClock = null;
+    continuityTestHooks.afterProviderEngagement = null;
     __resetScriptedCursorRunsForTests();
     __setLocalSdkStoreReaderForTests(null);
   });
@@ -691,6 +698,7 @@ describe("PostgreSQL ML5 Cursor dispatch concurrency (SCRIPTED)", () => {
       attemptId: prep.attemptId,
     });
     expect(resumed.status).toBe("COMPLETED");
+    expect(readScriptedDispatchCount()).toBe(1);
     const after = (
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1)
     )[0]!;
@@ -763,5 +771,459 @@ describe("PostgreSQL ML5 Cursor dispatch concurrency (SCRIPTED)", () => {
     expect(reconciled.live.sendRequestedAt).toBe("2026-11-30T16:57:02.255Z");
     expect(reconciled.live.observations?.some((item) => item.mode === "SUBSTITUTE")).toBe(true);
     expect(reconciled.live.agentId ?? null).toBeNull();
+    expect(readScriptedDispatchCount()).toBe(0);
+  });
+
+  async function authorizedAttempt(key: string) {
+    const s = await seed();
+    const c = await readyContract(s, key);
+    const prep = await prepareCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      contractId: c.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    const authorized = await authorizeCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+      statement: "mandate",
+      inspectedFingerprint: c.fingerprint,
+      confirmed: true,
+    });
+    return { s, c, prep, authorized };
+  }
+
+  it("engages one scripted provider call for an authorized dispatch", async () => {
+    const { s, prep } = await authorizedAttempt("c-one-call");
+    const result = await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(result.status).toBe("COMPLETED");
+    expect(readScriptedDispatchCount()).toBe(1);
+    expect(readScriptedAdapterInvocations()).toBe(1);
+  });
+
+  it("keeps a single provider call when two dispatches compete", async () => {
+    const { s, prep } = await authorizedAttempt("c-two-claims");
+    const [first, second] = await Promise.allSettled([
+      dispatchCursorExecution({ pilotId: s.pilotId, projectId: s.projectId, attemptId: prep.attemptId }),
+      dispatchCursorExecution({ pilotId: s.pilotId, projectId: s.projectId, attemptId: prep.attemptId }),
+    ]);
+    const fulfilled = [first, second].filter((item) => item.status === "fulfilled");
+    expect(fulfilled.length).toBeGreaterThan(0);
+    expect(readScriptedDispatchCount()).toBe(1);
+    expect(readScriptedAdapterInvocations()).toBe(1);
+  });
+
+  it("does not call the provider when the decision is revoked in the engagement window", async () => {
+    const { s, prep, authorized } = await authorizedAttempt("c-revoke-window");
+    continuityTestHooks.beforeProviderCall = async () => {
+      await db.transaction(async (tx) => {
+        await markDecisionState(tx, authorized.decisionId, "REVOKED");
+      });
+    };
+    const result = await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(readScriptedAdapterInvocations()).toBe(0);
+    expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
+    const stored = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1))[0]!;
+    expect(stored.status).toBe("REQUIRES_REQUALIFICATION");
+    expect(stored.decisionId).toBe(authorized.decisionId);
+    expect(JSON.parse(stored.resultJson).claim.releasedAt).toBeTruthy();
+    expect(JSON.parse(stored.resultJson).providerInvokedAt ?? null).toBeNull();
+  });
+
+  it("does not call the provider when a restriction commits in the engagement window", async () => {
+    const { s, prep, authorized } = await authorizedAttempt("c-restriction-window");
+    continuityTestHooks.beforeProviderCall = async () => {
+      await db.transaction(async (tx) => {
+        await insertRestriction(tx, {
+          projectId: s.projectId,
+          targetKind: "CURSOR",
+          targetRef: "*",
+          originDecisionId: authorized.decisionId,
+        });
+      });
+    };
+    const result = await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(readScriptedAdapterInvocations()).toBe(0);
+    expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
+  });
+
+  it("does not call the provider when the contract is no longer ready", async () => {
+    const { s, c, prep } = await authorizedAttempt("c-contract-window");
+    continuityTestHooks.beforeProviderCall = async () => {
+      await db.update(technicalContracts).set({ status: "DRAFT" }).where(eq(technicalContracts.id, c.contractId));
+    };
+    const result = await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(readScriptedAdapterInvocations()).toBe(0);
+    expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
+  });
+
+  it("does not call the provider when the claim expires, is released, or changes generation", async () => {
+    for (const mutation of ["expired", "released", "generation"] as const) {
+      __resetScriptedCursorRunsForTests();
+      const { s, prep } = await authorizedAttempt(`c-claim-${mutation}`);
+      continuityTestHooks.beforeProviderCall = async () => {
+        const row = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1))[0]!;
+        const live = JSON.parse(row.resultJson || "{}") as { claim?: { leaseExpiresAt?: string; releasedAt?: string | null; generation?: number } };
+        if (!live.claim) throw new Error("claim missing");
+        if (mutation === "expired") live.claim.leaseExpiresAt = new Date(Date.now() - 1000).toISOString();
+        if (mutation === "released") live.claim.releasedAt = new Date().toISOString();
+        if (mutation === "generation") live.claim.generation = (live.claim.generation ?? 0) + 1;
+        await db.update(effectAttempts).set({ resultJson: JSON.stringify(live), updatedAt: new Date() }).where(eq(effectAttempts.id, prep.attemptId));
+      };
+      await dispatchCursorExecution({
+        pilotId: s.pilotId,
+        projectId: s.projectId,
+        attemptId: prep.attemptId,
+      });
+      expect(readScriptedAdapterInvocations()).toBe(0);
+      continuityTestHooks.beforeProviderCall = null;
+    }
+  });
+
+  it("does not send again when an acknowledgement was already possible", async () => {
+    const { s, prep } = await authorizedAttempt("c-lost-ack");
+    const row = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1))[0]!;
+    const live = JSON.parse(row.resultJson || "{}") as Record<string, unknown>;
+    await db.update(effectAttempts).set({
+      resultJson: JSON.stringify({ ...live, ackReceivedAt: "2026-11-30T16:57:03.541Z", providerInvokedAt: "2026-11-30T16:57:03.541Z" }),
+      updatedAt: new Date(),
+    }).where(eq(effectAttempts.id, prep.attemptId));
+    await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(readScriptedAdapterInvocations()).toBe(0);
+  });
+
+  async function attachRepository(s: { pilotId: string; projectId: string }, permissions = { contents: "write" }) {
+    const { integrationAuthorizations, authorizedRepositories, projectGitLinks } = await import("@/db/schema");
+    const authorizationId = newId("iauth");
+    const repositoryId = newId("arepo");
+    const now = new Date();
+    await db.insert(integrationAuthorizations).values({
+      id: authorizationId,
+      pilotId: s.pilotId,
+      provider: "github",
+      status: "CONNECTED",
+      metadataJson: "{}",
+      createdAt: now,
+      updatedAt: now,
+    });
+    await db.insert(authorizedRepositories).values({
+      id: repositoryId,
+      pilotId: s.pilotId,
+      authorizationId,
+      owner: "local-bare",
+      name: "scripted-restitution",
+      fullName: "local-bare/scripted-restitution",
+      status: "ACTIVE",
+      permissionsJson: JSON.stringify(permissions),
+      syncedAt: now,
+      createdAt: now,
+    });
+    await db.insert(projectGitLinks).values({
+      id: newId("pgl"),
+      projectId: s.projectId,
+      pilotId: s.pilotId,
+      repositoryId,
+      status: "ATTACHED",
+      attachedAt: now,
+      createdAt: now,
+    });
+    return { authorizationId, repositoryId };
+  }
+
+  it("does not call the provider when the repository is detached, disconnected, or loses write", async () => {
+    const previous = process.env.STUDIO_GITHUB_PROVIDER;
+    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
+    try {
+      for (const mutation of ["detach", "disconnect", "rights"] as const) {
+        __resetScriptedCursorRunsForTests();
+        const s = await seed();
+        const attached = await attachRepository(s);
+        const body = sampleBody();
+        body.gitScope = {
+          ...(body.gitScope ?? { required: true }),
+          repositoryId: attached.repositoryId,
+          repositoryFullName: "local-bare/scripted-restitution",
+          gitEffect: "mutate",
+        };
+        const c = await readyContract(s, `c-git-${mutation}`, body);
+        const prep = await prepareCursorExecution({
+          pilotId: s.pilotId,
+          projectId: s.projectId,
+          contractId: c.contractId,
+          correlationKey: newId("corr"),
+          workspaceKey: "default",
+        });
+        await authorizeCursorExecution({
+          pilotId: s.pilotId,
+          projectId: s.projectId,
+          attemptId: prep.attemptId,
+          statement: "mandate",
+          inspectedFingerprint: c.fingerprint,
+          confirmed: true,
+        });
+        continuityTestHooks.beforeProviderCall = async () => {
+          if (mutation === "detach") {
+            const { projectGitLinks } = await import("@/db/schema");
+            const { eq } = await import("drizzle-orm");
+            await db.update(projectGitLinks).set({ status: "DETACHED", detachedAt: new Date() }).where(eq(projectGitLinks.repositoryId, attached.repositoryId));
+          }
+          if (mutation === "disconnect") {
+            const { disconnectIntegration } = await import("@/domains/integrations/authorization-service");
+            await disconnectIntegration(s.pilotId);
+          }
+          if (mutation === "rights") {
+            const { authorizedRepositories } = await import("@/db/schema");
+            const { eq } = await import("drizzle-orm");
+            await db.update(authorizedRepositories).set({ permissionsJson: JSON.stringify({ contents: "none" }) }).where(eq(authorizedRepositories.id, attached.repositoryId));
+          }
+        };
+        const result = await dispatchCursorExecution({
+          pilotId: s.pilotId,
+          projectId: s.projectId,
+          attemptId: prep.attemptId,
+        });
+        expect(readScriptedAdapterInvocations()).toBe(0);
+        expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
+        continuityTestHooks.beforeProviderCall = null;
+      }
+    } finally {
+      if (previous === undefined) delete process.env.STUDIO_GITHUB_PROVIDER;
+      else process.env.STUDIO_GITHUB_PROVIDER = previous;
+    }
+  });
+
+  it("does not call the provider when the cognitive revision or a D4 dependency changes", async () => {
+    const { s, prep } = await authorizedAttempt("c-cognitive-revision");
+    const { cognitiveWorks } = await import("@/db/schema");
+    continuityTestHooks.beforeProviderCall = async () => {
+      await db.update(cognitiveWorks).set({ revision: 99 }).where(eq(cognitiveWorks.id, s.cognitiveWorkId));
+    };
+    const revised = await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(readScriptedAdapterInvocations()).toBe(0);
+    expect(revised.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
+
+    __resetScriptedCursorRunsForTests();
+    continuityTestHooks.beforeProviderCall = null;
+    const second = await authorizedAttempt("c-d4-revision");
+    const { documents, documentRevisions } = await import("@/db/schema");
+    const documentId = newId("doc");
+    const oldRevision = newId("drev");
+    const newRevision = newId("drev");
+    await db.insert(documents).values({
+      id: documentId,
+      preparationId: second.s.preparationId,
+      projectId: second.s.projectId,
+      ownerPilotId: second.s.pilotId,
+      title: "Pièce",
+    });
+    await db.insert(documentRevisions).values([
+      { id: oldRevision, documentId, revisionNumber: 1, contentMarkdown: "v1", status: "AVAILABLE", provenanceJson: "{}" },
+      { id: newRevision, documentId, revisionNumber: 2, contentMarkdown: "v2", status: "AVAILABLE", provenanceJson: "{}" },
+    ]);
+    const work = (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, second.s.cognitiveWorkId)).limit(1))[0]!;
+    const state = JSON.parse(work.stateJson || "{}") as { sources?: unknown[] };
+    state.sources = [...(state.sources ?? []), { kind: "D4", ref: `${documentId}@${oldRevision}`, versionOrSha: oldRevision, coverage: "CONSULTED" }];
+    continuityTestHooks.beforeProviderCall = async () => {
+      await db.update(cognitiveWorks).set({ stateJson: JSON.stringify(state) }).where(eq(cognitiveWorks.id, second.s.cognitiveWorkId));
+    };
+    const obsolete = await dispatchCursorExecution({
+      pilotId: second.s.pilotId,
+      projectId: second.s.projectId,
+      attemptId: second.prep.attemptId,
+    });
+    expect(readScriptedAdapterInvocations()).toBe(0);
+    expect(obsolete.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
+  });
+
+  async function applicableD4(key: string) {
+    const s = await seed();
+    const { savePreparationDocument } = await import("@/domains/document/service");
+    const created = await savePreparationDocument(
+      s.pilotId,
+      s.preparationId,
+      "Pièce déterminante",
+      "version une",
+      undefined,
+      { correlationKey: newId("corr") },
+    );
+    expect(created.status).toBe("AVAILABLE");
+    if (created.status !== "AVAILABLE") throw new Error("D4 V1 unavailable");
+    const { cognitiveWorks } = await import("@/db/schema");
+    const work = (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, s.cognitiveWorkId)).limit(1))[0]!;
+    const state = JSON.parse(work.stateJson || "{}") as { sources?: unknown[] };
+    state.sources = [
+      ...(state.sources ?? []),
+      { kind: "D4", ref: `${created.documentId}@${created.revisionId}`, versionOrSha: created.revisionId, coverage: "CONSULTED" },
+    ];
+    await db.update(cognitiveWorks).set({ stateJson: JSON.stringify(state) }).where(eq(cognitiveWorks.id, s.cognitiveWorkId));
+    const c = await readyContract(s, key);
+    const prep = await prepareCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      contractId: c.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    const authorized = await authorizeCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+      statement: "mandate",
+      inspectedFingerprint: c.fingerprint,
+      confirmed: true,
+    });
+    return { s, prep, authorized, documentId: created.documentId, revisionId: created.revisionId };
+  }
+
+  async function documentWriteIsWaiting(): Promise<boolean> {
+    const { sql } = await import("drizzle-orm");
+    for (let attempt = 0; attempt < 50; attempt += 1) {
+      const found = await db.execute(sql`
+        select pid
+        from pg_stat_activity
+        where wait_event_type = 'Lock'
+          and query ilike '%from documents%'
+          and pid <> pg_backend_pid()
+      `);
+      const rows = Array.isArray(found) ? found : (found as { rows?: unknown[] }).rows ?? [];
+      if (rows.length > 0) return true;
+      await new Promise((resolve) => setTimeout(resolve, 20));
+    }
+    return false;
+  }
+
+  it("refuses when the real document owner publishes a newer revision before engagement", async () => {
+    const linked = await applicableD4("c-d4-before");
+    const { reviseDocument } = await import("@/domains/document/service");
+    continuityTestHooks.beforeProviderCall = async () => {
+      const next = await reviseDocument(linked.s.pilotId, linked.s.preparationId, {
+        documentId: linked.documentId,
+        baseRevisionId: linked.revisionId,
+        contentMarkdown: "version deux",
+        correlationKey: newId("corr"),
+      });
+      expect(next.status).toBe("AVAILABLE");
+    };
+    const result = await dispatchCursorExecution({
+      pilotId: linked.s.pilotId,
+      projectId: linked.s.projectId,
+      attemptId: linked.prep.attemptId,
+    });
+    expect(readScriptedAdapterInvocations()).toBe(0);
+    expect(readScriptedDispatchCount()).toBe(0);
+    expect(readScriptedIdempotentReplayCount()).toBe(0);
+    expect(result.limits?.join(" ")).toContain("AUTHORITY_REFUSED_BEFORE_PROVIDER");
+    const stored = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, linked.prep.attemptId)).limit(1))[0]!;
+    expect(stored.status).toBe("REQUIRES_REQUALIFICATION");
+    expect(stored.decisionId).toBe(linked.authorized.decisionId);
+    expect(JSON.parse(stored.resultJson).claim.releasedAt).toBeTruthy();
+    const { documentRevisions } = await import("@/db/schema");
+    const revisions = await db.select().from(documentRevisions).where(eq(documentRevisions.documentId, linked.documentId));
+    expect(revisions.map((row) => row.revisionNumber).sort()).toEqual([1, 2]);
+    expect(revisions.every((row) => row.status === "AVAILABLE")).toBe(true);
+  });
+
+  it("keeps the engagement when the real document owner waits on the same row", async () => {
+    const linked = await applicableD4("c-d4-during");
+    const { reviseDocument } = await import("@/domains/document/service");
+    let waiting = false;
+    let revisionWrite: Promise<{ status: string; revisionNumber?: number }> = Promise.resolve({ status: "PENDING" });
+    continuityTestHooks.afterAuthorityHeld = async () => {
+      revisionWrite = reviseDocument(linked.s.pilotId, linked.s.preparationId, {
+        documentId: linked.documentId,
+        baseRevisionId: linked.revisionId,
+        contentMarkdown: "version deux après engagement",
+        correlationKey: newId("corr"),
+      }) as Promise<{ status: string; revisionNumber?: number }>;
+      waiting = await documentWriteIsWaiting();
+    };
+    await dispatchCursorExecution({
+      pilotId: linked.s.pilotId,
+      projectId: linked.s.projectId,
+      attemptId: linked.prep.attemptId,
+    });
+    const saved = await revisionWrite;
+    expect(waiting).toBe(true);
+    expect(saved.status).toBe("AVAILABLE");
+    expect(saved.revisionNumber).toBe(2);
+    expect(readScriptedAdapterInvocations()).toBe(1);
+    expect(readScriptedDispatchCount()).toBe(1);
+    expect(readScriptedIdempotentReplayCount()).toBe(0);
+  });
+
+  it("keeps the locked decision when the cognitive revision changes during the check", async () => {
+    const { s, prep } = await authorizedAttempt("c-revision-during-lock");
+    const { cognitiveWorks } = await import("@/db/schema");
+    let pending: Promise<unknown> = Promise.resolve();
+    continuityTestHooks.duringEngagementLock = async () => {
+      pending = db.update(cognitiveWorks).set({ revision: 99 }).where(eq(cognitiveWorks.id, s.cognitiveWorkId));
+      await new Promise((resolve) => setTimeout(resolve, 50));
+    };
+    await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    await pending;
+    expect(readScriptedAdapterInvocations()).toBe(1);
+    expect(readScriptedDispatchCount()).toBe(1);
+    const work = (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, s.cognitiveWorkId)).limit(1))[0]!;
+    expect(work.revision).toBe(99);
+  });
+
+  it("refuses when the lease clock passes during the engagement checks", async () => {
+    const { s, prep } = await authorizedAttempt("c-lease-clock");
+    continuityTestHooks.engagementClock = () => Date.now() + 120_000;
+    const result = await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(readScriptedAdapterInvocations()).toBe(0);
+    expect(result.limits?.join(" ")).toContain("CLAIM_LEASE_EXPIRED_BEFORE_PROVIDER");
+    const stored = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, prep.attemptId)).limit(1))[0]!;
+    expect(JSON.parse(stored.resultJson).claim.releasedAt).toBeTruthy();
+  });
+
+  it("still performs the decided call when authority changes after the engagement stamp", async () => {
+    const { s, prep, authorized } = await authorizedAttempt("c-after-stamp");
+    continuityTestHooks.afterProviderEngagement = async () => {
+      await db.transaction(async (tx) => {
+        await markDecisionState(tx, authorized.decisionId, "REVOKED");
+      });
+    };
+    await dispatchCursorExecution({
+      pilotId: s.pilotId,
+      projectId: s.projectId,
+      attemptId: prep.attemptId,
+    });
+    expect(readScriptedAdapterInvocations()).toBe(1);
+    expect(readScriptedDispatchCount()).toBe(1);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
index 18e8b36a..6f2d514e 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
@@ -2,6 +2,9 @@ import { afterEach, describe, expect, it } from "vitest";
 import { buildCursorGitMandateFromScope } from "@/domains/execution/cursor-git-option-a";
 import {
   dispatchCursorRun,
+  readScriptedAdapterInvocations,
+  readScriptedDispatchCount,
+  readScriptedIdempotentReplayCount,
   readScriptedTransmission,
   __resetScriptedCursorRunsForTests,
 } from "@/domains/execution/cursor-sdk-adapter";
@@ -170,6 +173,25 @@ describe("integral transmission", () => {
     ).rejects.toThrow(/TRANSMISSION_FINGERPRINT_REQUIRED/);
   });
[blank-context]
+  it("counts adapter entries, new scripted runs, and idempotent replays separately", async () => {
+    __resetScriptedCursorRunsForTests();
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
+    const input = {
+      attemptId: "efx_count",
+      instructionText: "instruction seule",
+      transmissionText: "contrat intégral\nα",
+      instructionFingerprint: "fp",
+      transmissionFingerprint: "d3c831f60adadb53b98c025bfcb43b83ad5b65c7a1d5844d7bee6ef7ab533741",
+      workspaceCwd: "/tmp/unused",
+      idempotencyKey: "efx_count",
+    };
+    await dispatchCursorRun(input, "SCRIPTED");
+    await dispatchCursorRun(input, "SCRIPTED");
+    expect(readScriptedAdapterInvocations()).toBe(2);
+    expect(readScriptedDispatchCount()).toBe(1);
+    expect(readScriptedIdempotentReplayCount()).toBe(1);
+  });
+
   it("does not present an incomplete contract as executable", () => {
     expect(contractLaunchBlocked({ acceptance: { commonObligations: null }, gitScope: null })).toMatch(/obligations/);
     expect(
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
index f467514d..75352a44 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
@@ -1,6 +1,7 @@
 import { describe, expect, it } from "vitest";
 import { createHash } from "node:crypto";
 import { followupCollects, mandateRestrictionLine, mandateRestrictionsFromContract, observedDuration, projectFollowupEvents, projectRealizationFollowup, realizationDuration, terminalBound } from "@/components/figma/realization-followup";
+import { referenceRestitutions, referenceSource } from "@/components/figma/visual-reference-fixtures";
 import { validateSdkReportText, readHandoffIdentity } from "@/domains/execution/restitution-format";
 import { VALID_SDK_REPORT_EXAMPLE } from "@/domains/execution/restitution-format";
[blank-context]
@@ -178,3 +179,26 @@ describe("restitution reserves", () => {
     expect(Buffer.byteLength(original, "utf8")).not.toBe(original.length);
   });
 });
+
+describe("reference fixtures follow the simulated state", () => {
+  const states = ["12.06a", "12.06b", "12.06c", "12.06d", "12.07c", "12.17", "12.18", "12.19", "12.20"];
+
+  it("gives each state restitutions that match its situation", () => {
+    for (const state of states) {
+      const source = referenceSource(state);
+      const rows = referenceRestitutions(state);
+      const view = projectRealizationFollowup(source);
+      const consultable = rows.filter((item) => item.consultable).map((item) => item.key);
+      if (view.kind === "launch" || view.kind === "running" || view.kind === "blocked" || view.kind === "stop_requested" || view.kind === "confirm") {
+        expect(consultable).toEqual([]);
+        expect(rows.every((item) => item.currentAccess === "not_collected")).toBe(true);
+      }
+      if (view.kind === "finished_available") {
+        expect(consultable).toEqual(["report", "handoff", "productions"]);
+      }
+      if (view.kind === "finished_partial" || view.kind === "stopped" || view.kind === "failed") {
+        expect(consultable).toEqual(["report"]);
+      }
+    }
+  });
+});
```

## Verdict du pack

LOT 2 — FINAL DEV CANDIDATE PUBLISHED AND QUALIFIED — READY FOR MORRIS EXIT REVIEW.
L'acceptation du lot 2 n'est pas prononcée.
