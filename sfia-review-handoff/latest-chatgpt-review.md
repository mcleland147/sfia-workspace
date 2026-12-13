# Review Pack — N07 régularisation et livraison RECETTE

Date : 13/12/2026, 20:56 Europe/Paris
Profil : CRITICAL
Cycle : 8 — Delivery
Base : 9ceaf2f84921df8296715c0c6a1cfe2f26f68213
Candidat DEV publié : 53f6b44bb0dbb36623143e549ca088a249ba0c0c
Arbre web : 6f621bd9b7362c041fc7f7bc1f16ab79e6ebc3cd
origin/main : 3532536d2a224611e99ea77f83d17d3880c1f7ca
Documentation : 02aa7fc568e103baf74e411c3bd94b5d67e1de3b
Handoff d'entrée : 0b67d55b62fa09bd3f65da67ca25e416f0e08f65
Blob d'entrée : 26f9fe7fec9c7eb4158389a41a9ead8269505354

Avant de répondre à Morris, ChatGPT doit lire sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md, au SHA de cette publication, et le candidat feat/next-realization-bilan à 53f6b44bb0dbb36623143e549ca088a249ba0c0c. Le rapport Cursor ne remplace ni le code distant ni le Review Handoff. Aucun résultat ne vaut réception.

## Git d'entrée

Branche feat/next-realization-bilan alignée sur origin à 9ceaf2f84. Arbre web 54a58853. Seul fichier non versionné : .tmp-sfia-review/. Aucun rebase, aucun amend.

## Environnements

DEV : http://127.0.0.1:3100, PID 95067, next dev, worktree de construction. Lane DEV dans .env.local, PostgreSQL 127.0.0.1:5433/sfia_next_dev. Non redémarré. Pas de BUILD_ID de production.

RECETTE avant bascule : http://127.0.0.1:3200, PID 10496, next start, SHA da02885529c4beb4437dfbf21dc7790a1b949f2a, BUILD_ID 8vcV0oo16WAcmId1Yp5KD, worktree sfia-wt-next-recette-final-20261213. PostgreSQL 127.0.0.1:5434/sfia_next_recette_ml4. Schéma de code 032_human_expression_anchor. Aucune migration.

## Causes et corrections

Confinement. readConfinedWorkspaceFile traduisait toute exception de lstat en FILE_ABSENT. Une erreur de permission pouvait donc être acceptée comme une absence historique lorsqu'une empreinte existe. Seul ENOENT reste FILE_ABSENT. EACCES et les autres codes deviennent OPEN_FAILED. Le bilan restreint toujours ce motif. Test filesystem : répertoire chmod 0, raison OPEN_FAILED. Fichier absent : FILE_ABSENT.

Réponse terminale. composeTerminalBilanReply a été retiré. Le texte de Nora n'est plus réécrit. Après l'effet, Studio enregistre notice=projection et une phrase propriétaire. Cette phrase est affichée avec la projection du tour, et seulement lorsqu'un message assistant existe. Un tour sans message assistant ne porte pas cette phrase. Test PostgreSQL : le message stocké ne contient pas « Bilan enregistré. » ; la projection porte cette phrase. Ce n'est pas une observation navigateur du parcours LIVE.

Références. Les références structurées de Nora ne sont plus placées sous « Déclarés ». Elles restent avec leur origine. Un test déclaré propriétaire reste « Non établi » lorsqu'il n'est pas établi. Une production git-file:dépôt:chemin@commit peut être ouverte à cette référence. Si le commit lu diverge, le contenu n'est pas présenté comme la production demandée.

Continuité. Travail incrémente une séquence et compare la tentative courante avant d'afficher un rapport SDK, un Review Handoff ou une production. Le passage vers Travail depuis Exécution conserve l'identifiant de tentative.

Performance. Le cache de requête du candidat 9ceaf2f8 est conservé. isCanonicalBilanRestricted lit encore le bilan pour le premier contrôle de chaque tentative. Aucune session RECETTE authentifiée n'était disponible : le navigateur d'agent était sur la page de connexion DEV. Les durées de Procura n'ont pas été mesurées, ni avant ni après. PERF-01 reste ouvert.

Cognition. Le contrat d'outil du candidat précédent est conservé. Aucune production Nora LIVE n'a été lancée. COG-01 reste LIVE VALIDATION PENDING.

Contrat « En préparation ». Le libellé vient du statut DRAFT du contrat, distinct du statut COMPLETED de la tentative. La version courante n'est pas substituée lorsque la version autorisée n'est pas chargée.

Review Handoff. Exécution dit « Non collecté » lorsque la collecte courante n'a pas eu lieu. Le bilan dit « Reçu » ou « Reçu, incomplet » lorsqu'une ligne de handoff existe, et « consulté » lorsque Nora l'a consultée. Ces faits ne sont pas fusionnés. Le handoff historique rhf associé à la tentative Procura reste une ligne détenue, pas une absence.

## Mesures

| Scénario | Avant da0288552 | Après 53f6b44bb | Limite |
|---|---|---|---|
| P01 à P07, Procura et navigation | Non mesuré | Non mesuré | Pas de session authentifiée. Authentification non contournée. |
| Lectures répétées d'un même bilan dans un GET projet | Réduites par le cache de 9ceaf2f8 | Conservées | Pas de chronométrage mur |
| Réponse « Bilan enregistré » | Phrase ajoutée dans le texte | Phrase sur la projection, après le message assistant | Preuve PostgreSQL, pas navigateur |

## Tests

env sans DATABASE_URL ni STUDIO_LANE.

- tests/unit/bilan-draft.test.ts
- tests/unit/ml5-c13-d8-path-confine.test.ts
- tests/integration/realization-bilan.pg.test.ts

39 tests passés. Base de test isolée, lane DEV observée dans les événements. Typecheck produit : aucune erreur source. Les diagnostics historiques des tests n'ont pas été ré-audités. Build de production du worktree RECETTE : succès. BUILD_ID LUXgblMC1SCvdF5UC7Dx3. Le build n'a pas été fait dans le répertoire next dev.

## Fake / Real

Déterministe et PostgreSQL isolé : confinement, séparation du texte et de l'effet, projection après message assistant. Filesystem réel pour EACCES versus ENOENT. Build et processus RECETTE réels. Lecture des lignes Procura réelle, sans mutation. Navigateur authentifié : non exécuté. Nora LIVE : non exécutée. Git de production Procura : non ouvert dans une session. DETERMINISTIC PROVEN n'est pas une validation Morris.

## RECETTE livrée

URL : http://127.0.0.1:3200
PID : 61201
Mode : next start
SHA : 53f6b44bb0dbb36623143e549ca088a249ba0c0c
BUILD_ID : LUXgblMC1SCvdF5UC7Dx3
Worktree : /Users/morris/Projects/sfia-wt-next-recette-regularization-20261213
Version : 0.0.0-dev
Schéma : 032_human_expression_anchor
Migrations : aucune
/login : 200
/api/projects sans session : 404
/api/portfolio sans session : 401

Données après bascule : projets 34, messages 1035, tentatives 21, qualifications 6. Bilan rqual_e67d971b-6a23-4aad-967e-03c062e93ed1 : 6175 caractères. Message msg_a38ff5ce-7390-44f1-ab2c-b2a11b32dc61 : 1615 caractères. Tentative efx_f0794e2e-6c6b-45eb-b894-858eef5239da présente. Contrat tctr_1ae64eff-1826-4447-af1d-fb5d677b4afb version 2. Projet proj_5b3c6334-f42a-44cd-b157-17e50ca04256.

Sauvegarde : ~/.local/share/sfia-studio-next/backups/recette-before-regularization-20261213-205202.dump
Taille : 2856487 octets
SHA-256 : bf4a07fd44ed1b55ee86530de9bdb3abb60444fcd9f898b6375d2e4942c86f67
Liste d'archive : 414 lignes. Archive lisible. Restauration complète non exécutée.

Ancien candidat conservé : worktree sfia-wt-next-recette-final-20261213, SHA da0288552, BUILD_ID 8vcV0oo16WAcmId1Yp5KD.

Retour arrière de code : rétablir dans start-recette-ml5.sh ce worktree et ce SHA, puis relancer l'agent launchd. Ne pas restaurer l'ancienne base par-dessus des données nouvelles sans autorisation.

## Anomalies

PERF-01 : ouverte. Cause de répétition déjà réduite. Durée murale NON MESURÉE.
ARCH-01 / 01a : permission distincte de l'absence. Preuve filesystem. Autres branches déjà couvertes par les tests précédents.
ARCH-02 : conservé. Aucune suppression de bilan. Aucune manipulation des droits Morris.
FCT-04 : IMPLEMENTED / MORRIS VALIDATION PENDING. Preuve déterministe de la frontière. Parcours visible non observé.
COG-01 : LIVE VALIDATION PENDING. Contrat d'outil inchangé dans ce cycle.
FCT-03 : PARTIAL. Références séparées des tests. Le cas « 25 tests » n'a pas été rejoué.
FCT-02 : le bouton d'instruction du candidat précédent est conservé. Statut « En préparation » expliqué comme DRAFT du contrat. Parcours non capturé.
ARCH-04 : garde de séquence ajoutée dans Travail et pour la production Git. Non observée en session.
FCT-01 : brouillon et consultation sans envoi automatique conservés. Non rejoués en session.
UX-01 à UX-05 : DEFERRED BY MORRIS — DEDICATED UX/UI LOT PENDING.
CA07 / S6 : DEFERRED BY MORRIS — NOT RUN.

## Parcours Morris

1. Ouvrir Procura, sortir, revenir. Noter si le chargement reste long.
2. Ouvrir un projet sans bilan et comparer.
3. Dans Exécution, consulter le bilan existant sans rechargement complet.
4. Ouvrir l'instruction du contrat autorisé, version 2, puis revenir au bilan.
5. Ouvrir le rapport SDK, le Review Handoff, puis APPROVAL-REFUSAL-DESIGN.md au commit 900750a8175a703578b1013754236b80039f26ac.
6. Dans Travail, changer d'onglet, ouvrir une pièce, changer de tentative : la pièce précédente ne doit pas réapparaître.
7. Sur une réalisation sans bilan, préparer la demande, l'envoyer soi-même, et observer une seule réponse après l'activité, avec le résultat réel d'enregistrement.
8. Lire la synthèse et l'analyse détaillée de cette nouvelle production.

Aucun envoi n'a été fait à la place du Pilote.

## Verdict

RECETTE DELIVERED — MORRIS VALIDATION PENDING

READY WITH RESERVES

N07 IN PROGRESS. Cycle 3 NOT RECEIVED. Cycle 4 NOT OPENED. N08 NOT RUN. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Diff depuis 9ceaf2f84

```
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index 72674d14e..2446cf763 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 25. Régularisation N07 — 13/12/2026
+
+Permission de lecture distincte de l'absence. Annonce d'enregistrement séparée du texte cognitif. Références Nora hors de la ligne des tests. UX-01 à UX-05 non fermées. CA07 LIVE NOT RUN.
+
 ## 24. Lot technique N07 — 13/12/2026

 L'ouverture du projet ne relit plus le bilan une fois par message. Une annonce d'enregistrement prématurée ne reste pas dans la réponse finale. UX-01 à UX-05 ne sont pas fermées. CA07 LIVE NOT RUN.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index 169d19b7f..442f35bd3 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 55. N07 régularisation — confinement, effet terminal, pièces — 13/12/2026
+
+`lstat` ne traduit plus toute exception en absence. Le résultat durable du bilan est projeté à côté du texte de Nora, après l'enregistrement. Les déclarations de Nora restent des références, pas des tests. Travail ignore une réponse de pièce devenue obsolète. La documentation de la branche `02aa7fc5` n'est pas modifiée. UX-01 à UX-05 restent différés.
+
 ## 54. N07 lot technique — performance, réponse unique, analyse — 13/12/2026

 GET projet enveloppe les contrôles dans une requête. Un même bilan n'est plus relu pour chaque message. Consulter le bilan change de surface sans rechargement complet. La ligne d'enregistrement est écrite une fois, après la persistance, et une annonce prématurée de Nora est retirée. Le contrat de l'outil distingue synthèse courte et analyse de fond. Les références déclarées ne sont pas des tests vérifiés. UX-01 à UX-05 restent différés. RECETTE non promue. Cycle 4 non ouvert.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index fd5cdf4a0..d46945a3e 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 régularisation du lot A et livraison RECETTE
+
+Une erreur de permission sur un fichier d'espace n'est plus lue comme une absence historique. La phrase d'enregistrement du bilan est un résultat Studio, distinct du texte de Nora, et elle n'apparaît qu'avec la réponse terminale. Les références portées par Nora ne sont plus présentées comme des tests. Une production Git identifiable s'ouvre à son commit. Une lecture de pièce lancée sur une tentative ne s'affiche plus sur une autre. Version `0.0.0-dev`. NO RELEASE. UX-01 à UX-05 restent ouverts. Cycle 4 non ouvert. L'identité exacte servie en RECETTE est celle du commit de cette livraison, consignée dans le Review Pack.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 lot technique, sans finition visuelle

 Ouvrir un projet réutilise les contrôles de bilan dans la même requête, au lieu de relire chaque message séparément. Consulter le bilan ne recharge plus toute la page. La réponse terminale ne cumule plus « non enregistré » et « enregistré ». L'outil de Nora demande une analyse de fond, distincte de la synthèse. Les déclarations jointes au bilan apparaissent à côté des tests, sans être prises pour des vérifications. Version `0.0.0-dev`. NO RELEASE. RECETTE non promue. UX-01 à UX-05 restent ouverts. Cycle 4 non ouvert.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index cc77d2a4f..7a432691f 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 régularisation, validation Morris en RECETTE
+
+Les correctifs de confinement, de réponse terminale et de lecture des pièces sont dans le candidat livré. La fluidité sur Procura, la qualité cognitive LIVE et le parcours conversationnel réel restent à observer par Morris. UX-01 à UX-05 restent ouverts. S6 / CA07 LIVE NOT RUN.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 lot technique DEV, UX différée

 La lenteur d'ouverture est traitée par la réutilisation des contrôles et par une navigation interne. La qualité cognitive LIVE n'est pas encore observée : le contrat de production est ajusté, pas une nouvelle réponse Nora. UX-01 à UX-05 restent ouverts. RECETTE reste au candidat précédent tant que Morris n'a pas donné un nouveau GO. S6 / CA07 LIVE NOT RUN.
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index af352d2f4..ed645810f 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -2381,7 +2381,7 @@ export default function ProjectPage() {
       if (retry.ok) {
         setMessages((j.messages as Msg[]) ?? []);
         const effect = j.pilotageEffect as PilotageEffectView | undefined;
-        const tp = withContractPreparation(parseTurnProjection(j.turnProjection), j.contractPreparation);
+        const tp = withBilanEffect(withContractPreparation(parseTurnProjection(j.turnProjection), j.contractPreparation), j.realizationBilan);
         if (tp) upsertTurnProjection(tp);
         applyCognitiveRecoveryFromDurable({
           status: String(j.status ?? ""),
@@ -3162,6 +3162,21 @@ export default function ProjectPage() {
     });
   }

+  function withBilanEffect(tp: TurnProjection | null, raw: unknown): TurnProjection | null {
+    if (!tp || !raw || typeof raw !== "object") return tp;
+    const value = raw as { notice?: unknown; label?: unknown; attemptId?: unknown; result?: unknown };
+    if (value.notice !== "projection" || typeof value.label !== "string" || !value.label.trim()) return tp;
+    if (typeof value.attemptId !== "string" || !value.attemptId.trim()) return tp;
+    return {
+      ...tp,
+      bilanEffect: {
+        label: value.label.trim(),
+        attemptId: value.attemptId,
+        result: typeof value.result === "string" ? value.result : "",
+      },
+    };
+  }
+
   function withContractPreparation(tp: TurnProjection | null, raw: unknown): TurnProjection | null {
     if (!tp || !raw || typeof raw !== "object") return tp;
     const value = raw as {
@@ -3718,7 +3733,7 @@ export default function ProjectPage() {
         }
         const effect = j.pilotageEffect as PilotageEffectView | undefined;
         setPilotageStatus(formatPilotageEffect(effect, Boolean(j.humanDecisionCreated)));
-        const tp = withContractPreparation(parseTurnProjection(j.turnProjection), j.contractPreparation);
+        const tp = withBilanEffect(withContractPreparation(parseTurnProjection(j.turnProjection), j.contractPreparation), j.realizationBilan);
         if (tp) upsertTurnProjection(tp);
         const shouldClearDraft =
           !effectBlocked &&
@@ -4629,7 +4644,7 @@ export default function ProjectPage() {
             onOpenSurface={(next, attemptId) => {
               if (next === "publication") openRealizationFocus("publication", attemptId, "bilan");
               else if (next === "execution") openRealizationFollowup(attemptId);
-              else selectSurface("travail");
+              else openTravailWithRealization({ attemptId, intent: "return" });
             }}
             mode="execution"
             focusContractId={executionContractId}
@@ -4677,7 +4692,7 @@ export default function ProjectPage() {
             onOpenSurface={(next, attemptId) => {
               if (next === "publication") openRealizationFocus("publication", attemptId, "bilan");
               else if (next === "execution") openRealizationFollowup(attemptId);
-              else selectSurface("travail");
+              else openTravailWithRealization({ attemptId, intent: "return" });
             }}
             mode="results"
             onDiscussWithNora={(att) => {
diff --git a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
index e6a0fcaed..198ab471a 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
@@ -110,6 +110,12 @@ function listCaption(list: FactList | undefined, emptyLabel: string): string {
   return list.items.join(", ");
 }

+export function gitFileConsultation(ref: string): { repositoryId: string; path: string; ref: string } | null {
+  const match = /^git-file:([^:]+):(.+)@([0-9a-f]{7,64})$/i.exec(ref.trim());
+  if (!match?.[1] || !match[2] || !match[3]) return null;
+  return { repositoryId: match[1], path: match[2], ref: match[3] };
+}
+
 export function openedPieceStillCurrent(input: {
   pieceAttemptId: string;
   selectedAttemptId: string | null;
@@ -134,6 +140,7 @@ export function CanonicalBilanReading(props: {
   onAsk?: () => void;
   onOpenContract?: () => void;
   onOpenPiece?: (piece: "sdk" | "handoff") => void;
+  onOpenGitFile?: (target: { repositoryId: string; path: string; ref: string }) => void;
   openedOriginal?: string | null;
   onCloseOriginal?: () => void;
 }) {
@@ -230,10 +237,16 @@ export function CanonicalBilanReading(props: {
           <h3>Tests et vérifications</h3>
           <p data-testid="canonical-tests-declared">Déclarés : {listCaption(reading.deliverables.testsDeclared, "Non établi")}</p>
           <p data-testid="canonical-tests-captured">Capturés : {listCaption(reading.deliverables.testsCaptured, "Non établi")}</p>
-          {(reading.sources.declaredByNora ?? []).map((item) => (
-            <p key={`${item.origin}-${item.label}`}>{originLabel(item.origin)} · {item.label}</p>
-          ))}
           <p>Un test déclaré reste distinct d&apos;un test exécuté.</p>
+          {(reading.sources.declaredByNora ?? []).length > 0 ? (
+            <>
+              <h3>Références portées par Nora</h3>
+              {(reading.sources.declaredByNora ?? []).map((item) => (
+                <p key={`${item.origin}-${item.label}`} data-testid="canonical-nora-reference">{originLabel(item.origin)} · {item.label}</p>
+              ))}
+              <p>Ces références conservent leur origine. Elles ne sont pas des vérifications de Studio.</p>
+            </>
+          ) : null}
           <h3>Publication Git</h3>
           <div className="fig-canonical-git">
             <p>{reading.identity.repository ? `Dépôt ${reading.identity.repository}` : "Dépôt non établi dans cette lecture."}</p>
@@ -257,11 +270,19 @@ export function CanonicalBilanReading(props: {
           {!reading.found ? <p>Aucune investigation Nora n&apos;est enregistrée pour cette réalisation.</p> : null}
           {reading.found && reading.sources.provenanceLimit === "CONSULTED_SOURCES_NOT_RECORDED" ? <p>La provenance consultée de ce bilan n&apos;est pas établie.</p> : null}
           {(reading.sources.declaredByNora ?? []).map((item) => (
-            <p key={item.label}>Déclaration · {item.label} · {item.origin}</p>
-          ))}
-          {reading.restricted ? <p>Les sources devenues inaccessibles ne sont pas détaillées.</p> : (reading.sources.consulted ?? []).map((item) => (
-            <p key={`${item.ref}-${item.versionOrSha ?? ""}`}>{consultedLabel(item.ref)} · {item.coverage === "PARTIAL" ? "partielle" : "consultée"}</p>
+            <p key={`${item.origin}-${item.label}`}>{originLabel(item.origin)} · {item.label}</p>
           ))}
+          {reading.restricted ? <p>Les sources devenues inaccessibles ne sont pas détaillées.</p> : (reading.sources.consulted ?? []).map((item) => {
+            const git = gitFileConsultation(item.ref);
+            return (
+              <p key={`${item.ref}-${item.versionOrSha ?? ""}`}>
+                {git ? `${git.path} · ${git.ref.slice(0, 12)}` : consultedLabel(item.ref)} · {item.coverage === "PARTIAL" ? "partielle" : "consultée"}
+                {git && props.onOpenGitFile ? (
+                  <button type="button" data-testid="canonical-open-git" onClick={() => props.onOpenGitFile?.(git)}>Consulter</button>
+                ) : null}
+              </p>
+            );
+          })}
         </div>
       ) : null}
     </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index fce7e2254..0e79bcf91 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -2349,6 +2349,38 @@ export function CursorRealizationSurface(props: {
                   setSelectedContract(exact);
                   setInspection(true);
                 }}
+                onOpenGitFile={(target) => {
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
+                  const q = new URLSearchParams({ repositoryId: target.repositoryId, path: target.path, ref: target.ref });
+                  void fetch(`/api/projects/${props.projectId}/git/file?${q.toString()}`)
+                    .then(async (res) => {
+                      const body = (await res.json().catch(() => ({}))) as {
+                        content?: string;
+                        provenance?: { commitSha?: string | null };
+                      };
+                      const commit = body.provenance?.commitSha ?? target.ref;
+                      if (!res.ok || typeof body.content !== "string") {
+                        accept(`${target.path}\n${target.ref}\n\nProduction non accessible à cette référence.`);
+                        return;
+                      }
+                      if (commit !== target.ref && !commit.startsWith(target.ref) && !target.ref.startsWith(commit)) {
+                        accept(`${target.path}\n${target.ref}\n\nLa référence lue ne correspond pas au commit demandé.`);
+                        return;
+                      }
+                      accept(`${target.path}\n${commit}\n\n${body.content}`);
+                    })
+                    .catch(() => accept("La lecture de la production a échoué."));
+                }}
                 onOpenPiece={(piece) => {
                   const attemptId = selectedAttempt.attemptId;
                   const requestSeq = ++pieceReadSeq.current;
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index be7bc6afa..e7485a70a 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -205,7 +205,7 @@ export function NoraConversation(props: {
                 </div>
               );
             }
-            const showBubble = m.content.trim().length > 0 || Boolean(proj?.contractPreparation);
+            const showBubble = m.content.trim().length > 0 || Boolean(proj?.contractPreparation) || Boolean(proj?.bilanEffect);
             if (!showBubble && !proj?.restitutionPending) return null;
             return (
               <Fragment key={m.id}>
@@ -339,6 +339,9 @@ export function NoraConversation(props: {
                 ) : null}
               </article>
               ) : null}
+              {proj?.bilanEffect ? (
+                <p className="fig-msg-meta" data-testid="bilan-effect-result">{proj.bilanEffect.label}</p>
+              ) : null}
               {proj?.contractPreparation ? (
                 <p className="fig-msg-meta" data-testid="contract-preparation-result">
                   {proj.contractPreparation.recorded
diff --git a/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
index ec2ee62f0..568c91f75 100644
--- a/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
@@ -1,8 +1,8 @@
 "use client";

-import { useState } from "react";
+import { useEffect, useRef, useState } from "react";
 import { SafeMarkdown } from "@/components/SafeMarkdown";
-import { CanonicalBilanReading, type CanonicalBilanReadingData } from "@/components/figma/CanonicalBilanReading";
+import { CanonicalBilanReading, openedPieceStillCurrent, type CanonicalBilanReadingData } from "@/components/figma/CanonicalBilanReading";
 import { PdfViewer } from "@/components/documents/PdfViewer";

 export type TravailViewerResource =
@@ -78,7 +78,14 @@ export function TravailViewer(props: {
   onOpenBilanContract?: (contractId: string) => void;
 }) {
   const { resource } = props;
+  const pieceSeq = useRef(0);
+  const bilanAttemptRef = useRef<string | null>(resource.kind === "bilan" ? resource.attemptId : null);
+  bilanAttemptRef.current = resource.kind === "bilan" ? resource.attemptId : null;
   const [openedOriginal, setOpenedOriginal] = useState<string | null>(null);
+  useEffect(() => {
+    pieceSeq.current += 1;
+    setOpenedOriginal(null);
+  }, [resource.kind, resource.kind === "bilan" ? resource.attemptId : ""]);
   const title =
     resource.kind === "document" || resource.kind === "bilan"
       ? resource.title
@@ -284,25 +291,67 @@ export function TravailViewer(props: {
                 ? () => props.onOpenBilanContract?.(resource.reading?.identity.contractId || "")
                 : undefined
             }
+            onOpenGitFile={props.projectId ? (target) => {
+              const projectId = props.projectId;
+              const attemptId = resource.attemptId;
+              const requestSeq = ++pieceSeq.current;
+              const accept = (text: string) => {
+                if (!openedPieceStillCurrent({
+                  pieceAttemptId: attemptId,
+                  selectedAttemptId: bilanAttemptRef.current,
+                  requestSeq,
+                  currentSeq: pieceSeq.current,
+                })) return;
+                setOpenedOriginal(text);
+              };
+              const q = new URLSearchParams({ repositoryId: target.repositoryId, path: target.path, ref: target.ref });
+              void fetch(`/api/projects/${projectId}/git/file?${q.toString()}`)
+                .then(async (res) => {
+                  const body = (await res.json().catch(() => ({}))) as { content?: string; message?: string };
+                  const commit = body && typeof (body as { provenance?: { commitSha?: string } }).provenance?.commitSha === "string"
+                    ? (body as { provenance?: { commitSha?: string } }).provenance?.commitSha
+                    : target.ref;
+                  if (!res.ok || typeof body.content !== "string") {
+                    accept(`${target.path}\n${target.ref}\n\nProduction non accessible à cette référence.`);
+                    return;
+                  }
+                  if (commit && commit !== target.ref && !target.ref.startsWith(commit) && !commit.startsWith(target.ref)) {
+                    accept(`${target.path}\n${target.ref}\n\nLa référence lue ne correspond pas au commit demandé.`);
+                    return;
+                  }
+                  accept(`${target.path}\n${commit ?? target.ref}\n\n${body.content}`);
+                })
+                .catch(() => accept("La lecture de la production a échoué."));
+            } : undefined}
             onOpenPiece={props.projectId ? (piece) => {
               const attemptId = resource.attemptId;
               const projectId = props.projectId;
+              const requestSeq = ++pieceSeq.current;
+              const accept = (text: string) => {
+                if (!openedPieceStillCurrent({
+                  pieceAttemptId: attemptId,
+                  selectedAttemptId: bilanAttemptRef.current,
+                  requestSeq,
+                  currentSeq: pieceSeq.current,
+                })) return;
+                setOpenedOriginal(text);
+              };
               if (piece === "handoff") {
                 void fetch(`/api/projects/${projectId}/realization/attempts/${attemptId}/handoff`)
                   .then((res) => res.json())
                   .then((body: { handoff?: { reportMarkdown?: string | null } | null }) => {
-                    setOpenedOriginal(body.handoff?.reportMarkdown?.trim() || "Review Handoff non accessible.");
+                    accept(body.handoff?.reportMarkdown?.trim() || "Review Handoff non accessible.");
                   })
-                  .catch(() => setOpenedOriginal("La lecture du Review Handoff a échoué."));
+                  .catch(() => accept("La lecture du Review Handoff a échoué."));
                 return;
               }
               void fetch(`/api/projects/${projectId}/realization/attempts/${attemptId}`)
                 .then((res) => res.json())
                 .then((body: { attempt?: { live?: { sdkOriginalReport?: { originalText?: string | null } } } }) => {
                   const text = body.attempt?.live?.sdkOriginalReport?.originalText?.trim();
-                  setOpenedOriginal(text || "Rapport SDK non accessible.");
+                  accept(text || "Rapport SDK non accessible.");
                 })
-                .catch(() => setOpenedOriginal("La lecture du rapport SDK a échoué."));
+                .catch(() => accept("La lecture du rapport SDK a échoué."));
             } : undefined}
           />
         ) : resource.kind === "bilan" ? (
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
index 748962c08..043ce5999 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
@@ -24,15 +24,6 @@ export type RealizationBilanJournal = {
   submissions: Array<BilanWrite & { attemptId: string; result?: string }>;
 };

-export function composeTerminalBilanReply(content: string, outcome: string | null): string {
-  const body = content
-    .split("\n")
-    .filter((line) => !/^\s*bilan (non |déjà )?enregistré\.?\s*$/i.test(line) && !/^\s*(complément|rectification) (déjà )?enregistré\.?\s*$/i.test(line))
-    .join("\n")
-    .trim();
-  return outcome ? `${body}\n\n${outcome}`.trim() : body;
-}
-
 export function latestRealizationBilan(
   journal: RealizationBilanJournal | null | undefined,
 ): RealizationBilanJournal["submissions"][number] | null {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index b40619532..07ff1091d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -214,6 +214,8 @@ import {
   choicesAfterContractResult,
   extractTurnProjectionFromResultJson,
   interruptionActivityNotice,
+  bilanEffectLabel,
+  storedBilanEffect,
   type TurnProjection,
 } from "./turn-projection";

@@ -724,6 +726,7 @@ export async function listTurnProjections(pilotId: string, preparationId: string
     let pilotageEffect: TurnResult["pilotageEffect"] = null;
     let knowledgeEffects: TurnResult["knowledgeEffects"] = undefined;
     let contractPreparation: TurnProjection["contractPreparation"] = null;
+    const bilanEffect = bilanRestricted ? null : storedBilanEffect(row.resultJson);
     try {
       const parsed = JSON.parse(row.resultJson) as {
         pilotageEffect?: TurnResult["pilotageEffect"];
@@ -751,6 +754,7 @@ export async function listTurnProjections(pilotId: string, preparationId: string
       finalized: proj.finalized || row.status === "COMPLETE",
       status: proj.status || row.status,
       pilotageEffect,
+      ...(bilanEffect ? { bilanEffect } : {}),
       ...(contractPreparation && !bilanRestricted ? { contractPreparation } : {}),
       ...(knowledgeEffects && !bilanRestricted ? { knowledgeEffects } : {}),
     });
@@ -961,6 +965,9 @@ export type TurnResult = {
     effectRecorded?: boolean;
     /** True when that row exists and its text is withheld. */
     contentRestricted?: boolean;
+    /** Present when the sentence is a projection, not a sentence inside Nora's text. */
+    notice?: "projection";
+    label?: string | null;
   } | null;
   /** C17 — cognitive work filiation for continuity / READY. */
   cognitiveWork?: {
@@ -1735,7 +1742,17 @@ export async function postUserMessageAndNora(
         capitalisationLimit: reconstituted.capitalisationLimit,
         documentSave: reconstituted.documentSave,
         knowledgeEffects,
-        realizationBilan: recoveredBilan,
+        realizationBilan: recoveredBilan
+          ? {
+              ...recoveredBilan,
+              ...(storedBilanEffect(reserved.resultJson)
+                ? {
+                    notice: "projection" as const,
+                    label: storedBilanEffect(reserved.resultJson)?.label ?? null,
+                  }
+                : {}),
+            }
+          : null,
       });
     }
     return presentReplay(
@@ -2525,15 +2542,14 @@ export async function postUserMessageAndNora(
     if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
       try {
         if (!bilanAdmission) {
-          realizationBilan = {
+          realizationBilan = bilanProjection({
             result: "not_written",
             attemptId: captured.attemptId,
             contentFingerprint: null,
             reason: "ADMISSION_ABSENT",
-          };
+          });
         } else {
         const { writeRealizationBilan } = await import("@/domains/proofs/realization-bilan");
-        const { composeTerminalBilanReply } = await import("./realization-bilan-tool");
         const consulted = (reply.observedToolSources ?? [])
           .filter((source) => source.coverage === "CONSULTED" || source.coverage === "PARTIAL")
           .map((source) => ({
@@ -2555,30 +2571,29 @@ export async function postUserMessageAndNora(
             beforeFenceCheck: turnRaceHooks.beforeBilanFence,
           },
         });
-        realizationBilan = {
+        realizationBilan = bilanProjection({
           result: recorded.result,
           attemptId: bilanAdmission.attemptId,
           contentFingerprint: "bilan" in recorded ? recorded.bilan?.contentFingerprint ?? null : null,
           reason: "reason" in recorded ? recorded.reason ?? null : null,
-        };
-        const outcome = bilanOutcomeLine(recorded.result, bilanAdmission.operation);
-        reply = { ...reply, content: composeTerminalBilanReply(reply.content, outcome) };
+          operation: bilanAdmission.operation,
+        });
         }
       } catch (bilanErr) {
-        realizationBilan = {
+        realizationBilan = bilanProjection({
           result: "not_written",
           attemptId: captured.attemptId,
           contentFingerprint: null,
           reason: bilanErr instanceof Error ? bilanErr.message.slice(0, 400) : "BILAN_WRITE_FAILED",
-        };
+        });
       }
     } else {
-      realizationBilan = {
+      realizationBilan = bilanProjection({
         result: "not_written",
         attemptId: captured.attemptId,
         contentFingerprint: null,
         reason: "OWNERSHIP_LOST",
-      };
+      });
     }
   }

@@ -6319,15 +6334,24 @@ async function admittedBilanOperation(
 }

 function bilanOutcomeLine(result: string, operation?: string): string | null {
-  if (result === "created") return "Bilan enregistré.";
-  if (result === "already_recorded" && operation === "complement") return "Complément déjà enregistré.";
-  if (result === "already_recorded" && operation === "rectify") return "Rectification déjà enregistrée.";
-  if (result === "already_recorded") return "Bilan déjà enregistré.";
-  if (result === "complemented") return "Complément enregistré.";
-  if (result === "rectified") return "Bilan rectifié.";
-  if (result === "conflict") return "Bilan non modifié.";
-  if (result === "refused" || result === "not_written") return "Bilan non enregistré.";
-  return null;
+  return bilanEffectLabel(result, operation);
+}
+
+function bilanProjection(input: {
+  result: NonNullable<TurnResult["realizationBilan"]>["result"];
+  attemptId: string;
+  contentFingerprint: string | null;
+  reason: string | null;
+  operation?: string;
+}): NonNullable<TurnResult["realizationBilan"]> {
+  return {
+    result: input.result,
+    attemptId: input.attemptId,
+    contentFingerprint: input.contentFingerprint,
+    reason: input.reason,
+    notice: "projection",
+    label: bilanOutcomeLine(input.result, input.operation),
+  };
 }

 export async function getConversationId(pilotId: string, preparationId: string) {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
index c8d4b05cb..546107dbe 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
@@ -111,6 +111,15 @@ export type TurnProjection = {
    * The conversational body, if any, is her earlier text. Not a second reply.
    */
   restitutionPending?: boolean;
+  /**
+   * Owner result of a bilan effect, shown with the terminal reply.
+   * Absent until that reply exists. Not a rewrite of Nora's prose.
+   */
+  bilanEffect?: {
+    label: string;
+    attemptId: string;
+    result: string;
+  } | null;
   /** Owner result of a requested contract preparation. Not Nora's prose. */
   contractPreparation?: {
     recorded: boolean;
@@ -289,6 +298,40 @@ function parseContractPreparation(raw: unknown): {
   };
 }

+/** Studio-owned sentence for a durable bilan effect. It is not part of Nora's prose. */
+export function bilanEffectLabel(result: string, operation?: string): string | null {
+  if (result === "created") return "Bilan enregistré.";
+  if (result === "already_recorded" && operation === "complement") return "Complément déjà enregistré.";
+  if (result === "already_recorded" && operation === "rectify") return "Rectification déjà enregistrée.";
+  if (result === "already_recorded") return "Bilan déjà enregistré.";
+  if (result === "complemented") return "Complément enregistré.";
+  if (result === "rectified") return "Bilan rectifié.";
+  if (result === "conflict") return "Bilan non modifié.";
+  if (result === "refused" || result === "not_written") return "Bilan non enregistré.";
+  return null;
+}
+
+/** The durable bilan sentence, only when this turn recorded it as a projection. */
+export function storedBilanEffect(resultJson: string | null | undefined): TurnProjection["bilanEffect"] {
+  if (!resultJson) return null;
+  try {
+    const parsed = JSON.parse(resultJson) as {
+      realizationBilan?: { notice?: unknown; label?: unknown; attemptId?: unknown; result?: unknown };
+    };
+    const bilan = parsed.realizationBilan;
+    if (!bilan || bilan.notice !== "projection") return null;
+    if (typeof bilan.label !== "string" || !bilan.label.trim()) return null;
+    if (typeof bilan.attemptId !== "string" || !bilan.attemptId.trim()) return null;
+    return {
+      label: bilan.label.trim(),
+      attemptId: bilan.attemptId,
+      result: typeof bilan.result === "string" ? bilan.result : "",
+    };
+  } catch {
+    return null;
+  }
+}
+
 /** A continue choice that promises an inspectable contract. Kept only after a real write. */
 export function choicesAfterContractResult<T extends { id: string; label: string }>(
   choices: T[] | null | undefined,
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-path-confine.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-path-confine.ts
index 3c19dfba3..6a1667ad3 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-path-confine.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-path-confine.ts
@@ -88,8 +88,16 @@ export function readConfinedWorkspaceFile(
     let lst;
     try {
       lst = lstatSync(next);
-    } catch {
-      return { ok: false, reason: "FILE_ABSENT", detail: rel };
+    } catch (error) {
+      const code = (error as NodeJS.ErrnoException)?.code;
+      if (code === "ENOENT") {
+        return { ok: false, reason: "FILE_ABSENT", detail: rel };
+      }
+      return {
+        ok: false,
+        reason: "OPEN_FAILED",
+        detail: code ?? "lstat",
+      };
     }
     if (lst.isSymbolicLink()) {
       // Resolve link target and require it stays inside rootReal.
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
index dc8a4b9fa..a8437648a 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
@@ -451,8 +451,15 @@ describe("canonical realization bilan", () => {
       clientTurnKey: newId("ctk"),
     });
     expect(turn.realizationBilan?.result).toBe("created");
+    expect(turn.realizationBilan?.notice).toBe("projection");
+    expect(turn.realizationBilan?.label).toBe("Bilan enregistré.");
     expect(turn.status).toBe("COMPLETE");
     expect(turn.assistantMessageId).toBeTruthy();
+    const spokenMessages = await listMessages(spoken.pilotId, spoken.preparationId);
+    const spokenAssistant = spokenMessages.find((item) => item.id === turn.assistantMessageId);
+    expect(spokenAssistant?.content ?? "").not.toContain("Bilan enregistré.");
+    const spokenProjections = await listTurnProjections(spoken.pilotId, spoken.preparationId);
+    expect(spokenProjections.find((item) => item.messageId === turn.assistantMessageId)?.bilanEffect?.label).toBe("Bilan enregistré.");
     expect(turn.turnProjection?.references?.some((reference) => reference.kind === "bilan" && reference.resourceId === spoken.attemptId)).toBe(true);
     const stored = await readRealizationBilan(spoken);
     expect(stored.found && !stored.restricted && stored.bilan.recommendation).toBe("Issue du tour.");
diff --git a/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts b/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
index a20c6c91e..40edd271b 100644
--- a/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
@@ -1,6 +1,7 @@
 import { describe, expect, it } from "vitest";
 import { offerComposerDraft, realizationBilanDraft } from "@/components/figma/bilan-draft";
-import { composeTerminalBilanReply } from "@/domains/conversation/realization-bilan-tool";
+import { bilanEffectLabel, storedBilanEffect } from "@/domains/conversation/turn-projection";
+import { gitFileConsultation } from "@/components/figma/CanonicalBilanReading";
 import { bilanPresenceFromApiBody } from "@/components/figma/RealizationFollowup";
 import { cachedResolution, runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";

@@ -37,12 +38,19 @@ describe("realization bilan draft", () => {
     expect(offerComposerDraft(first, first, second)).toBe(second);
   });

-  it("keeps one durable announcement and drops a premature status", () => {
-    const text = composeTerminalBilanReply("Le travail est fait.\nBilan non enregistré.", "Bilan enregistré.");
-    expect(text).toContain("Le travail est fait.");
-    expect(text).toContain("Bilan enregistré.");
-    expect(text).not.toContain("Bilan non enregistré");
-    expect(text.match(/Bilan enregistré/g)).toHaveLength(1);
+  it("keeps the durable bilan result outside Nora's prose", () => {
+    const cognitive = "Le travail est fait.\nBilan non enregistré.";
+    const label = bilanEffectLabel("created");
+    expect(label).toBe("Bilan enregistré.");
+    expect(cognitive).toContain("Bilan non enregistré");
+    expect(storedBilanEffect(JSON.stringify({ realizationBilan: { notice: "projection", label, attemptId: "efx_1", result: "created" } }))?.label).toBe(label);
+    expect(storedBilanEffect(JSON.stringify({ realizationBilan: { result: "created", attemptId: "efx_1", label } }))).toBeNull();
+    expect(gitFileConsultation("git-file:repo_1:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md@900750a8175a703578b1013754236b80039f26ac")).toEqual({
+      repositoryId: "repo_1",
+      path: "procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md",
+      ref: "900750a8175a703578b1013754236b80039f26ac",
+    });
+    expect(gitFileConsultation("d8:read_held_production:APPROVAL-REFUSAL-DESIGN.md")).toBeNull();
   });

   it("reads the bilan envelope instead of a bare found flag", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c13-d8-path-confine.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c13-d8-path-confine.test.ts
index b525eb7e8..7c0066081 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c13-d8-path-confine.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c13-d8-path-confine.test.ts
@@ -4,6 +4,7 @@
  */
 import { describe, expect, it, beforeEach, afterEach } from "vitest";
 import {
+  chmodSync,
   mkdirSync,
   writeFileSync,
   rmSync,
@@ -115,6 +116,20 @@ describe("ML5 C13 D8 path confinement (realpath/lstat/O_NOFOLLOW)", () => {
     if (r.ok) expect(r.bytes.toString("utf8")).toContain("nested-ok");
   });

+  it("9b — a permission error is not a historical absence", () => {
+    const dir = join(ROOT, "sealed");
+    mkdirSync(dir);
+    writeFileSync(join(dir, "secret.txt"), "secret");
+    chmodSync(dir, 0);
+    try {
+      const r = readConfinedWorkspaceFile(ROOT, "sealed/secret.txt");
+      expect(r.ok).toBe(false);
+      if (!r.ok) expect(r.reason).toBe("OPEN_FAILED");
+    } finally {
+      chmodSync(dir, 0o700);
+    }
+  });
+
   it("9 — missing file → FILE_ABSENT", () => {
     const r = readConfinedWorkspaceFile(ROOT, "no-such.txt");
     expect(r.ok).toBe(false);
```
Lignes de diff réduites à vide pour le contrôle d'espaces : 23.
