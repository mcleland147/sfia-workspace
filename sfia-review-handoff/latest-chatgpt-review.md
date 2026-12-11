# Review Pack FULL — Live supervision and contract readability

Cycle 8 — Delivery / implémentation. Profil Standard. Typologie INC.
Date du pack : 2026-12-11 22:04 CET.
Candidat servi : 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Verdict :

**LIVE SUPERVISION AND CONTRACT READABILITY — RECETTE DELIVERED WITH RESERVES**

CA05 LIVE n'est pas prononcé. N05 et N06 ne sont pas réceptionnés.

## 1. Git Truth

| Élément | Valeur |
|---|---|
| Dépôt | mcleland147/sfia-workspace |
| Branche | fix/next-governed-realization |
| Worktree | /Users/morris/Projects/sfia-wt-next-governed-realization |
| HEAD initial | 27948104a287b5270caf8481454b170675664287 |
| HEAD final | acbf44370de6ca270ae3cdeec226cc363fe63c2b |
| Candidat servi | 90644d31fba74abcc68dc61e348a5ca6e3edf7b0 |
| Arbre web servi | 9aa6b6889f92334d3fc364e810a8f3e067287236 |
| Arbre web du HEAD documentaire | identique : 9aa6b6889f92334d3fc364e810a8f3e067287236 |
| Base origin/main | c2fd6f0551ae396d07a6e1d108a7b906b1702a43 |
| origin de la branche | acbf44370de6ca270ae3cdeec226cc363fe63c2b |
| Handoff d'entrée | 4c0b736ce4578629e594118c559ddc0c7bcdc338 |
| Index | vide hors de ce pack |
| Non suivi | .tmp-sfia-review/ |

Le commit servi est `fix(next): improve live supervision and contract readability`. Le commit documentaire suivant ne change pas l'arbre web.

## 2. Arbitrages

A19 : publier les événements déjà reçus sans attendre une lecture SDK longue. Appliqué.
A20 : le polling reste à trois secondes. Actualiser consulte les faits déjà persistés. Appliqué.
A21 : un seul superviseur. Pas de `stream()`, pas de second canal. Appliqué.
A22 : la stratégie d'une réalisation ultérieure couvrant CA05, CA06, CA07 et CA12 est retenue. Elle n'autorise pas de run. Aucun dispatch.

La lisibilité est une présentation. Le texte canonique, l'empreinte, le mandat et la transmission ne sont pas modifiés.

## 3. Diagnostic repris

S2, tentative `efx_9ef1f9c5`, run `run-588dd3a7`. Prise en charge `2026-12-11T18:51:56.495Z`. Trente-sept activités outil et la fin partagent `2026-12-11T18:52:47.553Z`. La cadence native des `onDelta` n'a pas été observée. La durée exacte de `conversation()` pendant S2 n'est pas établie.

## 4. Chemin avant / après

Avant : `activitiesFromHandle` drainait le tampon puis attendait `run.conversation()`. `observeLiveCursorRun` attendait aussi `Agent.getRun()`. Le tick attendait toute la réconciliation. Actualiser envoyait `POST /reconcile` et grisait le bouton.

Après : le tick appelle toujours `reconcileCursorExecution`, avec `providerRead: "detach"`. La réconciliation publie d'abord le tampon, puis lance au plus une lecture fournisseur. Le tick ne l'attend pas. Un appel direct de réconciliation l'attend encore, pour les tests et la route existante. La lecture suivante ne démarre pas tant que la précédente n'est pas revenue. Le SDK 1.4.2 n'offre pas d'annulation de `getRun` : un délai de huit secondes note `PROVIDER_READ_SLOW` sans lancer un second appel et sans abandonner le premier. `conversation()` n'est appelée que pour le premier rattrapage après démarrage du processus, ou quand le statut est terminal.

Ce n'est pas une couche ajoutée autour du superviseur. Le superviseur, le tampon, la déduplication par clé, la collecte terminale et la route de réconciliation restent ceux de D7.

## 5. Tampon

`holdLiveActivity` conserve l'événement jusqu'à `acknowledgeLiveActivities`, appelé après l'écriture durable. Un échec de publication laisse les clés en mémoire. Le test d'intégration le démontre. Le plafond reste 80. Au-delà, les plus anciens sortent du tampon et la limite `LIVE_ACTIVITY_BUFFER_SATURATED` est enregistrée. Il n'y a pas de promesse d'exhaustivité, ni de nouvelle table.

L'heure `observedAt` d'un événement natif est l'heure de réception Studio. Une clé déjà persistée n'est pas réécrite. Un tampon vide ne crée pas de panne. La fraîcheur du statut (`observationFreshAt`) vient de la lecture fournisseur, pas d'une activité ancienne.

Traces ajoutées dans le JSON déjà porté par la tentative : `lastDeltaReceivedAt`, `lastActivityPublishedAt`, `lastGetRunDurationMs`, `lastConversationDurationMs`. Pas de raisonnement, pas de commande, pas de secret.

## 6. Déduplication

Les événements natifs gardent `sdk:<callId>:<phase>`. Les pas de conversation du SDK 1.4.2 n'ont pas d'identifiant d'appel. Un instantané ne peut donc pas être fusionné par clé avec le natif. `complementReplayActivities` retire un pas reconstruit seulement lorsqu'un natif de même type d'outil et de même phase n'est pas encore apparié, dans l'ordre. Deux natifs du même libellé restent deux lignes. Un pas sans correspondant reste, avec la mention qu'il est reconstitué. Ce n'est pas une identité fournisseur.

## 7. Terminal et restitutions

La fin observée publie d'abord le tampon restant, puis le statut, puis la collecte existante. `ensureTerminalRestitution` ne rejoue pas une collecte déjà conclue. Le redémarrage RECETTE n'a pas modifié l'horodatage de S2 : `updated_at` `2026-12-11 18:52:56.794+00`, fraîcheur `2026-12-11T18:52:47.553Z`, collecte `2026-12-11T18:52:56.789Z`.

## 8. Actualisation

Le polling de trois secondes appelle `reload()`, trois GET. Une réponse plus ancienne qu'une réponse déjà appliquée est ignorée par un jeton. Le bouton Actualiser de l'activité et celui du suivi appellent ce même `reload`. Ils ne posent pas `busy` et n'envoient pas `POST /reconcile`. La reprise et l'actualisation des restitutions restent leurs POST.

## 9. Instruction technique

Contrat visuel, avant code : conserver le lecteur sombre, les volets, la bascule d'instruction et le texte canonique. Retirer de la lecture continue uniquement les lignes dont le libellé est un inventaire de sources. Laisser dans la mission une règle qui cite une source. Ne pas inventer de classement au-delà de « nécessaires » et « contexte ».

Le rendu servi par le composant réel a été ouvert dans le navigateur. Replié : la mission « Évaluer plusieurs approbateurs » et la règle « Préparer n'autorise pas » sont visibles, les sources sont fermées. Déplié : la source `acme/app` apparaît, avec la mention que la lecture simplifiée ne retire rien du canonique. Le bloc « Texte canonique exact » montre le texte original, y compris la ligne de source, et propose la copie de ce texte. Les références Figma 12.02 / 12.03 / 12.14 n'ont pas été rouvertes dans un fichier Figma pendant ce cycle. Aucune fidélité pixel n'est revendiquée.

Le cockpit connecté n'a pas été parcouru : le login de test DEV est désactivé. La progressivité affichée s'appuie sur `getCursorAttempt`, la fonction du GET d'une tentative, exercée avant la fin du run.

## 10. Preuve avant la fin

`tests/integration/live-supervision-progress.pg.test.ts` : activité dans le tampon réel, superviseur réel, persistance réelle, lecture par `getCursorAttempt`. `getRun` et `conversation()` sont retenus par une sonde qui ne remplace pas le résolveur. La première activité est lisible pendant que `getRun` n'est pas revenu. Une deuxième l'est encore. Une troisième l'est pendant que `conversation()` est retenue. Un seul `getRun` est en cours. L'heure de la première ne change pas après le rattrapage ni après la fin. Le pas reconstruit du même type n'ajoute pas une seconde ligne. Le statut reste `DISPATCHED` jusqu'à la lecture terminale. Un échec de publication laisse la clé dans le tampon, puis la publication suivante l'écrit une fois.

Résultats : ce fichier, 2 tests passés. Grammaire et lecture d'instruction, passées. Superviseur C13, 3 tests passés. Porte C5 et suivi, passés dans la même campagne. `tsc --noEmit` : 115 diagnostics, le même total qu'avant, aucun dans les fichiers du lot. `npm run build` du worktree de construction : succès. Build RECETTE isolé : succès, BUILD_ID `1diAzmpupgj5IV6S0gPce`.

Cinq tests de `ml5-cursor-dispatch.pg.test.ts` échouent aussi sur le code de `27948104`, dont « does not call the provider when the contract is no longer ready » et « keeps the engagement when the real document owner waits ». Ils ne sont pas introduits par ce lot.

## 11. Simplification

Conservé : un superviseur par tentative, le tampon, la déduplication par clé, la route de réconciliation, le polling de trois secondes, l'arrêt, l'absence de redispatch, la collecte terminale idempotente.
Retiré du chemin chaud : l'attente de `conversation()` avant de publier le tampon, et le POST du bouton d'activité.
Consolidé : une seule lecture fournisseur à la fois, `conversation()` réservée au rattrapage et au terminal.
Ajouté parce que la publication durable l'exige : l'acquittement du tampon, l'appariement prudent des pas sans identifiant, et les quatre durées dans le JSON existant. Pas de table, pas de bus, pas de second moteur.

## 12. Livraison RECETTE

Conditions 1 à 11 satisfaites. La preuve SDK LIVE progressive reste hors de ces conditions, comme prévu.

| Élément | Valeur |
|---|---|
| SHA servi | 90644d31fba74abcc68dc61e348a5ca6e3edf7b0 |
| Arbre web | 9aa6b6889f92334d3fc364e810a8f3e067287236 |
| BUILD_ID | 1diAzmpupgj5IV6S0gPce |
| Worktree | /Users/morris/Projects/sfia-wt-next-recette-supervision-20261211 |
| Processus | 86429, cwd du worktree, port 3200 |
| Smoke | `/login` 200, `/api/portfolio` 401 |
| SDK | 1.4.2 |
| Lane | RECETTE, script : GitHub real, Cursor LIVE, test login 0, auto-session 0 |
| DEV | PID 64071, `/login` 200, port 3100 |
| Schéma | aucune migration. Pas de table de version relue |
| Comptes | CANCELLED 2, COMPLETED 7, PREPARED 5, contrats 10, interventions 2, décisions 29, avant et après |
| S2 | horodatages inchangés |
| Contrats | V3 `29ae888a8bc8c56f` et V1 `0c04bfcb7b27087c`, tous deux DRAFT |
| Retour arrière | `~/.config/sfia-studio-next/sfia-recette-backups/supervision-20261211T205915Z`, qui pointe vers `be787251` et le worktree content-20261211. Non exécuté |

Le premier `bootstrap` a répondu « Input/output error » pendant l'arrêt de l'ancien processus. Le second, port libre, a démarré le nouveau processus. Aucun rollback.

## 13. Réserves

La cadence réelle des `onDelta` LIVE n'est pas connue. Si le SDK ne délivre les outils qu'à la fin, l'écran restera groupé et `stream()` sera un arbitrage distinct. CA03 reste limité à l'accusé. R35, R07, R10, la dette TypeScript et C4 restent. Le bouton de copie dépend du presse-papiers du navigateur. Le cockpit connecté n'a pas été cliqué dans cette session.

## 14. Décisions Morris encore ouvertes

Autoriser la réalisation bornée qui couvre CA05, CA06 et, si la fenêtre le permet, CA07 et CA12. S3 reste non autorisé tant que cette observation nominale n'est pas obtenue.

## 15. Diff du candidat servi

`git diff 27948104a287b5270caf8481454b170675664287..90644d31fba74abcc68dc61e348a5ca6e3edf7b0`

## 16. Diff documentaire postérieur au SHA servi

`git diff 90644d31fba74abcc68dc61e348a5ca6e3edf7b0..acbf44370de6ca270ae3cdeec226cc363fe63c2b`

L'arbre web de ce second commit est le même que celui du candidat servi.


```diff
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/realisation-operationnelle-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/realisation-operationnelle-gouvernee.md
index 1fefa776..a149d1b5 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/realisation-operationnelle-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/realisation-operationnelle-gouvernee.md
@@ -49,6 +49,8 @@ L'expérience cible est **conversationnelle et Pilot-first** ; un cycle, une mis
 | **Autorisation applicable** | Acte D6 du Pilote sur le contrat inspecté, version/cible/projet, validité et restrictions courantes | Droit Git ou capacité technique automatiquement disponible |
 | **Tentative** | Identité distincte du contrat, projet/Pilote, contrat autorisé, exécuteur effectif, demande de lancement, accusés, observations/retours, état connu et inconnues | Succès, conformité, preuve LIVE ou droit de relance |
 | **Événement / observation** | Source effective, moment ou ordre fiable, état reconnu, limitation de visibilité, rattachement à la tentative | Timeline exhaustive, pourcentage fictif, suivi commande par commande de Nora |
+
+Une activité déjà reçue est publiée sans attendre une lecture fournisseur longue. L'heure conservée est celle de sa réception par Studio. Une activité déjà persistée ne change pas d'heure. Un tampon vide n'est pas une panne. L'inspection de l'instruction replie les inventaires de sources identifiés et conserve le texte canonique intégral.
 | **Demande d'arrêt / arrêt confirmé** | Instruction humaine opposable D6, demande transmise si supportée, observation effective de l'arrêt et effets déjà produits | Rollback ou interruption garantie par le simple clic |
 | **Retour d'exécuteur** | Rapport, sorties, erreurs, références et résultats déclarés réellement reçus, y compris partiels | Conformité vérifiée, acceptation par le Pilote |
 | **Contrat correctif** | Nouvelle proposition traçable issue d'écarts identifiés, avec son propre périmètre, version et futur « Exécuter » | Nouvelle tentative autorisée par le mandat précédent |
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index f9b7d3ce..035e46bb 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -14,6 +14,7 @@ import {
   contractStatusLabel,
   currentExecutionDiagnostics,
   gitScopeLabel,
+  presentInstructionReading,
   presentPilotProse,
   restitutionFormatReading,
   restitutionReading,
@@ -127,6 +128,7 @@ export function ContractViewer(props: {
   transmissionNote?: string;
 }) {
   const c = props.contract;
+  const instructionReading = presentInstructionReading(c.instructionText);
   const [openVolet, setOpenVolet] = useState<string | null>(null);

   return (
@@ -458,11 +460,52 @@ export function ContractViewer(props: {
               : "contract-instruction-preview"
           }
         >
-          <SafeMarkdown content={presentPilotProse(c.instructionText) || "Instruction non établie."} />
+          <SafeMarkdown content={presentPilotProse(instructionReading.mission) || "Instruction non établie."} />
         </div>
+        {instructionReading.references.length > 0 ? (
+          <details className="fig-cv-instruction-references" data-testid="contract-instruction-references">
+            <summary>Sources et références techniques</summary>
+            <p className="fig-cv-instruction-reading-note">
+              Lecture simplifiée. Ces références restent dans le texte canonique et dans la transmission.
+            </p>
+            {instructionReading.references.some((item) => item.group === "required") ? (
+              <div data-testid="contract-instruction-references-required">
+                <p className="fig-cv-engagement-label">Sources nécessaires à la réalisation</p>
+                <ul>
+                  {instructionReading.references.filter((item) => item.group === "required").map((item) => (
+                    <li key={`${item.label}:${item.text}`}>{item.text}</li>
+                  ))}
+                </ul>
+              </div>
+            ) : null}
+            {instructionReading.references.some((item) => item.group === "context") ? (
+              <div data-testid="contract-instruction-references-context">
+                <p className="fig-cv-engagement-label">Sources de contexte</p>
+                <ul>
+                  {instructionReading.references.filter((item) => item.group === "context").map((item) => (
+                    <li key={`${item.label}:${item.text}`}><span>{item.label}</span> {item.text}</li>
+                  ))}
+                </ul>
+              </div>
+            ) : null}
+          </details>
+        ) : null}
         {props.instructionExpanded ? (
           <details data-testid="contract-instruction-canonical">
             <summary>Texte canonique exact</summary>
+            <p className="fig-cv-instruction-reading-note">
+              Texte original de cette version, distinct de la lecture simplifiée.
+            </p>
+            <button
+              type="button"
+              className="fig-cv-instruction-link"
+              data-testid="contract-instruction-copy"
+              onClick={() => {
+                void navigator.clipboard?.writeText(c.instructionText).catch(() => undefined);
+              }}
+            >
+              Copier le texte canonique
+            </button>
             <pre className="fig-contract-instruction-full">{c.instructionText}</pre>
           </details>
         ) : null}
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 9cb8d30c..ed4c38c4 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -470,12 +470,16 @@ export function CursorRealizationSurface(props: {
     handoffId: string;
     expectedUpdatedAt: string | null;
   } | null>(null);
+  const reloadToken = useRef(0);
   const reload = useCallback(async () => {
+    const token = reloadToken.current + 1;
+    reloadToken.current = token;
     const [cRes, aRes, iRes] = await Promise.all([
       fetch(`/api/projects/${props.projectId}/realization/contracts`),
       fetch(`/api/projects/${props.projectId}/realization/attempts`).catch(() => null),
       fetch(`/api/projects/${props.projectId}/realization/interventions`).catch(() => null),
     ]);
+    if (token !== reloadToken.current) return;
     if (cRes.ok) {
       const j = (await cRes.json()) as { contracts?: ContractRow[] };
       setContracts(j.contracts ?? []);
@@ -653,26 +657,6 @@ export function CursorRealizationSurface(props: {
     }
   }

-  async function reconcileAttempt(attemptId: string) {
-    setBusy(true);
-    try {
-      const res = await fetch(
-        `/api/projects/${props.projectId}/realization/attempts/${attemptId}/reconcile`,
-        { method: "POST" },
-      );
-      const j = (await res.json().catch(() => ({}))) as { error?: string; message?: string; status?: string };
-      setStatus(
-        res.ok
-          ? `Réconciliation: ${j.status ?? "ok"} — pas de second dispatch`
-          : j.message ?? j.error ?? "Réconciliation refusée",
-      );
-      await reload();
-    } finally {
-      setBusy(false);
-    }
-  }
-
-
   async function prepareFromContract(contract: ContractRow) {
     setBusy(true);
     setStatus("");
@@ -1378,7 +1362,7 @@ export function CursorRealizationSurface(props: {
           }}
           onAction={(action: FollowupAction) => {
             if (action === "stop") void requestStop(followedAttempt.attemptId);
-            if (action === "reconcile") void reconcileAttempt(followedAttempt.attemptId);
+            if (action === "consult") void reload();
             if (action === "refresh") void refreshCollection(followedAttempt.attemptId);
             if (action === "resume") void resumeRealization(followedAttempt.attemptId);
           }}
@@ -2201,8 +2185,7 @@ export function CursorRealizationSurface(props: {
                       className="btn secondary"
                       data-testid="cursor-reconcile"
                       data-attempt-id={focusAttempt.attemptId}
-                      disabled={busy}
-                      onClick={() => void reconcileAttempt(focusAttempt.attemptId)}
+                      onClick={() => void reload()}
                     >
                       Actualiser
                     </button>
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 9bda6431..f82a3be3 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -231,9 +231,7 @@ export function RealizationFollowup(props: Props) {
     handoffAvailability: props.restitutions.find((item) => item.key === "handoff")?.availability,
     productionsAvailability: props.restitutions.find((item) => item.key === "productions")?.availability,
   });
-  const refreshKind = view.action === "reconcile" || view.kind === "running" || view.kind === "blocked" || view.kind === "stop_requested"
-    ? "reconcile"
-    : "refresh";
+  const refreshKind = "consult";
   const gitFiles = props.productions.filter((item) => item.reason !== "SDK_NATIVE_REFERENCE" && item.reason !== "MANIFEST_SELF_REFERENCE" && item.reason !== "MANIFEST_SELF_REFERENCE_WITHOUT_SHA");
   const nativeRefs = props.productions.filter((item) => item.reason === "SDK_NATIVE_REFERENCE");
   const manifestRefs = props.productions.filter((item) => item.reason === "MANIFEST_SELF_REFERENCE" || item.reason === "MANIFEST_SELF_REFERENCE_WITHOUT_SHA");
@@ -398,7 +396,6 @@ export function RealizationFollowup(props: Props) {
                   data-testid="followup-refresh"
                   aria-label="Actualiser l'activité"
                   title="Actualiser l'activité"
-                  disabled={props.busy}
                   onClick={() => props.onAction(refreshKind)}
                 >
                   <ActivityGlyph name="refresh" />
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
index 953f0960..0acb9f9d 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
@@ -15,7 +15,7 @@ export type FollowupKind =
   | "failed"
   | "pre_effect";

-export type FollowupAction = "stop" | "reconcile" | "refresh" | "report" | "resume";
+export type FollowupAction = "stop" | "reconcile" | "refresh" | "consult" | "report" | "resume";

 export type FollowupObservation = {
   summary: string;
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index 7e683158..b2ca4ca9 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -295,6 +295,45 @@ export function pilotRealizationMessage(raw: string | null | undefined): string
   return "Cette action n'a pas pu être menée. Le motif exact reste dans les détails de diagnostic.";
 }

+export type InstructionReferenceGroup = "required" | "context";
+
+export type InstructionReference = {
+  group: InstructionReferenceGroup;
+  label: string;
+  text: string;
+};
+
+const INSTRUCTION_REFERENCE_LINE =
+  /^(Sources nécessaires à la réalisation|Sources consultées par Nora|Lectures partielles|Découvertes non lues)\s*:\s*(.*)$/;
+
+/**
+ * Presentation only. The stored instruction is not rewritten.
+ * A line is folded only when its label identifies a source inventory.
+ * A rule that merely mentions a source stays in the mission.
+ */
+export function presentInstructionReading(raw: string | null | undefined): {
+  mission: string;
+  references: InstructionReference[];
+} {
+  const lines = (raw ?? "").split("\n");
+  const mission: string[] = [];
+  const references: InstructionReference[] = [];
+  for (const line of lines) {
+    const match = INSTRUCTION_REFERENCE_LINE.exec(line.trim());
+    if (!match) {
+      mission.push(line);
+      continue;
+    }
+    const label = match[1] ?? "";
+    references.push({
+      group: label.startsWith("Sources nécessaires") ? "required" : "context",
+      label,
+      text: (match[2] ?? "").trim() || line.trim(),
+    });
+  }
+  return { mission: mission.join("\n").trim(), references };
+}
+
 /** Known technical fragments the Pilot must still be able to understand. */
 export function presentPilotProse(raw: string | null | undefined): string {
   const text = (raw ?? "").trim();
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 2ac8b51b..dae482cf 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7022,6 +7022,25 @@
   flex-direction: column;
   gap: 5px;
 }
+.fig-cv-instruction-references {
+  margin-top: 8px;
+}
+.fig-cv-instruction-references summary,
+.fig-cv-instruction details summary {
+  cursor: pointer;
+  font-size: 12px;
+  font-weight: 600;
+  color: #d5deee;
+}
+.fig-cv-instruction-reading-note {
+  margin: 8px 0;
+  color: #a3b0c7;
+  font-size: 12px;
+}
+.fig-cv-instruction-references ul {
+  margin: 4px 0 8px;
+  padding-left: 18px;
+}
 .fig-cv-instruction-link {
   border: 0;
   background: transparent;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
index b6d0e845..937c271f 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
@@ -27,6 +27,7 @@ export type AttemptObservation = {
   category?: string | null;
   icon?: string | null;
   phase?: "started" | "completed" | "failed" | null;
+  toolType?: string | null;
   mode: "SCRIPTED" | "LIVE" | "STUDIO";
 };

@@ -112,6 +113,10 @@ export function mergeAttemptProjection(
       patch.restitutionCollectionMode ?? previous.restitutionCollectionMode,
     sdkOriginalReport: previous.sdkOriginalReport ?? patch.sdkOriginalReport,
     tripleRestitution: mergeTripleRestitution(previous.tripleRestitution, patch.tripleRestitution),
+    supervisionTrace:
+      previous.supervisionTrace || patch.supervisionTrace
+        ? { ...previous.supervisionTrace, ...patch.supervisionTrace }
+        : previous.supervisionTrace,
     observations: boundObservations(observations),
   };
 }
@@ -129,6 +134,7 @@ const OBSERVATION_FACT_KEYS = [
   "observations",
   "reportMarkdown",
   "sdkOriginalReport",
+  "supervisionTrace",
 ] as const;

 /**
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 4d3fb028..e83ed5db 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -15,12 +15,17 @@ import { newId } from "@/lib/ids";
 import { assertCurrentCursorAuthority } from "./cursor-authority";
 import { claimCursorAttempt, claimPreEffectResume, persistCursorOwnedResult, priorSendMayHaveOccurred } from "./cursor-claim";
 import {
+  acknowledgeLiveActivities,
   assertLiveCursorIdentityReady,
   dispatchCursorRun,
+  liveActivityBufferSaturated,
+  observeLiveCursorRun,
+  peekLiveActivities,
   readLocalSdkStoreObservation,
   resolveCursorAdapterMode,
   stopCursorRun,
 } from "./cursor-sdk-adapter";
+import { complementReplayActivities, type MappedActivity } from "./realization-activity";
 import { historicalPreEffectCorrelation, startupRefusalFromPhase } from "./cursor-pre-effect";
 import { isClaimActive, readClaim, releaseClaim, writeClaimInto } from "./claim-lease";
 import { contractStatusAdmitsExecution } from "./contract-execution-admission";
@@ -1735,8 +1740,9 @@ export async function dispatchCursorExecution(input: {
         key: item.key,
         kind: item.kind,
         source: "SDK" as const,
-        observedAt: dispatched.runObservedAt ?? new Date().toISOString(),
+        observedAt: item.receivedAt ?? dispatched.runObservedAt ?? new Date().toISOString(),
         summary: item.summary,
+        toolType: item.toolType ?? null,
         detail: item.detail,
         category: item.category,
         icon: item.icon,
@@ -1806,6 +1812,9 @@ export async function dispatchCursorExecution(input: {
     status: terminal ? "COMPLETED" : "DISPATCHED",
     release: terminal,
   });
+  const heldKeys = (dispatched.activities ?? []).map((item) => item.key);
+  if (dispatched.runId) acknowledgeLiveActivities(dispatched.runId, heldKeys);
+  acknowledgeLiveActivities(row.id, heldKeys);

   // C13 — durable observation independent of browser/HTTP when LIVE ACK returns early.
   // Observation only (reconcile); never a second send.
@@ -2065,10 +2074,285 @@ export async function requestStopCursorExecution(input: {
   };
 }

+const liveProviderReads = new Map<string, Promise<void>>();
+const liveCatchUpDone = new Set<string>();
+/** Freshness bound for one provider read. The read is not cancelled and is not replaced. */
+const PROVIDER_READ_SLOW_MS = 8_000;
+let failNextBufferedPublish = false;
+
+export function __failNextBufferedPublishForTests(next: boolean): void {
+  failNextBufferedPublish = next;
+}
+
+type BufferedAttemptRow = {
+  id: string;
+  status: string;
+  planJson: string;
+  resultJson: string | null;
+};
+
+function pendingLiveActivities(attemptId: string, runId: string) {
+  const seen = new Set<string>();
+  const pending: Array<{ bufferKey: string; activity: MappedActivity; receivedAt: string }> = [];
+  for (const bufferKey of [runId, attemptId]) {
+    for (const item of peekLiveActivities(bufferKey)) {
+      if (seen.has(item.activity.key)) continue;
+      seen.add(item.activity.key);
+      pending.push({ bufferKey, activity: item.activity, receivedAt: item.receivedAt });
+    }
+  }
+  return pending;
+}
+
+/** Writes events already received. A failure leaves them in the buffer for the next tick. */
+async function publishBufferedLiveActivities(row: BufferedAttemptRow): Promise<void> {
+  const plan = JSON.parse(row.planJson) as CursorExecutionPlan;
+  if (plan.effectProviderMode !== "LIVE" || row.status !== "DISPATCHED") return;
+  const live = parseLive(row.resultJson);
+  if (!live.runId) return;
+  if (live.terminalStatus === "finished" || live.terminalStatus === "error" || live.terminalStatus === "cancelled") {
+    return;
+  }
+  const pending = pendingLiveActivities(row.id, live.runId);
+  const saturated = liveActivityBufferSaturated(live.runId) || liveActivityBufferSaturated(row.id);
+  if (pending.length === 0 && !saturated) return;
+  if (failNextBufferedPublish) {
+    failNextBufferedPublish = false;
+    throw new Error("BUFFERED_PUBLISH_FAILED");
+  }
+  const publishedAt = new Date().toISOString();
+  const latestReceived = pending.map((item) => item.receivedAt).sort().at(-1) ?? null;
+  const persisted = await mergeLockedProjection(row.id, {
+    observations: pending.map((item) => ({
+      key: item.activity.key,
+      kind: item.activity.kind,
+      source: "SDK" as const,
+      observedAt: item.receivedAt,
+      summary: item.activity.summary,
+      detail: item.activity.detail,
+      category: item.activity.category,
+      icon: item.activity.icon,
+      phase: item.activity.phase,
+      toolType: item.activity.toolType ?? null,
+      mode: "LIVE" as const,
+    })),
+    ...(saturated
+      ? { limits: [...new Set([...(live.limits ?? []), "LIVE_ACTIVITY_BUFFER_SATURATED"])] }
+      : {}),
+    supervisionTrace: {
+      ...(latestReceived ? { lastDeltaReceivedAt: latestReceived } : {}),
+      ...(pending.length ? { lastActivityPublishedAt: publishedAt } : {}),
+    },
+  });
+  if (!persisted) return;
+  const keysByBuffer = new Map<string, string[]>();
+  for (const item of pending) {
+    const keys = keysByBuffer.get(item.bufferKey) ?? [];
+    keys.push(item.activity.key);
+    keysByBuffer.set(item.bufferKey, keys);
+  }
+  for (const [bufferKey, keys] of keysByBuffer) acknowledgeLiveActivities(bufferKey, keys);
+}
+
+async function applyLiveProviderObservation(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+  observed: Awaited<ReturnType<typeof observeLiveCursorRun>>;
+}): Promise<void> {
+  const row = (
+    await db.select().from(effectAttempts).where(eq(effectAttempts.id, input.attemptId)).limit(1)
+  )[0];
+  if (!row) return;
+  await publishBufferedLiveActivities(row);
+  const fresh = (
+    await db.select().from(effectAttempts).where(eq(effectAttempts.id, input.attemptId)).limit(1)
+  )[0];
+  if (!fresh) return;
+  const plan = JSON.parse(fresh.planJson) as CursorExecutionPlan;
+  const live = parseLive(fresh.resultJson);
+  const claim = readClaim(fresh.resultJson);
+  const observed = input.observed;
+  const observedAt = new Date().toISOString();
+  const observedMode = effectObservationMode(plan.effectProviderMode, observed.limits);
+  const replay = complementReplayActivities(
+    (live.observations ?? []).map((item) => ({ toolType: item.toolType, phase: item.phase })),
+    observed.activities ?? [],
+  );
+  const activityRows = replay.map((item) => ({
+    key: item.key,
+    kind: item.kind,
+    source: "SDK" as const,
+    observedAt,
+    summary: item.summary,
+    detail: item.detail,
+    category: item.category,
+    icon: item.icon,
+    phase: item.phase,
+    toolType: item.toolType ?? null,
+    mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
+  }));
+  const terminalRows =
+    observed.terminalStatus === "finished"
+      ? [
+          {
+            key: `natural-end:${fresh.id}`,
+            kind: "natural_end" as const,
+            source: "SDK" as const,
+            observedAt,
+            summary:
+              "Fin du run observée par Studio. L'instant exact du fournisseur n'est pas repris comme heure de fin.",
+            mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
+          },
+        ]
+      : observed.terminalStatus === "error"
+        ? [
+            {
+              key: `failure:${fresh.id}`,
+              kind: "failure" as const,
+              source: "SDK" as const,
+              observedAt,
+              summary: "Échec du run observé. Les effets partiels restent.",
+              mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
+            },
+          ]
+        : [];
+  const observedOriginal = observed.resultText
+    ? sdkOriginalFromAdapterText({
+        text: observed.resultText,
+        attemptId: fresh.id,
+        mode: effectObservationMode(plan.effectProviderMode, observed.limits),
+        agentId: live.agentId,
+        runId: live.runId,
+      })
+    : null;
+  const observedReport =
+    observedOriginal?.secretRestricted || observedOriginal?.parseStatus === "too_large"
+      ? null
+      : observed.resultText ?? null;
+  const terminal =
+    observed.terminalStatus === "finished" ||
+    observed.terminalStatus === "error" ||
+    observed.terminalStatus === "cancelled";
+  const facts = observationFacts({
+    ...(observed.terminalStatus ? { terminalStatus: observed.terminalStatus } : {}),
+    ...(observed.observationRead && observed.lastActivitySummary
+      ? { lastActivitySummary: observed.lastActivitySummary }
+      : {}),
+    limits: observed.limits ?? [],
+    ...(observed.observationRead
+      ? {
+          observationState: "current" as const,
+          observationFreshAt: observedAt,
+          observationSuspensionReason: null,
+        }
+      : { observationState: "unavailable" as const }),
+    ...(observed.appliedModelId ? { appliedModelId: observed.appliedModelId } : {}),
+    ...(typeof observed.providerDurationMs === "number"
+      ? { providerDurationMs: observed.providerDurationMs }
+      : {}),
+    supervisionTrace: {
+      ...(typeof observed.getRunDurationMs === "number"
+        ? { lastGetRunDurationMs: observed.getRunDurationMs }
+        : {}),
+      ...(typeof observed.conversationDurationMs === "number"
+        ? { lastConversationDurationMs: observed.conversationDurationMs }
+        : {}),
+    },
+    observations: [...activityRows, ...terminalRows],
+    ...(observed.resultText
+      ? { reportMarkdown: observedReport, sdkOriginalReport: observedOriginal }
+      : {}),
+  });
+  if (terminal && claim && isClaimActive(claim)) {
+    const merged = mergeAttemptProjection(live, {
+      ...facts,
+      limits: [...new Set([...(live.limits ?? []), ...(facts.limits ?? [])])],
+    });
+    try {
+      await persistCursorOwnedResult({
+        attemptId: fresh.id,
+        claimToken: claim.claimToken,
+        resultJson: JSON.stringify(merged),
+        status: "COMPLETED",
+        release: true,
+      });
+    } catch (error) {
+      if (!(error instanceof StudioError) || !error.message.includes("DISPATCHED perdu")) throw error;
+    }
+  } else {
+    await persistObservedProjection(fresh.id, facts, { completeIfDispatched: terminal });
+  }
+  try {
+    await ensureTerminalRestitution({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      attemptId: fresh.id,
+    });
+  } catch {
+    /* collection must not break reconcile */
+  }
+  if (terminal) {
+    const { stopCursorLiveSupervisor } = await import("./cursor-live-supervisor");
+    stopCursorLiveSupervisor(fresh.id, "TERMINAL");
+  }
+}
+
+function scheduleLiveProviderRead(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+  runId: string;
+  agentId: string | null;
+  workspaceCwd: string;
+}): Promise<void> {
+  const existing = liveProviderReads.get(input.attemptId);
+  if (existing) return existing;
+  let settled = false;
+  const slowTimer = setTimeout(() => {
+    if (settled) return;
+    void noteObservationUnavailable({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      attemptId: input.attemptId,
+      reason: "PROVIDER_READ_SLOW",
+    }).catch(() => undefined);
+  }, PROVIDER_READ_SLOW_MS);
+  const promise = (async () => {
+    try {
+      const catchUp = !liveCatchUpDone.has(input.attemptId);
+      const observed = await observeLiveCursorRun({
+        runId: input.runId,
+        agentId: input.agentId,
+        workspaceCwd: input.workspaceCwd,
+        realEffectAuthorized: true,
+        catchUp,
+      });
+      await applyLiveProviderObservation({ ...input, observed });
+      if (observed.observationRead) liveCatchUpDone.add(input.attemptId);
+    } catch {
+      await noteObservationUnavailable({
+        pilotId: input.pilotId,
+        projectId: input.projectId,
+        attemptId: input.attemptId,
+        reason: "OBSERVATION_UNAVAILABLE",
+      }).catch(() => undefined);
+    } finally {
+      settled = true;
+      clearTimeout(slowTimer);
+      liveProviderReads.delete(input.attemptId);
+    }
+  })();
+  liveProviderReads.set(input.attemptId, promise);
+  return promise;
+}
+
 export async function reconcileCursorExecution(input: {
   pilotId: string;
   projectId: string;
   attemptId: string;
+  /** Supervisor ticks return after the buffer write. A direct reconcile waits for the provider read. */
+  providerRead?: "await" | "detach";
 }) {
   try {
     const { ensureLiveSupervisorsResumedOnce } = await import(
@@ -2334,115 +2618,16 @@ export async function reconcileCursorExecution(input: {
     liveNeedsObserve &&
     live.runId
   ) {
-    const { observeLiveCursorRun } = await import("./cursor-sdk-adapter");
-    const observed = await observeLiveCursorRun({
+    await publishBufferedLiveActivities(row);
+    const read = scheduleLiveProviderRead({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      attemptId: row.id,
       runId: live.runId,
       agentId: live.agentId ?? null,
       workspaceCwd: plan.workspaceCwd,
-      realEffectAuthorized: true,
     });
-    const observedAt = new Date().toISOString();
-    const observedMode = effectObservationMode(plan.effectProviderMode, observed.limits);
-    const activityRows = (observed.activities ?? []).map((item) => ({
-      key: item.key,
-      kind: item.kind,
-      source: "SDK" as const,
-      observedAt,
-      summary: item.summary,
-      detail: item.detail,
-      category: item.category,
-      icon: item.icon,
-      phase: item.phase,
-      mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
-    }));
-    const terminalRows =
-      observed.terminalStatus === "finished"
-        ? [
-            {
-              key: `natural-end:${row.id}`,
-              kind: "natural_end" as const,
-              source: "SDK" as const,
-              observedAt,
-              summary:
-                "Fin du run observée par Studio. L'instant exact du fournisseur n'est pas repris comme heure de fin.",
-              mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
-            },
-          ]
-        : observed.terminalStatus === "error"
-          ? [
-              {
-                key: `failure:${row.id}`,
-                kind: "failure" as const,
-                source: "SDK" as const,
-                observedAt,
-                summary: "Échec du run observé. Les effets partiels restent.",
-                mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
-              },
-            ]
-          : [];
-    const observedOriginal = observed.resultText
-      ? sdkOriginalFromAdapterText({
-          text: observed.resultText,
-          attemptId: row.id,
-          mode: effectObservationMode(plan.effectProviderMode, observed.limits),
-          agentId: live.agentId,
-          runId: live.runId,
-        })
-      : null;
-    const observedReport =
-      observedOriginal?.secretRestricted || observedOriginal?.parseStatus === "too_large"
-        ? null
-        : observed.resultText ?? null;
-    const terminal =
-      observed.terminalStatus === "finished" ||
-      observed.terminalStatus === "error" ||
-      observed.terminalStatus === "cancelled";
-    const facts = observationFacts({
-      ...(observed.terminalStatus ? { terminalStatus: observed.terminalStatus } : {}),
-      ...(observed.observationRead && observed.lastActivitySummary
-        ? { lastActivitySummary: observed.lastActivitySummary }
-        : {}),
-      limits: observed.limits ?? [],
-      ...(observed.observationRead
-        ? {
-            observationState: "current" as const,
-            observationFreshAt: observedAt,
-            observationSuspensionReason: null,
-          }
-        : { observationState: "unavailable" as const }),
-      ...(observed.appliedModelId ? { appliedModelId: observed.appliedModelId } : {}),
-      ...(typeof observed.providerDurationMs === "number"
-        ? { providerDurationMs: observed.providerDurationMs }
-        : {}),
-      observations: [...activityRows, ...terminalRows],
-      ...(observed.resultText
-        ? { reportMarkdown: observedReport, sdkOriginalReport: observedOriginal }
-        : {}),
-    });
-    if (terminal && claim && isClaimActive(claim)) {
-      try {
-        await persistCursorOwnedResult({
-          attemptId: row.id,
-          claimToken: claim.claimToken,
-          resultJson: JSON.stringify(facts),
-          status: "COMPLETED",
-          release: true,
-        });
-      } catch (error) {
-        if (!(error instanceof StudioError) || !error.message.includes("DISPATCHED perdu")) throw error;
-      }
-    } else {
-      await persistObservedProjection(row.id, facts, { completeIfDispatched: terminal });
-    }
-    try {
-      await ensureTerminalRestitution({
-        pilotId: input.pilotId,
-        projectId: input.projectId,
-        attemptId: row.id,
-      });
-    } catch {
-      /* collection must not break reconcile */
-    }
+    if (input.providerRead !== "detach") await read;
     const current = (
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
     )[0];
@@ -2452,7 +2637,6 @@ export async function reconcileCursorExecution(input: {
       status: current?.status ?? row.status,
       live: persistedLive,
       limits: persistedLive.limits ?? [],
-      ...(observedReport ? { scriptedReportMarkdown: observedReport } : {}),
     };
   }

diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
index 2e8d1c11..0f150623 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
@@ -2,6 +2,8 @@
  * C13 — durable in-process observation for LIVE Cursor attempts.
  * Owner remains D7 (cursor-attempt-service). This is not a second orchestrator:
  * it only calls reconcileCursorExecution (observe / no resend) until terminal.
+ * The tick publishes the buffer and returns. A provider read already in flight
+ * is not started again and is not awaited.
  *
  * Survives browser disconnect. Survives HTTP request end.
  * Process restart: call resumeDispatchedLiveSupervisors() (observation only).
@@ -86,6 +88,7 @@ async function tickOnce(entry: SupervisorEntry): Promise<void> {
       pilotId: entry.pilotId,
       projectId: entry.projectId,
       attemptId: entry.attemptId,
+      providerRead: "detach",
     });
     entry.consecutiveFailures = 0;
     entry.resumeAtMs = 0;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index fd404fab..e66c9610 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -273,22 +273,89 @@ export type CursorObserveResult = {
   appliedModelId: string | null;
   providerDurationMs: number | null;
   observationRead: boolean;
+  getRunDurationMs?: number | null;
+  conversationDurationMs?: number | null;
 };

-const liveActivityBuffers = new Map<string, MappedActivity[]>();
+const LIVE_ACTIVITY_CAP = 80;

-function rememberLiveActivity(bufferKey: string, item: MappedActivity): void {
-  const list = liveActivityBuffers.get(bufferKey) ?? [];
-  if (list.some((existing) => existing.key === item.key)) return;
-  list.push(item);
-  if (list.length > 80) list.splice(0, list.length - 80);
-  liveActivityBuffers.set(bufferKey, list);
+type HeldActivity = { activity: MappedActivity; receivedAt: string };
+type ActivityBuffer = { items: HeldActivity[]; saturated: boolean };
+
+const liveActivityBuffers = new Map<string, ActivityBuffer>();
+
+function bufferFor(bufferKey: string): ActivityBuffer {
+  let current = liveActivityBuffers.get(bufferKey);
+  if (!current) {
+    current = { items: [], saturated: false };
+    liveActivityBuffers.set(bufferKey, current);
+  }
+  return current;
+}
+
+function rememberLiveActivity(bufferKey: string, item: MappedActivity, receivedAt?: string): void {
+  const current = bufferFor(bufferKey);
+  if (current.items.some((existing) => existing.activity.key === item.key)) return;
+  current.items.push({ activity: item, receivedAt: receivedAt ?? new Date().toISOString() });
+  if (current.items.length > LIVE_ACTIVITY_CAP) {
+    current.items.splice(0, current.items.length - LIVE_ACTIVITY_CAP);
+    current.saturated = true;
+  }
+}
+
+/** Test and dispatch ingress. The buffer keeps the event until a durable ack. */
+export function holdLiveActivity(bufferKey: string, item: MappedActivity, receivedAt?: string): void {
+  rememberLiveActivity(bufferKey, item, receivedAt);
+}
+
+export function peekLiveActivities(bufferKey: string): HeldActivity[] {
+  return [...(liveActivityBuffers.get(bufferKey)?.items ?? [])];
+}
+
+export function liveActivityBufferSaturated(bufferKey: string): boolean {
+  return liveActivityBuffers.get(bufferKey)?.saturated === true;
+}
+
+export function acknowledgeLiveActivities(bufferKey: string, keys: string[]): void {
+  const current = liveActivityBuffers.get(bufferKey);
+  if (!current || keys.length === 0) return;
+  const drop = new Set(keys);
+  current.items = current.items.filter((item) => !drop.has(item.activity.key));
+  if (current.items.length === 0 && !current.saturated) liveActivityBuffers.delete(bufferKey);
+}
+
+export function relocateLiveActivities(fromKey: string, toKey: string): void {
+  if (!fromKey || fromKey === toKey) return;
+  const source = liveActivityBuffers.get(fromKey);
+  if (!source) return;
+  const target = bufferFor(toKey);
+  for (const item of source.items) {
+    if (target.items.some((existing) => existing.activity.key === item.activity.key)) continue;
+    target.items.push(item);
+  }
+  if (target.items.length > LIVE_ACTIVITY_CAP) {
+    target.items.splice(0, target.items.length - LIVE_ACTIVITY_CAP);
+    target.saturated = true;
+  }
+  if (source.saturated) target.saturated = true;
+  liveActivityBuffers.delete(fromKey);
+}
+
+export function copyLiveActivities(bufferKey: string): MappedActivity[] {
+  return peekLiveActivities(bufferKey).map((item) => ({
+    ...item.activity,
+    receivedAt: item.receivedAt,
+  }));
 }

 export function drainLiveActivities(bufferKey: string): MappedActivity[] {
-  const list = liveActivityBuffers.get(bufferKey) ?? [];
+  const copied = copyLiveActivities(bufferKey);
   liveActivityBuffers.delete(bufferKey);
-  return list;
+  return copied;
+}
+
+export function __resetLiveActivityBuffersForTests(): void {
+  liveActivityBuffers.clear();
 }

 function readReportedModelId(model: unknown): string | null {
@@ -310,32 +377,55 @@ function observeBase(partial: Partial<CursorObserveResult> & Pick<CursorObserveR
     appliedModelId: partial.appliedModelId ?? null,
     providerDurationMs: partial.providerDurationMs ?? null,
     observationRead: partial.observationRead ?? false,
+    getRunDurationMs: partial.getRunDurationMs ?? null,
+    conversationDurationMs: partial.conversationDurationMs ?? null,
   };
 }

-async function activitiesFromHandle(
-  run: {
-    conversation?: () => Promise<unknown>;
-    supports?: (operation: string) => boolean;
-  },
-  runId: string,
-): Promise<{ activities: MappedActivity[]; conversationLimit: string | null }> {
-  const buffered = drainLiveActivities(runId);
+type ReadableRun = {
+  status?: unknown;
+  result?: unknown;
+  durationMs?: number;
+  model?: unknown;
+  supports?: (operation: string) => boolean;
+  conversation?: () => Promise<unknown>;
+};
+
+async function replayFromHandle(
+  run: ReadableRun,
+): Promise<{ activities: MappedActivity[]; conversationLimit: string | null; durationMs: number }> {
+  const started = Date.now();
   if (typeof run.conversation !== "function" || run.supports?.("conversation") === false) {
-    return { activities: dedupeActivities(buffered), conversationLimit: "CONVERSATION_UNSUPPORTED" };
+    return { activities: [], conversationLimit: "CONVERSATION_UNSUPPORTED", durationMs: 0 };
   }
   try {
     const turns = await run.conversation();
     const replayed = mapConversationTurns(Array.isArray(turns) ? turns as never : []);
-    return { activities: dedupeActivities([...buffered, ...replayed]), conversationLimit: null };
+    return { activities: dedupeActivities(replayed), conversationLimit: null, durationMs: Date.now() - started };
   } catch {
-    return { activities: dedupeActivities(buffered), conversationLimit: "CONVERSATION_UNAVAILABLE" };
+    return { activities: [], conversationLimit: "CONVERSATION_UNAVAILABLE", durationMs: Date.now() - started };
   }
 }

+export type CursorProviderReadProbe = (input: { runId: string }) => Promise<{
+  status: string;
+  resultText?: string | null;
+  durationMs?: number | null;
+  model?: string | null;
+  conversation?: () => Promise<unknown>;
+}>;
+
+let providerReadProbe: CursorProviderReadProbe | null = null;
+
+/** Replaces only the provider read. Buffer, persistence and the supervisor stay real. */
+export function __setCursorProviderReadProbeForTests(next: CursorProviderReadProbe | null): void {
+  providerReadProbe = next;
+}
+
 /**
- * Observational LIVE reconcile — never sends a second instruction.
- * Uses Agent.getRun + wait when a runId is known.
+ * Observational LIVE read — never sends a second instruction.
+ * Status comes from getRun. conversation() runs only for a catch-up or a terminal state.
+ * The memory buffer is not drained here: persistence acknowledges it.
  */
 export async function observeLiveCursorRun(input: {
   runId: string;
@@ -343,6 +433,7 @@ export async function observeLiveCursorRun(input: {
   workspaceCwd: string;
   waitMs?: number;
   realEffectAuthorized?: boolean;
+  catchUp?: boolean;
 }): Promise<CursorObserveResult> {
   const resolved = resolveCursorAdapterMode();
   if (resolved !== "SCRIPTED" && input.realEffectAuthorized !== true) {
@@ -365,38 +456,46 @@ export async function observeLiveCursorRun(input: {
     }
   }
   const limits: string[] = ["LIVE_SDK", "OBSERVE_NO_RESEND", "OBSERVE_STATUS_WITHOUT_WAIT"];
+  const readStarted = Date.now();
   try {
-    const keyResolved = await resolveCursorApiKey();
-    if (!keyResolved.apiKey) {
-      return observeBase({
-        lastActivitySummary: "SDK_OBSERVE_NO_API_KEY",
-        limits: [...limits, "OBSERVE_NO_API_KEY — rester DISPATCHED"],
-      });
-    }
-    const { Agent } = await import("@cursor/sdk");
-    const run = await Agent.getRun(input.runId, {
-      runtime: "local",
-      cwd: input.workspaceCwd,
-      // SDK typings lag behind runtime auth options used in LIVE observe.
-      ...({ apiKey: keyResolved.apiKey } as Record<string, unknown>),
-    } as { runtime?: "local"; cwd?: string });
-    if (!run) {
-      return observeBase({
-        lastActivitySummary: "SDK_GET_RUN_EMPTY",
-        limits: [...limits, "GET_RUN_EMPTY — pas de terminal inventé"],
-        activities: drainLiveActivities(input.runId),
-      });
+    let readable: ReadableRun;
+    let keySource = "PROBE";
+    if (providerReadProbe) {
+      const probed = await providerReadProbe({ runId: input.runId });
+      readable = {
+        status: probed.status,
+        result: probed.resultText,
+        durationMs: probed.durationMs ?? undefined,
+        model: probed.model,
+        conversation: probed.conversation,
+      };
+    } else {
+      const keyResolved = await resolveCursorApiKey();
+      if (!keyResolved.apiKey) {
+        return observeBase({
+          lastActivitySummary: "SDK_OBSERVE_NO_API_KEY",
+          limits: [...limits, "OBSERVE_NO_API_KEY — rester DISPATCHED"],
+          getRunDurationMs: Date.now() - readStarted,
+        });
+      }
+      keySource = keyResolved.source;
+      const { Agent } = await import("@cursor/sdk");
+      const run = await Agent.getRun(input.runId, {
+        runtime: "local",
+        cwd: input.workspaceCwd,
+        // SDK typings lag behind runtime auth options used in LIVE observe.
+        ...({ apiKey: keyResolved.apiKey } as Record<string, unknown>),
+      } as { runtime?: "local"; cwd?: string });
+      if (!run) {
+        return observeBase({
+          lastActivitySummary: "SDK_GET_RUN_EMPTY",
+          limits: [...limits, "GET_RUN_EMPTY — pas de terminal inventé"],
+          getRunDurationMs: Date.now() - readStarted,
+        });
+      }
+      readable = run as ReadableRun;
     }
-    const readable = run as {
-      status?: unknown;
-      result?: unknown;
-      durationMs?: number;
-      model?: unknown;
-      supports?: (operation: string) => boolean;
-      conversation?: () => Promise<unknown>;
-    };
-    const collected = await activitiesFromHandle(readable, input.runId);
-    if (collected.conversationLimit) limits.push(collected.conversationLimit);
+    const getRunDurationMs = Date.now() - readStarted;
     if (readable.supports?.("wait") === false) limits.push("WAIT_UNSUPPORTED_ON_DETACHED_RUN");
     const statusRaw = readable.status;
     const statusNow =
@@ -412,6 +511,16 @@ export async function observeLiveCursorRun(input: {
       normalized === "finished" || normalized === "error" || normalized === "cancelled"
         ? (normalized as "finished" | "error" | "cancelled")
         : null;
+    let activities: MappedActivity[] = [];
+    let conversationDurationMs: number | null = null;
+    if (terminal || input.catchUp) {
+      const collected = await replayFromHandle(readable);
+      activities = collected.activities;
+      conversationDurationMs = collected.durationMs;
+      if (collected.conversationLimit) limits.push(collected.conversationLimit);
+    } else {
+      limits.push("CONVERSATION_DEFERRED_WHILE_RUNNING");
+    }
     const providerDurationMs =
       typeof readable.durationMs === "number" && Number.isFinite(readable.durationMs)
         ? readable.durationMs
@@ -424,21 +533,24 @@ export async function observeLiveCursorRun(input: {
           ? `SDK_STATUS_${statusNow.toUpperCase()}`
           : "SDK_STATUS_UNKNOWN_NON_TERMINAL",
       resultText: typeof readable.result === "string" ? readable.result : null,
-      limits: [...limits, `API_KEY_SOURCE_${keyResolved.source}`],
-      activities: collected.activities,
+      limits: [...limits, `API_KEY_SOURCE_${keySource}`],
+      activities,
       appliedModelId: readReportedModelId(readable.model),
       providerDurationMs,
       observationRead: true,
+      getRunDurationMs,
+      conversationDurationMs,
     });
   } catch (e) {
     // Fail closed: do NOT stamp terminalStatus=unknown (would look like resolution).
+    // The buffer stays until a durable acknowledgement.
     return observeBase({
       lastActivitySummary: "SDK_OBSERVE_FAILED",
       limits: [
         ...limits,
         `OBSERVE_FAILED:${String((e as Error)?.message ?? e).slice(0, 80)}`,
       ],
-      activities: drainLiveActivities(input.runId),
+      getRunDurationMs: Date.now() - readStarted,
     });
   }
 }
@@ -902,13 +1014,13 @@ export async function dispatchCursorRun(
       if (!runObservedAt) runObservedAt = new Date().toISOString();
       const mapped = mapInteractionUpdate(update);
       if (!mapped) return;
-      rememberLiveActivity(activityKey, mapped);
+      holdLiveActivity(activityKey, mapped);
       lastActivitySummary = mapped.summary;
     },
   });
   createdRunId = run.id ?? null;
   if (createdRunId && createdRunId !== activityKey) {
-    for (const item of drainLiveActivities(activityKey)) rememberLiveActivity(createdRunId, item);
+    relocateLiveActivities(activityKey, createdRunId);
     activityKey = createdRunId;
   }
   /**
@@ -940,7 +1052,7 @@ export async function dispatchCursorRun(
         provenance: "SDK",
         lastActivitySummary: lastActivitySummary ?? "SDK_CANCEL_REQUESTED_NOT_CONFIRMED",
         resultText: null,
-        activities: drainLiveActivities(activityKey),
+        activities: copyLiveActivities(activityKey),
         limits: [
           "LIVE_SDK",
           `API_KEY_SOURCE_${keyResolved.source}`,
@@ -966,7 +1078,7 @@ export async function dispatchCursorRun(
       provenance: "SDK",
       lastActivitySummary: lastActivitySummary ?? "SDK_ACK_ACCEPTED_NOT_TERMINAL",
       resultText: null,
-      activities: drainLiveActivities(activityKey),
+      activities: copyLiveActivities(activityKey),
       limits: [
         "LIVE_SDK",
         "DISPATCH_ACCEPTED_WITHOUT_WAIT",
@@ -997,7 +1109,7 @@ export async function dispatchCursorRun(
     provenance: "SDK",
     lastActivitySummary: lastActivitySummary ?? `SDK_${String(waited.status).toUpperCase()}`,
     resultText: waitedResult,
-    activities: drainLiveActivities(activityKey),
+    activities: copyLiveActivities(activityKey),
     appliedModelId: readReportedModelId(waited.model),
     providerDurationMs: typeof waited.durationMs === "number" ? waited.durationMs : null,
     limits: [
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-activity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-activity.ts
index 589cbb3a..1ea913d0 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-activity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-activity.ts
@@ -27,6 +27,10 @@ export type MappedActivity = {
   detail: string | null;
   kind: "activity" | "blockage";
   summary: string;
+  /** Tool name from the SDK update. Absent when the update did not name one. */
+  toolType?: string;
+  /** Studio clock at native reception. Absent on a conversation snapshot. */
+  receivedAt?: string;
 };

 type ToolShape = {
@@ -221,10 +225,44 @@ function fromTool(tool: ToolShape, phase: ActivityPhase, callId: string, ordinal
   void args;
   return {
     ...body,
+    toolType: type,
     key: callId ? `sdk:${callId}:${actualPhase}` : `sdk:replay:${type}:${actualPhase}:${ordinal}`,
   };
 }

+/**
+ * SDK 1.4.2 conversation steps carry no call id, so a snapshot cannot be
+ * paired with a native `sdk:<callId>:<phase>` key. Replay rows are kept only
+ * when no unmatched native event of the same tool type and phase remains.
+ * Same label alone never merges two native events. Unmatched snapshot steps
+ * stay, marked as reconstructed.
+ */
+export function complementReplayActivities(
+  native: Array<{ toolType?: string | null; phase?: string | null }>,
+  replay: MappedActivity[],
+): MappedActivity[] {
+  const pool = native
+    .filter((item) => item.toolType && item.phase)
+    .map((item) => `${item.toolType}:${item.phase}`);
+  const used = new Set<number>();
+  const extra: MappedActivity[] = [];
+  for (const item of replay) {
+    const token = `${item.toolType ?? ""}:${item.phase}`;
+    const index = pool.findIndex((candidate, position) => candidate === token && !used.has(position));
+    if (index >= 0) {
+      used.add(index);
+      continue;
+    }
+    extra.push({
+      ...item,
+      detail:
+        item.detail ??
+        "Reconstitué depuis l'instantané de conversation. Le SDK n'expose pas d'identifiant d'appel dans cet instantané.",
+    });
+  }
+  return extra;
+}
+
 /** Maps one native interaction update. Text, thinking and token deltas are dropped. */
 export function mapInteractionUpdate(update: InteractionLike | null | undefined): MappedActivity | null {
   const type = text(update?.type);
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 9d622098..3a97f3f7 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -193,8 +193,19 @@ export type CursorLiveProjection = {
     category?: string | null;
     icon?: string | null;
     phase?: "started" | "completed" | "failed" | null;
+    toolType?: string | null;
     mode: "SCRIPTED" | "LIVE" | "SUBSTITUTE" | "STUDIO";
   }>;
+  /**
+   * Minimal supervision timings. Reception, publication and provider-read
+   * duration stay distinct. No provider timestamp is invented.
+   */
+  supervisionTrace?: {
+    lastDeltaReceivedAt?: string | null;
+    lastActivityPublishedAt?: string | null;
+    lastGetRunDurationMs?: number | null;
+    lastConversationDurationMs?: number | null;
+  } | null;
   /** Model id reported by the provider. Absent means it was not established. */
   appliedModelId?: string | null;
   /** Provider duration when the SDK reports one. It is not the Studio observation span. */
diff --git a/projects/sfia-studio-next/web/tests/integration/live-supervision-progress.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/live-supervision-progress.pg.test.ts
new file mode 100644
index 00000000..a1a9c5d5
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/live-supervision-progress.pg.test.ts
@@ -0,0 +1,265 @@
+/**
+ * Progressive LIVE observation. The provider read is probed.
+ * Buffer, supervisor, persistence and the consultation projection stay real.
+ */
+import { afterEach, describe, expect, it } from "vitest";
+import { eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { effectAttempts } from "@/db/schema";
+import { getCursorAttempt, reconcileCursorExecution, __failNextBufferedPublishForTests } from "@/domains/execution/cursor-attempt-service";
+import {
+  __resetLiveActivityBuffersForTests,
+  __setCursorProviderReadProbeForTests,
+  holdLiveActivity,
+  peekLiveActivities,
+} from "@/domains/execution/cursor-sdk-adapter";
+import {
+  __tickCursorLiveSupervisorForTests,
+  ensureCursorLiveSupervisor,
+  stopCursorLiveSupervisor,
+} from "@/domains/execution/cursor-live-supervisor";
+import { mapInteractionUpdate } from "@/domains/execution/realization-activity";
+import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
+import { newId } from "@/lib/ids";
+
+const g = globalThis as { __sfiaCursorLiveSupervisorResumeOnce?: boolean };
+
+function tool(callId: string) {
+  const mapped = mapInteractionUpdate({
+    type: "tool-call-completed",
+    callId,
+    toolCall: { type: "read", args: { path: "src/a.ts" }, result: { status: "success" } },
+  });
+  if (!mapped) throw new Error("mapping failed");
+  return mapped;
+}
+
+describe("live supervision publishes before the provider read", () => {
+  const previousMode = process.env.SFIA_CURSOR_EFFECT_MODE;
+
+  afterEach(() => {
+    __setCursorProviderReadProbeForTests(null);
+    __resetLiveActivityBuffersForTests();
+    __failNextBufferedPublishForTests(false);
+    if (previousMode === undefined) delete process.env.SFIA_CURSOR_EFFECT_MODE;
+    else process.env.SFIA_CURSOR_EFFECT_MODE = previousMode;
+    delete g.__sfiaCursorLiveSupervisorResumeOnce;
+  });
+
+  it("persists tool activity before a slow getRun and a slow conversation, without a second read", async () => {
+    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
+    g.__sfiaCursorLiveSupervisorResumeOnce = true;
+    const seeded = await seedPilotProjectWithCognitiveFiliation("supervision");
+    const attemptId = newId("efx");
+    const runId = `run-${attemptId}`;
+    let getCalls = 0;
+    let conversationCalls = 0;
+    let releaseGet: () => void = () => undefined;
+    let releaseConversation: () => void = () => undefined;
+    const getGate = new Promise<void>((resolve) => {
+      releaseGet = resolve;
+    });
+    const conversationGate = new Promise<void>((resolve) => {
+      releaseConversation = resolve;
+    });
+    __setCursorProviderReadProbeForTests(async () => {
+      getCalls += 1;
+      const call = getCalls;
+      if (call === 1) {
+        await getGate;
+        return {
+          status: "running",
+          conversation: async () => {
+            conversationCalls += 1;
+            await conversationGate;
+            return [
+              {
+                type: "agentConversationTurn",
+                turn: { steps: [{ type: "toolCall", message: { type: "read" } }] },
+              },
+            ];
+          },
+        };
+      }
+      return {
+        status: "finished",
+        durationMs: 1200,
+        conversation: async () => {
+          conversationCalls += 1;
+          return [];
+        },
+      };
+    });
+    await db.insert(effectAttempts).values({
+      id: attemptId,
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      kind: "CURSOR_EXECUTION",
+      status: "DISPATCHED",
+      correlationKey: newId("corr"),
+      fingerprint: "fp-supervision",
+      planJson: JSON.stringify({
+        kind: "CURSOR_EXECUTION",
+        contractId: "tctr_supervision",
+        contractKey: "rctr_supervision",
+        contractVersion: 1,
+        contractFingerprint: "fp",
+        instructionFingerprint: "ifp",
+        workspaceCwd: "/tmp",
+        effectProviderMode: "LIVE",
+        mcpRequired: [],
+      }),
+      resultJson: JSON.stringify({ runId, agentId: "agent-supervision" }),
+    });
+    holdLiveActivity(runId, tool("c1"));
+    holdLiveActivity("run-other", tool("other"));
+    ensureCursorLiveSupervisor({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId,
+    });
+    await waitFor(async () => {
+      const row = await getCursorAttempt({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId,
+      });
+      return row.live.observations?.some((item) => item.key === "sdk:c1:completed") === true;
+    });
+    const first = await getCursorAttempt({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId,
+    });
+    const firstRow = first.live.observations?.find((item) => item.key === "sdk:c1:completed");
+    expect(first.status).toBe("DISPATCHED");
+    expect(firstRow?.summary).toBe("Consultation des sources");
+    expect(first.live.terminalStatus ?? null).toBeNull();
+    expect(getCalls).toBe(1);
+    expect(conversationCalls).toBe(0);
+    expect(peekLiveActivities("run-other")).toHaveLength(1);
+    const receivedAt = firstRow?.observedAt;
+
+    holdLiveActivity(runId, tool("c2"));
+    await __tickCursorLiveSupervisorForTests(attemptId);
+    const second = await getCursorAttempt({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId,
+    });
+    expect(second.live.observations?.some((item) => item.key === "sdk:c2:completed")).toBe(true);
+    expect(second.live.observations?.find((item) => item.key === "sdk:c1:completed")?.observedAt).toBe(receivedAt);
+    expect(getCalls).toBe(1);
+
+    releaseGet();
+    await waitFor(() => conversationCalls === 1);
+    holdLiveActivity(runId, tool("c3"));
+    await __tickCursorLiveSupervisorForTests(attemptId);
+    const duringConversation = await getCursorAttempt({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId,
+    });
+    expect(duringConversation.live.observations?.some((item) => item.key === "sdk:c3:completed")).toBe(true);
+    expect(getCalls).toBe(1);
+    releaseConversation();
+    await waitFor(async () => {
+      const row = await getCursorAttempt({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId,
+      });
+      return typeof row.live.supervisionTrace?.lastGetRunDurationMs === "number";
+    });
+    const afterCatchUp = await getCursorAttempt({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId,
+    });
+    expect(afterCatchUp.live.observations?.some((item) => item.key.startsWith("sdk:replay:"))).toBe(false);
+    expect(afterCatchUp.live.observations?.find((item) => item.key === "sdk:c1:completed")?.observedAt).toBe(receivedAt);
+    expect(afterCatchUp.status).toBe("DISPATCHED");
+
+    stopCursorLiveSupervisor(attemptId, "TEST");
+    await reconcileCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId,
+    });
+    const finished = await getCursorAttempt({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId,
+    });
+    expect(finished.status).toBe("COMPLETED");
+    expect(finished.live.observations?.find((item) => item.key === "sdk:c1:completed")?.observedAt).toBe(receivedAt);
+    expect(finished.live.supervisionTrace?.lastConversationDurationMs).toEqual(expect.any(Number));
+    expect(getCalls).toBe(2);
+    stopCursorLiveSupervisor(attemptId, "TEST");
+    await db.delete(effectAttempts).where(eq(effectAttempts.id, attemptId));
+  });
+
+  it("keeps a buffered event when publication fails, then publishes it once", async () => {
+    process.env.SFIA_CURSOR_EFFECT_MODE = "LIVE";
+    g.__sfiaCursorLiveSupervisorResumeOnce = true;
+    const seeded = await seedPilotProjectWithCognitiveFiliation("supervision-retry");
+    const attemptId = newId("efx");
+    const runId = `run-${attemptId}`;
+    __setCursorProviderReadProbeForTests(async () => ({ status: "running" }));
+    await db.insert(effectAttempts).values({
+      id: attemptId,
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      kind: "CURSOR_EXECUTION",
+      status: "DISPATCHED",
+      correlationKey: newId("corr"),
+      fingerprint: "fp-retry",
+      planJson: JSON.stringify({
+        kind: "CURSOR_EXECUTION",
+        contractId: "tctr_retry",
+        contractKey: "rctr_retry",
+        contractVersion: 1,
+        contractFingerprint: "fp",
+        instructionFingerprint: "ifp",
+        workspaceCwd: "/tmp",
+        effectProviderMode: "LIVE",
+        mcpRequired: [],
+      }),
+      resultJson: JSON.stringify({ runId, agentId: "agent-retry" }),
+    });
+    holdLiveActivity(runId, tool("retry"));
+    __failNextBufferedPublishForTests(true);
+    await expect(
+      reconcileCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId,
+      }),
+    ).rejects.toThrow(/BUFFERED_PUBLISH_FAILED/);
+    expect(peekLiveActivities(runId).map((item) => item.activity.key)).toEqual(["sdk:retry:completed"]);
+    await reconcileCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId,
+    });
+    expect(peekLiveActivities(runId)).toHaveLength(0);
+    const seen = await getCursorAttempt({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId,
+    });
+    expect(seen.live.observations?.some((item) => item.key === "sdk:retry:completed")).toBe(true);
+    expect(seen.status).toBe("DISPATCHED");
+    stopCursorLiveSupervisor(attemptId, "TEST");
+    await db.delete(effectAttempts).where(eq(effectAttempts.id, attemptId));
+  });
+});
+
+async function waitFor(ready: () => boolean | Promise<boolean>) {
+  const deadline = Date.now() + 4_000;
+  while (Date.now() < deadline) {
+    if (await ready()) return;
+    await new Promise((resolve) => setTimeout(resolve, 20));
+  }
+  throw new Error("condition not met");
+}
diff --git a/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts b/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts
index 39365f2b..ebb67c91 100644
--- a/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/governed-realization-remediation.test.ts
@@ -1,4 +1,7 @@
 import { describe, expect, it } from "vitest";
+import { createElement } from "react";
+import { renderToStaticMarkup } from "react-dom/server";
+import { ContractViewer, type ContractViewerModel } from "@/components/figma/ContractViewer";
 import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
 import {
   gitMandateInconsistencies,
@@ -7,9 +10,11 @@ import {
   gitScopeFromStatedMandate,
   publicationOpsPhrase,
 } from "@/domains/execution/git-mandate";
+import { presentInstructionReading } from "@/components/figma/realization-presentation";
 import {
   cockpitSynthesis,
   commandClass,
+  complementReplayActivities,
   dedupeActivities,
   mapConversationTurns,
   mapInteractionUpdate,
@@ -190,6 +195,81 @@ describe("activity grammar", () => {
     expect(replay).toHaveLength(2);
     expect(replay[0]?.key).not.toBe(replay[1]?.key);
     expect(JSON.stringify(replay)).not.toContain("secret");
+    const covered = complementReplayActivities(
+      [{ toolType: "edit", phase: "completed" }, { toolType: "edit", phase: "completed" }],
+      replay,
+    );
+    expect(covered).toHaveLength(0);
+    const extra = complementReplayActivities([{ toolType: "edit", phase: "completed" }], replay);
+    expect(extra).toHaveLength(1);
+    expect(extra[0]?.detail).toMatch(/instantané/);
+    expect(extra[0]?.key).not.toBe(first?.key);
+  });
+});
+
+describe("instruction reading", () => {
+  it("folds labeled source lines and keeps a rule that mentions a source", () => {
+    const raw = [
+      "# Mission",
+      "Évaluer plusieurs approbateurs.",
+      "La source de vérité reste le dépôt métier.",
+      "## Repères Studio",
+      "Préparer n'autorise pas. Aucun envoi sans décision du Pilote.",
+      "Sources consultées par Nora : D4:subject:subj_example",
+      "Sources nécessaires à la réalisation : `acme/app`, branche base",
+    ].join("\n");
+    const reading = presentInstructionReading(raw);
+    expect(reading.mission).toContain("Évaluer plusieurs approbateurs.");
+    expect(reading.mission).toContain("La source de vérité reste le dépôt métier.");
+    expect(reading.mission).toContain("Préparer n'autorise pas.");
+    expect(reading.mission).not.toContain("D4:subject");
+    expect(reading.references.map((item) => item.group)).toEqual(["context", "required"]);
+    expect(raw).toContain("D4:subject:subj_example");
+    const plain = "Instruction historique sans inventaire de sources.";
+    expect(presentInstructionReading(plain)).toEqual({ mission: plain, references: [] });
+  });
+
+  it("renders the source inventory folded and keeps the canonical text exact", () => {
+    const instructionText = [
+      "# Mission",
+      "Évaluer plusieurs approbateurs.",
+      "Préparer n'autorise pas.",
+      "Sources nécessaires à la réalisation : `acme/app`",
+    ].join("\n");
+    const contract: ContractViewerModel = {
+      contractId: "tctr_view",
+      contractKey: "rctr_view",
+      version: 1,
+      fingerprint: "abc123",
+      title: "Lecture",
+      engagements: { willDo: "faire", willNotDo: "ne pas faire", expectedResult: "résultat", pilotControl: "contrôle" },
+      volets: {
+        mission: "mission",
+        perimeter: "périmètre",
+        capabilitiesAuthority: "autorité",
+        stopConditions: "arrêt",
+        proofsSources: "preuves",
+        integrity: "intégrité",
+      },
+      instructionText,
+      risks: [],
+      exclusions: [],
+    };
+    const html = renderToStaticMarkup(
+      createElement(ContractViewer, {
+        contract,
+        instructionExpanded: true,
+        onToggleInstruction: () => undefined,
+        onClose: () => undefined,
+      }),
+    );
+    expect(html).toContain("Évaluer plusieurs approbateurs.");
+    expect(html).toContain("Préparer n'autorise pas.");
+    expect(html).toContain('data-testid="contract-instruction-references"');
+    expect(html).not.toMatch(/<details[^>]*\sopen[\s>]/);
+    expect(html).toContain("Texte canonique exact");
+    expect(html).toContain(instructionText.split("\n")[0] ?? "");
+    expect(html).toContain("Sources nécessaires à la réalisation : `acme/app`");
   });
 });


```

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index 2f64ea4f..71cb9386 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -527,3 +527,15 @@ Retour arrière : sauvegarde `~/.config/sfia-studio-next/sfia-recette-backups/co
 CA01 et CA02 LIVE restent ouverts. S1 est la reprise manuelle de Morris dans la conversation Procura. S2 n'est pas autorisé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

 **Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; RECETTE DELIVERED WITH RESERVES ; S1 REAL REPLAY PENDING ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+## 23. Checkpoint — supervision progressive et lisibilité — 11/12/2026
+
+S1 est accepté avec réserves par Morris. S2 est la tentative `efx_9ef1f9c5-2619-42aa-be91-48816bf7c267`, run `run-588dd3a7-a99b-45fc-84be-e0ebca434794`, contrat `tctr_d95b5dd0-beeb-4aff-bf5a-ea14b0b9a839` version 1, empreinte `0c04bfcb7b27087c1411b604ddcc0c6b41f741d7eee6d10781878ec9bf77fda4`, intervention `riv_f592bd8e-e539-4aea-82ac-68b0b88b842d`. Le contrat historique `tctr_1a22778c-a73b-43b8-9376-cab07dca1867` reste en version 3. La réception intégrale du texte par le fournisseur n'est pas attestée au-delà de l'accusé SDK. Le cwd n'est pas une sandbox OS.
+
+Le diagnostic a montré 37 activités outil et la fin persistées ensemble à `2026-12-11T18:52:47.553Z`. La cause Studio est établie. La cadence native des `onDelta` LIVE reste non observée. A19 à A22 sont validés. La réserve de lisibilité est traitée dans le même lot, sans modifier le texte canonique.
+
+Le tampon déjà reçu est publié avant `getRun` et `conversation()`. Une lecture en cours n'est pas relancée et n'est pas annulée. `conversation()` sert au rattrapage et à l'état terminal, pas à chaque tick. L'heure d'une activité déjà persistée ne change pas. Actualiser relit les faits déjà disponibles. Les inventaires de sources identifiés sont repliés. Le texte canonique reste intégral.
+
+La preuve déterministe publie des activités avant la fin, pendant une lecture lente, sans second appel. CA05 LIVE n'est pas prononcé. Le candidat servi est `90644d31fba74abcc68dc61e348a5ca6e3edf7b0`, arbre web `9aa6b6889f92334d3fc364e810a8f3e067287236`, BUILD_ID `1diAzmpupgj5IV6S0gPce`. Le retour arrière non exécuté est `be787251`, BUILD_ID `MH73y3XuW4Lvw2IApDm_B`. S3 n'est pas autorisé. N07 et N08 restent différés.
+
+**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; S1 ACCEPTED WITH RESERVES ; S2 OBSERVED ; CA05 LIVE QUALIFICATION PENDING ; CA06 PARTIALLY SATISFIED ; N06 RECEPTION NOT GRANTED ; S3 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3d740bed..1af871c8 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 11/12/2026 — RECETTE sert la supervision progressive
+
+Le runtime RECETTE sert `90644d31fba74abcc68dc61e348a5ca6e3edf7b0`, arbre web `9aa6b6889f92334d3fc364e810a8f3e067287236`, BUILD_ID `1diAzmpupgj5IV6S0gPce`, port 3200, worktree `/Users/morris/Projects/sfia-wt-next-recette-supervision-20261211`, processus 86429. Version `0.0.0-dev`. Schéma inchangé. Comptes et horodatage S2 inchangés. Smoke `/login` 200, `/api/portfolio` 401. Retour arrière non exécuté : `be787251a246a42300cf0feed7ebb2416587cba5`, BUILD_ID `MH73y3XuW4Lvw2IApDm_B`. CA05 LIVE n'est pas prononcé. Cette note ne change pas l'arbre web servi. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
 ## ÉTAT COURANT — 11/12/2026 — RECETTE sert la conservation du contenu contractuel

 Le runtime RECETTE sert `be787251a246a42300cf0feed7ebb2416587cba5`, arbre web `464f5aa87a51a8ad0472d898aeedbdcda175e7d2`, BUILD_ID `MH73y3XuW4Lvw2IApDm_B`, port 3200, worktree `/Users/morris/Projects/sfia-wt-next-recette-content-20261211`, processus 23565. Version `0.0.0-dev`. Schéma inchangé. Comptes Procura inchangés. Smoke `/login` 200, `/api/portfolio` 401. Retour arrière non exécuté : `02924336`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`. Cette note ne change pas l'arbre web servi. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 4ec8a311..bc4b9c96 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -2,7 +2,7 @@

 ## Checkpoint — 11/12/2026 — RECETTE MH73y3XuW4Lvw2IApDm_B

-Le candidat `be787251`, BUILD_ID `MH73y3XuW4Lvw2IApDm_B`, est servi sur le port 3200. La reprise d'enregistrement conserve l'instruction. CA01 et CA02 LIVE restent à qualifier par Morris en S1. S2 n'est pas autorisé. Les définitions du §8 ne changent pas.
+Le candidat `90644d31fba74abcc68dc61e348a5ca6e3edf7b0`, BUILD_ID `1diAzmpupgj5IV6S0gPce`, est servi sur le port 3200. Les activités déjà reçues sont publiées sans attendre une lecture fournisseur longue. L'instruction technique replie les inventaires de sources et conserve le texte canonique. CA05 LIVE reste à qualifier. Les définitions du §8 ne changent pas. Le paragraphe suivant reste l'état de la livraison précédente.

 ## Checkpoint — 11/12/2026 — conservation de l'instruction à la reprise


```
