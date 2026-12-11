# Review Pack FULL — continuité contractuelle

Cycle 8. Profil Standard. Typologie EVOL. Date : 11/12/2026, 16:15 Europe/Paris.

Verdict : CONTRACT CONTINUITY REMEDIATION — CANDIDATE PUBLISHED WITH RESERVES.

Pack mono-cycle. RECETTE n'a pas été modifiée ni redémarrée. Aucun dispatch.

## Git Truth

Initial : HEAD `bc7ce2109cbbb2197ab48658c6368470b79dfece`, arbre web `a9a84c0949f45d32f1ac816b2886ff54764dac95`, base main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Candidat RECETTE servi, inchangé : `2aada52783fb04e147b317a0df55679d30fa8b4d`, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`, processus 34351, port 3200. DEV 64071, port 3100.

Final : `6f41a699beec97342330414f1a135bd6a66a2860`. Arbre web `950a2ad125f5536cfd2247e6a67dac162d5a815a`. Local et distant identiques. Lien : https://github.com/mcleland147/sfia-workspace/commit/6f41a699beec97342330414f1a135bd6a66a2860

## Incidents

Lecture seule. Conversation `conv_2ab58e41-17cd-41fe-9b87-4e7506239cb4`.

| Tour | Heure UTC | Opération | Intervention | Contrat d'origine | Tentative d'origine | Résultat |
|---|---|---|---|---|---|---|
| tcmd_c00dcf60 | 14:50 | same_intervention | riv_f592bd8e | tctr_1a22778c | efx_4b0c0345 | COMPLETE, enregistrement refusé |
| tcmd_bd526798 | 14:56 | same_intervention | riv_f592bd8e | tctr_1a22778c | absente | COMPLETE, enregistrement refusé |

Les deux motifs sont « Intervention non établie — aucune nouvelle mission rattachée par déduction ». L'intervention est OPEN et porte la V3 `tctr_1a22778c`, empreinte `29ae888a8bc8`. Aucun contrat ni tentative n'a été créé par ces tours. La confirmation du Pilote a retiré la tentative d'origine ; elle n'a pas modifié l'intervention structurée, qui était déjà fournie.

Arguments Git structurés du second tour : dépôt `mcleland147/chantiers360`, base `procura/approval-eligibility-v1`, choix délégué, opérations create_branch, commit, push. Aucun texte de mission n'est recopié ici.

## Cause

`service.ts` ne copiait `interventionId` vers le bridge que pour une filiation corrective. Pour `same_intervention`, la référence explicite de Nora était écartée. Le bridge ne la lisait pas non plus sur la production canonique. La préparation courante ne contenait pas le contrat historique, donc aucune intervention n'était résolue. Le refus est légitime en l'absence de référence. Il était faux ici, parce que la référence existait et n'était pas transmise.

## Correction

La référence explicite est transmise. Le bridge l'accepte aussi depuis la production canonique. Elle ne devient pas une révision : `correctsContractId` et `originAttemptId` restent vides pour `same_intervention`. Plusieurs contrats d'une même intervention ne rendent plus l'intervention inconnue. Une référence contradictoire, étrangère ou une intervention clôturée n'écrit rien. Aucune intervention n'est créée par déduction.

## Preuves

PostgreSQL, base de test : nouveau V1 DRAFT dans l'intervention identifiée, base Git non-main conservée, empreinte historique inchangée, aucun attempt ajouté, rattachement sans identifiant lorsque l'intervention est unique, refus étranger, contradictoire et clôturé. Suite d'autorité, suivi et mandat : 31/31. Les icônes d'activité du harness mesurent 16 px ; l'écart n'est pas reproduit. Les limites d'un corps structuré sont groupées. La phrase unique du harness reste une seule puce, sans catégorie inventée. Capture : `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/limits-open-structured.png`.

CA01 réel n'est pas clos. CA02 reste à inspecter après livraison du correctif. S2 n'est pas autorisé.

## REGULARIZATION OF PREVIOUS DOCUMENTARY COMMIT

Base `2aada52783fb04e147b317a0df55679d30fa8b4d`. Head `bc7ce2109cbbb2197ab48658c6368470b79dfece`. Trois documents, arbre web inchangé. Le handoff de livraison n'avait pas reproduit ce diff.

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index f0f726d5..699cfecd 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -419,4 +419,20 @@ Correction : les séparateurs Git réutilisent `.fig-followup-rule`. Les titres

 Le GO de ce mandat autorise la livraison RECETTE du commit qui contient cette correction. L'identité servie, le BUILD_ID et le smoke sont historisés après le basculement, sans modifier le code déjà construit.

+Livraison effective :
+
+- candidat servi : `2aada52783fb04e147b317a0df55679d30fa8b4d`
+- arbre web : `a9a84c0949f45d32f1ac816b2886ff54764dac95`
+- BUILD_ID : `aIIdLpVuseL4pscFzyZ0Y`
+- worktree durable : `/Users/morris/Projects/sfia-wt-next-recette-governed-20261211`
+- URL : `http://127.0.0.1:3200`
+- processus : launchd `com.sfia.studio.next.recette.ml4d-ux004`, node 34351, répertoire le worktree ci-dessus
+- smoke : `/login` répond 200 ; `/api/portfolio` sans session répond 401
+- données avant et après : 13 tentatives, 0 en cours, 9 contrats, 28 décisions, 2 handoffs, une version 3, tentative `efx_4b0c0345-6836-48a7-97f0-b7842a306b76` toujours COMPLETED
+- sauvegarde du démarrage précédent : `~/.config/sfia-studio-next/sfia-recette-backups/governed-20261211T1528Z`
+- rollback non exécuté : restaurer le script et le plist sauvegardés, relancer le service, BUILD_ID attendu `bSNjwhFFCJnGOdOop14uv`
+- le build précédent `61NmwndRLiTq0Cj7v3_Oi` n'est pas servi
+
+Le contrôle visuel authentifié en RECETTE reste à Morris. Aucun test login n'a été réactivé. Aucun envoi Cursor.
+
 **Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; RECETTE DELIVERY AUTHORIZED IN THIS CYCLE ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO NEW REAL DISPATCH ; NO PR ; NO MERGE ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index a82929a7..430a3d00 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 11/12/2026 — RECETTE livrée, candidat 2aada527
+
+Le runtime RECETTE sert `2aada52783fb04e147b317a0df55679d30fa8b4d`, arbre web `a9a84c0949f45d32f1ac816b2886ff54764dac95`, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`, port 3200, worktree `/Users/morris/Projects/sfia-wt-next-recette-governed-20261211`. Version `0.0.0-dev`. Schéma inchangé. Base RECETTE conservée. Smoke `/login` 200. Aucun nouveau dispatch. Le candidat précédent `c664fdd9` et son BUILD_ID `bSNjwhFFCJnGOdOop14uv` restent le retour arrière, non exécuté. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Cette note documentaire ne change pas l'arbre web servi.
+
 ## ÉTAT COURANT — 11/12/2026 — correction visuelle avant livraison RECETTE

 Le commit `fix(next): align cockpit styling before recette delivery` corrige les séparateurs Git, la typographie du panneau gauche et le lien des limites. Version `0.0.0-dev`. Le build `61NmwndRLiTq0Cj7v3_Oi` du candidat `5ab19bb0` n'est plus le build à livrer. RECETTE reste servie par `c664fdd9` jusqu'au basculement de ce même cycle. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 1f82741a..435c7f16 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint — 11/12/2026 — RECETTE servie pour qualification Morris
+
+Le candidat `2aada527` est disponible sur le port 3200, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`. Les définitions CA01–CA12 du §8 ne changent pas. La disponibilité RECETTE n'est pas un PASS des critères LIVE. La campagne S1–S6 reste à conduire. L'écart C4 reste réservé à N07.
+
 ## Checkpoint — 11/12/2026 — correction CSS du cockpit avant livraison RECETTE

 Les définitions CA01–CA12 du §8 ne changent pas. La correction est visuelle. Les critères LIVE restent ouverts et ne bloquent pas la mise à disposition destinée à les qualifier. L'écart C4 reste réservé à N07.

```

## Diff du correctif

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index 699cfecd..1d2a52c4 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -436,3 +436,22 @@ Livraison effective :
 Le contrôle visuel authentifié en RECETTE reste à Morris. Aucun test login n'a été réactivé. Aucun envoi Cursor.

 **Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; RECETTE DELIVERY AUTHORIZED IN THIS CYCLE ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO NEW REAL DISPATCH ; NO PR ; NO MERGE ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+## 17. Checkpoint de continuité contractuelle — 11/12/2026
+
+Morris a validé le rendu desktop en RECETTE et a engagé S1. Nora a compris deux fois une nouvelle réalisation dans l'intervention existante. Studio a refusé l'enregistrement les deux fois.
+
+Tours lus en lecture seule, conversation `conv_2ab58e41-17cd-41fe-9b87-4e7506239cb4` :
+
+- `tcmd_c00dcf60-ccc8-45a7-ba88-a6d8e94bc715`, 14:50 UTC
+- `tcmd_bd526798-851c-4760-a398-257cff209a4a`, 14:56 UTC
+
+Les deux sont COMPLETE. Les deux portent `same_intervention`, l'intervention ouverte `riv_f592bd8e-e539-4aea-82ac-68b0b88b842d` et le contrat d'origine `tctr_1a22778c-a73b-43b8-9376-cab07dca1867`. Le premier tour cite aussi la tentative `efx_4b0c0345-6836-48a7-97f0-b7842a306b76`. Le second ne la cite plus. La confirmation du Pilote n'a pas changé l'intervention structurée : elle était déjà présente. Aucun contrat ni tentative n'a été créé. La V3, empreinte `29ae888a8bc8`, reste rattachée à cette intervention. Le dépôt, la base `procura/approval-eligibility-v1`, le choix délégué et les opérations create_branch, commit, push étaient dans les arguments.
+
+Cause : `service.ts` ne transmettait `interventionId` que pour une filiation corrective. Le bridge recevait donc une intervention vide, ne la trouvait pas dans la préparation courante, et refusait toute déduction. Le contrôle de rattachement est conservé. La référence explicite de Nora est maintenant transmise, vérifiée, et ne transforme pas la nouvelle réalisation en révision. Une intervention partagée par plusieurs contrats n'est plus traitée comme une intervention inconnue. Une référence contradictoire, étrangère ou clôturée reste un refus sans écriture.
+
+Preuve PostgreSQL : nouveau contrat V1 DRAFT dans l'intervention identifiée, mandat Git de base non-main conservé, historique et nombre de tentatives inchangés, troisième contrat sans identifiant explicite lorsque l'intervention est unique, refus étranger, contradictoire et intervention clôturée. 31 tests du lot passent. Les icônes d'activité du harness mesurent toutes 16 px ; l'écart signalé n'est pas reproduit. Les limites structurées d'un contrat sont groupées ; la phrase unique du harness reste une liste sans catégorie inventée.
+
+CA01 n'est pas un PASS LIVE. CA02 reste à inspecter sur le contrat réel après livraison. S2 n'est pas autorisé. RECETTE n'est pas basculée.
+
+**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; S1 CONTRACT CONTINUITY FAILURE OBSERVED ; CA01 NOT SATISFIED ON THE CURRENT REAL SCENARIO ; CA02 LIVE CONTRACT VERIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO RECETTE SWITCHOVER ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 430a3d00..43bb7b52 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 11/12/2026 — continuité d'intervention, candidat DEV non livré en RECETTE
+
+Le correctif transmet la référence d'intervention explicite lors d'une nouvelle réalisation dans l'intervention existante. Version `0.0.0-dev`. RECETTE reste servie par `2aada52783fb04e147b317a0df55679d30fa8b4d`, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`. Aucun basculement. Aucun dispatch. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA de cette note est le commit `fix(next): preserve intervention continuity during contract preparation`.
+
 ## ÉTAT COURANT — 11/12/2026 — RECETTE livrée, candidat 2aada527

 Le runtime RECETTE sert `2aada52783fb04e147b317a0df55679d30fa8b4d`, arbre web `a9a84c0949f45d32f1ac816b2886ff54764dac95`, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`, port 3200, worktree `/Users/morris/Projects/sfia-wt-next-recette-governed-20261211`. Version `0.0.0-dev`. Schéma inchangé. Base RECETTE conservée. Smoke `/login` 200. Aucun nouveau dispatch. Le candidat précédent `c664fdd9` et son BUILD_ID `bSNjwhFFCJnGOdOop14uv` restent le retour arrière, non exécuté. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Cette note documentaire ne change pas l'arbre web servi.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 435c7f16..67e3a3bc 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint — 11/12/2026 — continuité contractuelle, CA01 réel non satisfait
+
+Deux tours RECETTE ont refusé l'enregistrement alors que l'intervention était explicitement fournie. La correction DEV conserve le refus lorsqu'aucune intervention n'est établie, et enregistre un nouveau contrat V1 lorsqu'elle l'est. CA01 et CA02 LIVE restent ouverts. S2 n'est pas autorisé. RECETTE n'est pas mise à jour par ce correctif.
+
 ## Checkpoint — 11/12/2026 — RECETTE servie pour qualification Morris

 Le candidat `2aada527` est disponible sur le port 3200, BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`. Les définitions CA01–CA12 du §8 ne changent pas. La disponibilité RECETTE n'est pas un PASS des critères LIVE. La campagne S1–S6 reste à conduire. L'écart C4 reste réservé à N07.
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 3fa74b99..9cb8d30c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -10,7 +10,7 @@ import { useCallback, useEffect, useRef, useState } from "react";
 import { contractStatusAdmitsExecution } from "@/domains/execution/contract-execution-admission";
 import { ContractViewer, type ContractViewerModel } from "./ContractViewer";
 import { RealizationFollowup } from "./RealizationFollowup";
-import { mandateRestrictionsFromContract, projectRealizationFollowup, terminalBound, type FollowupAction } from "./realization-followup";
+import { mandateRestrictionGroups, mandateRestrictionsFromContract, projectRealizationFollowup, terminalBound, type FollowupAction } from "./realization-followup";
 import type { FollowupProduction } from "./RealizationFollowup";
 import { D6ConfirmLaunch } from "./D6ConfirmLaunch";
 import {
@@ -1295,6 +1295,7 @@ export function CursorRealizationSurface(props: {
             observationState: followedAttempt.live.observationState,
             operationalDiagnostics: followedAttempt.live.limits,
             mandateRestrictions: mandateRestrictionsFromContract(contract?.body),
+            mandateLimitGroups: mandateRestrictionGroups(contract?.body),
             limits: followedAttempt.live.limits,
             observations,
             preEffectResume: preEffectResumeOpen(followedAttempt),
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 0c58ee9b..9bda6431 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -287,7 +287,22 @@ export function RealizationFollowup(props: Props) {
                   Consulter les limites
                 </span>
               </summary>
-              <p>{limitLine}</p>
+              {props.source.mandateLimitGroups && props.source.mandateLimitGroups.length > 0 ? (
+                props.source.mandateLimitGroups.map((group) => (
+                  <div key={group.title}>
+                    <p className="fig-followup-limit-title">{group.title}</p>
+                    <ul className="fig-followup-limit-list">
+                      {group.items.map((item) => <li key={item}>{item}</li>)}
+                    </ul>
+                  </div>
+                ))
+              ) : (props.source.mandateRestrictions ?? []).filter(Boolean).length > 0 ? (
+                <ul className="fig-followup-limit-list">
+                  {(props.source.mandateRestrictions ?? []).map((item) => <li key={item}>{item}</li>)}
+                </ul>
+              ) : (
+                <p>{limitLine}</p>
+              )}
             </details>
           </section>
           <section className="fig-followup-card" data-testid="followup-reminder">
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
index 6f47dbb8..953f0960 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-followup.ts
@@ -60,6 +60,8 @@ export type FollowupSource = {
   operationalDiagnostics?: string[] | null;
   /** Texts already stored on the contract. Absent means none was stated. */
   mandateRestrictions?: string[] | null;
+  /** Structured mandate limits. A flat historical list is not reclassified. */
+  mandateLimitGroups?: Array<{ title: string; items: string[] }> | null;
   /** @deprecated Operational diagnostics kept for existing callers. Not a mandate. */
   limits?: string[] | null;
   observations?: FollowupObservation[] | null;
@@ -409,6 +411,23 @@ export function mandateRestrictionsFromContract(body: {
   ].map((item) => item.trim()).filter(Boolean);
 }

+export function mandateRestrictionGroups(body: {
+  stopConditions?: string[] | null;
+  reversibilityLimits?: string[] | null;
+  gitScope?: { restitutionFolderRule?: string | null } | null;
+} | null | undefined): Array<{ title: string; items: string[] }> {
+  const items = (value: string[] | null | undefined) =>
+    (value ?? []).map((item) => item.trim()).filter(Boolean);
+  const groups: Array<{ title: string; items: string[] }> = [];
+  const stop = items(body?.stopConditions);
+  const folder = body?.gitScope?.restitutionFolderRule?.trim();
+  const reverse = items(body?.reversibilityLimits);
+  if (stop.length > 0) groups.push({ title: "Conditions d'arrêt", items: stop });
+  if (folder) groups.push({ title: "Restrictions Git", items: [folder] });
+  if (reverse.length > 0) groups.push({ title: "Réversibilité", items: reverse });
+  return groups;
+}
+
 /** Pilot-facing mandate line. The list is selected by provenance, not by spelling. */
 export function mandateRestrictionLine(restrictions: string[] | null | undefined): string {
   const business = (restrictions ?? []).map((item) => item.trim()).filter(Boolean);
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 9530a94a..2ac8b51b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7873,6 +7873,9 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 }
 .fig-followup-limits summary::-webkit-details-marker { display: none; }
 .fig-followup-limits summary::marker { content: ""; font-size: 0; }
+.fig-followup-limit-title { margin: 8px 0 0; color: #f3f5ff; font-size: 12px; font-weight: 600; }
+.fig-followup-limit-list { margin: 4px 0 0; padding-left: 16px; color: #a3b0c7; font-size: 12px; font-weight: 400; list-style: disc; }
+.fig-followup-limit-list li { margin: 2px 0; }
 .fig-followup-limit-line {
   display: inline-flex;
   align-items: center;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 9fb84160..2d869bdb 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -649,7 +649,23 @@ export async function bridgeNoraTurnToContractPreparation(
       cursorRedispatch: false,
     };
   }
-  if (operation === "same_intervention" && !input.interventionId && (resolved.ambiguous || !resolved.interventionId)) {
+  const statedIntervention = input.interventionId ?? canonical.interventionId ?? null;
+  if (
+    operation === "same_intervention" &&
+    statedIntervention &&
+    resolved.interventionId &&
+    statedIntervention !== resolved.interventionId
+  ) {
+    return {
+      intentDetected,
+      correctiveIntent,
+      investigation: null,
+      prepared: null,
+      blockedReason: "Références incompatibles — aucune création",
+      cursorRedispatch: false,
+    };
+  }
+  if (operation === "same_intervention" && !statedIntervention && !resolved.interventionId) {
     return {
       intentDetected,
       correctiveIntent,
@@ -700,7 +716,7 @@ export async function bridgeNoraTurnToContractPreparation(
     }
   }
   if (operation === "same_intervention") {
-    input = { ...input, interventionId: input.interventionId ?? resolved.interventionId };
+    input = { ...input, interventionId: statedIntervention ?? resolved.interventionId };
   }
   if (operation === "new_mission" || operation === "same_intervention") {
     input = {
@@ -741,11 +757,15 @@ export async function bridgeNoraTurnToContractPreparation(
       turnFence: input.turnFence,
       admittedFingerprint: input.admittedFingerprint,
       interventionId:
-        operation === "new_mission" || input.originContractId
+        operation === "new_mission"
           ? null
-          : (input.interventionId ?? resolved.interventionId),
-      correctsContractId: input.originContractId ?? null,
-      originAttemptId: input.originAttemptId ?? null,
+          : operation === "same_intervention"
+            ? (input.interventionId ?? resolved.interventionId)
+            : input.originContractId
+              ? null
+              : (input.interventionId ?? resolved.interventionId),
+      correctsContractId: operation === "same_intervention" ? null : (input.originContractId ?? null),
+      originAttemptId: operation === "same_intervention" ? null : (input.originAttemptId ?? null),
     });
     try {
       await appendActivityEvent({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index e056d87e..57882c52 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -2215,7 +2215,12 @@ export async function postUserMessageAndNora(
               contractKey: production?.contractKey ?? null,
               originContractId: filiated && continuity ? continuity.contractId : null,
               originAttemptId: filiated && continuity ? continuity.attemptId : null,
-              interventionId: filiated && continuity ? continuity.interventionId : null,
+              interventionId:
+                operation === "same_intervention"
+                  ? (production?.interventionId ?? null)
+                  : filiated && continuity
+                    ? continuity.interventionId
+                    : null,
               title: production?.title ?? null,
               realizationSources: production?.realizationSources ?? null,
               willDo: production?.willDo ?? null,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
index 8d4e4f06..a38cc535 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
@@ -686,7 +686,14 @@ export async function resolvePreparationContractKey(input: {
       ),
     );
   const keys = [...new Set(rows.map((row) => row.contractKey))];
-  if (keys.length > 1) return { contractKey: null, interventionId: null, ambiguous: true };
+  if (keys.length > 1) {
+    const interventions = [...new Set(rows.map((row) => row.interventionId).filter((id): id is string => Boolean(id)))];
+    return {
+      contractKey: null,
+      interventionId: interventions.length === 1 ? interventions[0]! : null,
+      ambiguous: true,
+    };
+  }
   if (keys.length === 0) return { contractKey: null, interventionId: null, ambiguous: false };
   return {
     contractKey: keys[0]!,
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
index 78890ada..358ad9a3 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-contract-authority-requalification.pg.test.ts
@@ -11,7 +11,7 @@ import { tmpdir } from "os";
 import { join } from "path";
 import { eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
-import { cognitiveWorks, effectAttempts, technicalContracts } from "@/db/schema";
+import { cognitiveWorks, effectAttempts, realizationInterventions, technicalContracts } from "@/db/schema";
 import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
 import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
 import { loadInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
@@ -241,6 +241,116 @@ describe("PostgreSQL contract confirmation, authority and attachment", () => {
     expect(foreign.prepared).toBeNull();
   });

+  it("records a distinct draft in an identified intervention and refuses a weak or foreign attachment", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("continuity");
+    const first = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Composant d'éligibilité"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const beforeAttempts = await db.select().from(effectAttempts).where(eq(effectAttempts.projectId, seeded.projectId));
+    const created = await turn(seeded, {
+      realizationOperation: "same_intervention",
+      interventionId: undefined,
+      originContractId: undefined,
+      canonicalProduction: canonicalContractProduction({
+        productionInstruction: "Évaluer plusieurs approbateurs pour une même étape, sans lancer la réalisation.",
+        acceptanceCriteria: ["plusieurs approbateurs sont comparés"],
+        desiredOutcome: "Une extension distincte",
+        realizationOperation: "same_intervention",
+        mission: "Évaluer plusieurs approbateurs",
+        willDo: "Réutiliser le composant existant",
+        expectedResult: "Une comparaison locale",
+        interventionId: first.interventionId ?? undefined,
+        originContractId: first.contractId,
+        originAttemptId: "efx_historical",
+        gitNeed: "required",
+        gitEffect: "mutate",
+        repositoryFullName: "mcleland147/chantiers360",
+        baseRef: "procura/approval-eligibility-v1",
+        branchChoice: "delegated",
+        publicationOps: ["create_branch", "commit", "push"],
+      }),
+    });
+    expect(created.blockedReason).toBeNull();
+    expect(created.prepared?.version).toBe(1);
+    expect(created.prepared?.status).toBe("DRAFT");
+    expect(created.prepared?.contractKey).not.toBe(first.contractKey);
+    const stored = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: created.prepared!.contractId,
+    });
+    expect(stored.interventionId).toBe(first.interventionId);
+    expect(stored.body.gitScope?.baseRef).toBe("procura/approval-eligibility-v1");
+    expect(stored.body.gitScope?.publicationOps).toEqual(["create_branch", "commit", "push"]);
+    expect(stored.body.gitScope?.branchChoice).toBe("delegated");
+    const historical = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: first.contractId,
+    });
+    expect(historical.version).toBe(first.version);
+    expect(historical.fingerprint).toBe(first.fingerprint);
+    const afterAttempts = await db.select().from(effectAttempts).where(eq(effectAttempts.projectId, seeded.projectId));
+    expect(afterAttempts).toHaveLength(beforeAttempts.length);
+
+    const sibling = await turn(seeded, {
+      realizationOperation: "same_intervention",
+      interventionId: undefined,
+      mission: "Troisième contrat de la même intervention",
+      willDo: "Troisième contrat de la même intervention",
+    });
+    expect(sibling.blockedReason).toBeNull();
+    expect(sibling.prepared?.version).toBe(1);
+    const siblingRow = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: sibling.prepared!.contractId,
+    });
+    expect(siblingRow.interventionId).toBe(first.interventionId);
+
+    const other = await seedPilotProjectWithCognitiveFiliation("foreign-intervention");
+    const foreignContract = await createTechnicalContract({
+      pilotId: other.pilotId,
+      projectId: other.projectId,
+      preparationId: other.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Autre projet"),
+      cognitiveWorkId: other.cognitiveWorkId,
+      cognitiveRevision: other.cognitiveRevision,
+    });
+    const foreign = await turn(seeded, {
+      realizationOperation: "same_intervention",
+      interventionId: foreignContract.interventionId,
+    });
+    expect(foreign.prepared).toBeNull();
+    expect(foreign.blockedReason).toMatch(/introuvable|incompatible/i);
+
+    const contradictory = await turn(seeded, {
+      realizationOperation: "same_intervention",
+      contractKey: first.contractKey,
+      interventionId: foreignContract.interventionId,
+    });
+    expect(contradictory.prepared).toBeNull();
+
+    await db.update(realizationInterventions).set({ status: "CLOSED" }).where(eq(realizationInterventions.id, first.interventionId!));
+    const closed = await turn(seeded, {
+      realizationOperation: "same_intervention",
+      interventionId: first.interventionId,
+      mission: "Ne pas rouvrir",
+      willDo: "Ne pas rouvrir",
+    });
+    expect(closed.prepared).toBeNull();
+    expect(closed.blockedReason).toMatch(/clôturée/i);
+    const stillClosed = await db.select().from(realizationInterventions).where(eq(realizationInterventions.id, first.interventionId!));
+    expect(stillClosed[0]?.status).toBe("CLOSED");
+  });
+
   it("requires a confirmation of the exact contract before a later revision can be READY", async () => {
     const seeded = await seedPilotProjectWithCognitiveFiliation();
     const draft = await createTechnicalContract({
diff --git a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
index 7169a36b..4b1461b9 100644
--- a/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/realization-followup.test.ts
@@ -1,6 +1,6 @@
 import { describe, expect, it } from "vitest";
 import { createHash } from "node:crypto";
-import { followupCollects, mandateRestrictionLine, mandateRestrictionsFromContract, observedDuration, projectFollowupEvents, projectRealizationFollowup, realizationDuration, terminalBound } from "@/components/figma/realization-followup";
+import { followupCollects, mandateRestrictionGroups, mandateRestrictionLine, mandateRestrictionsFromContract, observedDuration, projectFollowupEvents, projectRealizationFollowup, realizationDuration, terminalBound } from "@/components/figma/realization-followup";
 import { referenceRestitutions, referenceSource } from "@/components/figma/visual-reference-fixtures";
 import { validateSdkReportText, readHandoffIdentity } from "@/domains/execution/restitution-format";
 import { VALID_SDK_REPORT_EXAMPLE } from "@/domains/execution/restitution-format";
@@ -101,6 +101,11 @@ describe("realization follow-up projection", () => {
     })).toEqual(["Aucune publication au-delà du dépôt autorisé", "LIVE_SDK"]);
     expect(mandateRestrictionLine(mandateRestrictionsFromContract({ stopConditions: ["Aucune publication au-delà du dépôt autorisé"] }))).toBe("Aucune publication au-delà du dépôt autorisé");
     expect(mandateRestrictionLine([])).toBe("Aucune restriction de mandat distincte des diagnostics opérationnels.");
+    expect(mandateRestrictionGroups({
+      stopConditions: ["Première condition."],
+      reversibilityLimits: ["Limite applicable."],
+      gitScope: { restitutionFolderRule: "Dossier de restitution imposé." },
+    }).map((group) => group.title)).toEqual(["Conditions d'arrêt", "Restrictions Git", "Réversibilité"]);
     expect(followupCollects("running")).toBe(false);
     expect(followupCollects("finished_partial")).toBe(true);
     const led = projectFollowupEvents({

```

## Reprise

Revue ChatGPT. GO de livraison RECETTE distinct. Morris reprend le même échange. Le nouveau contrat devra être inspecté avant tout S2. Aucun dispatch dans ce cycle.

## Review Handoff

Source de ce fichier. Branche `sfia/review-handoff`. Fichier `sfia-review-handoff/latest-chatgpt-review.md`.
