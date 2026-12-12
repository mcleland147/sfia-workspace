# Review Pack FULL — finalisation N05–N06, consultation et restitutions

- Date : 2026-12-12 20:14 Europe/Paris
- Cycle : 8 — Delivery / implémentation
- Profil : Critical
- Branche : fix/next-governed-realization
- HEAD avant : 33b9f55cc8ec3b5903b4c696d3c2aa970d630c8d
- SHA technique initial : d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f
- SHA technique final et HEAD distant : ea1e7eb96202a1ef7c7b80a20d58d11f7a481a3e
- Arbre web final : e4c0a85a1931e7bd9fe2b245eb1ee3bb58eab185
- Base main : c2fd6f0551ae396d07a6e1d108a7b906b1702a43
- Commit : fix(next): harmonize text consultation and required restitutions
- Push : 33b9f55c..ea1e7eb9 vers origin/fix/next-governed-realization, fast-forward vérifié
- Version : 0.0.0-dev. NO RELEASE.
- Produit : SFIA Studio Next uniquement. N07 non construit. Rapport unifié non repris.

## Git Truth

Workspace `/Users/morris/Projects/sfia-wt-next-governed-realization`. Fast-forward documentaire d7ee47c5 vers 33b9f55c : cinq fichiers documentaires, arbre web inchangé `498edf90919d6144ff8eb0fa4159a5bbae50c6d2`. Aucun reset, rebase ni stash. Après le lot, working tree propre hormis `.tmp-sfia-review/`.

DEV : 127.0.0.1:3100, PID 64071, inchangé, `next dev` sur ce worktree. Le build de production local a réussi, BUILD_ID `TrhClwhsnhDdBkYDwafbK`. Ce BUILD_ID n'est pas le runtime servi : le processus 64071 n'a pas été redémarré. RECETTE : 127.0.0.1:3200, PID 87118, SHA `d7ee47c5`, BUILD `ZXv-czGJ0corKYJr7uemN`, worktree de recette toujours à d7ee47c5. Aucune donnée RECETTE touchée. Les tests PostgreSQL passent par la réécriture vitest vers `sfia_next_e2e`.

## Ensemble A

Politique commune, fichier créé `text-read-window.ts` : défaut et maximum 64 000 caractères, demande plus petite respectée, budget restant et métadonnées JSON bornés avant le retour (`fitTextPayload`). Une page n'est `COMPLETE` que si elle part de 0 et finit le texte. La dernière page d'une lecture longue reste `PARTIAL`.

D4 documents et Git fichiers : constantes et fonctions qualifiées inchangées (64 000, demande inférieure). La synthèse de sujet passe de 12 000 à cette fenêtre, bornée par le budget, avec `summaryMaxChars`. Les contrats passent de 8 000/12 000 à 64 000, avec `maxChars`, et débitent le budget partagé. Les lecteurs D8 (rapport SDK, handoff, production, workspace, contrat de tentative, qualification) paginent. `byteLength` du rapport SDK est le nombre d'octets UTF-8 du texte entier. `charLength` est le nombre de caractères. Une suite avec `expectedSha256` divergent est refusée sans contenu.

Budgets 300 000 / 50 / 100, modèles, efforts et TEST_BOUNDARY : non modifiés. Pas de nouveau moteur.

## Ensemble B

`materializeStableRestitution` écrit une fois, sur les nouvelles versions produites par le pont Nora, trois textes courts : rapport SDK obligatoire, Review Handoff obligatoire, productions Git selon `businessMutation`. Pas de format v1, pas de manifeste. Un corps v1 historique n'est pas réécrit. `restitutionBlockedReasons` n'exige plus un format figé. Le message d'inspection dit « non enregistré », sans ordonner une révision. `gitProductionsExpectation` suit `businessMutation` quand il est posé, donc un commit de handoff n'est pas une production métier. Les contrats sans ce drapeau gardent la lecture historique par opérations.

## Ensemble C

24-R3 : après persistance, le message assistant reçoit un fait applicatif (version, identifiant, empreinte, statut). Nora n'est pas invitée à annoncer l'enregistrement avant qu'il existe. Rejeu conversationnel NOT RUN.

UX-01 : `.fig-travail-composer-input` a `overflow-x: clip`, `overflow-y: auto`, `overflow-wrap: anywhere`. Le défilement vertical reste. La barre horizontale ne peut plus couvrir le placeholder. Page `/login` DEV observée, HTTP servi. Compositeur authentifié NOT RUN.

UX-02 : la consigne de préparation demande des titres, paragraphes et listes quand l'instruction est développée, sans plan fixe. Le rendu Markdown existant est conservé. Le texte canonique n'est pas réécrit.

S1-OBS-01 : un nouveau contrat d'analyse a le handoff `expected` et les productions `not_planned`. Le dossier sans handoff reçu est `partial`, le rapport SDK reste utilisable. S1-OBS-02 : absence de format v1 non bloquante.

S4-OBS-01 : l'en-tête de suivi prime sur le titre d'inspection « transmission non établie » pendant qu'une tentative est suivie. Les états de transmission du suivi, distinguant demande et prise en charge, sont inchangés et couverts par le test existant.

S4-OBS-02/03 : les activités consécutives identiques sont dédupliquées à l'affichage. Le texte fournisseur n'est pas inventé. Pas de nouveau superviseur. Réserve.

## Preuves

- `text-read-window.test.ts` 4 PASS : petite demande, plafond, lecture jusqu'au bout sans perte, budget avant retour, D4/Git nominaux inchangés.
- `git-text-page.test.ts` 7 PASS.
- `contract-read-tools.test.ts` 5 PASS.
- `ml5-restitution-obligations.test.ts` 9 PASS.
- `realization-followup.test.ts` 9 PASS.
- `governed-realization-remediation.test.ts` 19 PASS.
- `ml5-nora-contract-bridge.test.ts` 9 PASS.
- `ml5-integral-transmission.test.ts` 5 PASS.
- `ml5-technical-contract.test.ts` 4 PASS.
- `ml5-contract-readiness.test.ts` 7 PASS.
- `realization-dossier.test.ts` PASS dans le lot groupé.
- `ml5-c1-restitution-destination.pg.test.ts` PASS.
- `contract-continuity-simplification.pg.test.ts` PASS.
- `ml5-c21-autonomous-restitution.pg.test.ts` PASS.
- `ml5-cursor-dispatch.pg.test.ts` PASS.
- `ml5-c4-triple-restitution.pg.test.ts` 24 PASS.
- `next build` : compilé, types valides, exit 0. Avertissements préexistants. BUILD_ID local `TrhClwhsnhDdBkYDwafbK`, non servi.

Fake/Real : DETERMINISTIC PROVEN sur les fonctions et les suites ci-dessus. Nora LIVE, GitHub REAL, Cursor LIVE, compositeur authentifié : NOT RUN. DETERMINISTIC PROVEN n'est pas READY FOR REAL. RECETTE non qualifiée sur ce candidat.

## Réserves

- S4-OBS-02/03 : fraîcheur et libellés natifs du SDK non réécrits.
- 24-R3 : le fait applicatif est dans le message stocké ; aucun tour Nora LIVE rejoué.
- UX-01 : CSS en place, clic réel dans le compositeur non exercé.
- Les contrats historiques sans obligations stables gardent leur attente déduite des opérations.
- Le runtime DEV 64071 recharge le source du worktree ; il ne sert pas le BUILD_ID du `next build`.

## Git Review Index

- Base : origin/main c2fd6f0551ae396d07a6e1d108a7b906b1702a43
- HEAD avant : 33b9f55cc8ec3b5903b4c696d3c2aa970d630c8d
- HEAD après et distant : ea1e7eb96202a1ef7c7b80a20d58d11f7a481a3e
- Arbre web : e4c0a85a1931e7bd9fe2b245eb1ee3bb58eab185
- Fichiers : 29, +633/−149. Deux créations : `text-read-window.ts`, `text-read-window.test.ts`.
- Diff produit : inclus ci-dessous pour `web/src`. Le diff complet du commit est `git diff 33b9f55c..ea1e7eb9`.
- Décisions Morris requises : revue ChatGPT, réception DEV, GO de promotion RECETTE distinct. Pas de N07.
- Niveau : FULL
- Fake/Real : oui
- Preuve : déterministe
- Realism gaps : Nora LIVE, navigateur authentifié, RECETTE
- Réserves : ci-dessus
- Created files full content : yes, dans le diff ajouté
- Modified sections complete : yes pour web/src
- Useful diff included : yes
- Synthesis only : no
- Review pack verdict : complete

## Verdict

DEV CANDIDATE IMPLEMENTED — SOURCE PUBLISHED — READY FOR CHATGPT REVIEW WITH RESERVES

N05 FINALIZATION IN PROGRESS. N06 RECEPTION NOT GRANTED. N07 DEFERRED. NO RELEASE. NOT ADOPTED.

## Diff web/src — 33b9f55c..ea1e7eb9

```diff
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 91acc7ef..d6b2f2d2 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -3912,13 +3912,15 @@ export default function ProjectPage() {
               title: "Instruction intégrale du contrat",
               sub: "Lecture de l'instruction exacte avant autorisation.",
             }
-          : surface === "execution" && executionInspecting
+          : executionFollowHero
+            ? executionFollowHero
+            : surface === "execution" && executionInspecting
             ? {
                 kicker: "ESPACE PROJET  /  CONTRAT D'EXÉCUTION",
                 title: "Contrat d'exécution",
-                sub: "Une version inspectable et son instruction. La transmission intégrale vers Cursor n'est pas encore établie.",
+                sub: "Une version inspectable et son instruction. La transmission vers Cursor n'est pas encore établie.",
               }
-            : executionFollowHero
+            : null
       }
     >
       <PersonalSpaceOpenSignal
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 6ff70fc6..07071843 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -1251,6 +1251,7 @@ export function CursorRealizationSurface(props: {
       onSurfaceHero?.(null);
       return;
     }
+    notifyInspection?.(false);
     const heroTriple = followedAttempt.live.tripleRestitution;
     const heroObservations = followedAttempt.live.observations ?? [];
     const heroContract = contracts.find((item) => item.id === followedAttempt.plan.contractId)?.body ?? null;
@@ -1289,7 +1290,7 @@ export function CursorRealizationSurface(props: {
         ? "Synthèse originale reçue, rattachée à la tentative. Les preuves détaillées restent consultables."
         : projected.description,
     });
-  }, [mode, followedAttempt, followPanel, onSurfaceHero, contracts]);
+  }, [mode, followedAttempt, followPanel, onSurfaceHero, contracts, notifyInspection]);

   if (mode === "execution" && followedAttempt) {
     const contract = contracts.find((item) => item.id === followedAttempt.plan.contractId) ?? null;
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
index 6d6f5374..eee9bc25 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
@@ -556,7 +556,7 @@ export function projectFollowupEvents(input: FollowupSource): FollowupEvent[] {
   if (input.productionsObservedAt) {
     events.push({ at: input.productionsObservedAt, source: "Git", summary: "Productions Git observées." });
   }
-  return events
+  const ordered = events
     .map((event, index) => ({ event, index }))
     .sort((a, b) => {
       const left = a.event.at ? Date.parse(a.event.at) : Number.POSITIVE_INFINITY;
@@ -565,6 +565,13 @@ export function projectFollowupEvents(input: FollowupSource): FollowupEvent[] {
       return a.index - b.index;
     })
     .map((item) => item.event);
+  const distinct: FollowupEvent[] = [];
+  for (const event of ordered) {
+    const previous = distinct[distinct.length - 1];
+    if (previous && previous.summary === event.summary && previous.source === event.source) continue;
+    distinct.push(event);
+  }
+  return distinct;
 }

 export function formatFollowupTime(value: string | null): string {
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index dae482cf..e0762ba1 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -521,6 +521,9 @@
   padding: 6px 0;
   flex: 1 1 auto;
   min-width: 0;
+  overflow-x: clip;
+  overflow-y: auto;
+  overflow-wrap: anywhere;
 }

 .fig-travail-composer-input::placeholder {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
index 3d510de4..7de02725 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
@@ -7,10 +7,11 @@
 import { z } from "zod";
 import { tool } from "@openai/agents";
 import { getTechnicalContract, listTechnicalContracts } from "@/domains/execution/technical-contract";
+import { TEXT_READ_MAX_CHARS, TEXT_READ_NOMINAL_CHARS, pageTextRead } from "./text-read-window";

 export const CONTRACT_INDEX_PAGE = 20;
-export const CONTRACT_READ_BUDGET = 12_000;
-export const CONTRACT_READ_WINDOW = 8_000;
+export const CONTRACT_READ_BUDGET = TEXT_READ_NOMINAL_CHARS;
+export const CONTRACT_READ_WINDOW = TEXT_READ_MAX_CHARS;

 type ContractRow = Awaited<ReturnType<typeof getTechnicalContract>>;

@@ -84,6 +85,7 @@ export function projectContractReading(
   part: "full" | "instruction" | "volets" | "acceptance",
   budget = CONTRACT_READ_BUDGET,
   offset = 0,
+  maxChars?: number | null,
 ) {
   const currentNote = "Lecture demandée. Aucune version n'est écrite.";
   const sections = {
@@ -124,8 +126,29 @@ export function projectContractReading(
       note: "Offset hors du texte de cette version. Aucune suite et aucune autre version n'est lue.",
     };
   }
-  if (serialized.length <= budget && start === 0) {
+  const page = pageTextRead({
+    content: serialized,
+    charOffset: start,
+    maxChars: maxChars ?? CONTRACT_READ_WINDOW,
+    remainingChars: budget,
+  });
+  if (!page.ok) {
     return {
+      coverage: "PAGE" as const,
+      chars: serialized.length,
+      budget,
+      offset: start,
+      nextOffset: null,
+      excerpt: "",
+      note: page.reason === "BUDGET_EXHAUSTED"
+        ? "Budget de lecture insuffisant. Aucune suite n'est renvoyée."
+        : page.reason === "INVALID_SIZE"
+          ? "Taille de lecture invalide. Aucune lecture."
+          : "Offset hors du texte de cette version. Aucune suite et aucune autre version n'est lue.",
+    };
+  }
+  if (page.coverage === "COMPLETE" && start === 0 && maxChars == null) {
+    const full = {
       coverage: "COMPLETE" as const,
       chars: serialized.length,
       budget,
@@ -134,17 +157,17 @@ export function projectContractReading(
       note: currentNote,
       ...requested,
     };
+    if (JSON.stringify(full).length <= budget) return full;
   }
-  const excerpt = serialized.slice(start, start + CONTRACT_READ_WINDOW);
-  const nextOffset = start + excerpt.length < serialized.length ? start + excerpt.length : null;
   return {
     coverage: "PAGE" as const,
     chars: serialized.length,
     budget,
-    offset: start,
-    nextOffset,
-    excerpt,
-    note: "Fenêtre de cette version. La poursuite exige le contractId, la version, l'empreinte, la même partie et offset égal à nextOffset.",
+    offset: page.charOffset,
+    nextOffset: page.nextCharOffset,
+    excerpt: page.excerpt,
+    charsReturned: page.charsReturned,
+    note: "Fenêtre de cette version. La poursuite exige le contractId, la version, l'empreinte, la même partie et offset égal à nextOffset. Cette page n'est pas la couverture intégrale.",
   };
 }

@@ -177,6 +200,8 @@ export async function readProjectContract(input: {
   fingerprint?: string | null;
   part?: "full" | "instruction" | "volets" | "acceptance" | null;
   offset?: number | null;
+  maxChars?: number | null;
+  budget?: { remainingChars: number };
 }) {
   const continuation = readContinuationRefusal(input);
   if (continuation) {
@@ -228,15 +253,24 @@ export async function readProjectContract(input: {
     contractKey: row.contractKey,
   });
   const currentVersion = versions.reduce((max, item) => Math.max(max, item.version), row.version);
-  const reading = projectContractReading(row, part, CONTRACT_READ_BUDGET, input.offset ?? 0);
-  return {
+  const remaining = input.budget?.remainingChars ?? CONTRACT_READ_BUDGET;
+  const reading = projectContractReading(row, part, remaining, input.offset ?? 0, input.maxChars);
+  const payload = {
     found: true,
     ...contractIdentity(row, currentVersion),
     ...reading,
   };
+  if (input.budget) {
+    input.budget.remainingChars = Math.max(0, input.budget.remainingChars - JSON.stringify(payload).length);
+  }
+  return payload;
 }

-export function buildProjectContractReadTools(scope: { pilotId: string; projectId: string }) {
+export function buildProjectContractReadTools(scope: {
+  pilotId: string;
+  projectId: string;
+  budget?: { remainingChars: number };
+}) {
   const listTool = tool({
     name: "list_project_contracts",
     description:
@@ -251,7 +285,7 @@ export function buildProjectContractReadTools(scope: { pilotId: string; projectI
   const readTool = tool({
     name: "read_project_contract",
     description:
-      "Read one contract version of the current project. Read only. contractId reads that exact version. contractKey without version reads the current version. A later page must repeat contractId, version and fingerprint from the first response. A key alone must not continue a page. This tool never writes a version.",
+      "Read one page of a contract version of the current project. Read only. The nominal page is 64 000 characters. A smaller maxChars stays smaller. contractId reads that exact version. contractKey without version reads the current version. A later page must repeat contractId, version and fingerprint from the first response, with offset equal to nextOffset. A key alone must not continue a page. This tool never writes a version.",
     parameters: z.object({
       contractId: z.string().min(3).max(200).optional(),
       contractKey: z.string().min(3).max(200).optional(),
@@ -259,6 +293,7 @@ export function buildProjectContractReadTools(scope: { pilotId: string; projectI
       fingerprint: z.string().min(16).max(128).optional(),
       part: z.enum(["full", "instruction", "volets", "acceptance"]).optional(),
       offset: z.number().int().min(0).optional(),
+      maxChars: z.number().int().min(1).max(TEXT_READ_MAX_CHARS).optional(),
     }),
     execute: async (args: {
       contractId?: string;
@@ -267,6 +302,7 @@ export function buildProjectContractReadTools(scope: { pilotId: string; projectI
       fingerprint?: string;
       part?: "full" | "instruction" | "volets" | "acceptance";
       offset?: number;
+      maxChars?: number;
     }) => readProjectContract({ ...scope, ...args }),
   });
   return [listTool, readTool];
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index fceadcc3..060e8ea2 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -127,7 +127,7 @@ export function buildCursorContractProductionTool(journal: CursorContractProduct
   return tool({
     name: "submit_cursor_contract_production",
     description:
-      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. interventionTitle names the subject or the coherent set of work. title names the precise realization. Identical titles are acceptable when they are accurate. On a new intervention, send interventionTitle. On a revision or a second contract in the same intervention, resend the existing intervention title unchanged unless the pilot asks to rename it. Studio does not rename an existing intervention from a revision. On a first version, productionInstruction is already operationally sufficient: result, perimeter, sources, constraints, criteria and useful proofs already established. Structure only when it helps Cursor. Match density to the real complexity. A short instruction can be complete. Do not wait for a later revision to include known facts. Do not invent missing facts. Do not add generic restitution obligations. On a revision, start from the applicable contract (read it when that text is not already known) and return the complete consolidated content this persistence requires. Keep objective, expected result, sources, Git mandate, restrictions, criteria, proofs, stops and reversibility the pilot did not ask to change. Change what was explicitly requested and its necessary consequences. Do not restructure or enrich unrelated parts. Do not drop an applicable requirement merely because the new request does not repeat it. A genuinely broader change may be made; explain its scope to the pilot. This is one complete version, not a patch and not a summary of editing the contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Also record the verifiable result, proofs, needed capabilities, needed permissions, and whether Git is required. stopConditions and reversibilityLimits are mission-specific only. Do not restate Studio invariants: a pilot STOP, loss of turn ownership, or the absence of automatic rollback. Studio adds those guarantees once. publicationOps lists planned Git operations and must be omitted when they are not established; an empty list means none are planned and is not inferred from prose. excludedPublicationOps lists operations explicitly excluded. branchChoice=delegated lets the executor name the branch; branchChoice=imposed requires workBranch. baseSha is a known 40-hex commit, otherwise omit it. A named branch is not the branch later observed. A needed permission is not a granted permission. gitNeed says whether the mission needs Git. gitEffect=read consults or works from the repository. gitEffect=mutate changes the business repository. gitNeed=not_required means Git is not needed. Excluding a remote publication does not set gitNeed=not_required: state that exclusion in exclusions or willNotDo. An authorizable operation is not an effective authorization. When more than one contract exists, pass contractId or contractKey of the one to revise. Without that reference Studio does not choose a contract. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. preparationContinuity=resume records the open draft and does not replace its mission. preparationContinuity=revise replaces that preparation with the complete content of this call. preparationContinuity=new starts another contract even in the same intervention. Omit it only when you are not making that distinction. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. Once the pilot confirms this exact version, the operations named in the contract do not require a second business authorization. Exclusions, restrictions and stop conditions remain. Do not write into the mission that a covered Git operation still needs a separate authorization after that confirmation. This call captures arguments only and does not write the version. Do not tell the pilot that a version was recorded. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
+      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. interventionTitle names the subject or the coherent set of work. title names the precise realization. Identical titles are acceptable when they are accurate. On a new intervention, send interventionTitle. On a revision or a second contract in the same intervention, resend the existing intervention title unchanged unless the pilot asks to rename it. Studio does not rename an existing intervention from a revision. On a first version, productionInstruction is already operationally sufficient: result, perimeter, sources, constraints, criteria and useful proofs already established. When the instruction has several constraints, steps or criteria, structure it with Markdown headings, paragraphs and lists. A short instruction can stay one paragraph. Do not impose a fixed outline. Match density to the real complexity. A short instruction can be complete. Do not wait for a later revision to include known facts. Do not invent missing facts. Do not add generic restitution obligations. On a revision, start from the applicable contract (read it when that text is not already known) and return the complete consolidated content this persistence requires. Keep objective, expected result, sources, Git mandate, restrictions, criteria, proofs, stops and reversibility the pilot did not ask to change. Change what was explicitly requested and its necessary consequences. Do not restructure or enrich unrelated parts. Do not drop an applicable requirement merely because the new request does not repeat it. A genuinely broader change may be made; explain its scope to the pilot. This is one complete version, not a patch and not a summary of editing the contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Also record the verifiable result, proofs, needed capabilities, needed permissions, and whether Git is required. stopConditions and reversibilityLimits are mission-specific only. Do not restate Studio invariants: a pilot STOP, loss of turn ownership, or the absence of automatic rollback. Studio adds those guarantees once. publicationOps lists planned Git operations and must be omitted when they are not established; an empty list means none are planned and is not inferred from prose. excludedPublicationOps lists operations explicitly excluded. branchChoice=delegated lets the executor name the branch; branchChoice=imposed requires workBranch. baseSha is a known 40-hex commit, otherwise omit it. A named branch is not the branch later observed. A needed permission is not a granted permission. gitNeed says whether the mission needs Git. gitEffect=read consults or works from the repository. gitEffect=mutate changes the business repository. gitNeed=not_required means Git is not needed. Excluding a remote publication does not set gitNeed=not_required: state that exclusion in exclusions or willNotDo. An authorizable operation is not an effective authorization. When more than one contract exists, pass contractId or contractKey of the one to revise. Without that reference Studio does not choose a contract. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. preparationContinuity=resume records the open draft and does not replace its mission. preparationContinuity=revise replaces that preparation with the complete content of this call. preparationContinuity=new starts another contract even in the same intervention. Omit it only when you are not making that distinction. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. Once the pilot confirms this exact version, the operations named in the contract do not require a second business authorization. Exclusions, restrictions and stop conditions remain. Do not write into the mission that a covered Git operation still needs a separate authorization after that confirmation. This call captures arguments only and does not write the version. Do not tell the pilot that a version was recorded. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
     parameters: CursorContractProductionArgsSchema,
     execute: async (args: CursorContractProductionArgs) => {
       journal.submissions.push({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
index 3bf18761..5c0d773d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/d4-read-tools.ts
@@ -19,6 +19,7 @@ import {
 import { getPreparationContext } from "@/domains/preparation/service";
 import { filterAcquisForConsultation } from "@/domains/knowledge/derived-consultation";
 import { emitObs } from "@/lib/observability";
+import { pageTextRead } from "./text-read-window";

 import type { ToolSourceJournal } from "./tool-source-journal";
 import { noteToolOperation, recordToolSource } from "./tool-source-journal";
@@ -1160,6 +1161,7 @@ export async function readSubjectKnowledge(
     acquisOffset?: number;
     openPointOffset?: number;
     summaryCharOffset?: number;
+    summaryMaxChars?: number;
     relationOffset?: number;
   },
 ) {
@@ -1245,10 +1247,16 @@ export async function readSubjectKnowledge(
       .limit(1)
   )[0];
   const summaryStart = Math.max(input.summaryCharOffset ?? 0, 0);
-  const summaryWindow = 12_000;
   const summaryText = summary?.summaryMarkdown ?? "";
-  const summarySlice = summaryText.slice(summaryStart, summaryStart + summaryWindow);
-  const summaryComplete = summaryStart + summarySlice.length >= summaryText.length;
+  const summaryPage = pageTextRead({
+    content: summaryText,
+    charOffset: summaryStart,
+    maxChars: input.summaryMaxChars,
+    remainingChars: Math.max(scope.budget.remainingChars, 0),
+  });
+  const summarySlice = summaryPage.ok ? summaryPage.excerpt : "";
+  const summaryNext = summaryPage.ok ? summaryPage.nextCharOffset : summaryStart;
+  const summaryComplete = summaryPage.ok && summaryPage.nextCharOffset == null;
   const acquisOffset = Math.max(input.acquisOffset ?? 0, 0);
   const openOffset = Math.max(input.openPointOffset ?? 0, 0);
   const pageSize = 10;
@@ -1336,7 +1344,7 @@ export async function readSubjectKnowledge(
           markdown: summarySlice,
           totalChars: summaryText.length,
           charOffset: summaryStart,
-          nextCharOffset: summaryComplete ? null : summaryStart + summarySlice.length,
+          nextCharOffset: summaryComplete ? null : summaryNext,
           sourceMessageIds: messageIdsFromProvenance(summary.provenanceJson),
         }
       : null,
@@ -1424,6 +1432,7 @@ export async function buildNoraD4Tools(scope: D4ToolScope) {
         acquisOffset: z.number().int().min(0).nullable().optional(),
         openPointOffset: z.number().int().min(0).nullable().optional(),
         summaryCharOffset: z.number().int().min(0).nullable().optional(),
+        summaryMaxChars: z.number().int().min(1).max(64_000).nullable().optional(),
         relationOffset: z.number().int().min(0).nullable().optional(),
       }),
       execute: async (args) => {
@@ -1432,6 +1441,7 @@ export async function buildNoraD4Tools(scope: D4ToolScope) {
           acquisOffset: args.acquisOffset ?? undefined,
           openPointOffset: args.openPointOffset ?? undefined,
           summaryCharOffset: args.summaryCharOffset ?? undefined,
+          summaryMaxChars: args.summaryMaxChars ?? undefined,
           relationOffset: args.relationOffset ?? undefined,
         });
       },
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 814f085a..b2513f9a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1359,6 +1359,7 @@ async function runLiveWithToolsInner(
         const contractReads = buildProjectContractReadTools({
           pilotId: input.toolScope.pilotId,
           projectId: input.toolScope.projectId,
+          budget: sharedToolBudget,
         }).filter((candidate) => {
           const name = (candidate as { name?: unknown }).name;
           return typeof name === "string" && policy.toolAllowlist.includes(name as (typeof policy.toolAllowlist)[number]);
@@ -1600,7 +1601,7 @@ async function runLiveWithToolsInner(
     "- Contrat technique Cursor : appeler submit_cursor_contract_production lorsque le Pilote demande de préparer ou d'actualiser un contrat d'exécution. Ne pas répéter cette demande comme intent d7.prepare_cursor_contract. Pas pour une discussion, une explication, une négation, un conseil ou un document interne. Préparer n'autorise pas et ne lance pas Cursor.",
     "- L'outil porte l'instruction intégrale, les critères, le résultat attendu et, s'il y a lieu, l'opération et la clé. Sans cet appel, Studio ne crée pas de contrat. replyDraft seul ne crée rien. Un document interne reste d4.create_document ou d4.revise_document. Une publication Git reste d7.prepare_publication, d7.dispatch_publication ou d7.merge_publication.",
     "- Titre : interventionTitle nomme le sujet ou l'ensemble de travaux. title nomme la réalisation précise. Les deux peuvent être identiques s'ils sont justes. Une nouvelle intervention envoie interventionTitle. Une révision ou un second contrat dans la même intervention renvoie le titre d'intervention existant, sauf demande explicite de le changer. Studio ne renomme pas une intervention existante depuis une révision.",
-    "- Première version : productionInstruction est déjà suffisante pour la mission. Résultat, périmètre, sources, contraintes, critères et preuves utiles déjà établis. Structure seulement si cela aide Cursor. La densité suit la complexité réelle. Une instruction courte peut être complète. N'attends pas une révision pour intégrer un fait déjà connu. N'invente pas ce qui manque. N'ajoute pas d'obligations génériques de restitution.",
+    "- Première version : productionInstruction est déjà suffisante pour la mission. Résultat, périmètre, sources, contraintes, critères et preuves utiles déjà établis. Quand l'instruction comporte plusieurs contraintes, étapes ou critères, structure-la avec des titres, des paragraphes et des listes Markdown. Une instruction courte peut rester un paragraphe. N'impose pas de plan fixe. La densité suit la complexité réelle. Une instruction courte peut être complète. N'attends pas une révision pour intégrer un fait déjà connu. N'invente pas ce qui manque. N'ajoute pas d'obligations génériques de restitution.",
     "- Révision : pars du contrat applicable (relis-le si son texte n'est pas déjà connu) et renvoie le contenu consolidé complet que la persistance exige. Conserve objectif, résultat, sources, mandat Git, restrictions, critères, preuves, arrêts et réversibilité que le Pilote ne demande pas de changer. Modifie ce qui est demandé et ses conséquences nécessaires. Ne restructure pas et n'enrichis pas les parties sans rapport. Ne retire pas une exigence applicable seulement parce que la nouvelle demande ne la répète pas. Une évolution réellement plus large est possible : explique sa portée au Pilote. Ce n'est ni un patch ni le récit de l'édition du contrat.",
     "- stopConditions et reversibilityLimits sont propres à la mission. Ne répète pas les garanties Studio : STOP du Pilote, perte de propriété du tour, absence de rollback automatique. Studio les ajoute une fois.",
     "- Une fois le Pilote confirmé sur cette version, les opérations prévues par le contrat ne demandent pas une seconde autorisation métier. Ne les formule pas comme encore interdites après cette confirmation. Les exclusions et les conditions d'arrêt restent.",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 35af7a53..0750d228 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -18,6 +18,7 @@ import {
   loadPriorContractContext,
 } from "@/domains/execution/contract-preparation-decision";
 import { prepareTechnicalContractFromNora } from "@/domains/execution/nora-contract-prepare";
+import { materializeStableRestitution } from "@/domains/execution/restitution-obligations";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import {
   createEmptyInvestigation,
@@ -301,7 +302,7 @@ export function draftBodyFromInvestigation(
   const missionStops = opts?.stopConditions?.filter((item) => item.trim()) ?? [];
   const missionReversibility = opts?.reversibilityLimits?.filter((item) => item.trim()) ?? [];

-  return {
+  return materializeStableRestitution({
     title,
     engagements: {
       willDo,
@@ -352,7 +353,7 @@ export function draftBodyFromInvestigation(
       ...missionReversibility,
     ]),
     gitScope: statedScope,
-  };
+  });
 }

 export type NoraContractBridgeInput = {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 33dd0895..0a43965f 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -4827,6 +4827,13 @@ export async function postUserMessageAndNora(
   let continueFailedAfterEffect = false;
   let restitutionPending = false;
   let assistantBody = reply.content;
+  if (preparedContract?.contractId && contractPreparation?.recorded) {
+    assistantBody = [
+      reply.content.trimEnd(),
+      "",
+      `Fait applicatif : la version ${preparedContract.version} est enregistrée (${preparedContract.contractId}, empreinte ${preparedContract.fingerprint}, statut ${preparedContract.status}). Le texte enregistré est celui de cette version. Cette note n'est pas une nouvelle version et n'autorise rien.`,
+    ].join("\n");
+  }
   if (isolatedDocumentRefusal && documentSave?.status !== "AVAILABLE") {
     const reviseRefused = qualification.intents.some(
       (intent) =>
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/text-read-window.ts b/projects/sfia-studio-next/web/src/domains/conversation/text-read-window.ts
new file mode 100644
index 00000000..72f12ebb
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/text-read-window.ts
@@ -0,0 +1,99 @@
+/**
+ * Shared textual consultation window.
+ * Nominal and maximum size are the same. A smaller request stays smaller.
+ * D4 and Git keep their own qualified entry points and call the same bounds.
+ */
+
+export const TEXT_READ_NOMINAL_CHARS = 64_000;
+export const TEXT_READ_MAX_CHARS = 64_000;
+
+export type TextReadRequest = {
+  charOffset?: number | null;
+  maxChars?: number | null;
+  /** Continuation must name the sha already returned. A mismatch reads nothing. */
+  expectedSha256?: string | null;
+};
+
+export type TextReadPage =
+  | { ok: false; reason: "OFFSET_OUT_OF_RANGE" | "INVALID_SIZE" | "BUDGET_EXHAUSTED" }
+  | {
+      ok: true;
+      excerpt: string;
+      charOffset: number;
+      charsReturned: number;
+      totalChars: number;
+      nextCharOffset: number | null;
+      /** COMPLETE only when this single page starts at 0 and reaches the end. */
+      coverage: "COMPLETE" | "PARTIAL";
+    };
+
+/** Slice one immutable string. The caller still checks identity before calling. */
+export function pageTextRead(input: {
+  content: string;
+  charOffset?: number | null;
+  maxChars?: number | null;
+  remainingChars: number;
+}): TextReadPage {
+  const offset = input.charOffset ?? 0;
+  if (!Number.isInteger(offset) || offset < 0 || offset > input.content.length) {
+    return { ok: false, reason: "OFFSET_OUT_OF_RANGE" };
+  }
+  const asked = input.maxChars == null ? TEXT_READ_NOMINAL_CHARS : input.maxChars;
+  if (!Number.isInteger(asked) || asked < 1 || asked > TEXT_READ_MAX_CHARS) {
+    return { ok: false, reason: "INVALID_SIZE" };
+  }
+  const room = Math.max(0, Math.floor(input.remainingChars));
+  if (room < 1 && offset < input.content.length) {
+    return { ok: false, reason: "BUDGET_EXHAUSTED" };
+  }
+  const take = Math.min(asked, room, input.content.length - offset);
+  const excerpt = input.content.slice(offset, offset + take);
+  const next = offset + excerpt.length;
+  const done = next >= input.content.length;
+  return {
+    ok: true,
+    excerpt,
+    charOffset: offset,
+    charsReturned: excerpt.length,
+    totalChars: input.content.length,
+    nextCharOffset: done ? null : next,
+    coverage: offset === 0 && done ? "COMPLETE" : "PARTIAL",
+  };
+}
+
+/**
+ * Shrink the excerpt until the serialized payload, including charsCharged, fits.
+ * The bound is applied before the caller returns the payload.
+ */
+export function fitTextPayload(input: {
+  remainingChars: number;
+  excerpt: string;
+  compose: (excerpt: string) => Record<string, unknown>;
+}):
+  | { ok: true; payload: Record<string, unknown>; charsCharged: number }
+  | { ok: false; reason: "BUDGET_EXHAUSTED" } {
+  let text = input.excerpt;
+  const attempt = (value: string) => {
+    let payload: Record<string, unknown> = { ...input.compose(value), charsCharged: 0 };
+    for (let step = 0; step < 4; step += 1) {
+      payload = { ...payload, charsCharged: JSON.stringify(payload).length };
+    }
+    const size = JSON.stringify(payload).length;
+    if (payload.charsCharged !== size) payload = { ...payload, charsCharged: size };
+    return payload;
+  };
+  while (true) {
+    const payload = attempt(text);
+    const size = JSON.stringify(payload).length;
+    if (size <= input.remainingChars && payload.charsCharged === size) {
+      return { ok: true, payload, charsCharged: size };
+    }
+    if (text.length === 0) return { ok: false, reason: "BUDGET_EXHAUSTED" };
+    const overflow = Math.max(1, size - Math.max(0, input.remainingChars));
+    text = text.slice(0, Math.max(0, text.length - overflow));
+  }
+}
+
+export function utf8Bytes(text: string): number {
+  return Buffer.byteLength(text, "utf8");
+}
diff --git a/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts b/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts
index 3dbe2cd3..36eaa1c6 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/git-mandate.ts
@@ -123,10 +123,17 @@ export function gitArtifactExpectation(
   return "unknown";
 }

-/** Git file productions follow planned or excluded publication operations. */
+/**
+ * Business Git productions follow an explicit mutation when one is recorded.
+ * Commit or push required only to publish the Review Handoff does not count.
+ * Historical contracts without that flag keep the operation-based reading.
+ */
 export function gitProductionsExpectation(
-  scope: Parameters<typeof gitArtifactExpectation>[0],
+  scope: (Parameters<typeof gitArtifactExpectation>[0] & { businessMutation?: boolean | null }) | null | undefined,
 ): "expected" | "not_planned" | "unknown" {
+  if (!scope) return "unknown";
+  if (scope.businessMutation === false) return "not_planned";
+  if (scope.businessMutation === true) return "expected";
   return gitArtifactExpectation(scope);
 }

diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
index 19988428..06a1134a 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
@@ -84,7 +84,7 @@ export const RESTITUTION_HANDOFF_HEADINGS = [
 export function inspectedRestitutionFormat(text: string | null | undefined): string {
   const frozen = text?.trim();
   if (!frozen) {
-    return "Format de restitution : non figé sur cette version. Une révision est requise avant un nouvel effet.";
+    return "Format de restitution : non enregistré sur cette version.";
   }
   return frozen;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
index 7d33a509..37a4735d 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
@@ -1,4 +1,5 @@
 import { restitutionFormatMarkdown } from "./restitution-format";
+import { gitArtifactExpectation } from "./git-mandate";
 import type { TechnicalContractBody } from "./types";

 /**
@@ -8,6 +9,63 @@ import type { TechnicalContractBody } from "./types";
  */
 /** Version of the canonical restitution texts. Historical contracts omit it. */
 export const RESTITUTION_FORMAT_VERSION = "v1";
+export const STABLE_RESTITUTION_FORMAT = "stable";
+
+export const STABLE_SDK_REPORT =
+  "Rapport SDK obligatoire : compte rendu opérationnel original, reçu et conservé par Studio.";
+export const STABLE_REVIEW_HANDOFF =
+  "Review Handoff produit obligatoire : dossier détaillé publié sur Git dans le mandat autorisé. Ce n'est pas un livrable projet.";
+
+export function stableGitProductionsText(
+  scope: TechnicalContractBody["gitScope"],
+): string {
+  if (scope?.businessMutation === false) {
+    return "Productions Git : non prévues. Aucune publication métier artificielle. Le Review Handoff n'est pas un livrable projet.";
+  }
+  if (scope?.businessMutation === true) {
+    return "Productions Git : publier les livrables projet créés ou modifiés, dans le mandat autorisé. Le Review Handoff seul ne satisfait pas cette obligation.";
+  }
+  const expectation = gitArtifactExpectation(scope);
+  if (expectation === "not_planned") {
+    return "Productions Git : non prévues. Aucune publication métier artificielle. Le Review Handoff n'est pas un livrable projet.";
+  }
+  if (expectation === "expected") {
+    return "Productions Git : publier les livrables projet créés ou modifiés, dans le mandat autorisé. Le Review Handoff seul ne satisfait pas cette obligation.";
+  }
+  return "Productions Git : seulement si la mission crée ou modifie un livrable projet. Ne pas publier un livrable artificiel. Le Review Handoff seul ne satisfait pas cette obligation.";
+}
+
+/** Studio writes the three stable obligations once. It does not rewrite a v1 body. */
+export function materializeStableRestitution(body: TechnicalContractBody): TechnicalContractBody {
+  const current = body.acceptance.commonObligations;
+  if (current?.formatVersion === RESTITUTION_FORMAT_VERSION || current?.formatVersion === STABLE_RESTITUTION_FORMAT) {
+    return body;
+  }
+  return {
+    ...body,
+    acceptance: {
+      ...body.acceptance,
+      commonObligations: {
+        formatVersion: STABLE_RESTITUTION_FORMAT,
+        sdkReport: STABLE_SDK_REPORT,
+        reviewHandoff: STABLE_REVIEW_HANDOFF,
+        gitProductions: stableGitProductionsText(body.gitScope),
+      },
+    },
+  };
+}
+
+export function stableObligationsMatch(
+  obligations: TechnicalContractBody["acceptance"]["commonObligations"],
+  scope: TechnicalContractBody["gitScope"],
+): boolean {
+  if (!obligations || obligations.formatVersion !== STABLE_RESTITUTION_FORMAT) return false;
+  return (
+    obligations.sdkReport === STABLE_SDK_REPORT &&
+    obligations.reviewHandoff === STABLE_REVIEW_HANDOFF &&
+    obligations.gitProductions === stableGitProductionsText(scope)
+  );
+}

 export const COMMON_RESTITUTION_OBLIGATIONS = {
   sdkReport:
@@ -61,9 +119,9 @@ export function applyCommonRestitution(
 export function restitutionBlockedReasons(body: TechnicalContractBody): string[] {
   const obligations = body.acceptance.commonObligations;
   if (!obligations) return [];
-  if (!obligationsMatchCanonical(obligations)) return ["COMMON_OBLIGATIONS_ABSENT"];
-  if (!obligations.restitutionFormatText?.trim()) return ["RESTITUTION_FORMAT_NOT_FROZEN"];
-  return [];
+  if (stableObligationsMatch(obligations, body.gitScope)) return [];
+  if (obligationsMatchCanonical(obligations)) return [];
+  return ["COMMON_OBLIGATIONS_ABSENT"];
 }

 /** Attaches the canonical texts. Does not invent a Git destination. */
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index 1e8df359..999ce617 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -119,7 +119,10 @@ export function projectIntegralContract(input: {
           `- ${input.body.acceptance.commonObligations.sdkReport}`,
           `- ${input.body.acceptance.commonObligations.reviewHandoff}`,
           `- ${input.body.acceptance.commonObligations.gitProductions}`,
-          inspectedRestitutionFormat(input.body.acceptance.commonObligations.restitutionFormatText),
+          ...(input.body.acceptance.commonObligations.formatVersion === "v1" ||
+          input.body.acceptance.commonObligations.restitutionFormatText
+            ? [inspectedRestitutionFormat(input.body.acceptance.commonObligations.restitutionFormatText)]
+            : []),
         ]
       : ["- Aucune obligation commune n'est enregistrée sur cette version."]),
     "",
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 81720551..2e4ad3ca 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -51,7 +51,7 @@ export type TechnicalContractBody = {
       sdkReport: string;
       reviewHandoff: string;
       gitProductions: string;
-      /** Format text frozen for this version. Absent means a revision is required before a new effect. */
+      /** Frozen v1 format text, when that version recorded one. Absence is not a revision order. */
       restitutionFormatText?: string;
     };
   };
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
index d1aa3c21..fd93bb52 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
@@ -22,14 +22,18 @@ import {
 } from "./d8-path-confine";
 import { restrictIncomingContent } from "@/domains/execution/handoff-integrity";
 import { PRODUCTION_MAX_BYTES } from "@/domains/execution/restitution-format";
+import {
+  fitTextPayload,
+  pageTextRead,
+  utf8Bytes,
+  type TextReadRequest,
+} from "@/domains/conversation/text-read-window";
 import {
   localProvenanceEstablished,
   resolveStudioRestitutionAccess,
   studioRepositoryGate,
 } from "./studio-qualification";

-const MAX_TEXT_CHARS = 24_000;
-
 export type D8ReadCoverage =
   | "FOUND"
   | "OPENED"
@@ -99,9 +103,58 @@ function charge(scope: D8EvidenceScope, payload: unknown): void {
   scope.budget.remainingChars = Math.max(0, scope.budget.remainingChars - n);
 }

-function trimText(text: string, max = MAX_TEXT_CHARS): { text: string; coverage: D8ReadCoverage } {
-  if (text.length <= max) return { text, coverage: "CONSULTED" };
-  return { text: text.slice(0, max), coverage: "PARTIAL" };
+function deliverPagedText<T extends Record<string, unknown>>(
+  scope: D8EvidenceScope,
+  text: string,
+  request: TextReadRequest | undefined,
+  identity: (page: {
+    excerpt: string;
+    charOffset: number;
+    charsReturned: number;
+    totalChars: number;
+    nextCharOffset: number | null;
+    coverage: "CONSULTED" | "PARTIAL";
+    charLength: number;
+    utf8Bytes: number;
+  }) => T,
+): { ok: true; value: T & { charsCharged: number } } | { ok: false; reason: string } {
+  const page = pageTextRead({
+    content: text,
+    charOffset: request?.charOffset,
+    maxChars: request?.maxChars,
+    remainingChars: scope.budget.remainingChars,
+  });
+  if (!page.ok) return { ok: false, reason: page.reason };
+  const fitted = fitTextPayload({
+    remainingChars: scope.budget.remainingChars,
+    excerpt: page.excerpt,
+    compose: (excerpt) => {
+      const end = page.charOffset + excerpt.length;
+      const finished = end >= text.length;
+      return identity({
+        excerpt,
+        charOffset: page.charOffset,
+        charsReturned: excerpt.length,
+        totalChars: text.length,
+        nextCharOffset: finished ? null : end,
+        coverage: page.charOffset === 0 && finished ? "CONSULTED" : "PARTIAL",
+        charLength: text.length,
+        utf8Bytes: utf8Bytes(text),
+      });
+    },
+  });
+  if (!fitted.ok) return { ok: false, reason: fitted.reason };
+  scope.budget.remainingChars = Math.max(0, scope.budget.remainingChars - fitted.charsCharged);
+  return { ok: true, value: fitted.payload as T & { charsCharged: number } };
+}
+
+function refusedPage(reason: string) {
+  const budget = reason === "BUDGET_EXHAUSTED";
+  return {
+    coverage: "DENIED" as const,
+    reason: budget ? "D8_TOOL_BUDGET_EXHAUSTED" : reason,
+    content: null as string | null,
+  };
 }

 function recordedSnapshot(limitsJson: string | null): string {
@@ -260,7 +313,7 @@ export async function listRealizationEvidence(scope: D8EvidenceScope) {
 }

 /** Read full handoff report markdown when authorized. */
-export async function readRealizationHandoffReport(scope: D8EvidenceScope) {
+export async function readRealizationHandoffReport(scope: D8EvidenceScope, request?: TextReadRequest) {
   if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
     journalD8(scope, {
       tool: "read_realization_handoff_report",
@@ -326,34 +379,56 @@ export async function readRealizationHandoffReport(scope: D8EvidenceScope) {
     charge(scope, out);
     return out;
   }
-  const trimmed = trimText(handoff.reportMarkdown);
   const sha = createHash("sha256")
     .update(handoff.reportMarkdown, "utf8")
     .digest("hex");
-  const out = {
-    coverage: trimmed.coverage,
+  if (request?.charOffset && request.charOffset > 0) {
+    const expected = request.expectedSha256;
+    if (expected && expected.toLowerCase() !== sha.toLowerCase()) {
+      const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", handoffId: handoff.id, contentSha256: sha, content: null };
+      journalD8(scope, { tool: "read_realization_handoff_report", ref: handoff.id, coverage: "DENIED", notes: "sha diverged" });
+      charge(scope, out);
+      return out;
+    }
+  }
+  const delivered = deliverPagedText(scope, handoff.reportMarkdown, request, (page) => ({
+    coverage: page.coverage,
     handoffId: handoff.id,
     status: handoff.status,
     integrityHash: handoff.integrityHash,
     contentSha256: sha,
-    content: trimmed.text,
-    consulted: true,
+    content: page.excerpt,
+    charOffset: page.charOffset,
+    charsReturned: page.charsReturned,
+    totalChars: page.totalChars,
+    nextCharOffset: page.nextCharOffset,
+    charLength: page.charLength,
+    byteLength: page.utf8Bytes,
+    consulted: page.coverage === "CONSULTED",
     limits: [
       "D8_HANDOFF_READ — contenu original consulté",
-      trimmed.coverage === "PARTIAL" ? "REPORT_TRUNCATED_BY_BUDGET" : null,
+      page.coverage === "PARTIAL" ? "REPORT_PAGE" : null,
     ].filter(Boolean),
-  };
+  }));
+  if (!delivered.ok) {
+    const out = { ...refusedPage(delivered.reason), handoffId: handoff.id, contentSha256: sha };
+    journalD8(scope, {
+      tool: "read_realization_handoff_report",
+      ref: handoff.id,
+      coverage: "DENIED",
+      notes: delivered.reason,
+    });
+    charge(scope, out);
+    return out;
+  }
+  const out = delivered.value;
   journalD8(scope, {
     tool: "read_realization_handoff_report",
     ref: handoff.id,
-    coverage: trimmed.coverage,
+    coverage: out.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
     versionOrSha: sha,
-    notes:
-      trimmed.coverage === "PARTIAL"
-        ? "content partial (truncated)"
-        : "content consulted",
+    notes: out.coverage === "PARTIAL" ? "content partial" : "content consulted",
   });
-  charge(scope, out);
   return out;
 }

@@ -364,6 +439,7 @@ export async function readRealizationHandoffReport(scope: D8EvidenceScope) {
 export async function readAttemptWorkspaceFile(
   scope: D8EvidenceScope,
   relativePath: string,
+  request?: TextReadRequest,
 ) {
   if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
     journalD8(scope, {
@@ -573,33 +649,45 @@ export async function readAttemptWorkspaceFile(
     charge(scope, out);
     return out;
   }
-  const trimmed = trimText(guardedWorkspace.text);
   const sha = createHash("sha256").update(buf).digest("hex");
-  const out = {
-    coverage: trimmed.coverage,
+  if (request?.expectedSha256 && request.charOffset && request.charOffset > 0 && request.expectedSha256.toLowerCase() !== sha.toLowerCase()) {
+    const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", path: rawPath, contentSha256: sha, content: null };
+    journalD8(scope, { tool: "read_attempt_workspace_file", ref: rawPath, coverage: "DENIED", notes: "sha diverged" });
+    charge(scope, out);
+    return out;
+  }
+  const delivered = deliverPagedText(scope, guardedWorkspace.text, request, (page) => ({
+    coverage: page.coverage,
     path: rawPath,
     contentSha256: sha,
     byteLength: buf.length,
-    content: trimmed.text,
-    consulted: true,
+    charLength: page.charLength,
+    content: page.excerpt,
+    charOffset: page.charOffset,
+    charsReturned: page.charsReturned,
+    totalChars: page.totalChars,
+    nextCharOffset: page.nextCharOffset,
+    consulted: page.coverage === "CONSULTED",
     limits: [
       "D8_WORKSPACE_FILE_READ — contenu original consulté sous cwd tentative",
       "D8_PATH_CONFINED — realpath+lstat+O_NOFOLLOW (C13)",
-      trimmed.coverage === "PARTIAL" ? "CONTENT_TRUNCATED_BY_BUDGET" : null,
+      page.coverage === "PARTIAL" ? "CONTENT_PAGE" : null,
     ].filter(Boolean),
-  };
+  }));
+  if (!delivered.ok) {
+    const out = { ...refusedPage(delivered.reason), path: rawPath };
+    journalD8(scope, { tool: "read_attempt_workspace_file", ref: rawPath, coverage: "DENIED", notes: delivered.reason });
+    charge(scope, out);
+    return out;
+  }
   journalD8(scope, {
     tool: "read_attempt_workspace_file",
     ref: rawPath,
-    coverage: trimmed.coverage,
+    coverage: delivered.value.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
     versionOrSha: sha,
-    notes:
-      trimmed.coverage === "PARTIAL"
-        ? "content partial (truncated)"
-        : "content consulted",
+    notes: delivered.value.coverage === "PARTIAL" ? "content partial" : "content consulted",
   });
-  charge(scope, out);
-  return out;
+  return delivered.value;
 }

 /** Capture metadata — image bytes not inlined into Nora text. */
@@ -708,7 +796,7 @@ function parseAttemptLive(resultJson: string | null): CursorLiveProjection {
 }

 /** Original SDK report of this attempt. The model cannot name another report. */
-export async function readSdkOriginalReport(scope: D8EvidenceScope) {
+export async function readSdkOriginalReport(scope: D8EvidenceScope, request?: TextReadRequest) {
   if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
     journalD8(scope, {
       tool: "read_sdk_original_report",
@@ -786,28 +874,46 @@ export async function readSdkOriginalReport(scope: D8EvidenceScope) {
     charge(scope, out);
     return out;
   }
-  const trimmed = trimText(text);
-  const out = {
-    coverage: trimmed.coverage,
-    content: trimmed.text,
-    byteLength: text.length,
-    consulted: true,
-  };
+  const sha = createHash("sha256").update(text, "utf8").digest("hex");
+  if (request?.expectedSha256 && request.charOffset && request.charOffset > 0 && request.expectedSha256.toLowerCase() !== sha.toLowerCase()) {
+    const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", contentSha256: sha, content: null };
+    journalD8(scope, { tool: "read_sdk_original_report", ref: scope.attemptId, coverage: "DENIED", notes: "sha diverged" });
+    charge(scope, out);
+    return out;
+  }
+  const delivered = deliverPagedText(scope, text, request, (page) => ({
+    coverage: page.coverage,
+    content: page.excerpt,
+    contentSha256: sha,
+    charOffset: page.charOffset,
+    charsReturned: page.charsReturned,
+    totalChars: page.totalChars,
+    nextCharOffset: page.nextCharOffset,
+    charLength: page.charLength,
+    byteLength: page.utf8Bytes,
+    consulted: page.coverage === "CONSULTED",
+  }));
+  if (!delivered.ok) {
+    const out = refusedPage(delivered.reason);
+    journalD8(scope, { tool: "read_sdk_original_report", ref: scope.attemptId, coverage: "DENIED", notes: delivered.reason });
+    charge(scope, out);
+    return out;
+  }
   journalD8(scope, {
     tool: "read_sdk_original_report",
     ref: scope.attemptId,
-    coverage: trimmed.coverage,
-    notes: trimmed.coverage === "PARTIAL" ? "content partial" : "content consulted",
+    coverage: delivered.value.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
+    versionOrSha: sha,
+    notes: delivered.value.coverage === "PARTIAL" ? "content partial" : "content consulted",
   });
-  charge(scope, out);
-  return out;
+  return delivered.value;
 }

 /**
  * Production held on this attempt at its stored path and commit.
  * A model-supplied repository, SHA or attempt cannot widen the scope.
  */
-export async function readHeldProduction(scope: D8EvidenceScope, path: string) {
+export async function readHeldProduction(scope: D8EvidenceScope, path: string, request?: TextReadRequest) {
   const relativePath = (path || "").trim();
   if (
     !relativePath ||
@@ -1064,22 +1170,32 @@ export async function readHeldProduction(scope: D8EvidenceScope, path: string) {
       charge(scope, out);
       return out;
     }
-    const trimmed = trimText(guarded.text);
-    const out = {
-      coverage: trimmed.coverage,
+    const delivered = deliverPagedText(scope, guarded.text, request, (page) => ({
+      coverage: page.coverage,
       commitSha: commit.sha,
-      content: trimmed.text,
-      consulted: trimmed.coverage === "CONSULTED",
-    };
+      content: page.excerpt,
+      charOffset: page.charOffset,
+      charsReturned: page.charsReturned,
+      totalChars: page.totalChars,
+      nextCharOffset: page.nextCharOffset,
+      charLength: page.charLength,
+      byteLength: page.utf8Bytes,
+      consulted: page.coverage === "CONSULTED",
+    }));
+    if (!delivered.ok) {
+      const out = { ...refusedPage(delivered.reason), commitSha: commit.sha };
+      journalD8(scope, { tool: "read_held_production", ref: relativePath, coverage: "DENIED", versionOrSha: commit.sha, notes: delivered.reason });
+      charge(scope, out);
+      return out;
+    }
     journalD8(scope, {
       tool: "read_held_production",
       ref: relativePath,
-      coverage: trimmed.coverage,
+      coverage: delivered.value.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
       versionOrSha: commit.sha,
-      notes: trimmed.coverage === "PARTIAL" ? "content partial" : "content consulted at exact commit",
+      notes: delivered.value.coverage === "PARTIAL" ? "content partial" : "content consulted at exact commit",
     });
-    charge(scope, out);
-    return out;
+    return delivered.value;
   } catch {
     const out = {
       coverage: "DENIED" as const,
@@ -1100,7 +1216,7 @@ export async function readHeldProduction(scope: D8EvidenceScope, path: string) {
 }

 /** Contract stored on this attempt. The model cannot substitute another contract. */
-export async function readAuthorizedContract(scope: D8EvidenceScope) {
+export async function readAuthorizedContract(scope: D8EvidenceScope, request?: TextReadRequest) {
   if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
     journalD8(scope, {
       tool: "read_authorized_contract",
@@ -1172,28 +1288,44 @@ export async function readAuthorizedContract(scope: D8EvidenceScope) {
     `Exclusions: ${row.exclusionsJson}`,
     `Acceptation: ${row.acceptanceJson}`,
   ].join("\n");
-  const trimmed = trimText(text);
-  const out = {
-    coverage: trimmed.coverage,
+  if (request?.expectedSha256 && request.expectedSha256 !== row.fingerprint) {
+    const out = { coverage: "DENIED" as const, reason: "VERSION_DIVERGED", contractId: row.id, fingerprint: row.fingerprint, content: null };
+    journalD8(scope, { tool: "read_authorized_contract", ref: row.id, coverage: "DENIED", notes: "fingerprint diverged" });
+    charge(scope, out);
+    return out;
+  }
+  const delivered = deliverPagedText(scope, text, request, (page) => ({
+    coverage: page.coverage,
     contractId: row.id,
     fingerprint: row.fingerprint,
     version: row.version,
-    content: trimmed.text,
-    consulted: true,
-  };
+    content: page.excerpt,
+    charOffset: page.charOffset,
+    charsReturned: page.charsReturned,
+    totalChars: page.totalChars,
+    nextCharOffset: page.nextCharOffset,
+    charLength: page.charLength,
+    byteLength: page.utf8Bytes,
+    consulted: page.coverage === "CONSULTED",
+  }));
+  if (!delivered.ok) {
+    const out = { ...refusedPage(delivered.reason), contractId: row.id, fingerprint: row.fingerprint };
+    journalD8(scope, { tool: "read_authorized_contract", ref: row.id, coverage: "DENIED", notes: delivered.reason });
+    charge(scope, out);
+    return out;
+  }
   journalD8(scope, {
     tool: "read_authorized_contract",
     ref: row.id,
-    coverage: trimmed.coverage,
+    coverage: delivered.value.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
     versionOrSha: row.fingerprint,
-    notes: "content consulted",
+    notes: delivered.value.coverage === "PARTIAL" ? "content partial" : "content consulted",
   });
-  charge(scope, out);
-  return out;
+  return delivered.value;
 }

 /** Current Studio qualification of this attempt. Facts stay Studio's. */
-export async function readStudioQualification(scope: D8EvidenceScope) {
+export async function readStudioQualification(scope: D8EvidenceScope, request?: TextReadRequest) {
   if (scope.budget.remainingCalls <= 0 || scope.budget.remainingChars <= 0) {
     journalD8(scope, {
       tool: "read_studio_qualification",
@@ -1259,19 +1391,47 @@ export async function readStudioQualification(scope: D8EvidenceScope) {
   const text = exposed
     ? `Verdict Studio: ${row.verdict}\nLimites: ${limits.join(" | ")}`
     : "Qualification enregistrée. Le verdict et les limites dérivées ne sont pas consultables.";
-  const out = {
-    coverage: exposed ? ("CONSULTED" as const) : ("FOUND" as const),
+  if (!exposed) {
+    const out = {
+      coverage: "FOUND" as const,
+      qualificationId: row.id,
+      verdict: null,
+      content: text,
+      consulted: false,
+    };
+    journalD8(scope, {
+      tool: "read_studio_qualification",
+      ref: row.id,
+      coverage: "FOUND",
+      notes: "verdict not consultable",
+    });
+    charge(scope, out);
+    return out;
+  }
+  const delivered = deliverPagedText(scope, text, request, (page) => ({
+    coverage: page.coverage,
     qualificationId: row.id,
-    verdict: exposed ? row.verdict : null,
-    content: text,
-    consulted: exposed,
-  };
+    verdict: row.verdict,
+    content: page.excerpt,
+    charOffset: page.charOffset,
+    charsReturned: page.charsReturned,
+    totalChars: page.totalChars,
+    nextCharOffset: page.nextCharOffset,
+    charLength: page.charLength,
+    byteLength: page.utf8Bytes,
+    consulted: page.coverage === "CONSULTED",
+  }));
+  if (!delivered.ok) {
+    const out = { ...refusedPage(delivered.reason), qualificationId: row.id, verdict: null };
+    journalD8(scope, { tool: "read_studio_qualification", ref: row.id, coverage: "DENIED", notes: delivered.reason });
+    charge(scope, out);
+    return out;
+  }
   journalD8(scope, {
     tool: "read_studio_qualification",
     ref: row.id,
-    coverage: "CONSULTED",
+    coverage: delivered.value.coverage === "PARTIAL" ? "PARTIAL" : "CONSULTED",
     notes: "studio facts consulted — not a Nora opinion",
   });
-  charge(scope, out);
-  return out;
+  return delivered.value;
 }
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts
index 52988692..ce76fb7a 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-tools-sdk.ts
@@ -1,6 +1,7 @@
 /**
  * Agents SDK wrappers — D8 evidence read tools for post-attempt Nora analysis.
  */
+import { TEXT_READ_MAX_CHARS } from "@/domains/conversation/text-read-window";
 import {
   listRealizationEvidence,
   readAttemptWorkspaceFile,
@@ -26,6 +27,11 @@ export type D8ToolBuildScope = {
 export async function buildNoraD8EvidenceTools(scope: D8ToolBuildScope) {
   const { tool } = await import("@openai/agents");
   const { z } = await import("zod");
+  const page = {
+    charOffset: z.number().int().min(0).optional(),
+    maxChars: z.number().int().min(1).max(TEXT_READ_MAX_CHARS).optional(),
+    expectedSha256: z.string().min(16).max(128).optional(),
+  };
   const d8: D8EvidenceScope = {
     pilotId: scope.pilotId,
     projectId: scope.projectId,
@@ -46,9 +52,9 @@ export async function buildNoraD8EvidenceTools(scope: D8ToolBuildScope) {
     tool({
       name: "read_realization_handoff_report",
       description:
-        "Lit le rapport de handoff original de la tentative courante (contenu markdown). Distingue CONSULTED vs PARTIAL vs NOT_FOUND.",
-      parameters: z.object({}),
-      execute: async () => readRealizationHandoffReport(d8),
+        "Lit une page du handoff original de la tentative courante. 64 000 caractères au plus. Une demande plus petite reste plus petite. La suite reprend charOffset = nextCharOffset et expectedSha256 = contentSha256. PARTIAL n'est pas une couverture intégrale.",
+      parameters: z.object(page),
+      execute: async (args) => readRealizationHandoffReport(d8, args),
     }),
     tool({
       name: "read_attempt_workspace_file",
@@ -56,8 +62,9 @@ export async function buildNoraD8EvidenceTools(scope: D8ToolBuildScope) {
         "Lit un fichier texte relatif au workspace Cursor de la tentative (cwd serveur). Chemin relatif uniquement. Preuve originale ≠ déclaration Cursor.",
       parameters: z.object({
         relativePath: z.string().min(1).max(400),
+        ...page,
       }),
-      execute: async (args) => readAttemptWorkspaceFile(d8, args.relativePath),
+      execute: async (args) => readAttemptWorkspaceFile(d8, args.relativePath, args),
     }),
     tool({
       name: "read_evidence_capture_meta",
@@ -71,16 +78,16 @@ export async function buildNoraD8EvidenceTools(scope: D8ToolBuildScope) {
     tool({
       name: "read_authorized_contract",
       description:
-        "Lit le contrat de cette tentative : objectif, instruction, exclusions et critères. Aucun autre contrat n'est accepté.",
-      parameters: z.object({}),
-      execute: async () => readAuthorizedContract(d8),
+        "Lit une page du contrat de cette tentative. 64 000 caractères au plus. La suite reprend l'empreinte renvoyée. Aucun autre contrat n'est accepté.",
+      parameters: z.object(page),
+      execute: async (args) => readAuthorizedContract(d8, args),
     }),
     tool({
       name: "read_sdk_original_report",
       description:
-        "Lit le rapport SDK original conservé sur cette tentative. Ne remplace pas le rapport par un fichier du workspace.",
-      parameters: z.object({}),
-      execute: async () => readSdkOriginalReport(d8),
+        "Lit une page du rapport SDK original de cette tentative. 64 000 caractères au plus. byteLength est le nombre d'octets UTF-8 du texte entier, charLength son nombre de caractères. La suite reprend nextCharOffset et contentSha256. Ne remplace pas le rapport par un fichier du workspace.",
+      parameters: z.object(page),
+      execute: async (args) => readSdkOriginalReport(d8, args),
     }),
     tool({
       name: "read_held_production",
@@ -88,15 +95,16 @@ export async function buildNoraD8EvidenceTools(scope: D8ToolBuildScope) {
         "Lit une production Git déjà détenue par cette tentative, à son chemin et son commit enregistrés. Un dépôt, un SHA ou une tentative fournis en plus sont ignorés.",
       parameters: z.object({
         path: z.string().min(1).max(400),
+        ...page,
       }),
-      execute: async (args) => readHeldProduction(d8, args.path),
+      execute: async (args) => readHeldProduction(d8, args.path, args),
     }),
     tool({
       name: "read_studio_qualification",
       description:
-        "Lit le verdict et les limites Studio de cette tentative. Ce n'est pas un avis Nora et cela ne modifie pas la qualification.",
-      parameters: z.object({}),
-      execute: async () => readStudioQualification(d8),
+        "Lit une page du verdict et des limites Studio de cette tentative. Ce n'est pas un avis Nora et cela ne modifie pas la qualification.",
+      parameters: z.object(page),
+      execute: async (args) => readStudioQualification(d8, args),
     }),
   ];
 }

```

## Test créé

```diff
diff --git a/projects/sfia-studio-next/web/tests/unit/text-read-window.test.ts b/projects/sfia-studio-next/web/tests/unit/text-read-window.test.ts
new file mode 100644
index 00000000..9cbec752
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/text-read-window.test.ts
@@ -0,0 +1,64 @@
+import { describe, expect, it } from "vitest";
+import { fitTextPayload, pageTextRead, utf8Bytes } from "@/domains/conversation/text-read-window";
+import { documentRevisionReadWindow } from "@/domains/conversation/d4-read-tools";
+import { GIT_FILE_READ_MAX_CHARS, pageGitTextRead } from "@/domains/conversation/git-read-tools";
+
+describe("common text window", () => {
+  it("keeps a smaller request smaller and caps at 64 000", () => {
+    const content = "é".repeat(70_000);
+    const small = pageTextRead({ content, maxChars: 20, remainingChars: 300_000 });
+    expect(small.ok && small.charsReturned).toBe(20);
+    expect(small.ok && small.excerpt).toBe("é".repeat(20));
+    expect(small.ok && utf8Bytes(small.excerpt)).toBe(40);
+    const nominal = pageTextRead({ content, remainingChars: 300_000 });
+    expect(nominal.ok && nominal.charsReturned).toBe(64_000);
+    expect(nominal.ok && nominal.coverage).toBe("PARTIAL");
+    expect(nominal.ok && nominal.nextCharOffset).toBe(64_000);
+    const asked = pageTextRead({ content, maxChars: 250_000, remainingChars: 300_000 });
+    expect(asked.ok).toBe(false);
+  });
+
+  it("reads a long text to the end without loss or duplication", () => {
+    const content = `BEGIN\n${"x".repeat(130_000)}\nEND`;
+    let offset = 0;
+    let gathered = "";
+    const pages: string[] = [];
+    for (let step = 0; step < 8; step += 1) {
+      const page = pageTextRead({ content, charOffset: offset, remainingChars: 300_000 });
+      expect(page.ok).toBe(true);
+      if (!page.ok) return;
+      pages.push(page.excerpt);
+      gathered += page.excerpt;
+      if (page.nextCharOffset == null) {
+        expect(page.coverage).toBe("PARTIAL");
+        break;
+      }
+      offset = page.nextCharOffset;
+    }
+    expect(gathered).toBe(content);
+    expect(pages[0]?.startsWith("BEGIN")).toBe(true);
+    expect(gathered.endsWith("END")).toBe(true);
+    expect(pageTextRead({ content, charOffset: content.length + 1, remainingChars: 100 }).ok).toBe(false);
+    expect(pageTextRead({ content, remainingChars: 0 }).ok).toBe(false);
+  });
+
+  it("fits the serialized payload before charging the budget", () => {
+    const fitted = fitTextPayload({
+      remainingChars: 80,
+      excerpt: "x".repeat(64_000),
+      compose: (excerpt) => ({ content: excerpt, marker: "meta" }),
+    });
+    expect(fitted.ok).toBe(true);
+    if (!fitted.ok) return;
+    expect(fitted.charsCharged).toBeLessThanOrEqual(80);
+    expect(JSON.stringify(fitted.payload).length).toBe(fitted.charsCharged);
+  });
+
+  it("does not raise the nominal D4 or Git window", () => {
+    expect(documentRevisionReadWindow(undefined, 300_000)).toBe(64_000);
+    expect(documentRevisionReadWindow(1_000, 300_000)).toBe(1_000);
+    expect(GIT_FILE_READ_MAX_CHARS).toBe(64_000);
+    const git = pageGitTextRead({ content: "y".repeat(10), maxChars: 4, remainingChars: 300_000 });
+    expect(git.ok && git.charsReturned).toBe(4);
+  });
+});

```
