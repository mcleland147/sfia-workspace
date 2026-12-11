# Review Pack FULL — correction visuelle et livraison RECETTE

Cycle 7, avec le correctif UX du cycle 8. Profil Standard. Typologie EVOL. Date : 11/12/2026, 15:35 Europe/Paris.

Verdict : GOVERNED REALIZATION — RECETTE DELIVERED WITH RESERVES.

Pack mono-cycle. Les diffs des cycles déjà régularisés ne sont pas recopiés. Le code publié ne remplace pas ce pack.

## Git Truth

Initial : worktree `/Users/morris/Projects/sfia-wt-next-governed-realization`, branche `fix/next-governed-realization`, HEAD local et distant `5ab19bb0af61fccbb7aaf7fa71834be919083f83`, arbre web `2cb63f46ff2778c11b308e8c20e7d162eb209b6b`, base main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Cinq commits d'avance, zéro retard. Seul non suivi : `.tmp-sfia-review/`. Commit documentaire `2d617d9d` conservé.

Candidat servi : `2aada52783fb04e147b317a0df55679d30fa8b4d`. Arbre web `a9a84c0949f45d32f1ac816b2886ff54764dac95`. Lien : https://github.com/mcleland147/sfia-workspace/commit/2aada52783fb04e147b317a0df55679d30fa8b4d

HEAD documentaire, après la note de livraison : `bc7ce2109cbbb2197ab48658c6368470b79dfece`. Son arbre web est identique à celui du candidat servi. Lien : https://github.com/mcleland147/sfia-workspace/commit/bc7ce2109cbbb2197ab48658c6368470b79dfece

## Sources

Suivi §6, §8 et §13 à §15 lus à `5ab19bb0`. Handoff précédent `dfa61f2928911ceb3c462c7d0d6ff906700d70f9`, blob `0df4b83cb4109cfa3b5f19d3936b9c55c54e3a42`. La réserve de contenu manquant était déjà levée. Les définitions CA01–CA12 du §8 ne sont pas modifiées.

## Cause des écarts CSS

Mesure avant correction, dans le navigateur DEV :

- Les séparateurs Git étaient des `hr`. La bordure calculée restait claire, proche de `rgb(243, 245, 255)`, à cause du style natif. Le filet de référence `.fig-followup-rule` est un bloc de 1 px, fond `rgb(43, 56, 80)`.
- `.fig-followup-card h4` à 17 px l'emportait sur `.fig-followup-note-title` à 14 px. Les deux titres du panneau gauche faisaient 17 px.
- `.fig-followup-card p` à 13 px était déclaré après la règle de synthèse à 12 px, donc le corps restait à 13 px.
- `display: flex` sur `summary` sortait le marqueur natif du flux. Le triangle du navigateur et le chevron apparaissaient, le libellé sur une autre ligne.

Après correction, styles calculés :

- titres Git et synthèse : 14 px, poids 600
- libellés Git : 13 px, poids 600
- détails Git et corps de synthèse : 12 px, poids 400
- séparateurs : `div`, hauteur 1 px, fond `rgb(43, 56, 80)`, bordure haute nulle, ombre nulle
- summary : `display: block`, un seul enfant, la ligne flex ; marqueur `content: ""`
- libellé des limites : 12 px, poids 500, chevron 12 px, alignement centré

Captures examinées :

- `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/cockpit-aligned-desktop.png`
- `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/git-scope-closed.png`
- `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/git-scope-open.png`
- `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/cockpit-aligned-390.png`

Le détail fermé montre un seul chevron à droite du libellé, sur une ligne. Le détail ouvert tourne ce chevron vers le bas et affiche « Publication bornée · aucune PR ni merge ». À 390 px le document ne déborde pas. L'avatar de compte peut encore mordre le bord gauche : réserve de shell déjà connue, non reprise.

## Tests

22/22 unitaires de présentation et de suivi, rejoués. Build de production réussi. Les suites PostgreSQL métier ne sont pas rejouées : aucun domaine métier n'a changé. L'écart C4 reste réservé à N07. Les preuves T1/T2 restent celles du cycle précédent.

## Diff utile du candidat servi

Base `5ab19bb0af61fccbb7aaf7fa71834be919083f83`, head `2aada52783fb04e147b317a0df55679d30fa8b4d`. Cinq fichiers, +75 / −12. Les espaces de fin sont retirés pour le publisher. Le commit distant reste l'autorité d'octets.

```diff
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index f1df8961..f0f726d5 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -403,3 +403,20 @@ S1 contrat. S2 run nominal LIVE, incluant l'observation terminale sans claim et
 La Roadmap distante reste antérieure à A1–A13. Elle n'est pas réécrite.

 **Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; FINAL CANDIDATE SUBJECT TO REVIEW ; RECETTE DELIVERY PREPARATION ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RECETTE SWITCHOVER ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+## 16. Checkpoint de correction visuelle et livraison RECETTE — 11/12/2026
+
+Morris a examiné le candidat `5ab19bb0` et refuse le rendu des séparateurs et du lien « Consulter les limites ». Les icônes sont conservées.
+
+Cause mesurée dans le navigateur DEV :
+
+- Les séparateurs étaient des `hr`. Le style natif laissait une bordure claire, `rgb(243, 245, 255)`, plus épaisse que le filet du cockpit. Le filet de référence `.fig-followup-rule` est un bloc de 1 px, fond `#2b3850`.
+- Le titre « Synthèse opérationnelle » restait à 17 px parce que `.fig-followup-card h4` l'emportait sur `.fig-followup-note-title`.
+- Le corps de la synthèse restait à 13 px par `.fig-followup-card p`, placé après la règle à 12 px.
+- `display: flex` sur `summary` sortait le marqueur natif du flux. Le navigateur montrait donc le triangle natif et le chevron, sur deux lignes.
+
+Correction : les séparateurs Git réutilisent `.fig-followup-rule`. Les titres Git et synthèse sont à 14 px / 600. Le corps de la synthèse est à 12 px / 400. Le contrôle des limites est un `summary` en bloc, avec une ligne interne en flex : un seul chevron de 12 px, libellé 12 px / 500. Styles calculés après correction : séparateurs 1 px, fond `rgb(43, 56, 80)`, sans ombre ; un seul enfant dans le summary. Captures : `cockpit-aligned-desktop.png`, `git-scope-closed.png`, `git-scope-open.png`, `cockpit-aligned-390.png`.
+
+Le GO de ce mandat autorise la livraison RECETTE du commit qui contient cette correction. L'identité servie, le BUILD_ID et le smoke sont historisés après le basculement, sans modifier le code déjà construit.
+
+**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; RECETTE DELIVERY AUTHORIZED IN THIS CYCLE ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO NEW REAL DISPATCH ; NO PR ; NO MERGE ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 635086fe..a82929a7 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 11/12/2026 — correction visuelle avant livraison RECETTE
+
+Le commit `fix(next): align cockpit styling before recette delivery` corrige les séparateurs Git, la typographie du panneau gauche et le lien des limites. Version `0.0.0-dev`. Le build `61NmwndRLiTq0Cj7v3_Oi` du candidat `5ab19bb0` n'est plus le build à livrer. RECETTE reste servie par `c664fdd9` jusqu'au basculement de ce même cycle. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
 ## ÉTAT COURANT — 11/12/2026 — finition graphique et préparation RECETTE, sans basculement

 Delivery de finition sur `fix/next-governed-realization`, base technique `22b41f95a7baad3770cf1f8643379cb20739af6e`, main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Version `0.0.0-dev`. Schéma inchangé par rapport à RECETTE `c664fdd9`. SDK `@cursor/sdk` 1.4.2. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Le SHA de cette note est le commit `fix(next): refine realization cockpit and prepare recette candidate`. RECETTE servie inchangée : port 3200, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, processus 90663. Aucun basculement. Aucun dispatch réel. Le BUILD_ID du candidat préparé est celui du build isolé reporté dans le Review Pack, distinct du runtime actif.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index 3b2f2d7b..1f82741a 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint — 11/12/2026 — correction CSS du cockpit avant livraison RECETTE
+
+Les définitions CA01–CA12 du §8 ne changent pas. La correction est visuelle. Les critères LIVE restent ouverts et ne bloquent pas la mise à disposition destinée à les qualifier. L'écart C4 reste réservé à N07.
+
 ## Checkpoint — 11/12/2026 — finition graphique et matrice CA01–CA12 réalignée

 Les définitions du §8 de `suivi-macro-lot.md` priment. Le rattachement du checkpoint précédent, qui avait décalé plusieurs identifiants, est corrigé au §15 sans nouvelle preuve technique. CA04 et CA07 restent non éprouvés en LIVE. CA12 navigateur est observé en harness ; l'interaction cognitive LIVE reste ouverte. L'écart C4, qualification déterministe contre un oracle qui attend l'absence de D8, est antérieur à T1/T2 et réservé à N07. Il ne produit pas d'ADOPTED. Préparation RECETTE documentée, basculement non exécuté.
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 2d4db77b..0c58ee9b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -259,7 +259,7 @@ export function RealizationFollowup(props: Props) {
             <h4>Périmètre Git</h4>
             {gitGroups(gitReading.rows).map((group, index, groups) => (
               <div key={group.key}>
-                {index > 0 ? <hr className="fig-followup-git-rule" /> : null}
+                {index > 0 ? <div className="fig-followup-rule fig-followup-git-rule" role="separator" /> : null}
                 {group.rows.map((row) => {
                   const glyph = row.icon === "repository" ? "github" : row.icon === "branch" ? "git-branch" : row.icon === "base" ? "git-fork" : "git-commit";
                   const size = row.icon === "repository" ? 20 : 18;
@@ -275,15 +275,17 @@ export function RealizationFollowup(props: Props) {
                     </p>
                   );
                 })}
-                {index === groups.length - 1 ? <hr className="fig-followup-git-rule" /> : null}
+                {index === groups.length - 1 ? <div className="fig-followup-rule fig-followup-git-rule" role="separator" /> : null}
               </div>
             ))}
             {repositoryLine !== props.repository ? <p className="fig-followup-meta">{repositoryLine}</p> : null}
             {gitReading.alert ? <p className="fig-followup-alert" data-testid="followup-git-alert">{gitReading.alert}</p> : null}
             <details className="fig-followup-limits" data-testid="followup-limits">
               <summary>
-                <span className="fig-followup-limit-chevron" aria-hidden="true"><ActivityGlyph name="chevron" /></span>
-                Consulter les limites
+                <span className="fig-followup-limit-line">
+                  <span className="fig-followup-limit-chevron" aria-hidden="true"><ActivityGlyph name="chevron" /></span>
+                  Consulter les limites
+                </span>
               </summary>
               <p>{limitLine}</p>
             </details>
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 955a21a2..9530a94a 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -7785,7 +7785,19 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
   font-weight: 600;
 }
 .fig-followup-mandate-title { font-size: 14px; }
-.fig-followup-note-title { font-size: 14px; }
+[data-testid="followup-git"] > h4,
+[data-testid="followup-reminder"] > h4,
+.fig-followup-note-title {
+  font-size: 14px;
+  font-weight: 600;
+}
+[data-testid="followup-reminder"] > p {
+  margin-top: 8px;
+  color: #a3b0c7;
+  font-size: 12px;
+  font-weight: 400;
+  line-height: 1.45;
+}
 .fig-followup-card p.fig-followup-mandate-contract { color: #f3f5ff; font-size: 13px; margin-top: 6px; }
 .fig-followup-card p.fig-followup-limit { color: #e6ba76; font-size: 11px; margin-top: 6px; }
 .fig-followup-card .fig-followup-meta { margin-top: 6px; }
@@ -7796,6 +7808,11 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 [data-testid="followup-situation"] { min-height: 130px; display: flex; flex-direction: column; box-sizing: border-box; }
 [data-testid="followup-situation"] .fig-followup-observed { margin-top: auto; }
 .fig-followup-card p { margin: 8px 0 0; color: #a3b0c7; font-size: 13px; }
+[data-testid="followup-reminder"] > p {
+  font-size: 12px;
+  font-weight: 400;
+  line-height: 1.45;
+}
 .fig-followup-observed { margin: 12px 0 0; color: #6cdbba; font-size: 11px; font-weight: 500; }
 .fig-followup-limit { margin: 8px 0 0; color: #e6ba76; font-size: 11px; }
 .fig-followup-activity {
@@ -7838,21 +7855,33 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-event[data-significant="true"] .fig-followup-glyph { color: #6cdbba; }
 .fig-followup-event-detail { display: block; color: #a3b0c7; font-style: normal; font-size: 12px; margin-top: 2px; }
 .fig-followup-alert { color: #e6ba76; }
-.fig-followup-git-rule { border: 0; border-top: 1px solid #2b3850; margin: 12px 0 4px; }
+.fig-followup-panel .fig-followup-git-rule {
+  height: 1px;
+  margin: 12px 0 2px;
+  background: #2b3850;
+  border: 0;
+  box-shadow: none;
+}
 .fig-followup-limits { margin-top: 4px; color: #a3b0c7; }
 .fig-followup-limits summary {
-  display: flex;
-  align-items: center;
-  gap: 6px;
-  min-height: 32px;
+  display: block;
+  list-style: none;
   cursor: pointer;
   color: #959cf5;
   font-size: 12px;
   font-weight: 500;
-  list-style: none;
 }
 .fig-followup-limits summary::-webkit-details-marker { display: none; }
-.fig-followup-limits summary::marker { content: none; }
+.fig-followup-limits summary::marker { content: ""; font-size: 0; }
+.fig-followup-limit-line {
+  display: inline-flex;
+  align-items: center;
+  gap: 6px;
+  min-height: 32px;
+  font-size: 12px;
+  font-weight: 500;
+  line-height: 1;
+}
 .fig-followup-limit-chevron { display: inline-flex; color: #959cf5; }
 .fig-followup-limits[open] .fig-followup-limit-chevron { transform: rotate(90deg); }
 .fig-followup-restitution-row {
@@ -7938,6 +7967,13 @@ details[open] > summary.fig-tree-row .fig-tree-chevron::before,
 .fig-followup-panel:not(.is-split) .fig-followup-mission { line-height: 22px; }
 .fig-followup-panel:not(.is-split) .fig-followup-badge-row { margin-top: 40px; }
 .fig-followup-panel:not(.is-split) .fig-followup-rule { margin: 12px 0 16px; }
+.fig-followup-panel:not(.is-split) .fig-followup-git-rule {
+  height: 1px;
+  margin: 12px 0 2px;
+  background: #2b3850;
+  border: 0;
+  box-shadow: none;
+}
 .fig-followup-panel:not(.is-split) {
   display: flex;
   flex-direction: column;

```

## Manifeste de livraison effective

- delivery_id : `2026-12-11-next-governed-realization-recette`
- candidat_sha : `2aada52783fb04e147b317a0df55679d30fa8b4d`
- base main : `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`
- branche : `fix/next-governed-realization`
- arbre web : `a9a84c0949f45d32f1ac816b2886ff54764dac95`
- BUILD_ID : `aIIdLpVuseL4pscFzyZ0Y`
- version : `0.0.0-dev`
- emplacement : `/Users/morris/Projects/sfia-wt-next-recette-governed-20261211/projects/sfia-studio-next/web/.next`
- worktree : `/Users/morris/Projects/sfia-wt-next-recette-governed-20261211`
- lane : RECETTE
- URL : `http://127.0.0.1:3200`
- mécanisme : launchd `com.sfia.studio.next.recette.ml4d-ux004`, script `~/.local/share/sfia-studio-next/bin/start-recette-ml5.sh`
- processus observé : node 34351, répertoire le worktree du candidat
- configuration non secrète : `STUDIO_LANE=RECETTE`, port 3200, Cursor LIVE, GitHub real, test login 0, auto-session de test 0, Nora d'analyse activée par la configuration existante, workspace Cursor `/Users/morris/.config/sfia-studio-next/recette/workspaces/cursor`
- base : `sfia_next_recette_ml4` sur 5434, conteneur actif. Le build a lu cette lane, pas la base DEV.
- SDK installé : `@cursor/sdk` 1.4.2
- schéma : aucun changement de lockfile ni de dossiers de schéma depuis `c664fdd9`
- commande de build : `npm ci` puis `npm run build` dans le worktree durable, environnement RECETTE déjà présent
- sauvegarde : `~/.config/sfia-studio-next/sfia-recette-backups/governed-20261211T1528Z` contient le script et le plist précédents
- smoke : `/login` 200 ; `/api/portfolio` sans session 401
- données inchangées : 13 tentatives, 0 dispatch en cours, 9 contrats, 28 décisions, 2 handoffs, une version 3, tentative `efx_4b0c0345-6836-48a7-97f0-b7842a306b76` COMPLETED
- rollback non exécuté : restaurer les deux fichiers sauvegardés, relancer le même agent launchd. BUILD_ID attendu au retour : `bSNjwhFFCJnGOdOop14uv`. Pas de restauration de données.
- DEV : processus 64071 toujours sur 3100, worktree de construction
- décision consommée : GO Morris de basculement de ce mandat. Ce n'est pas une réception N05–N06.

Changement du script, sans secret :

```
cd "/Users/morris/Projects/sfia-wt-next-recette-governed-20261211/projects/sfia-studio-next/web"
export SFIA_SOURCE_SHA=2aada52783fb04e147b317a0df55679d30fa8b4d
```

Le répertoire de travail du plist pointe vers le même dossier web. Le fichier d'environnement RECETTE n'est pas modifié. Le script continue de fixer la lane, le port, l'absence de login de test et la racine durable du workspace Cursor après avoir chargé cet environnement.

## Réserves et suite

CA04, CA07 et la cognition LIVE de CA12 restent ouverts. La disponibilité RECETTE n'est pas leur PASS. Le contrôle visuel authentifié reste à Morris. La campagne S1–S6 vient ensuite. Aucun nouveau dispatch. N07 et N08 restent différés. L'écart C4 n'est pas arbitré ici.

## Review Handoff

Source de ce fichier. Branche `sfia/review-handoff`. Fichier `sfia-review-handoff/latest-chatgpt-review.md`. Le SHA de publication est vérifié après le push.
