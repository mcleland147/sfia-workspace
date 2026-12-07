# Review Pack — Continuité des ressources de restitution Nora

Date : 07/12/2026, 19:20 CET.
Cycle : 8 — Delivery. Typologie : RUN correctif. Profil : Standard.
Macro-lot : Exclusivité conversationnelle Nora. Finalisation du même lot.
Mandat Morris : vérifier que la restitution réutilise les protections de ressources existantes. Publier le code source complet du runtime DEV, pas seulement le diff.

## Git Truth

Repository mcleland147/sfia-workspace.
Branche fix/next-contract-reliability-experience.
HEAD de départ 7ba76ff7b577b3bfd120612db52737fd52ae704d, parent 7ba3f0da32ce85b341c1e2d4ae51691990d11a6d, aligné sur origin.
origin/main 48314eb3f66ce4df7d1b7736196da12d78991cce.
Docs d5684df4c72b8ea75f23f1cf2cbe8226bf44f6b9.
RECETTE d73083369d622f2b01e1cd879d8fe8a784e7c33f.
Handoff précédent d73229944905dda4239262f5ed05ce2685134d3a, blob 2111509b45c707cdbf623ee6b21fcb8d80dd35f8.
Worktree de construction propre au départ. DEV servi PID 38400, build yjQkz7K96qR7t7RuvA6g4. RECETTE PID 49313.

## Sources

Routing 3315bbae4757ad42255d16cba47d9e32be2a7842. Template f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1.
Gouvernance Next déjà citée au cycle précédent, relue pour les ressources : décisions du 04, 05 et 06 décembre, suivi du chantier, as-built.
Handoff d7322994 lu. Les arbitrages de voix ne sont pas rouverts.

## Cycle de vie observé

runNoraCognitiveTurn ouvre ou reprend un travail cognitif.
Le conducteur accumule inputTokens, outputTokens et segmentCalls, puis checkpoint et libère le bail avant de rendre la main à service.ts.
Les plafonds restent ceux du code : réévaluation 1M, plafond administratif 2M, 120 segments, réserve 12 000 tokens. Ils ne sont pas recalibrés.
bindCognitiveResourceGuard, dans provider-emission-frontier.ts, n'agit que dans le contexte ALS de l'appel. Sans workResources, il part de zéro. La condition used > 0 est alors fausse, donc la réserve ne s'applique pas à cette émission.
cognitiveContinueFromFacts appelait generateNoraReply sans ces compteurs. La réserve ChatGPT est confirmée pour le chemin LIVE. Le transport fixture des tests de voix ne passe pas par ce garde.

La reprise après autorisation de publication est un acte Pilote ultérieur. Elle n'est pas rattachée d'office à l'ancien travail. La poursuite documentaire après création de projet, elle, reprend le travail que runNoraCognitiveTurn vient de conduire.

## Correction

Le tour principal charge le travail par getCognitiveWork et transmet ses compteurs, l'identifiant, l'index de segment et l'identité d'usage.
generateNoraReply lie le garde existant avec ces valeurs. recordNoraProviderUsageWithHttpCorrelation rattache la ligne d'usage au même travail. Aucun second registre.
Une qualification UNAVAILABLE n'est pas adoptée comme corps de Nora. Le texte antérieur reste, restitutionPending reste le bandeau.

## Diff de ce cycle

```
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
@@
 export async function cognitiveContinueFromFacts(input: {
   userText: string;
   factsBlock: string;
   contextSnippets: string[];
+  cognitiveWorkId?: string | null;
+  segmentIndex?: number | null;
+  workResources?: Parameters<typeof generateNoraReply>[0]["workResources"];
+  usageIdentity?: Parameters<typeof generateNoraReply>[0]["usageIdentity"];
 }) {
   return generateNoraReply({
     ...
+    cognitiveWorkId: input.cognitiveWorkId ?? null,
+    segmentIndex: input.segmentIndex ?? null,
+    workResources: input.workResources ?? null,
+    usageIdentity: input.usageIdentity,
   });
 }
```

service.ts charge le travail et ne retient la restitution que si le statut est COMPLETE, le texte non vide, et la qualification n'est pas UNAVAILABLE.
intent-conduction.ts fait le même rattachement après runNoraCognitiveTurn.
Création : web/tests/unit/nora-restitution-resource-continuity.integration.test.ts.
Documentation : delivery-history, suivi, as-built cursor. 7 fichiers, +241 / -3.

## Preuves

Transport substitué, frontière réelle generateNoraReply :
- travail déjà à 1 990 000 tokens : zéro réponse HTTP, statut non COMPLETE, le texte du modèle n'est pas adopté ;
- travail à 1 000 + 200 tokens : une seule réponse HTTP, le corps de la requête contient le marqueur de faits, statut COMPLETE.
Les cinq tests d'exclusivité PostgreSQL restent verts.
Typecheck CI : 0 erreur.

## Quatre tests documentaires

Même filtre sur 085283aa et sur le travail courant :
S06 CREATE then REVISE, B conversational REVISE, R06 oracle, B-iso-neg REVISE.
Les quatre échouent des deux côtés. Sur 085283aa, B s'arrête déjà à documentSave.status NOT_EXECUTED au lieu de AVAILABLE.
Qualification : échec préexistant. Le sceau de titre n'a pas été desserré. Pas de régression introduite par ce cycle. Le traitement d'une refonte documentaire reste hors mandat.

## Cartographie non modifiée

- cognitive-conductor.ts : accumulation, réserve, clôture.
- cognitive-work.ts : lecture getCognitiveWork, checkpoint exigeant RUNNING.
- provider-emission-frontier.ts : bindCognitiveResourceGuard, admitCognitiveResourceEmission, réserve 12 000.
- nora-adapter.ts : lie le garde depuis workResources, sinon zéro.
- usage-accounting.ts : ligne d'usage corrélée au cognitiveWorkId.
- run-nora-cognitive-turn.ts : transmet les ressources pendant les segments, puis le conducteur libère le travail.

## Candidat servi

Tip 5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75.
Parent 7ba76ff7b577b3bfd120612db52737fd52ae704d.
URL commit https://github.com/mcleland147/sfia-workspace/commit/5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75
Arbre Next https://github.com/mcleland147/sfia-workspace/tree/5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75/projects/sfia-studio-next
Arbre web https://github.com/mcleland147/sfia-workspace/tree/5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75/projects/sfia-studio-next/web
Arbre web/src https://github.com/mcleland147/sfia-workspace/tree/5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75/projects/sfia-studio-next/web/src
Arbre dépôt 0e72c43ad65733125315cd5bf2fa42e55d8be803.
Arbre web 05919dc248462c718d47dabe80d4a2f1b1a690db.
Arbre web/src d889a420f8b22e4e1ac33cb946bd95ab8818674d.
origin/fix/next-contract-reliability-experience = 5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75.
Build 0p_v0OuygCeSLxZ9xXx7S.
PID 45639. cwd /Users/morris/Projects/sfia-wt-next-dev-5e7a6e1e/projects/sfia-studio-next/web. Port 3100.
Login 200. Portefeuille 401. testLoginAvailable false. autoSessionAvailable false.
Modes cursor=LIVE github=REAL lane=DEV. Schéma 032. Version 0.0.0-dev.
Le commentaire HTML du login porte le même BUILD_ID.

## RECETTE et rollback

RECETTE PID 49313, login 200, SHA d7308336, build 9wEaE4oJwCrvn1ofMhYSS.
Rollback : arrêter 45639 et servir sfia-wt-next-dev-7ba76ff7, SHA 7ba76ff7, build yjQkz7K96qR7t7RuvA6g4.

## Limites

La preuve de garde est un transport substitué, pas une formulation LIVE.
La ligne d'usage de la restitution est rattachée par le mécanisme existant lorsque l'identifiant du travail est transmis. Le JSON de ressources du travail est déjà figé par le checkpoint terminal du conducteur, avant cet appel. Il n'est pas réécrit.
Les quatre échecs documentaires restent ouverts, hors de ce correctif.

## Statuts

R24 SUPERSEDED BY MORRIS DECISION. N05 ACCEPTED BY MORRIS WITH RESERVES. N06 NOT AUTHORIZED. AXE E DEFERRED AFTER N06. D06 DEFERRED. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Retest Morris

http://127.0.0.1:3100. Quelques échanges naturels. La voix reste celle de Nora. Une interruption reste un bandeau.
