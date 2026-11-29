# Review Pack — Cycle 3 — UX, navigation et qualification intégrée

Date : 29 novembre 2026, Europe/Paris.
Profil : Critical. Type 8 Delivery, typologie INC puis EVOL de finalisation.
Produit : `de3f7d32070331891c999fc0179824966e0eccf3`
Parent : `0c3f144dee3bfb91bd556aee34275f2743e5c10f`
Tree : `8d8adcbe052a47901669a5dd15ced8a22b110dd1`
Branche : `sfia/next-ml5-integrated-delivery-20261123`
Build servi : `EPAvkLkLw77H9RdhzhQ0k`
Processus DEV au moment des clics : 9461, port 3100.
RECETTE : processus 68594, port 3200, non touchée.
Schéma : `031_realization_continuity_operations`. Version `0.0.0-dev`. NO RELEASE.

## Git Truth

HEAD initial local et distant : `0c3f144d`. Le worktree contenait le travail non commité du cycle. Aucun reset. Publication fast-forward `0c3f144d..de3f7d32`. Aucune PR. Aucun run Actions sur le commit. CI NOT RUN — BY MANDATE.

## Environnement

La racine historique `/tmp/sfia-c12-cursor-live-ws` est restée absente. La racine autorisée `/tmp/sfia-next-contract-qualification-ws` a été créée en mode 0700, hors dépôt. Le serveur a été lancé avec un environnement propre et les surcharges `SFIA_CURSOR_EFFECT_MODE=SCRIPTED`, la nouvelle racine, `SFIA_AUTONOMOUS_NORA_AVIS=0` et `SFIA_BOOT_DEFER_NORA=0`. `.env.local` n'a pas été modifié. Aucune tentative LIVE n'a été créée sur le projet de qualification. Les tentatives historiques AUTHORIZED LIVE n'ont pas été ouvertes.

## Nora LIVE

Projet isolé `proj_94c48d63-7490-43a1-aa5d-0b516820eda5`, préparation `prep_110fe2da-9907-463b-9dc4-a1d39140d35e`.

- Tour 1, discussion sans contrat : 0 contrat.
- Tour 2 : V1 `tctr_8d9ab023-c144-40f2-a64f-34fdaa21c550`, empreinte `4cef7ad49d396180afca0c74cbe18d1e53e83d0a353747a487ebf7b1a0b9bd49`, DRAFT, intervention `riv_76939c72-b1c3-4aa7-a8a1-e11cf1831e2a`.
- Tour 3 : V2 `tctr_172e5fec-dd50-40e6-92d3-460f8987313a`, même clé, empreinte `589a04ec3f0c0b1f5cb6f3fed8bf9d0cf2534d25728a6af5d47366f05ee1d8e9`, révision cognitive 10.
- Tour 4 : confirmation `unchanged_applicable` sur V2, révision 15, même empreinte. Aucune V3.
- Tour 5 : légende distincte dans la même intervention, `tctr_77e28a05-4712-469e-b44c-e3d58a3a2a7c`.
- Tour 6 : pense-bête indépendant, intervention `riv_5f4616da-9c74-47af-95a7-b8f97dcef311`, contrat `tctr_16b0007e-3fe1-43ab-9968-e59445b1d383`.

Compteurs observés dans le produit : 2 interventions, 3 contrats, 4 versions.

## Autorité navigateur

V2 a été qualifié READY par le bouton propriétaire, après la confirmation exacte. Préparation `efx_68dee19e-9e98-4bd3-9e78-ef87f64f7427`, mode SCRIPTED, qualification `9e77f24d7808f85d`, workspace sous `/private/tmp/sfia-next-contract-qualification-ws`. Le clic Non a enregistré `CURSOR_EXECUTION_REFUSAL` et le statut CANCELLED, sans envoi.

Nouvelle préparation `efx_a08fff73-6106-4144-8f71-f050fb4b2056`. Le clic Oui a produit un seul statut COMPLETED, mode SCRIPTED, un envoi simulé. Aucune tentative LIVE sur ce projet.

Le refus d'une qualification changée à empreinte identique est prouvé par le test PostgreSQL `refuses authorization when the qualification changed after inspection, without recording Oui`. Il n'a pas été rejoué dans le navigateur sur ce seul contrat READY, pour ne pas laisser une tentative PREPARED bloquante avant le Oui légitime.

## Tests

`ml5-contract-authority-requalification.pg.test.ts` : 5 PASS, dont le nouveau refus.
`realization-continuity-corrective.pg.test.ts`, `realization-contract-continuity.pg.test.ts`, `ml5-cursor-dispatch.pg.test.ts` : 30 PASS.
Build Next : PASS, identifiant final `EPAvkLkLw77H9RdhzhQ0k`.

## Figma

Contrat visuel extrait avant le code. Deux captures runtime sont publiées. La conformité géométrique F2 à 2 CSS px n'est pas établie sur la frame entière. Les états 12.06 à 12.13 ne sont pas déclarés conformes.

## Réserves

- F2 géométrique de la frame entière : non mesuré. Propriétaire : lot UX suivant. Impact : pas de conformité visuelle globale. Sortie : comparaison des rectangles stables sur le build servi.
- Le cas de qualification devenue obsolète est prouvé sur PostgreSQL, pas par un second clic navigateur. Propriétaire : ce lot, preuve déterministe déjà dans le commit. Impact : le chemin navigateur du Oui obsolète n'a pas été refait. Sortie : rejouer le clic après un second contrat READY.
- Les contrats de légende et de pense-bête restent DRAFT. Nora n'a pas produit pour eux une confirmation d'applicabilité exacte. Aucune confirmation n'a été fabriquée.

## Anti-stub

created files full content : yes
modified sections complete : yes
useful diff included : yes
synthesis only : no
review pack verdict : complete

Les diffs utiles suivent. Les PNG ne sont pas reproduits en base64. Leurs empreintes sont dans les documents créés.


## Diffs utiles

diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index df4928c0..5c98c812 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -61,6 +61,8 @@ export async function prepareCursorExecution(input: {
   /** Legacy client field — absolute paths are rejected. */
   workspaceCwd?: string | null;
   mcpRequired?: string[];
+  /** Qualification shown to the Pilot. Omitted only on internal callers; HTTP requires it. */
+  inspectedQualificationRef?: string | null;
 }) {
   await assertProject(input.pilotId, input.projectId);

@@ -168,6 +170,23 @@ export async function prepareCursorExecution(input: {
     }
   }
   const modelId = (process.env.SFIA_CURSOR_MODEL_ID || "").trim() || undefined;
+  const { qualificationInspectionRef } = await import("./mandate-applicability");
+  const qualificationRef = qualificationInspectionRef({
+    contractId: contract.id,
+    version: contract.version,
+    fingerprint: contract.fingerprint,
+    readinessJson: contract.readinessJson,
+  });
+  if (
+    input.inspectedQualificationRef &&
+    input.inspectedQualificationRef !== qualificationRef
+  ) {
+    throw new StudioError(
+      "REQUIRES_REQUALIFICATION",
+      "Qualification inspectée différente de la qualification courante — relire le contrat",
+      { exposeMessage: true },
+    );
+  }
   const plan: CursorExecutionPlan = {
     kind: "CURSOR_EXECUTION",
     contractId: contract.id,
@@ -181,6 +200,7 @@ export async function prepareCursorExecution(input: {
     ...(modelId ? { modelId } : {}),
     gitScope,
     mcpRequired,
+    qualificationRef,
   };
   const fingerprint = contract.fingerprint;
   const planFp = planFingerprintPayload(plan);
@@ -259,6 +279,19 @@ export async function prepareCursorExecution(input: {
     if (fresh.status !== "READY" || fresh.fingerprint !== fingerprint) {
       throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat plus applicable à la préparation");
     }
+    const freshRef = qualificationInspectionRef({
+      contractId: fresh.id,
+      version: fresh.version,
+      fingerprint: fresh.fingerprint,
+      readinessJson: fresh.readinessJson,
+    });
+    if (freshRef !== qualificationRef) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "La qualification a changé pendant la préparation — relire le contrat",
+        { exposeMessage: true },
+      );
+    }
     await assertInterventionAllowsNewEffect(tx, {
       interventionId: fresh.interventionId,
       projectId: input.projectId,
@@ -418,6 +451,8 @@ export async function authorizeCursorExecution(input: {
   inspectedFingerprint: string;
   /** Explicit confirmation — required. */
   confirmed: boolean;
+  /** Qualification the Pilot confirmed. HTTP requires it; it is never trusted alone. */
+  inspectedQualificationRef?: string | null;
 }) {
   if (!input.confirmed) {
     return refuseCursorExecution({
@@ -529,7 +564,32 @@ export async function authorizeCursorExecution(input: {
       preparationId: contract.preparationId,
     });

-    const { readRequalificationProof } = await import("./mandate-applicability");
+    const { qualificationInspectionRef, readRequalificationProof } = await import(
+      "./mandate-applicability"
+    );
+    const currentRef = qualificationInspectionRef({
+      contractId: contract.id,
+      version: contract.version,
+      fingerprint: contract.fingerprint,
+      readinessJson: contract.readinessJson,
+    });
+    if (planForLock.qualificationRef && planForLock.qualificationRef !== currentRef) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "La qualification a changé depuis la préparation — nouvel examen requis",
+        { exposeMessage: true },
+      );
+    }
+    if (
+      input.inspectedQualificationRef &&
+      input.inspectedQualificationRef !== (planForLock.qualificationRef ?? currentRef)
+    ) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "Qualification inspectée différente de la qualification préparée",
+        { exposeMessage: true },
+      );
+    }
     let qualification: ReturnType<typeof readRequalificationProof> = null;
     try {
       qualification = readRequalificationProof(JSON.parse(contract.readinessJson || "null"));
@@ -540,6 +600,7 @@ export async function authorizeCursorExecution(input: {
       fingerprint: row.fingerprint,
       kind: "CURSOR_EXECUTION_MANDATE",
       attemptId: row.id,
+      qualificationRef: planForLock.qualificationRef ?? currentRef,
       ...(qualification?.qualificationRevision != null
         ? { qualificationRevision: qualification.qualificationRevision }
         : {}),
@@ -699,6 +760,20 @@ export async function dispatchCursorExecution(input: {
   if (!cited.ok) {
     throw new StudioError("REQUIRES_REQUALIFICATION", cited.reason, { exposeMessage: true });
   }
+  const { qualificationInspectionRef } = await import("./mandate-applicability");
+  const preparedRef = qualificationInspectionRef({
+    contractId: contract.id,
+    version: contract.version,
+    fingerprint: contract.fingerprint,
+    readinessJson: contract.readinessJson,
+  });
+  if (plan.qualificationRef && plan.qualificationRef !== preparedRef) {
+    throw new StudioError(
+      "REQUIRES_REQUALIFICATION",
+      "La qualification a changé depuis la préparation — aucun envoi",
+      { exposeMessage: true },
+    );
+  }

   const fromStatus = row.status as "AUTHORIZED" | "AMBIGUOUS";
   if (fromStatus === "AMBIGUOUS") {
@@ -772,6 +847,19 @@ export async function dispatchCursorExecution(input: {
     if (!again.ok) {
       throw new StudioError("REQUIRES_REQUALIFICATION", again.reason, { exposeMessage: true });
     }
+    const freshRef = qualificationInspectionRef({
+      contractId: freshContract.id,
+      version: freshContract.version,
+      fingerprint: freshContract.fingerprint,
+      readinessJson: freshContract.readinessJson,
+    });
+    if (plan.qualificationRef && plan.qualificationRef !== freshRef) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        "La qualification a changé après le claim — aucun envoi",
+        { exposeMessage: true },
+      );
+    }
   } catch (mandateErr) {
     const failLive: CursorLiveProjection = {
       terminalStatus: "error",


diff --git a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
index 5bbf5bf6..53d8e37a 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/mandate-applicability.ts
@@ -5,11 +5,43 @@
  * are no longer exact/current.
  */

+import { createHash } from "node:crypto";
 import { and, desc, eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { documentRevisions, documents } from "@/db/schema";
 import { StudioError } from "@/lib/http-errors";

+/** Stable reference of the qualification the Pilot can inspect. A revision number alone is not enough. */
+export function qualificationInspectionRef(input: {
+  contractId: string;
+  version: number;
+  fingerprint: string;
+  readinessJson?: string | null;
+  readiness?: unknown;
+}): string {
+  let readiness: unknown = input.readiness;
+  if (readiness === undefined && input.readinessJson) {
+    try {
+      readiness = JSON.parse(input.readinessJson);
+    } catch {
+      readiness = null;
+    }
+  }
+  const proof = readRequalificationProof(readiness);
+  return createHash("sha256")
+    .update(
+      JSON.stringify({
+        contractId: input.contractId,
+        version: input.version,
+        fingerprint: input.fingerprint,
+        workId: proof?.workId ?? null,
+        originRevision: proof?.originRevision ?? null,
+        qualificationRevision: proof?.qualificationRevision ?? null,
+      }),
+    )
+    .digest("hex");
+}
+
 export function readRequalificationProof(readiness: unknown): {
   fingerprint?: string;
   originRevision?: number;


diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 9cd126d3..5da0b846 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -74,6 +74,8 @@ export type CursorExecutionPlan = {
   modelId?: string;
   gitScope?: TechnicalContractBody["gitScope"];
   mcpRequired: string[];
+  /** Qualification inspected at prepare. Authorize must still match this reference. */
+  qualificationRef?: string;
 };

 /**


diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index a02a3478..130d016c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -46,6 +46,8 @@ type ContractRow = {
   version: number;
   fingerprint: string;
   status: string;
+  interventionId?: string | null;
+  qualificationRef?: string;
   body: {
     title: string;
     engagements: ContractViewerModel["engagements"];
@@ -61,6 +63,8 @@ export function CursorRealizationSurface(props: {
   projectName?: string | null;
   /** Figma: execution vs résultats — same shell, distinct responsibility. */
   mode?: "execution" | "results";
+  /** Exact contract opened from Travail. Absent means no silent latest-contract selection. */
+  focusContractId?: string | null;
   /** Figma 12.09 — structured retirable dossier ref (not free-text draft alone). */
   onDiscussWithNora?: (attachment: {
     attemptId: string;
@@ -84,6 +88,9 @@ export function CursorRealizationSurface(props: {
 }) {
   const mode = props.mode ?? "execution";
   const [contracts, setContracts] = useState<ContractRow[]>([]);
+  const [interventions, setInterventions] = useState<
+    Array<{ id: string; title: string; status: string }>
+  >([]);
   const [attempts, setAttempts] = useState<AttemptRow[]>([]);
   const [selectedContract, setSelectedContract] = useState<ContractRow | null>(null);
   const [instructionExpanded, setInstructionExpanded] = useState(false);
@@ -110,14 +117,21 @@ export function CursorRealizationSurface(props: {
   const resumedAuthorizedRef = useRef<Set<string>>(new Set());

   const reload = useCallback(async () => {
-    const [cRes, aRes] = await Promise.all([
+    const [cRes, aRes, iRes] = await Promise.all([
       fetch(`/api/projects/${props.projectId}/realization/contracts`),
       fetch(`/api/projects/${props.projectId}/realization/attempts`).catch(() => null),
+      fetch(`/api/projects/${props.projectId}/realization/interventions`).catch(() => null),
     ]);
     if (cRes.ok) {
       const j = (await cRes.json()) as { contracts?: ContractRow[] };
       setContracts(j.contracts ?? []);
     }
+    if (iRes && iRes.ok) {
+      const j = (await iRes.json()) as {
+        interventions?: Array<{ id: string; title: string; status: string }>;
+      };
+      setInterventions(j.interventions ?? []);
+    }
     if (aRes && aRes.ok) {
       const j = (await aRes.json()) as { attempts?: AttemptRow[] };
       setAttempts(j.attempts ?? []);
@@ -128,6 +142,21 @@ export function CursorRealizationSurface(props: {
     void reload();
   }, [reload]);

+  useEffect(() => {
+    if (!props.focusContractId) return;
+    const hit = contracts.find((c) => c.id === props.focusContractId);
+    if (!hit) return;
+    setSelectedContract(hit);
+    setSelectedAttempt(null);
+  }, [props.focusContractId, contracts]);
+
+  useEffect(() => {
+    setSelectedContract((current) => {
+      if (!current) return current;
+      return contracts.find((contract) => contract.id === current.id) ?? current;
+    });
+  }, [contracts]);
+
   // Deep-link ?attempt= — results opens bilan; execution selects the attempt row.
   const deepLinkedAttemptRef = useRef<string | null>(null);
   useEffect(() => {
@@ -262,10 +291,11 @@ export function CursorRealizationSurface(props: {
       const res = await fetch(`/api/projects/${props.projectId}/realization/attempts/prepare`, {
         method: "POST",
         headers: { "Content-Type": "application/json" },
-        body: JSON.stringify({
+          body: JSON.stringify({
           contractId: contract.id,
           correlationKey,
           workspaceKey: "default",
+          inspectedQualificationRef: contract.qualificationRef,
         }),
       });
       const j = (await res.json().catch(() => ({}))) as {
@@ -300,6 +330,7 @@ export function CursorRealizationSurface(props: {
           body: JSON.stringify({
             statement: "Je mandate l'exécution Cursor du contrat inspecté",
             inspectedFingerprint: selectedContract.fingerprint,
+            inspectedQualificationRef: selectedContract.qualificationRef,
             confirmed: true,
           }),
           keepalive: true,
@@ -316,9 +347,7 @@ export function CursorRealizationSurface(props: {
         setConfirmOpen(false);
         return;
       }
-      const dispStatus = aj.dispatch?.status ?? aj.status;
-      if (aj.dispatch?.error || dispStatus === "AUTHORIZED" || dispStatus === "FAILED") {
-        // Fallback: explicit /dispatch if same-request dispatch did not advance.
+      if (!aj.dispatch && aj.status === "AUTHORIZED") {
         const disp = await fetch(
           `/api/projects/${props.projectId}/realization/attempts/${pendingAttemptId}/dispatch`,
           { method: "POST", keepalive: true },
@@ -329,12 +358,7 @@ export function CursorRealizationSurface(props: {
           status?: string;
         };
         if (!disp.ok) {
-          setStatus(
-            dj.message ??
-              dj.error ??
-              aj.dispatch?.message ??
-              "Dispatch refusé après autorisation D6",
-          );
+          setStatus(dj.message ?? dj.error ?? "Dispatch refusé après autorisation D6");
         } else {
           setStatus(
             `Dispatch accepté (${dj.status ?? "ok"}) — observations LIVE/SCRIPTED à réconcilier`,
@@ -342,7 +366,7 @@ export function CursorRealizationSurface(props: {
         }
       } else {
         setStatus(
-          `Dispatch accepté (${dispStatus ?? "ok"}) — observations LIVE/SCRIPTED à réconcilier`,
+          `Dispatch accepté (${aj.dispatch?.status ?? aj.status ?? "ok"}) — observations LIVE/SCRIPTED à réconcilier`,
         );
       }
       setConfirmOpen(false);
@@ -369,6 +393,7 @@ export function CursorRealizationSurface(props: {
           body: JSON.stringify({
             statement: "Refus explicite D6 — pas d'exécution Cursor du contrat inspecté",
             inspectedFingerprint: selectedContract.fingerprint,
+            inspectedQualificationRef: selectedContract.qualificationRef,
             confirmed: false,
           }),
         },
@@ -585,8 +610,32 @@ export function CursorRealizationSurface(props: {
         instructionText: selectedContract.body.instructionText,
         risks: selectedContract.body.risks,
         exclusions: selectedContract.body.exclusions,
+        status: selectedContract.status,
       }
     : null;
+  const currentVersionByKey = new Map<string, number>();
+  for (const contract of contracts) {
+    currentVersionByKey.set(
+      contract.contractKey,
+      Math.max(currentVersionByKey.get(contract.contractKey) ?? 0, contract.version),
+    );
+  }
+  const selectedIsHistorical = selectedContract
+    ? selectedContract.version < (currentVersionByKey.get(selectedContract.contractKey) ?? selectedContract.version)
+    : false;
+  const selectedExecutable =
+    !!selectedContract && selectedContract.status === "READY" && !selectedIsHistorical;
+  const interventionCount = new Set(
+    contracts.map((contract) => contract.interventionId).filter((id): id is string => !!id),
+  ).size;
+  const logicalContractCount = new Set(contracts.map((contract) => contract.contractKey)).size;
+  const bilanCount = attempts.filter((attempt) => attempt.status === "COMPLETED").length;
+  const interventionTitle = new Map(interventions.map((item) => [item.id, item.title]));
+  const contractGroups = new Map<string, ContractRow[]>();
+  for (const contract of contracts) {
+    const key = contract.interventionId || "unattached";
+    contractGroups.set(key, [...(contractGroups.get(key) ?? []), contract]);
+  }

   const showExecutionChrome = mode === "execution";
   const showResultsChrome = mode === "results";
@@ -638,6 +687,7 @@ export function CursorRealizationSurface(props: {
           contractKey={selectedContract.contractKey}
           version={selectedContract.version}
           fingerprint={selectedContract.fingerprint}
+          qualificationRef={selectedContract.qualificationRef}
           title={selectedContract.body.title}
           busy={busy}
           onYes={() => void confirmYes()}
@@ -656,7 +706,7 @@ export function CursorRealizationSurface(props: {
             <div className="fig-exec-list-head">
               <h3>Interventions du projet</h3>
               <span className="fig-exec-count">
-                {attempts.length} intervention{attempts.length === 1 ? "" : "s"}
+                {interventionCount} intervention{interventionCount === 1 ? "" : "s"} · {logicalContractCount} contrat{logicalContractCount === 1 ? "" : "s"} · {contracts.length} version{contracts.length === 1 ? "" : "s"}
               </span>
             </div>
             <div className="fig-exec-filters" role="group" aria-label="Filtres">
@@ -683,7 +733,15 @@ export function CursorRealizationSurface(props: {
               <p className="muted">Aucune intervention Cursor pour ce projet.</p>
             ) : (
               <ul className="fig-exec-cards">
-                {contracts.map((c) => {
+                {[...contractGroups.entries()].map(([interventionId, rows]) => (
+                  <li key={`iv-${interventionId}`}>
+                    <p className="fig-exec-card-kicker" data-testid={`intervention-${interventionId}`}>
+                      {interventionId === "unattached"
+                        ? "Contrats sans intervention identifiée"
+                        : interventionTitle.get(interventionId) || interventionId}
+                    </p>
+                    <ul className="fig-exec-cards">
+                      {rows.map((c) => {
                   const selected = selectedContract?.id === c.id && !selectedAttempt;
                   return (
                     <li key={`c-${c.id}`}>
@@ -710,6 +768,9 @@ export function CursorRealizationSurface(props: {
                     </li>
                   );
                 })}
+                    </ul>
+                  </li>
+                ))}
                 {filteredAttempts.map((a) => {
                   const selected = focusAttempt?.attemptId === a.attemptId && !selectedContract;
                   return (
@@ -762,15 +823,16 @@ export function CursorRealizationSurface(props: {
                   onClose={() => setSelectedContract(null)}
                   onOpenInExecution={() => setSelectedContract(selectedContract)}
                   onRequestExecute={
-                    selectedContract.status === "READY"
+                    selectedExecutable
                       ? () => void prepareFromContract(selectedContract)
                       : undefined
                   }
-                  executeDisabled={busy || selectedContract.status !== "READY"}
+                  executeDisabled={busy || !selectedExecutable}
                 />
                 <div className="fig-exec-filters" style={{ marginTop: 12 }}>
-                  {selectedContract.status === "DRAFT" ||
-                  selectedContract.status === "NEEDS_REVISION" ? (
+                  {!selectedIsHistorical &&
+                  (selectedContract.status === "DRAFT" ||
+                    selectedContract.status === "NEEDS_REVISION") ? (
                     <button
                       type="button"
                       className="btn secondary"
@@ -781,7 +843,12 @@ export function CursorRealizationSurface(props: {
                       Qualifier READY (serveur)
                     </button>
                   ) : null}
-                  {selectedContract.status === "READY" ? (
+                  {selectedIsHistorical ? (
+                    <p className="fig-travail-viewer-meta" data-testid="contract-historical">
+                      Version historique en lecture seule. Aucune exécution.
+                    </p>
+                  ) : null}
+                  {selectedExecutable ? (
                     <button
                       type="button"
                       className="btn"
@@ -1002,7 +1069,7 @@ export function CursorRealizationSurface(props: {
             <div className="fig-results-bilans-head">
               <h3>Bilans disponibles</h3>
               <span className="fig-results-bilans-count" data-testid="bilans-count">
-                {attempts.length} bilan{attempts.length === 1 ? "" : "s"}
+                {bilanCount} bilan{bilanCount === 1 ? "" : "s"}
               </span>
             </div>
             <p className="fig-travail-viewer-meta">


diff --git a/projects/sfia-studio-next/web/src/components/figma/D6ConfirmLaunch.tsx b/projects/sfia-studio-next/web/src/components/figma/D6ConfirmLaunch.tsx
index 35089c5f..f4ef95d8 100644
--- a/projects/sfia-studio-next/web/src/components/figma/D6ConfirmLaunch.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/D6ConfirmLaunch.tsx
@@ -9,6 +9,7 @@ export function D6ConfirmLaunch(props: {
   contractKey: string;
   version: number;
   fingerprint: string;
+  qualificationRef?: string;
   title?: string;
   busy?: boolean;
   onYes: () => void;
@@ -39,6 +40,11 @@ export function D6ConfirmLaunch(props: {
         <p className="fig-travail-viewer-meta" data-testid="d6-confirm-fingerprint">
           Empreinte inspectée : {props.fingerprint.slice(0, 16)}…
         </p>
+        {props.qualificationRef ? (
+          <p className="fig-travail-viewer-meta" data-testid="d6-confirm-qualification">
+            Qualification inspectée : {props.qualificationRef.slice(0, 16)}…
+          </p>
+        ) : null}
         <p className="fig-travail-viewer-meta">
           Oui = HumanDecision D6 (mandat). Non = refus explicite, aucun dispatch.
           {props.onCancel ? " Annuler = fermer sans acte." : ""}


diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index f893f0a8..4c63ef8c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -16,6 +16,8 @@ export type ContractViewerModel = {
   title: string;
   /** DRAFT | READY | … — D6 only when READY */
   status?: string;
+  /** Server reference of the qualification shown with this version. */
+  qualificationRef?: string;
   engagements: {
     willDo: string;
     willNotDo: string;


diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 3905a245..fb3ba0fa 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -340,6 +340,10 @@ export default function ProjectPage() {
   const [viewerEnlarged, setViewerEnlarged] = useState(false);
   /** D09/H02 — technical contract in Travail 50/50; D6 Oui/Non depuis Travail lorsque READY. */
   const [contractViewer, setContractViewer] = useState<ContractViewerModel | null>(null);
+  const [executionContractId, setExecutionContractId] = useState<string | null>(null);
+  useEffect(() => {
+    setExecutionContractId(null);
+  }, [params.projectId]);
   const [contractInstructionExpanded, setContractInstructionExpanded] = useState(false);
   const [readyContracts, setReadyContracts] = useState<
     Array<{ id: string; contractKey: string; version: number; title: string; status: string }>
@@ -1052,6 +1056,7 @@ export default function ProjectPage() {
           version: number;
           fingerprint: string;
           status: string;
+          qualificationRef?: string;
           body: ContractViewerModel["engagements"] extends infer _E
             ? {
                 title: string;
@@ -1089,6 +1094,7 @@ export default function ProjectPage() {
         version: row.version,
         fingerprint: row.fingerprint,
         status: row.status,
+        qualificationRef: row.qualificationRef,
         title: row.body.title,
         engagements: row.body.engagements,
         volets: row.body.volets,
@@ -1116,6 +1122,7 @@ export default function ProjectPage() {
             contractId: contractViewer.contractId,
             correlationKey,
             workspaceKey: "default",
+            inspectedQualificationRef: contractViewer.qualificationRef,
           }),
         },
       );
@@ -1146,6 +1153,7 @@ export default function ProjectPage() {
           body: JSON.stringify({
             statement: "Je mandate l'exécution Cursor du contrat inspecté (Travail)",
             inspectedFingerprint: contractViewer.fingerprint,
+            inspectedQualificationRef: contractViewer.qualificationRef,
             confirmed: true,
           }),
         },
@@ -1154,21 +1162,17 @@ export default function ProjectPage() {
         error?: string;
         message?: string;
         decisionId?: string;
+        dispatch?: { status?: string; message?: string; error?: string };
       };
       if (!auth.ok) {
         setStatus(aj.message ?? aj.error ?? "Autorisation refusée");
         setTravailD6AttemptId(null);
         return;
       }
-      const disp = await fetch(
-        `/api/projects/${params.projectId}/realization/attempts/${travailD6AttemptId}/dispatch`,
-        { method: "POST" },
-      );
-      const dj = (await disp.json().catch(() => ({}))) as { error?: string; message?: string };
       setStatus(
-        disp.ok
-          ? `D6 Oui (Travail) — décision ${aj.decisionId ?? "—"} — dispatch accepté`
-          : dj.message ?? dj.error ?? "Dispatch refusé",
+        aj.dispatch?.status
+          ? `D6 Oui (Travail) — décision ${aj.decisionId ?? "—"} — ${aj.dispatch.status}`
+          : `D6 Oui (Travail) — décision ${aj.decisionId ?? "—"}`,
       );
       setTravailD6AttemptId(null);
       selectSurface("execution");
@@ -1192,6 +1196,7 @@ export default function ProjectPage() {
           body: JSON.stringify({
             statement: "Refus explicite D6 depuis Travail — pas d'exécution Cursor",
             inspectedFingerprint: contractViewer.fingerprint,
+            inspectedQualificationRef: contractViewer.qualificationRef,
             confirmed: false,
           }),
         },
@@ -3755,7 +3760,7 @@ export default function ProjectPage() {
                   setTravailD6AttemptId(null);
                 }}
                 onOpenInExecution={() => {
-                  setContractViewer(null);
+                  setExecutionContractId(contractViewer.contractId);
                   selectSurface("execution");
                 }}
                 onRequestExecute={
@@ -4087,6 +4092,7 @@ export default function ProjectPage() {
             contractKey={contractViewer.contractKey}
             version={contractViewer.version}
             fingerprint={contractViewer.fingerprint}
+            qualificationRef={contractViewer.qualificationRef}
             title={contractViewer.title}
             busy={travailD6Busy}
             onYes={() => void confirmTravailD6Yes()}
@@ -4271,6 +4277,7 @@ export default function ProjectPage() {
             projectId={params.projectId}
             projectName={projectName}
             mode="execution"
+            focusContractId={executionContractId}
             onDiscussWithNora={(att) => {
               setDossierAttachment(att);
               // Keep composer free for the Pilote's next ask — dossier is a chip (12.09).


diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/prepare/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/prepare/route.ts
index 7965b7eb..58c36f3b 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/prepare/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/prepare/route.ts
@@ -15,9 +15,13 @@ export async function POST(req: Request, ctx: { params: Promise<{ projectId: str
       /** Legacy — rejected when absolute / escaping. */
       workspaceCwd?: string;
       mcpRequired?: string[];
+      inspectedQualificationRef?: string;
     };
-    if (!body.contractId || !body.correlationKey) {
-      return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
+    if (!body.contractId || !body.correlationKey || !body.inspectedQualificationRef) {
+      return NextResponse.json(
+        { error: "INVALID_REQUEST", message: "Référence de qualification inspectée requise" },
+        { status: 400 },
+      );
     }
     const result = await prepareCursorExecution({
       pilotId: session.pilotId,
@@ -27,6 +31,7 @@ export async function POST(req: Request, ctx: { params: Promise<{ projectId: str
       workspaceKey: body.workspaceKey ?? "default",
       workspaceCwd: body.workspaceCwd,
       mcpRequired: body.mcpRequired,
+      inspectedQualificationRef: body.inspectedQualificationRef,
     });
     return NextResponse.json(result);
   } catch (e) {


diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/authorize/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/authorize/route.ts
index 756c8c71..616a03a2 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/authorize/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/authorize/route.ts
@@ -16,11 +16,15 @@ export async function POST(
     const body = (await req.json()) as {
       statement?: string;
       inspectedFingerprint?: string;
+      inspectedQualificationRef?: string;
       /** Explicit Oui/Non — must be boolean. Absent/null/invalid = no HumanDecision. */
       confirmed?: unknown;
     };
-    if (!body.statement || !body.inspectedFingerprint) {
-      return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
+    if (!body.statement || !body.inspectedFingerprint || !body.inspectedQualificationRef) {
+      return NextResponse.json(
+        { error: "INVALID_REQUEST", message: "Référence de qualification inspectée requise" },
+        { status: 400 },
+      );
     }
     // C10 / T-02 — confirmed must be an explicit boolean.
     // Absent, null, or non-boolean → reject without HumanDecision / mutation.
@@ -40,6 +44,7 @@ export async function POST(
       attemptId,
       statement: body.statement,
       inspectedFingerprint: body.inspectedFingerprint,
+      inspectedQualificationRef: body.inspectedQualificationRef,
       confirmed: body.confirmed,
     });
     // C24 — D6 Oui must not leave AUTHORIZED orphaned when the browser navigates


diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
index fab6acbd..085b40d1 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
@@ -1,4 +1,5 @@
 import { NextResponse } from "next/server";
+import { qualificationInspectionRef } from "@/domains/execution/mandate-applicability";
 import {
   createTechnicalContract,
   listTechnicalContracts,
@@ -19,7 +20,17 @@ export async function GET(req: Request, ctx: { params: Promise<{ projectId: stri
       projectId,
       contractKey,
     });
-    return NextResponse.json({ contracts: items });
+    return NextResponse.json({
+      contracts: items.map((item) => ({
+        ...item,
+        qualificationRef: qualificationInspectionRef({
+          contractId: item.id,
+          version: item.version,
+          fingerprint: item.fingerprint,
+          readiness: item.readiness,
+        }),
+      })),
+    });
   } catch (e) {
     const mapped = studioErrorResponse(e);
     return NextResponse.json(mapped.body, { status: mapped.status });


diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
index 8138a27b..a174c870 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
@@ -20,6 +20,7 @@ import {
   prepareCursorExecution,
 } from "@/domains/execution/cursor-attempt-service";
 import { getScriptedRun } from "@/domains/execution/cursor-sdk-adapter";
+import { qualificationInspectionRef } from "@/domains/execution/mandate-applicability";
 import { continuityTestHooks } from "@/domains/execution/realization-continuity";
 import {
   createTechnicalContract,
@@ -480,4 +481,89 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
     )[0]!;
     expect(historical.status).toBe("FAILED");
   });
+
+  it("refuses authorization when the qualification changed after inspection, without recording Oui", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const contract = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Qualifier la page locale"),
+      markReady: true,
+      sourcesSufficient: true,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const inspected = {
+      ready: true,
+      documentComplete: true,
+      sourcesSufficient: true,
+      unknownRestrictions: [],
+      blockedReasons: [],
+      cognitiveFiliation: {
+        originRevision: seeded.cognitiveRevision,
+        qualificationRevision: seeded.cognitiveRevision,
+        fingerprint: contract.fingerprint,
+        workId: seeded.cognitiveWorkId,
+      },
+    };
+    await db
+      .update(technicalContracts)
+      .set({ readinessJson: JSON.stringify(inspected) })
+      .where(eq(technicalContracts.id, contract.contractId));
+    const inspectedRef = qualificationInspectionRef({
+      contractId: contract.contractId,
+      version: contract.version,
+      fingerprint: contract.fingerprint,
+      readiness: inspected,
+    });
+    await expect(
+      prepareCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: contract.contractId,
+        correlationKey: newId("corr"),
+        workspaceKey: "default",
+        inspectedQualificationRef: "qualification-differente",
+      }),
+    ).rejects.toThrow(/Qualification inspectée/);
+    const prepared = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.contractId,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+      inspectedQualificationRef: inspectedRef,
+    });
+    await db
+      .update(technicalContracts)
+      .set({
+        readinessJson: JSON.stringify({
+          ...inspected,
+          cognitiveFiliation: {
+            ...inspected.cognitiveFiliation,
+            qualificationRevision: seeded.cognitiveRevision + 2,
+          },
+        }),
+      })
+      .where(eq(technicalContracts.id, contract.contractId));
+    await expect(
+      authorizeCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+        statement: "Oui sur une qualification qui n'est plus celle inspectée",
+        inspectedFingerprint: contract.fingerprint,
+        inspectedQualificationRef: inspectedRef,
+        confirmed: true,
+      }),
+    ).rejects.toThrow(/qualification a changé/);
+    const row = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, prepared.attemptId))
+    )[0]!;
+    expect(row.status).toBe("PREPARED");
+    expect(row.decisionId).toBeNull();
+    expect(getScriptedRun(prepared.attemptId)).toBeNull();
+  });
 });


diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index defb81ab..538661e7 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Pré-analyse des écarts : cognition transverse de Nora et réalisation Cursor

+> **Cycle 3 — 29 novembre 2026.** La préparation enregistre `qualificationRef`, empreinte de la qualification inspectée, dans le plan existant. L'autorisation compare cette référence à la qualification relue. Si elle a changé, aucun Oui n'est enregistré. Le claim et le recontrôle avant fournisseur font la même comparaison. Le navigateur transmet la référence affichée ; le serveur ne la prend pas pour une autorité.
+
 > **Régularisation finale du 29 novembre 2026.** READY relit la révision cognitive sous le verrou d'écriture. Après claim, la qualification comparée au mandat est celle relue, pas le snapshot d'avant la réservation. Un refus avant appel n'est pas une exécution.

 > **Consolidation du 29 novembre 2026.** READY refuse « Non établi », l'absence de critères et un besoin Git inconnu déclaré déterminant. Après claim, le mandat est relu avec la qualification courante avant tout appel fournisseur. La projection énumère les champs persistés, y compris Git lorsqu'il est renseigné.


diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 091ac5c7..3365b2bd 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-11-29-ML5-CONTRACT-INSPECTION-UX-DEV
+
+- **date_local**: 2026-11-29 (Europe/Paris)
+- **lane**: DEV only — cycle 3, inspection du contrat et navigation
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `0c3f144dee3bfb91bd556aee34275f2743e5c10f`
+- **commit**: `feat(next): integrate governed realization contract experience` — SHA exact consigné dans le Review Pack après publication
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration.
+- **runtime**: DEV `127.0.0.1:3100`, build `EPAvkLkLw77H9RdhzhQ0k`, processus servi au moment de la qualification navigateur. Cursor SCRIPTED par surcharge de processus. Racine de qualification `/tmp/sfia-next-contract-qualification-ws`. `.env.local` non modifié. RECETTE inchangée.
+- **scope**: la préparation mémorise la référence de qualification inspectée ; l'autorisation et le claim la relisent ; un changement de qualification sans nouvelle empreinte refuse l'acte et n'enregistre pas Oui ; Travail ouvre la version demandée dans Exécution ; une version historique n'a pas d'exécution ; les compteurs et l'arborescence portent sur les interventions, contrats et versions
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée
+
 ## delivery_id: DELIV-2026-11-29-ML5-CONTRACT-AUTHORITY-REQUALIFICATION-DEV

 - **date_local**: 2026-11-29 (Europe/Paris)


diff --git a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md
new file mode 100644
index 00000000..2285be72
--- /dev/null
+++ b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/contrat-visuel.md
@@ -0,0 +1,39 @@
+# Contrat visuel — page 12, cycle 3
+
+Date : 29 novembre 2026. Source Figma `itgvCulInEnFY6DvgIegvP`, page `1209:2`. Lecture seule. Aucune modification Figma.
+
+Verdict préalable : FIGMA CONTRACT READY — READY FOR DELIVERY.
+
+Les 16 frames mesurent 1680 × 970. Les données Horizon sont des illustrations, pas des états persistés.
+
+## Frames principales
+
+| Frame | Nœud | Rôle produit |
+|---|---|---|
+| 12.01 | 1210:233 | Nora prépare. Conversation à gauche, aucun contrat tant que la préparation n'est pas demandée. |
+| 12.02 | 1211:117 | Inspection 50/50. Quatre engagements visibles. Six volets fermés. Instruction repliée. Exécuter seulement si la version courante est applicable. |
+| 12.03 | 1211:676 | Sas Oui/Non sur le contrat de fond. L'empreinte et la qualification inspectées restent celles ouvertes. |
+| 12.04 | 1211:277 | Liste des interventions, contrats et versions. Compteurs sur les objets réels. |
+| 12.05 | 1211:424 | Instruction et autorité du contrat sélectionné. |
+| 12.14 | 1250:815 | Instruction intégrale défilante, texte exact, pas de troncature. |
+| 12.15 | 1517:1173 | Version historique en lecture seule. Aucun Exécuter. |
+| 12.16 | 1517:1255 | Brouillon inspectable. Blocage affiché. Non exécutable. |
+
+## Frames reportées
+
+12.06 à 12.13 couvrent la supervision, la réconciliation et les résultats. Le cycle raccorde les compteurs, l'absence de dossier et la navigation. Il ne reconstruit pas la supervision LIVE ni la qualification D8.
+
+## Captures natives
+
+Empreintes SHA-256 des PNG 1680 × 970, dossier `construction/evidence/realization-contract-ux/figma/`.
+
+- 12.01 `f966cfae7ec7847a964e6a83665cfea538e4ddb93fcdc27358bd921dbb08d64b`
+- 12.02 `e83c7e1efcf554380ba51797e3ee3a9fd8eae56dc31d1afc42ec769e757dadae`
+- 12.03 `a2d0800ba515a7e2eb3cddaf89f1fae3edab3b2a15f3b1bb58553a13953c3fdb`
+- 12.04 `2f10847490ee7df32569c7c5da765140801c44ef1d8b12f5a7ea096233d29c13`
+- 12.05 `c19c4a7a8edb92ca9bbc58736a22e79eb83da1e3e37483a83cf1baac94880dc9`
+- 12.14 `5d07a63c512901677404c30b228e7d7eec5d4118f390ba6f6778996c1ea9d2b4`
+- 12.15 `09a0c6be89380e23c54fe7de11c8f6f59fddea4ec43f1b7ae5767f0d7ec99a2a`
+- 12.16 `66f69214be9fb76137bc6058d7682ac0429560f8287c721a4a60b95ed5030e37`
+
+Les frames 12.06 à 12.13 restent dans l'inventaire Figma. Leurs captures de comparaison appartiennent aux lots de supervision et de résultats.


diff --git a/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
new file mode 100644
index 00000000..203f2a66
--- /dev/null
+++ b/projects/sfia-studio-next/construction/evidence/realization-contract-ux/comparaison-runtime.md
@@ -0,0 +1,20 @@
+# Comparaison runtime — cycle 3
+
+Build servi : `EPAvkLkLw77H9RdhzhQ0k`. Viewport demandé : 1680 × 970. Projet fictif `proj_94c48d63-7490-43a1-aa5d-0b516820eda5`.
+
+## Captures
+
+| État | Frame | Capture | SHA-256 |
+|---|---|---|---|
+| Version historique, lecture seule | 12.15 `1517:1173` | `runtime/12.15-historical.png` | `dac2b7a4382ceefa7ce9faf4ab44b99ea33330cb431de4c10a07ce2eea72127a` |
+| Sas Oui/Non | 12.03 `1211:676` | `runtime/12.03-d6.png` | `431a7de19832946fcada58a1e583aeab96b0930b7f0e0c624423f505078f7377` |
+
+## Ce qui correspond
+
+La surface Exécution montre deux interventions, trois contrats et quatre versions. Le contrat V1 historique affiche les quatre engagements, les six volets fermés et l'absence d'exécution. Le sas affiche le contrat V2, l'empreinte `589a04ec3f0c0b1f` et la qualification `9e77f24d7808f85d`, avec Annuler, Non et Oui.
+
+## Limite F2
+
+Les frames Figma sont des compositions de page. Le runtime conserve le shell Studio existant et les données réelles du projet. Les rectangles stables de la visionneuse n'ont pas été réduits à un écart mesuré inférieur ou égal à 2 CSS px sur l'ensemble de la frame. Cette comparaison ne vaut pas une conformité F2 globale des 16 états.
+
+Les états 12.06 à 12.13 restent hors construction de ce cycle.
