# Review Pack FULL — E2-A-05 corrections résiduelles de défilement E2A-ZR01 et E2A-ZR02

- Date : 2026-12-29 15:30 CET
- Cycle : 08 Delivery / Implémentation
- Profil : Standard
- Typologie : INC
- Mandat : D3
- Review pack : FULL, mono-cycle, réinitialisé au début du cycle
- Review Handoff Git : REQUIRED / PUBLISH-IN-CYCLE
- Versioning : NO RELEASE

## Git Truth Check initial

- Dépôt : `mcleland147/sfia-workspace`
- Worktree : `/Users/morris/Projects/sfia-wt-next-ml5-e2-a`
- Branche : `fix/next-ml5-consolidation-e2-a`
- HEAD initial : `f6e03b3bb716a401f8fc1a368ddaa8c01acbf5b0`
- Upstream aligné
- `origin/main` : `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
- Divergence initiale vs main : 9 / 0
- Arbre web initial : `f910572f17c5ba99b250792207689777667d5153`
- Dernier handoff distant initial : `be1a2902819c92644c46dfb8e409e0f52f073576`
- Blob handoff initial : `bf1c6b0cd585fdcf64cb550372ce2be2a88b7fcc`
- État local initial : worktree propre hors `.tmp-sfia-review/`
- Branche documentaire consultée, non intégrée : `docs/next-ml5-consolidation-e` @ `a0f5a7a4a261697d302970be2a5880dbfcaed1c4`

## Git Truth Check final

- HEAD final publié : `850afe2b327ed955b2b9c10b654b8960fb5da88d`
- SHA de construction : `70b6c49aed85639ec5e5c28944381efbca7af7ee`
- Arbre web construction et HEAD final : `93f08bea15d22ac7fdb9fe11e19e9677cb3ba6a3`
- `origin/fix/next-ml5-consolidation-e2-a` = HEAD final
- `origin/main` inchangé : `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
- Divergence finale vs main : 11 / 0
- Aucune PR, aucun merge, aucune écriture sur main
- Worktree propre hors `.tmp-sfia-review/`

## Sources consultées

- `method/sfia-fast-track/core/sfia-cycle-routing-guide.md`
- `prompts/templates/sfia-cycle-execution-template.md`
- Operating model et guardrails SFIA v2.6
- `projects/sfia-studio-next/governance/SEF.md`
- `projects/sfia-studio-next/governance/roadmap.md`
- Décision UX 2026-11-07
- Politique ENV-01 `projects/sfia-studio-next/governance/environnements-recette-et-promotions.md`
- Politique de versioning produit Next
- Dossier d'architecture §6.7 shell / scroll / bandeau, branche documentaire `a0f5a7a4`
- Manifeste `ML5-E2A-05-20261229`
- `delivery-history.md`
- Dernier Review Handoff Git
- Code Journal, Sources Git, shell et CSS applicables

## Décisions Morris déjà validées

- Finitions initiales E2-A acceptées
- E2A-R01 à R06, dont En bref, acceptées
- Recette visuelle : 50/75/100/125 validés ; 150 satisfaisant hors défilement Journal ; 200 accessibilité fonctionnelle sans refonte
- Largeur disponible après dézoom satisfaisante
- Direction artistique, dispositions nominales et responsive déjà réalisés à conserver
- Aucune acceptation finale E2-A par Cursor

## Diagnostic causal E2A-ZR01 — Journal

Reproduction DEV réelle, zoom navigateur natif, projet `Intégrité des décisions R01`, sujet `Qualification du projet R01`.

À `innerWidth=1217` (~158 % natif, viewport CSS réduit par le zoom) :

- `.journal-shell` passait en `flex-wrap: wrap` ; le détail s'empilait sous la liste
- `.studio-shell-main[data-journal-layout="1"]`, `.project-space-page--journal` et `.journal-shell` restaient `overflow: hidden` / `overflow-y: hidden`
- `journal-shell.scrollHeight=998` > `clientHeight=571`
- le bas du viewer était à `1095` px, hors viewport `684`
- Agrandir contournait le blocage sans le corriger

Cause : contraintes de hauteur/overflow du layout Journal nominal conservées alors que la disposition empilée exige un défilement vertical jusqu'au bas du détail. Le média `max-width: 1100px` ne couvrait pas la zone empilée déjà active dès `1280px`.

## Diagnostic causal E2A-ZR02 — Sources Git

Reproduction DEV réelle, projet Equipéo, surface Sources Git, zoom natif puis largeur réduite.

Avant correction, après `scrollTop=420` :

- `.studio-shell-main` avait `padding-top: 21.6px`
- le bandeau sticky restait à `top=21.6` au lieu d'être flush
- `elementsFromPoint` dans la bande `y=2..19` touchait `git-repo-card` / `git-repos-surface`
- le bandeau ne couvrait pas toute la largeur du main (`headerLeft=284` vs `mainLeft=246`)

Cause : le scroller Git conservait le padding haut du shell ; le sticky `top: 0` laissait une bande non protégée au-dessus du fil d'Ariane, où le contenu défilant apparaissait.

Limite de données DEV : les dépôts Git DEV liés sont `REMOVED` / `Retiré`, donc `README.md` n'a pas pu être ouvert sur DEV. La preuve ZR02 porte sur le contenu Git long réellement défilé (hero, carte dépôt, arborescence). Aucun projet Morris RECETTE n'a été modifié. Smoke RECETTE limité à `/login` 200.

## Corrections réalisées

### E2A-ZR01

- À `max-width: 1280px`, le shell Journal devient le scroller vertical (`overflow-y: auto`)
- La page Journal n'est plus clipée (`overflow: visible`, hauteur auto)
- En disposition empilée, liste et viewer se déplient ; le corps du détail n'est plus un piège de overflow
- Disposition nominale 100 % inchangée : split côte à côte, `overflow: hidden` du layout Journal, scroll interne du viewer
- Aucune détection de zoom, aucun `transform: scale`

### E2A-ZR02

- `data-git-layout="1"` sur le main Sources Git
- padding haut du main Git à 0, bandeau sticky `top: 0`, fond opaque `#0b101b`, `z-index: 6` déjà utilisé
- bandeau étendu sur toute la largeur du main, y compris les gouttières
- contenu Git continue de défiler sous le bandeau
- pas de surenchère de z-index ; menus/popovers Git conservés

## Fichiers créés

- `projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-display-zr-delivery-manifest-20261229.md`

## Fichiers modifiés

- `projects/sfia-studio-next/web/src/components/figma/tokens.css`
- `projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx`
- `projects/sfia-studio-next/web/src/components/shell/studio-shell.css`
- `projects/sfia-studio-next/web/tests/unit/e2a-display-contract.test.ts`
- `projects/sfia-studio-next/construction/delivery-history.md`

## Contenu intégral du manifeste créé

```markdown
# Manifeste ENV-01 — ML5 E2-A-05 corrections résiduelles de défilement — 2026-12-29

`delivery_id`: ML5-E2A-ZR-20261229

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `70b6c49aed85639ec5e5c28944381efbca7af7ee` | idem |
| `web_tree` | `93f08bea15d22ac7fdb9fe11e19e9677cb3ba6a3` | idem |
| `build_id` | `MqJvL0_MYT58GVNivam1Z` | `5fmWmG7ptcnCUP3NQx5Yd` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-a` | `/Users/morris/Projects/sfia-wt-recette-70b6c49ae` |
| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 035 | 035 |
| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
| Version package | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2a-zr-20261229T142224Z.dump`
SHA-256 : `4b02a5ddd011afffe71b9d6ab33d8b07a16ef41b8adc92f2b6b987ebd2cfb32b`
Restore isolé `postgres:16` : compteurs 39/211/10/1344. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
Rollback runtime : worktree `sfia-wt-recette-0b02ca9b8`, SHA servi `f6e03b3bb716a401f8fc1a368ddaa8c01acbf5b0`, construction précédente `0b02ca9b885194e992b6ba4d2b219f8e4a17a9d4`, build `9Oh06010p2TDClDB62qZC`.
Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1344 messages.
Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
Réserve cookies same-host portée, non aggravée.
E2A-ZR01 / ZR02 DELIVERED. MORRIS FINAL TARGETED RECETTE PENDING. E2-A NOT FINALLY ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

```

## Contenu intégral du test modifié

Le fichier `e2a-display-contract.test.ts` ajoute deux contrats : défilement Journal empilé, protection du bandeau Git. Les quatre contrats E2-A-05 précédents sont conservés.

## Diff utile des fichiers produit modifiés

```diff
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 2b5d15e25..5b065e382 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -9577,6 +9577,51 @@ button.fig-travail-composer-plus {
     width: 100%;
     max-width: none;
   }
+
+  /* E2A-ZR01 — stacked Journal: one outer vertical scroller, detail fully reachable. */
+  .studio-shell-main[data-journal-layout="1"] {
+    overflow-x: auto;
+    overflow-y: auto;
+  }
+  .studio-shell-main[data-journal-layout="1"] > .project-space-page--journal,
+  .project-space-page--journal {
+    height: auto;
+    min-height: 100%;
+    max-height: none;
+    overflow: visible;
+  }
+  .journal-layout-split.journal-shell,
+  .journal-shell.journal-layout-split {
+    height: auto;
+    min-height: 0;
+    overflow-x: auto;
+    overflow-y: visible;
+    align-items: stretch;
+  }
+  .journal-layout-split .journal-main-column {
+    overflow: visible;
+    max-height: none;
+    height: auto;
+  }
+  .journal-layout-split .journal-main-column .journal-hierarchy,
+  .journal-layout-split .journal-main-column .journal-decision-list,
+  .journal-layout-split .journal-main-column .journal-results-list,
+  .journal-layout-split .journal-main-column .journal-open-points-list,
+  .journal-layout-split .journal-main-column [data-testid="journal-search-results"],
+  .journal-layout-split .journal-main-column [data-testid="journal-open-points-list-wrap"] {
+    max-height: none;
+    overflow: visible;
+  }
+  .journal-layout-split .journal-viewer {
+    height: auto;
+    min-height: min(70vh, 36rem);
+    overflow: hidden;
+  }
+  .journal-layout-split .journal-viewer-body,
+  .journal-layout-split .journal-viewer-layout {
+    overflow: visible;
+    max-height: none;
+  }
 }
 @media (max-width: 1100px) {
   .studio-shell-main[data-travail-layout="1"],
diff --git a/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx b/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
index 8b3758bc1..96fd10842 100644
--- a/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
+++ b/projects/sfia-studio-next/web/src/components/shell/StudioShell.tsx
@@ -557,6 +557,13 @@ function StudioShellInner({ children }: { children: React.ReactNode }) {
               ? "1"
               : undefined
           }
+          data-git-layout={
+            projectId &&
+            (parseStudioSurface(surface) ?? "travail") === "git" &&
+            !projectSpaceBlocked
+              ? "1"
+              : undefined
+          }
           data-project-figma-layout={
             projectId &&
             !projectSpaceBlocked &&
diff --git a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
index 4816a617b..f211b2e36 100644
--- a/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
+++ b/projects/sfia-studio-next/web/src/components/shell/studio-shell.css
@@ -242,6 +242,38 @@ html.studio-shell-lock body {
   max-height: none;
 }

+/* E2A-ZR01 — stacked Journal uses the shell as the vertical scroller. */
+@media (max-width: 1280px) {
+  .studio-shell-main[data-journal-layout="1"] {
+    overflow-x: auto;
+    overflow-y: auto;
+  }
+
+  .studio-shell-main[data-journal-layout="1"] > .project-space-page--journal {
+    height: auto;
+    min-height: 100%;
+    overflow: visible;
+  }
+}
+
+/* Sources Git — bandeau flush, contenu défilant sous le fil d’Ariane. */
+.studio-shell-main[data-git-layout="1"] {
+  padding: 0 2.4rem 1.75rem;
+}
+
+.studio-shell-main[data-git-layout="1"] .project-space-header--breadcrumb-only {
+  position: sticky;
+  top: 0;
+  z-index: 6;
+  background: #0b101b;
+  margin-left: -2.4rem;
+  margin-right: -2.4rem;
+  padding-left: 2.4rem;
+  padding-right: 2.4rem;
+  width: auto;
+  box-sizing: border-box;
+}
+
 /* Ensemble 07 — Projet / Trajectoire: Figma frame 1680×970, header 70, content x=284. */
 .studio-shell-main[data-project-figma-layout="1"] {
   padding: 0 38px 24px;
@@ -437,6 +469,17 @@ html.studio-shell-lock body {
     padding: 1rem 1rem 1.25rem;
   }

+  .studio-shell-main[data-git-layout="1"] {
+    padding: 0 1rem 1.25rem;
+  }
+
+  .studio-shell-main[data-git-layout="1"] .project-space-header--breadcrumb-only {
+    margin-left: -1rem;
+    margin-right: -1rem;
+    padding-left: 1rem;
+    padding-right: 1rem;
+  }
+
   .studio-shell-main-mobile-pad {
     padding-bottom: calc(5.5rem + env(safe-area-inset-bottom, 0px));
   }
diff --git a/projects/sfia-studio-next/web/tests/unit/e2a-display-contract.test.ts b/projects/sfia-studio-next/web/tests/unit/e2a-display-contract.test.ts
index 9e77cee1f..7291e2809 100644
--- a/projects/sfia-studio-next/web/tests/unit/e2a-display-contract.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/e2a-display-contract.test.ts
@@ -36,4 +36,37 @@ describe("E2-A-05 display contract", () => {
     expect(shell).toMatch(/\.studio-shell-rail-nav \{[\s\S]*overflow-y: auto;/);
     expect(shell).toContain("min-height: 0");
   });
+
+  it("unlocks stacked journal vertical scrolling without changing the nominal split", () => {
+    const tokens = read("src/components/figma/tokens.css");
+    const shell = read("src/components/shell/studio-shell.css");
+    expect(shell).toMatch(
+      /\.studio-shell-main\[data-journal-layout="1"\] \{[\s\S]*overflow: hidden;/,
+    );
+    expect(shell).toContain("E2A-ZR01");
+    expect(shell).toMatch(
+      /@media \(max-width: 1280px\) \{[\s\S]*\.studio-shell-main\[data-journal-layout="1"\] \{[\s\S]*overflow-y: auto;/,
+    );
+    expect(tokens).toContain("E2A-ZR01");
+    expect(tokens).toMatch(
+      /@media \(max-width: 1280px\) \{[\s\S]*\.journal-layout-split\.journal-shell,[\s\S]*overflow-y: visible;/,
+    );
+    expect(tokens).toMatch(
+      /@media \(max-width: 1280px\) \{[\s\S]*\.journal-layout-split \.journal-viewer-body,[\s\S]*overflow: visible;/,
+    );
+    expect(tokens).not.toMatch(/zoom\s*:/);
+  });
+
+  it("protects the Git breadcrumb band while Sources Git content scrolls", () => {
+    const shellTsx = read("src/components/shell/StudioShell.tsx");
+    const shell = read("src/components/shell/studio-shell.css");
+    expect(shellTsx).toContain('data-git-layout={');
+    expect(shell).toMatch(
+      /\.studio-shell-main\[data-git-layout="1"\] \{[\s\S]*padding: 0 2\.4rem 1\.75rem;/,
+    );
+    expect(shell).toMatch(
+      /\.studio-shell-main\[data-git-layout="1"\] \.project-space-header--breadcrumb-only \{[\s\S]*position: sticky;[\s\S]*top: 0;[\s\S]*background: #0b101b;/,
+    );
+    expect(shell).toContain("z-index: 6");
+  });
 });

```

## Diff documentaire de livraison

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index a139a612b..e8fb77990 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 29/12/2026 — finalisation E2-A-05 zoom, responsive et défilements
+## ÉTAT COURANT — 29/12/2026 — corrections résiduelles de défilement E2A-ZR01 et E2A-ZR02
+
+E1 ACCEPTED AND INTEGRATED. E2-A INITIAL FINISHES ACCEPTED BY MORRIS. E2-A DISPLAY REVIEW PERFORMED BY MORRIS. Candidat E2A-ZR `70b6c49aed85639ec5e5c28944381efbca7af7ee`, arbre web `93f08bea15d22ac7fdb9fe11e19e9677cb3ba6a3`. DEV `http://127.0.0.1:3100` build `MqJvL0_MYT58GVNivam1Z`. RECETTE `http://127.0.0.1:3200` build `5fmWmG7ptcnCUP3NQx5Yd`, worktree `sfia-wt-recette-70b6c49ae`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a-zr-20261229T142224Z.dump` SHA-256 `4b02a5ddd011afffe71b9d6ab33d8b07a16ef41b8adc92f2b6b987ebd2cfb32b`, restore isolé vérifié. CI 66/66, navigateur 13/13. Journal empilé défilable jusqu’au bas du détail sans Agrandir. Bandeau Sources Git opaque et stable pendant le défilement. Recette ciblée Morris pending. E2A-ZR01 / ZR02 DELIVERED. E2-A NOT FINALLY ACCEPTED. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 29/12/2026 — finalisation E2-A-05 zoom, responsive et défilements

 E1 ACCEPTED AND INTEGRATED. E2-A INITIAL FINISHES ACCEPTED BY MORRIS. Candidat E2-A-05 `0b02ca9b885194e992b6ba4d2b219f8e4a17a9d4`, arbre web `f910572f17c5ba99b250792207689777667d5153`. DEV `http://127.0.0.1:3100` build `ysnizvthznHYnKUYRvRgz`. RECETTE `http://127.0.0.1:3200` build `9Oh06010p2TDClDB62qZC`, worktree `sfia-wt-recette-0b02ca9b8`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a05-20261229T135512Z.dump` SHA-256 `bc7d98589b704fbfca78cd265e65a01b95f142eb83261f5d0cfe4af1d8505e34`, restore isolé vérifié. CI 66/66, navigateur 13/13. Zoom navigateur natif exercé sur DEV. Recette visuelle finale Morris pending. E2-A NOT FINALLY ACCEPTED. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-display-zr-delivery-manifest-20261229.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-display-zr-delivery-manifest-20261229.md
new file mode 100644
index 000000000..5ebfd8558
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-display-zr-delivery-manifest-20261229.md
@@ -0,0 +1,25 @@
+# Manifeste ENV-01 — ML5 E2-A-05 corrections résiduelles de défilement — 2026-12-29
+
+`delivery_id`: ML5-E2A-ZR-20261229
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA de construction | `70b6c49aed85639ec5e5c28944381efbca7af7ee` | idem |
+| `web_tree` | `93f08bea15d22ac7fdb9fe11e19e9677cb3ba6a3` | idem |
+| `build_id` | `MqJvL0_MYT58GVNivam1Z` | `5fmWmG7ptcnCUP3NQx5Yd` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-a` | `/Users/morris/Projects/sfia-wt-recette-70b6c49ae` |
+| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 035 | 035 |
+| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
+| Version package | `0.0.0-dev` | `0.0.0-dev` |
+
+Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2a-zr-20261229T142224Z.dump`
+SHA-256 : `4b02a5ddd011afffe71b9d6ab33d8b07a16ef41b8adc92f2b6b987ebd2cfb32b`
+Restore isolé `postgres:16` : compteurs 39/211/10/1344. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
+Rollback runtime : worktree `sfia-wt-recette-0b02ca9b8`, SHA servi `f6e03b3bb716a401f8fc1a368ddaa8c01acbf5b0`, construction précédente `0b02ca9b885194e992b6ba4d2b219f8e4a17a9d4`, build `9Oh06010p2TDClDB62qZC`.
+Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1344 messages.
+Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
+Réserve cookies same-host portée, non aggravée.
+E2A-ZR01 / ZR02 DELIVERED. MORRIS FINAL TARGETED RECETTE PENDING. E2-A NOT FINALLY ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

```

## Tests ciblés et non-régression

- TypeScript CI : `npx tsc -p tsconfig.continuous-integration.json --pretty false --incremental false` PASS
- Tests unitaires ciblés `tests/unit/e2a-display-contract.test.ts` : 6/6 PASS
- CI canonique `npm run ci:qualify` : 66/66, navigateur 13/13, `operator_build_preserved=ysnizvthznHYnKUYRvRgz`, exit 0
- Qualification navigateur DEV smoke : 2/2
- Les 14 échecs unitaires historiques hors CI ne sont ni masqués ni présentés comme corrigés

## Preuves navigateur réel

Zoom natif, distinct de la simulation de viewport.

### E2A-ZR01

- Journal 100 % : split côte à côte conservé, viewer interne `overflow: auto`, Agrandir présent
- Journal zoom natif `innerWidth=1217` : wrap empilé, scroll conteneur 799 px, bas du détail `Poursuivre ce sujet avec Nora` visible sans Agrandir
- Recherche `Qualification` conservée
- Agrandir puis Fermer : retour layout `full`
- Largeur simulée 800×700 : détail empilé accessible après scroll, bouton Continuer visible
- Clavier PageDown exercé sur la largeur réduite

### E2A-ZR02

- Sources Git 100 % : bandeau flush `gap=0`, sélecteur de branche ouvrable
- Après défilement au zoom natif : `headerTop=0`, hits haut = bandeau, contenu Git derrière le bandeau opaque
- Largeur 800 px après défilement : bandeau flush, fichiers/onglets présents
- README.md non ouvert sur DEV faute de dépôt Git actif

## Captures

- `.tmp-sfia-review/e2a-zr-captures/zr01-journal-150-before.png`
- `.tmp-sfia-review/e2a-zr-captures/zr01-journal-100-nominal.png`
- `.tmp-sfia-review/e2a-zr-captures/zr01-journal-stacked-scrolled.png`
- `.tmp-sfia-review/e2a-zr-captures/zr02-git-scrolled-before.png`
- `.tmp-sfia-review/e2a-zr-captures/zr02-git-scrolled-after.png`
- `.tmp-sfia-review/e2a-zr-captures/zr02-git-narrow-scrolled.png`

## CI canonique

- Snapshot CI : `synthetic_commit=5eb6f8be6bf1ee678cc94b1946a1df211f74a095`
- Contrôles : 66/66
- Navigateur CI : 13/13
- Build opérateur préservé pendant CI : `ysnizvthznHYnKUYRvRgz`

## Identités DEV et RECETTE

| | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| Build | `MqJvL0_MYT58GVNivam1Z` | `5fmWmG7ptcnCUP3NQx5Yd` |
| Worktree | `sfia-wt-next-ml5-e2-a` | `sfia-wt-recette-70b6c49ae` |
| SHA servi / construction | `70b6c49aed85639ec5e5c28944381efbca7af7ee` | idem |
| `/login` | 200 | 200 |

Identités précédentes avant livraison : DEV `ysnizvthznHYnKUYRvRgz`, RECETTE `9Oh06010p2TDClDB62qZC`, SHA servi `f6e03b3bb716a401f8fc1a368ddaa8c01acbf5b0`.

## SHA, manifeste, sauvegarde, rollback

- SHA de construction : `70b6c49aed85639ec5e5c28944381efbca7af7ee`
- HEAD final : `850afe2b327ed955b2b9c10b654b8960fb5da88d`
- Arbre web : `93f08bea15d22ac7fdb9fe11e19e9677cb3ba6a3`
- Manifeste : `projects/sfia-studio-next/exploitation/manifestes/ml5-e2a-display-zr-delivery-manifest-20261229.md`
- Sauvegarde : `recette-pre-ml5-e2a-zr-20261229T142224Z.dump`
- SHA-256 : `4b02a5ddd011afffe71b9d6ab33d8b07a16ef41b8adc92f2b6b987ebd2cfb32b`
- Restore isolé : 39/211/10/1344
- Rollback : `sfia-wt-recette-0b02ca9b8` / build `9Oh06010p2TDClDB62qZC`
- Compteurs avant/après : 39/211/10/1344
- Schéma 035 confirmé par `imported_source_deletions.origin_upload_id`

## Réserves portées

- E1 et ML5
- cookies same-host
- 14 échecs unitaires historiques hors CI
- limites de qualification non levées par ce mandat
- README.md Git non consulté sur DEV, dépôts DEV retirés
- smoke RECETTE sans parcours métier Morris
- E2-A non accepté finalement

## Verdict et décision attendue

READY FOR MORRIS FINAL E2-A TARGETED RECETTE — LAST DISPLAY CORRECTIONS PUBLISHED AND DEPLOYED — WITH CARRIED RESERVES.

États conservés :

E1 ACCEPTED AND INTEGRATED.
E2-A INITIAL FINISHES ACCEPTED BY MORRIS.
E2-A DISPLAY REVIEW PERFORMED BY MORRIS.
E2A-ZR01 / ZR02 DELIVERED.
MORRIS FINAL TARGETED RECETTE PENDING.
E2-A NOT FINALLY ACCEPTED.
E2 NOT ACCEPTED.
E2-B NOT STARTED.
E3 NOT STARTED.
E4 NOT STARTED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO PR FOR E2-A.
NO MERGE FOR E2-A.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

Décision suivante : recette ciblée Morris des deux corrections, puis arbitrage final E2-A.
