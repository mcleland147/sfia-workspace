# Review Pack FULL — simplification de la matérialisation contractuelle

Date : 2026-12-06 15:05 CET
Contrat : SFIA v2.6 cycle 8, EVOL, Critical, N05.
GO : simplifier la création du premier contrat et publier le DEV. Pas de RECETTE, pas de N06, pas de PR.

## 1. Git

Initial conforme : HEAD et origin fba48593bf833f56b3cde65c22a455b3a23669ec, parent 6ed8f3be, main 48314eb3, arbre propre.
Handoff 05a1ad14975c7f8a2b10a550b95158820bac768b, blob 7cd67f0a7cc27f657d7c24bdd9f0537783882501.

Final :
- SHA 719bd84415896bbb899908f667881d15213b09f2
- parent e53fe031118b5de3d85b569f359a00b04a7a5986
- parent de e53fe031 : fba48593bf833f56b3cde65c22a455b3a23669ec
- arbre 65c03db0293053b117f5ae15ed156462ef788d66
- Next 15d74cc8e96576a6f62eb95610180c57db170c56
- web c604a4baeb8f5b4cf50547186e012707454336fe
- web/src da8203cf28c19eecd0e4bbde7693da9c5515ab56
- fast-forward fba48593..719bd844
- aucun secret

Liens :
- https://github.com/mcleland147/sfia-workspace/commit/719bd84415896bbb899908f667881d15213b09f2
- https://github.com/mcleland147/sfia-workspace/compare/fba48593bf833f56b3cde65c22a455b3a23669ec...719bd84415896bbb899908f667881d15213b09f2

## 2. Dernier tour

Message msg_8e385705-8d46-4441-b4fc-d1c9a4d27055, 2026-12-06 13:35:37 UTC.
Tour tcmd_e5753999-7564-45eb-a897-845907084587, COMPLETE, génération gen_7ff29985-d302-4b48-963f-894886a08238.
Qualification QUALIFIED. Travail cgw_b7fdea06, révision 16, relation CONTINUE.
Intention unique : d7.prepare_cursor_contract, mode PREPARE, realizationOperation revise.
Aucune contractKey, aucun contractId.
contractPreparation : recorded false, reason « Révision sans contrat courant ».
preparedContract null.
Contrats du projet : 0.

Cause établie : le bridge refusait revise lorsqu'aucune clé n'était fournie et qu'aucun contrat n'était résolu. Ce n'est pas une clé explicite invalide. Une investigation et des réponses antérieures annonçant un contrat n'avaient jamais créé de ligne.

## 3. Règle

Nora peut encore qualifier revise, first, new_mission, same_intervention ou corrective.
Studio ne transforme pas toute revise en first.
- revise sans clé et sans contrat persisté : version 1, clé stable du travail ou de la préparation.
- revise avec une clé explicite absente : refus « Révision d'une clé inexistante — aucune création ».
- revise avec un contrat existant : version suivante, ou aucune version si le contenu est identique.
- first alors qu'un contrat existe déjà : refus conservé.
- contrat d'un autre Pilote : refus conservé.
Le verrou de réalisation et l'idempotence de la commande restent dans writeVersion.

## 4. Restitution et visionneuse

Le fil affiche, à côté de la prose de Nora et après rechargement, « Contrat enregistré, version N » ou « Contrat non enregistré » avec le motif. La prose n'est pas réécrite.
La visionneuse ne dit plus qu'un contrat ne peut pas être réalisé seulement parce que les sources sont insuffisantes. Les autres motifs techniques restent listés.
R23 est inchangé : une collection partiellement invalide est omise entière.

## 5. Preuves

TypeScript CI exit 0.
8 tests PASS, dont la version 1 sans contrat et le refus d'une clé absente, sur sfia_next_e2e.
Navigateur, rechargement EquipLoans, sans nouveau tour : le texte « Contrat non enregistré » est présent à côté de l'annonce de Nora. Le bouton READY est absent.
Pas d'appel LIVE. Les données EquipLoans n'ont pas été modifiées.

## 6. Environnements

DEV : http://127.0.0.1:3100, PID 71753, SHA 719bd84415896bbb899908f667881d15213b09f2, build SNXz3d1dxD9imqVqUq-EH, login 200.
L'artefact disque de fba48593, build 1WRL-RatOvmU6oAihedTQ, a été effacé par une compilation interrompue avant copie. Le rollback conservé est 6ed8f3be, build CwW1rWk3GvobGOQq5cp88, dans /Users/morris/Projects/sfia-dev-rollback-6ed8f3be/.next.
RECETTE : PID 3712, SHA c37b3026, contrat tctr_d95e2453 DRAFT, travail révision 10.
NO RELEASE. 0.0.0-dev. Schéma 032.

## 7. Diff fba48593..719bd844

```
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index bb610c7e..3f923362 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Complément DEV — 06/12/2026 — première matérialisation sans contrat courant
+
+Parent `fba48593`. Tour EquipLoans `tcmd_e5753999` : qualification QUALIFIED, opération `revise`, aucune clé, aucun contrat en base, motif « Révision sans contrat courant ». Une préparation sans contrat enregistré et sans clé explicite crée maintenant la version 1. Une clé explicite absente reste refusée. Le résultat `contractPreparation` est affiché dans le fil et relu au chargement. NO RELEASE. `0.0.0-dev`. N05 non reçu. RECETTE non modifiée.
+
 ## Complément DEV — 06/12/2026 — parcours d'exécution sans qualification READY

 Parent `6ed8f3be`. Arbitrage Morris : le contrat est inspecté puis confirmé, il n'est plus certifié par un gate READY. Un DRAFT ou une version `NEEDS_REVISION` courante peut être exécutée après la pop-up. Les boutons « Vérifier si le contrat est prêt » et « Reprendre la qualification », ainsi que les routes `ready` et `resume-wait`, sortent du parcours. Le statut READY historique reste exécutable et n'est pas réécrit. L'applicabilité au point d'effet contrôle la version, l'empreinte, l'intervention, la décision humaine, les restrictions et la restitution. Une révision cognitive ultérieure ne retire pas un contrat inchangé. Une collection structurée partiellement invalide est écartée entière, les acquis antérieurs restent. Le résultat de préparation est une projection propriétaire, pas une phrase ajoutée à la prose de Nora. NO RELEASE. `0.0.0-dev`. N05 non reçu. RECETTE non modifiée.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 06230a9b..a1a96df4 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Living Roadmap

+## Checkpoint courant — 06/12/2026 — matérialisation du premier contrat
+
+Une demande de préparation sans contrat déjà enregistré produit la version 1. Elle n'est plus refusée comme une révision d'un objet inexistant. Une clé citée qui n'existe pas ne devient pas une nouvelle mission. N05 non reçu. N06 non autorisé. RECETTE non livrée. NO RELEASE.
+
 ## Checkpoint courant — 06/12/2026 — parcours d'exécution simplifié, N05 non reçu

 Morris retire la qualification READY manuelle et la reprise d'attente du parcours nominal. Nora prépare un contrat consultable. Le Pilote l'examine, peut demander une correction, puis confirme l'exécution dans la pop-up. Studio transmet la version et l'empreinte exactes. Une conversation ultérieure ne retire pas un contrat inchangé. Les statuts READY historiques restent lisibles et exécutables, sans promotion automatique. N05 non reçu. N06 non autorisé. RECETTE non livrée. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
index 142886af..d4bc1e0e 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Rapport de qualification N05 : préparation gouvernée d'une réalisation technique

+## Addendum courant — 06/12/2026 — matérialisation du premier contrat
+
+Tour `tcmd_e5753999`, message `msg_8e385705`, génération `gen_7ff29985`. Nora a qualifié `d7.prepare_cursor_contract` / `revise` sans clé. La base n'avait aucun contrat. Le bridge a répondu « Révision sans contrat courant ». La projection `contractPreparation.recorded` était false. Le correctif crée la version 1 dans ce cas et conserve le refus d'une clé explicite absente. N05 non reçu.
+
 ## Addendum courant — 06/12/2026 — simplification du parcours d'exécution

 Morris réoriente N05. Le gate READY, le bouton de vérification et la reprise d'attente ne sont plus des obligations du parcours. Le contrat DRAFT courant est consultable et exécutable après confirmation humaine. Les contrôles conservés au point d'effet sont l'identité, la version applicable, l'empreinte, l'intervention, la décision, les restrictions opposables et la restitution. La relecture cognitive de suffisance, de budget et de sources simplement consultées ne conditionne plus l'exécution. Aucune nouvelle liste de dépendances n'est créée. R12 : la projection `contractPreparation` porte le résultat enregistré ou le refus. R23 : une collection partiellement invalide est omise entière. R14 : le verrou de réalisation reste sur le versionnement et l'engagement. N05 non reçu.
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 2cc3037f..a34e85e5 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -2284,7 +2284,7 @@ export default function ProjectPage() {
       if (retry.ok) {
         setMessages((j.messages as Msg[]) ?? []);
         const effect = j.pilotageEffect as PilotageEffectView | undefined;
-        const tp = parseTurnProjection(j.turnProjection);
+        const tp = withContractPreparation(parseTurnProjection(j.turnProjection), j.contractPreparation);
         if (tp) upsertTurnProjection(tp);
         applyCognitiveRecoveryFromDurable({
           status: String(j.status ?? ""),
@@ -3065,6 +3065,28 @@ export default function ProjectPage() {
     });
   }

+  function withContractPreparation(tp: TurnProjection | null, raw: unknown): TurnProjection | null {
+    if (!tp || !raw || typeof raw !== "object") return tp;
+    const value = raw as {
+      recorded?: unknown;
+      contractId?: unknown;
+      version?: unknown;
+      status?: unknown;
+      reason?: unknown;
+    };
+    if (typeof value.recorded !== "boolean") return tp;
+    return {
+      ...tp,
+      contractPreparation: {
+        recorded: value.recorded,
+        contractId: typeof value.contractId === "string" ? value.contractId : null,
+        version: typeof value.version === "number" ? value.version : null,
+        status: typeof value.status === "string" ? value.status : null,
+        reason: typeof value.reason === "string" ? value.reason : null,
+      },
+    };
+  }
+
   function upsertTurnProjection(tp: TurnProjection) {
     const focus = documentFocusRef.current;
     const relabeled: TurnProjection = {
@@ -3599,7 +3621,7 @@ export default function ProjectPage() {
         }
         const effect = j.pilotageEffect as PilotageEffectView | undefined;
         setPilotageStatus(formatPilotageEffect(effect, Boolean(j.humanDecisionCreated)));
-        const tp = parseTurnProjection(j.turnProjection);
+        const tp = withContractPreparation(parseTurnProjection(j.turnProjection), j.contractPreparation);
         if (tp) upsertTurnProjection(tp);
         const shouldClearDraft =
           !effectBlocked &&
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index 55f3f219..eb4c9959 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -157,16 +157,23 @@ export function ContractViewer(props: {
           {c.historical ? " · version conservée" : " · version actuelle"}
           {c.status ? ` · ${contractStatusLabel(c.status)}` : ""}
         </p>
-        {c.blockedReasons && c.blockedReasons.length > 0 ? (
+        {c.blockedReasons && c.blockedReasons.some((reason) => reason !== "SOURCES_INSUFFICIENT") ? (
           <div data-testid="contract-diagnostics">
-            <p>Ce contrat ne peut pas encore être réalisé.</p>
+            <p>Des conditions techniques restent à établir avant exécution.</p>
             <ul>
-              {c.blockedReasons.map((reason) => (
-                <li key={reason}>{blockedReasonLabel(reason)}</li>
-              ))}
+              {c.blockedReasons
+                .filter((reason) => reason !== "SOURCES_INSUFFICIENT")
+                .map((reason) => (
+                  <li key={reason}>{blockedReasonLabel(reason)}</li>
+                ))}
             </ul>
           </div>
         ) : null}
+        {c.blockedReasons?.includes("SOURCES_INSUFFICIENT") ? (
+          <p className="fig-cv-meta" data-testid="contract-preparation-reserve">
+            La préparation ne cite aucune source consultée. Le contrat reste consultable.
+          </p>
+        ) : null}
       </header>

       {props.transmissionNote ? (
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index 8cf205ff..fdd21550 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -255,6 +255,13 @@ export function NoraConversation(props: {
                 ) : (
                   <div className="fig-msg-body whitespace-pre-wrap">{m.content}</div>
                 )}
+                {proj?.contractPreparation ? (
+                  <p className="fig-msg-meta" data-testid="contract-preparation-result">
+                    {proj.contractPreparation.recorded
+                      ? `Contrat enregistré, version ${proj.contractPreparation.version ?? "?"}.`
+                      : `Contrat non enregistré. ${proj.contractPreparation.reason ?? "La préparation n'a pas abouti."}`}
+                  </p>
+                ) : null}
                 {proj?.turnCommandId && props.activityHistoryBase ? (
                   <NoraTurnActivityHistory
                     href={`${props.activityHistoryBase}/${encodeURIComponent(proj.turnCommandId)}/activity`}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index d64d2ca0..4b677be1 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -75,7 +75,7 @@ export function buildCursorContractProductionTool(journal: CursorContractProduct
   return tool({
     name: "submit_cursor_contract_production",
     description:
-      "Record the content of a technical mission for Cursor. Use it only together with intent d7.prepare_cursor_contract. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. Set realizationOperation: revise for a new version of the current contract, new_mission for an independent mission, same_intervention for a distinct contract in the current intervention. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. This call supplies content. Studio admits a DRAFT only when the D7 intent is also present. It does not authorize and does not dispatch.",
+      "Record the content of a technical mission for Cursor. Use it only together with intent d7.prepare_cursor_contract. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. This call supplies content. Studio admits a DRAFT only when the D7 intent is also present. It does not authorize and does not dispatch.",
     parameters: CursorContractProductionArgsSchema,
     execute: async (args: CursorContractProductionArgs) => {
       journal.submissions.push({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 81ad5425..04e06273 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -708,16 +708,6 @@ export async function bridgeNoraTurnToContractPreparation(
       cursorRedispatch: false,
     };
   }
-  if (operation === "revise" && !input.contractKey && !resolved.contractKey) {
-    return {
-      intentDetected,
-      correctiveIntent,
-      investigation: evaluated,
-      prepared: null,
-      blockedReason: "Révision sans contrat courant",
-      cursorRedispatch: false,
-    };
-  }
   if ((operation === "corrective" || correctiveIntent) && input.originContractId && !input.originAttemptId) {
     return {
       intentDetected,
@@ -737,7 +727,7 @@ export async function bridgeNoraTurnToContractPreparation(
         ? `rctr_${input.originAttemptId}`
         : operation === "new_mission" || operation === "same_intervention"
           ? mintedKey
-          : operation === "first"
+          : operation === "first" || (operation === "revise" && !resolved.contractKey)
             ? `rctr_${input.workId ?? input.preparationId}`
             : (resolved.contractKey ?? `rctr_${input.preparationId}`);
   if (operation === "revise") {
@@ -748,15 +738,17 @@ export async function bridgeNoraTurnToContractPreparation(
       contractKey: key,
     });
     if (versions.length === 0) {
-      return {
-        intentDetected,
-        correctiveIntent,
-        investigation: evaluated,
-        prepared: null,
-        blockedReason: "Révision d'une clé inexistante — aucune création",
-        cursorRedispatch: false,
-      };
-    }
+      if (input.contractKey?.trim()) {
+        return {
+          intentDetected,
+          correctiveIntent,
+          investigation: evaluated,
+          prepared: null,
+          blockedReason: "Révision d'une clé inexistante — aucune création",
+          cursorRedispatch: false,
+        };
+      }
+    } else {
     const current = versions.reduce((best, item) => (item.version > best.version ? item : best));
     const established = (value: string) => value.trim() !== "" && value.trim() !== "Non établi";
     if (!established(body.volets.mission) && established(current.body.volets.mission)) {
@@ -774,6 +766,7 @@ export async function bridgeNoraTurnToContractPreparation(
     if (body.acceptance.expectedProofs.length === 0) {
       body.acceptance.expectedProofs = current.body.acceptance.expectedProofs;
     }
+    }
   }
   if (operation === "same_intervention") {
     input = { ...input, interventionId: input.interventionId ?? resolved.interventionId };
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index e03f82c9..1337840d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -696,18 +696,25 @@ export async function listTurnProjections(pilotId: string, preparationId: string
     // E07 — surface durable Studio effect alongside turnProjection (sibling in resultJson).
     let pilotageEffect: TurnResult["pilotageEffect"] = null;
     let knowledgeEffects: TurnResult["knowledgeEffects"] = undefined;
+    let contractPreparation: TurnProjection["contractPreparation"] = null;
     try {
       const parsed = JSON.parse(row.resultJson) as {
         pilotageEffect?: TurnResult["pilotageEffect"];
         knowledgeEffects?: TurnResult["knowledgeEffects"];
+        contractPreparation?: TurnProjection["contractPreparation"];
       };
       pilotageEffect = parsed.pilotageEffect ?? null;
       knowledgeEffects = Array.isArray(parsed.knowledgeEffects)
         ? parsed.knowledgeEffects
         : undefined;
+      const preparation = parsed.contractPreparation;
+      if (preparation && typeof preparation.recorded === "boolean") {
+        contractPreparation = preparation;
+      }
     } catch {
       pilotageEffect = null;
       knowledgeEffects = undefined;
+      contractPreparation = null;
     }
     out.push({
       ...proj,
@@ -716,6 +723,7 @@ export async function listTurnProjections(pilotId: string, preparationId: string
       finalized: proj.finalized || row.status === "COMPLETE",
       status: proj.status || row.status,
       pilotageEffect,
+      ...(contractPreparation ? { contractPreparation } : {}),
       ...(knowledgeEffects ? { knowledgeEffects } : {}),
     });
   }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
index 0036ac18..53a09832 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
@@ -70,6 +70,14 @@ export type TurnProjection = {
    * It does not mean the turn itself was finalized.
    */
   attachmentRecovery?: boolean;
+  /** Owner result of a requested contract preparation. Not Nora's prose. */
+  contractPreparation?: {
+    recorded: boolean;
+    contractId: string | null;
+    version: number | null;
+    status: string | null;
+    reason: string | null;
+  } | null;
 };

 export type MessageProjectionView = TurnProjection & {
@@ -212,6 +220,24 @@ export function parseTurnProjection(raw: unknown): TurnProjection | null {
     activity: (o.activity as TurnActivitySummary | null | undefined) ?? null,
     ...(visualComposition ? { visualComposition } : {}),
     ...(o.attachmentRecovery === true ? { attachmentRecovery: true } : {}),
+    ...parseContractPreparation(o.contractPreparation),
+  };
+}
+
+function parseContractPreparation(raw: unknown): {
+  contractPreparation?: TurnProjection["contractPreparation"];
+} {
+  if (!raw || typeof raw !== "object") return {};
+  const value = raw as Record<string, unknown>;
+  if (typeof value.recorded !== "boolean") return {};
+  return {
+    contractPreparation: {
+      recorded: value.recorded,
+      contractId: typeof value.contractId === "string" ? value.contractId : null,
+      version: typeof value.version === "number" ? value.version : null,
+      status: typeof value.status === "string" ? value.status : null,
+      reason: typeof value.reason === "string" ? value.reason : null,
+    },
   };
 }

diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
index 9d7299a0..d74d21b2 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
@@ -110,6 +110,25 @@ async function turn(
 }

 describe("PostgreSQL contract confirmation, authority and attachment", () => {
+  it("records version 1 when revise has no contract and refuses an explicit missing key", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const created = await turn(seeded, { realizationOperation: "revise" });
+    expect(created.blockedReason).toBeNull();
+    expect(created.prepared?.version).toBe(1);
+    expect(created.prepared?.status).toBe("DRAFT");
+    const missing = await turn(seeded, {
+      realizationOperation: "revise",
+      contractKey: "rctr_absent",
+    });
+    expect(missing.prepared).toBeNull();
+    expect(missing.blockedReason).toMatch(/inexistante/);
+    const rows = await listTechnicalContracts({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+    });
+    expect(rows.filter((row) => row.contractKey === created.prepared?.contractKey)).toHaveLength(1);
+  });
+
   beforeAll(() => {
     if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
     process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";

```

## 8. Verdict

CONTRACT MATERIALIZATION SIMPLIFIED — READY FOR CHATGPT REVIEW AND MORRIS DEV QA
Statut : READY WITH RESERVES

Réserves : le tour naturel n'a pas été rejoué ; l'artefact fba48593 n'est plus sur disque ; la réserve D4 du cycle précédent reste ouverte ; N05 non reçu ; N06 non autorisé.

Ne pas prononcer N05 ACCEPTED, RECETTE READY, READY FOR N06, READY FOR REAL, READY FOR MERGE, ML5 CLOSED, STABLE, ADOPTED.
