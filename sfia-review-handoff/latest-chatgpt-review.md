# Review Pack — N07 livraison RECETTE

Date : 13/12/2026, 14:08 CET
Base de l'intervention : 5f23946979a665a5421928d4b66b73c204c3c999
Branche : feat/next-realization-bilan
Tip de branche : 734a701338e572be0dda15041e75774fbde7049f
Candidat servi en RECETTE : 3592043f2f70819174ee20ec8ed52676b6931ef3
Arbre web servi : 1ef71e65cce12be061dbc6dd7537264e8a794a9f
Le commit 734a70133 ne change que la documentation. L'arbre web est celui de 3592043f2.
Pack mono-cycle depuis 5f239469. Aucun handoff précédent recopié.

## Git Truth

Worktree de construction : /Users/morris/Projects/sfia-wt-next-governed-realization
Départ propre hors .tmp-sfia-review/. origin/main 3532536d, ancêtre.
Handoff initial 6d775f59a110120d65e891b56b1a45cee9e5cf85, blob 8c4fca1f32167dbdd454e162bc9c1a81ac460deb.
Aucun rebase, amend, ni merge de main.
Lockfile et schema.ts identiques entre fe90fc85 et 3592043f2. Aucune migration.

## Décision Morris

Livrer N07 en RECETTE pour valider le bilan sur Procura. Les deux défauts de la revue de 5f239469 sont des prérequis bornés. La validation fonctionnelle et visuelle est faite par Morris après livraison.

## Corrections

1. Une réponse qui a enregistré un bilan est masquée en entier lorsque ce bilan n'est plus restituable, y compris si le texte a été reformulé. Le contrôle réutilise dependentSelectionRestricted, withheldAssistantMessageIds et maskDependentTurn. Il s'applique à listMessages, aux projections, et au rejeu COMPLETE. La correspondance exacte de chaînes n'est plus le mécanisme. L'effet enregistré reste. Le rétablissement du lien Git rend la réponse à nouveau lisible.
Oracle PostgreSQL : paraphrase sans les textes du bilan, retrait du dépôt complémentaire, message masqué, projection sans référence de bilan, rejeu COMPLETE sans le texte, une seule ligne, puis restauration.

2. La pièce ouverte porte la tentative et une séquence. Un changement de réalisation l'efface. Une réponse tardive dont la séquence ou la tentative ne correspondent plus n'est pas affichée. Le rendu exige la même tentative.
Oracle : openedPieceStillCurrent, raccordé dans CursorRealizationSurface avant setOpenedPiece.

## Tests

realization-bilan.pg.test.ts : 17 PASS.
canonical-bilan-selection.test.ts : 2 PASS.
studio-qualification-rights.pg.test.ts : 2 PASS.
realization-dossier.test.ts : 18 PASS.
ml5-c24-fencing-lease.pg.test.ts : 1 PASS.
tsc : 0 erreur src, 119 diagnostics historiques tests.
git diff --check propre.

## RECETTE

Avant : worktree /Users/morris/Projects/sfia-wt-next-recette-continuity-20261213, SHA fe90fc85, BUILD_ID CFfpaMBzm6E9HZ0O0Z2fd, PID 43309, port 3200.
Base : 127.0.0.1:5434, sfia_next_recette_ml4, conteneur sfia-next-recette-pg. Aucune tentative DISPATCHED.
Sauvegarde : ~/.local/share/sfia-studio-next/backups/recette-before-n07-20261213-140540/sfia_next_recette_ml4.dump
Taille 2811033 octets. SHA-256 4841daf2be51741e67df25906cac5f780db261d31829a08e0ff5a4da3a20bab4.
pg_restore -l : 414 lignes de table des matières. Restauration complète non exécutée.
Script et plist précédents copiés dans le même dossier.

Worktree servi : /Users/morris/Projects/sfia-wt-next-recette-n07-20261213, détaché à 3592043f2.
Build servi : XUY4B3TKHekRUKiJqn0ri.
Processus : next-server PID 13069, parent 13045, next start, cwd le web de ce worktree.
URL : http://127.0.0.1:3200
GET /login : 200.
GET /api/projects/{id} sans session : 401.
Modes au démarrage : cursor=LIVE, github=REAL, lane=RECETTE. STUDIO_E2E et la connexion de test ne sont pas armés par le script.
Ancien worktree conservé.

Comptages identiques avant et après : projets 34, messages 1027, tentatives 21, contrats 22, handoffs 8, qualifications 5, décisions 36, liens Git 23.
Aucune nouvelle tentative. Aucun dispatch. Aucun appel Nora LIVE par l'intégrateur.

DEV : processus 68446 non redémarré, port 3100, /login 200. Son worktree de construction a reçu les corrections, donc le code servi par next dev a pu être rechargé. Ce n'est pas un redémarrage ni un changement de base.

## Procura

Projet proj_5b3c6334-f42a-44cd-b157-17e50ca04256, nom Procura.
Réalisation proposée : efx_f0794e2e-6c6b-45eb-b894-858eef5239da, statut COMPLETED.
Contrat tctr_1ae64eff-1826-4447-af1d-fb5d677b4afb, version 2, titre « Document technique sur les refus d’approbation Procura ».
Review Handoff de cette tentative : INCOMPLETE. Aucune qualification canonique de bilan n'a été ajoutée.
Une autre tentative terminée, efx_39ad4b2b-f398-49b1-bd80-f0981e60a908, a un Review Handoff RECEIVED si Morris veut ouvrir un original déjà reçu.

## Guide Morris

Adresse : http://127.0.0.1:3200
SHA servi : 3592043f2f70819174ee20ec8ed52676b6931ef3
Build : XUY4B3TKHekRUKiJqn0ri

1. Se connecter avec GitHub.
2. Ouvrir Procura.
3. Ouvrir Exécution, puis le suivi de la tentative efx_f0794e2e.
4. Demander le bilan à Nora. Le compositeur s'ouvre dans Travail, sans envoi automatique.
5. Demander le bilan dans la conversation. Observer l'activité réelle.
6. Après enregistrement, ouvrir « Consulter · Bilan de la réalisation ».
7. Dans Résultats et preuves, parcourir Analyse Nora, Livrables et vérifications, Sources et preuves.
8. Ouvrir le contrat et les pièces disponibles. Le handoff de cette tentative est INCOMPLETE.
9. Revenir dans Travail pour en discuter. La consultation ne doit pas régénérer le bilan.

Ne pas modifier les droits du projet pour produire une capture.

## Rollback

Restaurer le script et le plist depuis le dossier de sauvegarde, puis relancer le LaunchAgent com.sfia.studio.next.recette.ml4d-ux004. L'ancien worktree et le build CFfpaMBzm6E9HZ0O0Z2fd restent en place. Pas de restauration automatique de la base. Aucune mutation de données n'a été faite.

## Matrice

REC-01 PASS. Paraphrase masquée. Pièce liée à la tentative.
REC-02 PASS. SHA 3592043f2 figé et servi.
REC-03 PASS. Lockfile et schéma identiques à fe90fc85.
REC-04 PASS pour la sauvegarde lisible. Restauration complète non exécutée.
REC-05 PASS. Ports, bases et processus distincts.
REC-06 PASS. Comptages identiques. Procura relu sans écriture.
REC-07 PASS. Build XUY4B3TKHekRUKiJqn0ri sur le port 3200.
REC-08 PASS. LIVE/REAL au démarrage. Aucun dispatch nouveau.
REC-09 PASS pour le démarrage, /login 200 et l'API 401. Pas une preuve du bilan.
REC-10 PASS. Guide sur une tentative réelle.
REC-11 PASS après publication de ce pack.

## Verdict

RECETTE DELIVERED — MORRIS VALIDATION PENDING
READY WITH RESERVES
HUMAN FUNCTIONAL VALIDATION PENDING
HUMAN UX VALIDATION PENDING
Cycle 3 non reçu. Cycle 4 NOT OPENED. NO RELEASE. NOT ADOPTED.

## Diff intégral depuis 5f239469

Lignes de contexte vidées : 17

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index 1d5a869df..c0861a358 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 19. Livraison RECETTE N07 — 13/12/2026
+
+La revue de `5f239469` laissait deux écarts. Une réponse reformulée n'était protégée que par une correspondance de chaînes. Une pièce ouverte ne portait pas la tentative. Les deux sont repris sur les mécanismes existants. La base RECETTE n'a pas été migrée. CA07 reste LIVE NOT RUN.
+
 ## 18. Cycle 3 N07 — parcours du bilan — 13/12/2026

 Le bail de restitution échouait parce que l'état planté conservait `restitutionCompletedAt` d'une tentative déjà close. La fixture retire ce marqueur pour un état intermédiaire réel. Le runtime ne rouvre pas une restitution close. Les droits dérivés couvrent Git, les documents du projet et le contrat exact, en plus des autres réalisations. CA07 / S6 reste LIVE NOT RUN.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index cb9d063ec..7c8e4191c 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 49. N07 livré en RECETTE — 13/12/2026
+
+Morris valide le comportement et l'IHM sur Procura en RECETTE. Le candidat figé est `3592043f2`. La base `sfia_next_recette_ml4` a été sauvegardée avant la bascule. Les comptages de projets, messages, tentatives, contrats, handoffs, qualifications et décisions sont identiques avant et après. La tentative `efx_f0794e2e` reste COMPLETED. Cycle 4 non ouvert. Réception non prononcée.
+
 ## 48. N07 cycle 3 — finalisation du parcours — 13/12/2026

 La référence `bilan` est posée sur le tour après enregistrement. Travail l'ouvre par la lecture canonique. Le message ne recopie plus la synthèse. Si le texte devient restreint, la relecture du message le retire. Une lecture tardive ne se rend pas sous une autre tentative. Le contrat visuel V0.13 a été relu : synthèse, quatre sections, inventaire, pièces. La validation visuelle du runtime servi reste à Morris. Cycle 4 non ouvert.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 993a980e8..d90f3ff61 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 livré en RECETTE pour validation Morris
+
+RECETTE sert `3592043f2` sur http://127.0.0.1:3200, build `XUY4B3TKHekRUKiJqn0ri`, processus 13069. Les données Procura sont inchangées. Une réponse qui dépend d'un bilan restreint est masquée en entier. Une pièce ouverte reste liée à sa réalisation. La validation fonctionnelle et visuelle reste à Morris. NO RELEASE.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 3, finalisation du parcours

 Le message annonce le bilan et porte une référence stable vers la tentative. La visionneuse de Travail lit cette référence. Un droit retiré retire les textes du bilan du message conservé. Résultats n'affiche pas la lecture d'une autre tentative. Version `0.0.0-dev`. NO RELEASE. Validation visuelle humaine encore attendue. Cycle 4 non ouvert.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 2265be2fa..6674d519c 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 en RECETTE, validation Morris en attente
+
+Une paraphrase dépendant d'un bilan dont une source Git est retirée est masquée, y compris au rejeu COMPLETE. La pièce affichée porte la tentative sélectionnée. RECETTE `3592043f2` sert Procura sans nouvelle tentative. Nora LIVE n'a pas été appelée par l'intégrateur.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 3, finalisation, validation visuelle en attente

 La référence du bilan, le retrait du texte restreint dans le message, et le refus d'une lecture tardive sont exercés hors navigateur. Playwright 3101 a démarré, puis le scénario Travail existant n'a pas trouvé le texte `deterministic-fixture`. Les écrans du bilan restent à observer sur DEV. Réception non prononcée.
diff --git a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
index b6c30af2d..8d84c6875 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
@@ -61,6 +61,15 @@ function listCaption(list: FactList | undefined, emptyLabel: string): string {
   return list.items.join(", ");
 }

+export function openedPieceStillCurrent(input: {
+  pieceAttemptId: string;
+  selectedAttemptId: string | null;
+  requestSeq: number;
+  currentSeq: number;
+}): boolean {
+  return input.requestSeq === input.currentSeq && input.selectedAttemptId === input.pieceAttemptId;
+}
+
 export function bilanReadMatchesSelection(input: {
   requestAttemptId: string;
   selectedAttemptId: string | null;
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 9fa7a7ba5..58778fc61 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -31,7 +31,7 @@ import {
   preEffectResumeOpen,
   resumablePreparedAttempt,
 } from "./realization-presentation";
-import { CanonicalBilanReading, bilanReadMatchesSelection, type CanonicalBilanReadingData } from "./CanonicalBilanReading";
+import { CanonicalBilanReading, bilanReadMatchesSelection, openedPieceStillCurrent, type CanonicalBilanReadingData } from "./CanonicalBilanReading";
 import {
   RealizationBilan,
   type RealizationAnalysisView,
@@ -505,7 +505,8 @@ export function CursorRealizationSurface(props: {
   const [canonicalReading, setCanonicalReading] = useState<CanonicalBilanReadingData | null>(null);
   const bilanReadSeq = useRef(0);
   const bilanSelectionRef = useRef<string | null>(null);
-  const [openedPiece, setOpenedPiece] = useState<string | null>(null);
+  const [openedPiece, setOpenedPiece] = useState<{ attemptId: string; text: string } | null>(null);
+  const pieceReadSeq = useRef(0);
   const [bilanTab, setBilanTab] = useState<BilanTab>(props.referencePreview?.tab ?? "synthese");
   const [status, setStatus] = useState("");
   const [statusExact, setStatusExact] = useState("");
@@ -926,6 +927,8 @@ export function CursorRealizationSurface(props: {
     }
     const requestSeq = ++bilanReadSeq.current;
     bilanSelectionRef.current = attempt.attemptId;
+    pieceReadSeq.current += 1;
+    setOpenedPiece(null);
     setSelectedAttempt(attempt);
     setBusy(true);
     try {
@@ -2296,7 +2299,7 @@ export function CursorRealizationSurface(props: {
           <div className="fig-results-dossier" data-testid="results-dossier">
             {canonicalReading && selectedAttempt && canonicalReading.identity.attemptId === selectedAttempt.attemptId ? (
               <>
-              {openedPiece ? <pre data-testid="canonical-piece">{openedPiece}</pre> : null}
+              {openedPiece && openedPiece.attemptId === selectedAttempt.attemptId ? <pre data-testid="canonical-piece">{openedPiece.text}</pre> : null}
               <CanonicalBilanReading
                 reading={canonicalReading}
                 onOpenContract={() => {
@@ -2307,20 +2310,30 @@ export function CursorRealizationSurface(props: {
                   }
                 }}
                 onOpenPiece={(piece) => {
+                  const attemptId = selectedAttempt.attemptId;
+                  const requestSeq = ++pieceReadSeq.current;
+                  const accept = (text: string) => {
+                    if (!openedPieceStillCurrent({
+                      pieceAttemptId: attemptId,
+                      selectedAttemptId: bilanSelectionRef.current,
+                      requestSeq,
+                      currentSeq: pieceReadSeq.current,
+                    })) return;
+                    setOpenedPiece({ attemptId, text });
+                  };
                   if (piece === "sdk") {
                     const access = selectedAttempt.live.tripleRestitution?.sdk?.currentAccess;
                     const blocked = access === "inaccessible" || access === "unidentified" || access === "not_collected";
                     const text = selectedAttempt.live.sdkOriginalReport?.originalText?.trim();
-                    setOpenedPiece(!text || blocked ? "Rapport SDK non accessible." : text);
+                    accept(!text || blocked ? "Rapport SDK non accessible." : text);
                     return;
                   }
-                  void fetch(`/api/projects/${props.projectId}/realization/attempts/${selectedAttempt.attemptId}/handoff`)
+                  void fetch(`/api/projects/${props.projectId}/realization/attempts/${attemptId}/handoff`)
                     .then((res) => res.json())
-                    .then((body: { handoff?: { reportMarkdown?: string | null } | null; currentAccess?: string }) => {
-                      const text = body.handoff?.reportMarkdown?.trim();
-                      setOpenedPiece(text || "Review Handoff non accessible.");
+                    .then((body: { handoff?: { reportMarkdown?: string | null } | null }) => {
+                      accept(body.handoff?.reportMarkdown?.trim() || "Review Handoff non accessible.");
                     })
-                    .catch(() => setOpenedPiece("La lecture du Review Handoff a échoué."));
+                    .catch(() => accept("La lecture du Review Handoff a échoué."));
                 }}
                 onDiscuss={() => {
                   props.onDiscussWithNora?.({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 4d5b86aa2..9b8ddc21e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -529,39 +529,6 @@ export async function listMessages(pilotId: string, preparationId: string) {
   // E07 — project technical mission dumps as métier text (no DB rewrite).
   const hidden = await withheldDerivedStatements(pilotId, preparationId);
   const masked = await withheldAssistantMessageIds(pilotId, ctx.conversation.id);
-  const commands = await db
-    .select({
-      assistantMessageId: conversationTurnCommands.assistantMessageId,
-      resultJson: conversationTurnCommands.resultJson,
-    })
-    .from(conversationTurnCommands)
-    .where(eq(conversationTurnCommands.conversationId, ctx.conversation.id));
-  const bilanAttemptByMessage = new Map<string, string>();
-  for (const command of commands) {
-    if (!command.assistantMessageId || !command.resultJson) continue;
-    try {
-      const parsed = JSON.parse(command.resultJson) as { realizationBilan?: { attemptId?: string } };
-      if (parsed.realizationBilan?.attemptId) {
-        bilanAttemptByMessage.set(command.assistantMessageId, parsed.realizationBilan.attemptId);
-      }
-    } catch {
-      /* ignore */
-    }
-  }
-  const { redactRestrictedBilanText } = await import("@/domains/proofs/realization-bilan");
-  const redacted = new Map<string, string>();
-  if (ctx.project?.id) {
-    for (const [messageId, attemptId] of bilanAttemptByMessage) {
-      const row = rows.find((item) => item.id === messageId);
-      if (!row || row.role !== "assistant") continue;
-      redacted.set(messageId, await redactRestrictedBilanText({
-        pilotId,
-        projectId: ctx.project.id,
-        attemptId,
-        content: row.content,
-      }));
-    }
-  }
   return rows.map((m) => {
     if (masked.has(m.id)) {
       return {
@@ -591,8 +558,7 @@ export async function listMessages(pilotId: string, preparationId: string) {
           "Cette entrée est un suivi de mission. Ce n'est pas une réponse de Nora.",
       };
     }
-    const bilanContent = redacted.get(m.id);
-    return { ...m, content: redactRestrictedText(bilanContent ?? m.content, hidden) };
+    return { ...m, content: redactRestrictedText(m.content, hidden) };
   });
 }

@@ -753,6 +719,7 @@ export async function listTurnProjections(pilotId: string, preparationId: string
     if (!row.assistantMessageId || !row.resultJson) continue;
     const proj = extractTurnProjectionFromResultJson(row.resultJson);
     if (!proj) continue;
+    const bilanRestricted = await dependentSelectionRestricted(pilotId, row.resultJson);
     // E07 — surface durable Studio effect alongside turnProjection (sibling in resultJson).
     let pilotageEffect: TurnResult["pilotageEffect"] = null;
     let knowledgeEffects: TurnResult["knowledgeEffects"] = undefined;
@@ -778,13 +745,14 @@ export async function listTurnProjections(pilotId: string, preparationId: string
     }
     out.push({
       ...proj,
+      references: bilanRestricted ? proj.references.filter((reference) => reference.kind !== "bilan") : proj.references,
       messageId: proj.messageId ?? row.assistantMessageId,
       turnCommandId: proj.turnCommandId ?? row.id,
       finalized: proj.finalized || row.status === "COMPLETE",
       status: proj.status || row.status,
       pilotageEffect,
-      ...(contractPreparation ? { contractPreparation } : {}),
-      ...(knowledgeEffects ? { knowledgeEffects } : {}),
+      ...(contractPreparation && !bilanRestricted ? { contractPreparation } : {}),
+      ...(knowledgeEffects && !bilanRestricted ? { knowledgeEffects } : {}),
     });
   }
   if (!ctx.project) return out;
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
index 67d7c7161..627a541c3 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
@@ -188,17 +188,42 @@ function attemptIdsConsultedByTurn(resultJson: string | null | undefined): strin
   return [...ids];
 }

-/** A turn whose own binding or an actually introduced source is no longer consultable. */
+function bilanAttemptIdFromResult(resultJson: string | null | undefined): string | null {
+  if (!resultJson) return null;
+  try {
+    const parsed = JSON.parse(resultJson) as { realizationBilan?: { attemptId?: string } };
+    const attemptId = parsed.realizationBilan?.attemptId;
+    return typeof attemptId === "string" && attemptId.trim() ? attemptId : null;
+  } catch {
+    return null;
+  }
+}
+
+async function recordedBilanRestricted(pilotId: string, resultJson: string | null | undefined): Promise<boolean> {
+  const attemptId = bilanAttemptIdFromResult(resultJson);
+  if (!attemptId) return false;
+  const attempt = (
+    await db
+      .select({ projectId: effectAttempts.projectId, pilotId: effectAttempts.pilotId })
+      .from(effectAttempts)
+      .where(eq(effectAttempts.id, attemptId))
+      .limit(1)
+  )[0];
+  if (!attempt || attempt.pilotId !== pilotId) return true;
+  const { isCanonicalBilanRestricted } = await import("@/domains/proofs/realization-bilan");
+  return isCanonicalBilanRestricted({ pilotId, projectId: attempt.projectId, attemptId });
+}
+
+/** A turn whose own binding, an introduced source, or its recorded bilan can no longer be restituted. */
 export async function dependentSelectionRestricted(
   pilotId: string,
   resultJson: string | null | undefined,
 ): Promise<boolean> {
   const attemptIds = attemptIdsConsultedByTurn(resultJson);
-  if (attemptIds.length === 0) return false;
   for (const attemptId of attemptIds) {
     if (!(await attemptStillConsultable(pilotId, attemptId))) return true;
   }
-  return false;
+  return recordedBilanRestricted(pilotId, resultJson);
 }

 /**
@@ -230,6 +255,7 @@ export async function withheldAssistantMessageIds(
       }
       if (!allowed) blocked = true;
     }
+    if (!blocked && await recordedBilanRestricted(pilotId, turn.resultJson)) blocked = true;
     if (blocked) masked.add(turn.assistantMessageId);
   }
   return masked;
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 6b516c1a1..872154f78 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -269,52 +269,14 @@ export async function readRealizationBilan(input: { pilotId: string; projectId:
   };
 }

-/** Remove a restricted bilan's texts from a stored reply. The row stays. The caller receives only the redacted text. */
-export async function redactRestrictedBilanText(input: {
+/** True when the canonical bilan exists and its text must not be restituted. The row stays. */
+export async function isCanonicalBilanRestricted(input: {
   pilotId: string;
   projectId: string;
   attemptId: string;
-  content: string;
-}): Promise<string> {
-  const row = (
-    await db
-      .select()
-      .from(realizationQualifications)
-      .where(and(
-        eq(realizationQualifications.attemptId, input.attemptId),
-        eq(realizationQualifications.projectId, input.projectId),
-        eq(realizationQualifications.pilotId, input.pilotId),
-      ))
-      .limit(1)
-  )[0];
-  const bilan = row ? parseBilan(row.noraAnalysisMarkdown) : null;
-  if (!bilan) return input.content;
-  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
-  const access = await resolveStudioRestitutionAccess({
-    pilotId: input.pilotId,
-    projectId: input.projectId,
-    attemptId: input.attemptId,
-  });
-  const derived = await derivedSourcesRestricted(bilan, input.pilotId, input.projectId, input.attemptId);
-  if (access.contentAuthorized && !derived) return input.content;
-  const hidden = [
-    bilan.synthesis,
-    bilan.analysis,
-    bilan.gaps,
-    bilan.impact,
-    bilan.recommendation,
-    ...bilan.complements.flatMap((item) => [item.title, item.content]),
-    ...bilan.rectifications.flatMap((item) => [
-      item.previous.synthesis,
-      item.previous.analysis,
-      item.previous.gaps,
-      item.previous.impact,
-      item.previous.recommendation,
-    ]),
-  ].filter((part) => part.trim().length >= 12);
-  let content = input.content;
-  for (const part of hidden) content = content.split(part).join("");
-  return content.replace(/\n{3,}/g, "\n\n").trim();
+}): Promise<boolean> {
+  const read = await readRealizationBilan(input);
+  return read.found && read.restricted;
 }

 function operationWasRecorded(bilan: RealizationBilan, admission: BilanAdmission): boolean {
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
index a38126e30..dbdb719d2 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
@@ -37,7 +37,7 @@ import {
 } from "@/domains/proofs/realization-bilan";
 import { admitConsultationExtension } from "@/domains/conversation/consultation-budget";
 import { readRecordedRealization } from "@/domains/conversation/realization-discovery-tools";
-import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
+import { listMessages, listTurnProjections, postUserMessageAndNora } from "@/domains/conversation/service";
 import { registerScriptedRealizationBilan, clearScriptedRealizationBilans, readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
 import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { createProjectCommand } from "@/domains/preparation/create-project";
@@ -445,9 +445,8 @@ describe("canonical realization bilan", () => {
     expect(turn.turnProjection?.references?.some((reference) => reference.kind === "bilan" && reference.resourceId === spoken.attemptId)).toBe(true);
     const stored = await readRealizationBilan(spoken);
     expect(stored.found && !stored.restricted && stored.bilan.recommendation).toBe("Issue du tour.");
-    await db.update(messages).set({
-      content: `Bilan enregistré.\n\n${body.synthesis}\n${body.analysis}`,
-    }).where(eq(messages.id, turn.assistantMessageId!));
+    const paraphrase = "Nora retient que le travail documentaire est publié et que les arbitrages restent ouverts.";
+    await db.update(messages).set({ content: paraphrase }).where(eq(messages.id, turn.assistantMessageId!));
     await db.update(effectAttempts).set({
       planJson: JSON.stringify({
         kind: "CURSOR_EXECUTION",
@@ -460,9 +459,9 @@ describe("canonical realization bilan", () => {
     }).where(eq(effectAttempts.id, spoken.attemptId));
     const hidden = await listMessages(spoken.pilotId, spoken.preparationId);
     const assistant = hidden.find((item) => item.id === turn.assistantMessageId);
+    expect(assistant?.content ?? "").not.toContain(paraphrase);
     expect(assistant?.content ?? "").not.toContain(body.synthesis);
-    expect(assistant?.content ?? "").not.toContain(body.analysis);
-    expect(assistant?.content ?? "").toContain("Bilan enregistré.");
+    expect("withheld" in (assistant ?? {}) && (assistant as { withheld?: boolean }).withheld).toBe(true);
   });

   it("does not duplicate two concurrent complements or two rectifications of the same state", async () => {
@@ -1094,4 +1093,94 @@ describe("canonical realization bilan", () => {
     expect(rectified.bilan.rectifications).toHaveLength(1);
     expect(rectified.bilan.recommendation).toBe(body.recommendation);
   });
+
+  it("masks a paraphrased reply when a complementary git source is withdrawn", async () => {
+    const world = await seed();
+    const authId = newId("iauth");
+    const repositoryId = newId("arepo");
+    await db.insert(integrationAuthorizations).values({
+      id: authId,
+      pilotId: world.pilotId,
+      provider: "github",
+      status: "CONNECTED",
+      metadataJson: "{}",
+    });
+    await db.insert(authorizedRepositories).values({
+      id: repositoryId,
+      pilotId: world.pilotId,
+      authorizationId: authId,
+      owner: "studio",
+      name: "notes",
+      fullName: `studio/notes-${repositoryId.slice(-6)}`,
+      status: "ACTIVE",
+    });
+    await db.insert(projectGitLinks).values({
+      id: newId("glink"),
+      projectId: world.projectId,
+      pilotId: world.pilotId,
+      repositoryId,
+      status: "ATTACHED",
+    });
+    const fence = await fenceFor(world);
+    const created = await recordBilan({
+      ...world,
+      write: { operation: "create", ...body },
+      consulted: [{ ref: `git-file:${repositoryId}:notes/cadrage.md@main`, kind: "GIT", coverage: "CONSULTED", versionOrSha: "main" }],
+      turnFence: fence,
+    });
+    expect(created.result).toBe("created");
+    const paraphrase = "Le document est en ligne et les choix métier restent ouverts.";
+    const messageId = newId("msg");
+    const convs = await db.select().from(conversations).where(eq(conversations.preparationId, world.preparationId));
+    const conv = convs.find((item) => item.id !== world.conversationId) ?? convs[0]!;
+    await db.insert(messages).values({
+      id: messageId,
+      conversationId: conv.id,
+      role: "assistant",
+      content: paraphrase,
+      status: "COMPLETE",
+      ordinal: 1,
+    });
+    const command = (await db.select().from(conversationTurnCommands).where(eq(conversationTurnCommands.id, fence.commandId)))[0]!;
+    const previous = JSON.parse(command.resultJson || "{}") as Record<string, unknown>;
+    await db.update(conversationTurnCommands).set({
+      conversationId: conv.id,
+      status: "COMPLETE",
+      assistantMessageId: messageId,
+      clientTurnKey: "replay-paraphrase",
+      requestFingerprint: turnFingerprint("Reprendre la réponse"),
+      resultJson: JSON.stringify({
+        ...previous,
+        realizationBilan: {
+          result: "created",
+          attemptId: world.attemptId,
+          contentFingerprint: "a".repeat(64),
+          reason: null,
+        },
+      }),
+    }).where(eq(conversationTurnCommands.id, fence.commandId));
+    const visible = await listMessages(world.pilotId, world.preparationId);
+    expect(visible.find((item) => item.id === messageId)?.content).toContain(paraphrase);
+    await db.update(projectGitLinks).set({ status: "DETACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
+    const hidden = await listMessages(world.pilotId, world.preparationId);
+    const masked = hidden.find((item) => item.id === messageId);
+    expect(masked?.content ?? "").not.toContain(paraphrase);
+    expect(masked?.content ?? "").not.toContain(body.synthesis);
+    expect("withheld" in (masked ?? {})).toBe(true);
+    const projections = await listTurnProjections(world.pilotId, world.preparationId);
+    expect(projections.some((item) => item.references?.some((reference) => reference.kind === "bilan"))).toBe(false);
+    const replay = await postUserMessageAndNora(world.pilotId, world.preparationId, "Reprendre la réponse", {
+      clientTurnKey: "replay-paraphrase",
+    });
+    expect(replay.idempotentReplay).toBe(true);
+    expect(JSON.stringify(replay)).not.toContain(paraphrase);
+    expect(JSON.stringify(replay)).not.toContain(body.synthesis);
+    const rows = await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId));
+    expect(rows).toHaveLength(1);
+    await db.update(projectGitLinks).set({ status: "ATTACHED" }).where(eq(projectGitLinks.repositoryId, repositoryId));
+    const restored = await listMessages(world.pilotId, world.preparationId);
+    expect(restored.find((item) => item.id === messageId)?.content).toContain(paraphrase);
+    const readable = await readRealizationBilan(world);
+    expect(readable.found && !readable.restricted).toBe(true);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/canonical-bilan-selection.test.ts b/projects/sfia-studio-next/web/tests/unit/canonical-bilan-selection.test.ts
index 3bd414dc2..c3e8e7ace 100644
--- a/projects/sfia-studio-next/web/tests/unit/canonical-bilan-selection.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/canonical-bilan-selection.test.ts
@@ -1,5 +1,5 @@
 import { describe, expect, it } from "vitest";
-import { bilanReadMatchesSelection } from "@/components/figma/CanonicalBilanReading";
+import { bilanReadMatchesSelection, openedPieceStillCurrent } from "@/components/figma/CanonicalBilanReading";

 describe("canonical bilan selection", () => {
   it("rejects a late reading once another attempt is current", () => {
@@ -22,4 +22,25 @@ describe("canonical bilan selection", () => {
       currentSeq: 2,
     })).toBe(true);
   });
+
+  it("rejects a piece that belongs to another attempt or an older request", () => {
+    expect(openedPieceStillCurrent({
+      pieceAttemptId: "attempt-a",
+      selectedAttemptId: "attempt-b",
+      requestSeq: 2,
+      currentSeq: 2,
+    })).toBe(false);
+    expect(openedPieceStillCurrent({
+      pieceAttemptId: "attempt-a",
+      selectedAttemptId: "attempt-a",
+      requestSeq: 1,
+      currentSeq: 2,
+    })).toBe(false);
+    expect(openedPieceStillCurrent({
+      pieceAttemptId: "attempt-b",
+      selectedAttemptId: "attempt-b",
+      requestSeq: 2,
+      currentSeq: 2,
+    })).toBe(true);
+  });
 });
```
