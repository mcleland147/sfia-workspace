# Review Pack FULL — E2-B finalisation du compositeur et de la dictée

- Date : 2026-12-29 16:00 CET
- Cycle : 08 Delivery / Implémentation
- Profil : Standard
- Typologie : INC
- Mandat : D3
- Review pack : FULL, mono-cycle, réinitialisé au début du cycle
- Review Handoff Git : REQUIRED / PUBLISH-IN-CYCLE
- Versioning : NO RELEASE

## Git Truth Check initial

- Dépôt : `mcleland147/sfia-workspace`
- Worktree de départ : `/Users/morris/Projects/sfia-wt-next-ml5-e2-a`
- Branche E2-A : `fix/next-ml5-consolidation-e2-a`
- HEAD E2-A réceptionné : `850afe2b327ed955b2b9c10b654b8960fb5da88d`
- SHA de construction E2-A : `70b6c49aed85639ec5e5c28944381efbca7af7ee`
- Arbre web E2-A : `93f08bea15d22ac7fdb9fe11e19e9677cb3ba6a3`
- `origin/main` : `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
- Divergence E2-A/main : 11 / 0
- Branche E2-B absente avant création
- Worktree E2-B créé : `/Users/morris/Projects/sfia-wt-next-ml5-e2-b` depuis `850afe2b3`
- Worktree E2-A préservé
- Handoff initial : `2ee6b35c2caa13a2ceb5644d579b4598193ca901` blob `76b3a7315f033d625bbccd2d1416fb12287b06fa`
- SVG documentaire blob : `3015e6ef513173956a0bdeddf626fedcf6f11de3`

## Git Truth Check final

- Branche : `fix/next-ml5-consolidation-e2-b`
- SHA de construction : `454fa98d4e6bbb0de67e567c40b4c6a45996081e`
- HEAD final : `d8fa8a8163174ff8584f4b9f9648a2236889d9dc`
- Arbre web : `9ddb0bcf72fa36266dfb344510e5753431a4039d`
- `origin/fix/next-ml5-consolidation-e2-b` = HEAD final
- Branche E2-A inchangée : `850afe2b327ed955b2b9c10b654b8960fb5da88d`
- `origin/main` inchangé
- Aucune PR, aucun merge

## Sources consultées

- Routing, template, operating model, guardrails SFIA v2.6
- SEF, roadmap, décisions, nommage, ENV-01, versioning
- Dossier architecture `a0f5a7a4` §6.4, §6.9, §6.11, §9
- `suivi-travaux.md` E2-B-01 à E2-B-04
- Illustration `compositeur-dictee.svg` visualisée après rastérisation locale
- Contrat visuel `composer-dictation-visual-contract-20261127.md`
- Manifeste ML5-E2A-ZR-20261229 et delivery-history E2-A
- Code compositeur, dictée, SAS et Travail

## Confirmation de visualisation SVG

Le SVG a été extrait, hashé `3015e6ef513173956a0bdeddf626fedcf6f11de3`, rastérisé en PNG et lu visuellement.
Constat : transcription visible, chevron bas, onde sur la largeur, minuterie, Annuler, Arrêter, Envoyer.

## Diagnostic avant implémentation

Confirmé sur le candidat E2-A :

- compositeur partagé SAS / Travail
- états requesting / listening / finalizing / idle / error
- RMS et historique glissant déjà présents
- présentation limitée à 36 barres
- chevron inversé : visible utilisait collapse (haut), masqué utilisait expand (bas)
- Annuler et Arrêter existants
- Envoyer masqué pendant la dictée
- finalisation réconcilie corrections puis `onDraft`
- Travail avait déjà `sendMessage(overrideText)` ; SAS lisait `draft` React

## Architecture retenue

Réemploi de `ComposerDictationControl` et `NoraSharedComposer`.
Envoi direct : finalisation qualifiée, puis `onSend(finalDraft)` explicite.
SAS `sendMessage(overrideText)` pour ne pas lire un état React obsolète.
Pas de second moteur d'envoi.

## Contrats E2-B

### E2-B-01
Onde adaptée à la largeur, minuterie conservée, chevron bas si visible / haut si masqué, `aria-expanded`, Envoyer visible pendant l'écoute.

### E2-B-02
Annuler restaure le baseline et conserve les pièces. Arrêter finalise sans envoyer.

### E2-B-03
Envoyer acquiert un verrou d'intention, finalise, refuse l'envoi si partiel/échec/vide non admissible, puis soumet le texte final exact une fois.

### E2-B-04
Verrou synchrone `intentLockRef`, génération d'annulation/démontage, commandes incompatibles désactivées pendant finalisation/envoi, Enter toujours bloqué pendant la dictée.

## Blast radius

Compositeur partagé, contrôle de dictée, CSS dictée, raccordement `onSend` SAS/Travail, tests dictée, contrat visuel spécifique, manifeste, delivery-history.

## Fichiers créés

- `projects/sfia-studio-next/exploitation/manifestes/ml5-e2b-composer-dictation-delivery-manifest-20261229.md`

## Fichiers modifiés

- `ComposerDictationControl.tsx`
- `NoraSharedComposer.tsx`
- `NoraConversation.tsx`
- `PreparationConversation.tsx`
- `tokens.css`
- `projects/[projectId]/page.tsx`
- `preparations/[preparationId]/page.tsx`
- `ml3-composer-dictation-finish.test.ts`
- `composer-dictation-visual-contract-20261127.md`
- `delivery-history.md`

## Contenu intégral du manifeste créé

```markdown
# Manifeste ENV-01 — ML5 E2-B compositeur et dictée — 2026-12-29

`delivery_id`: ML5-E2B-20261229

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `454fa98d4e6bbb0de67e567c40b4c6a45996081e` | idem |
| `web_tree` | `9ddb0bcf72fa36266dfb344510e5753431a4039d` | idem |
| `build_id` | `sxQQ5T60owvoBkf2b6S_h` | `tCVZ_dCS9jYv8wz9XeRpE` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-b` | `/Users/morris/Projects/sfia-wt-recette-454fa98d4` |
| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 035 | 035 |
| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
| Version package | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2b-20261229T145608Z.dump`
SHA-256 : `cbf40e42e11e379210dfe101972aafcd7877976e7e00f48f310577faa5fe7403`
Restore isolé `postgres:16` : compteurs 39/211/10/1344. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
Rollback runtime : worktree `sfia-wt-recette-70b6c49ae`, SHA servi `70b6c49aed85639ec5e5c28944381efbca7af7ee`, HEAD E2-A `850afe2b327ed955b2b9c10b654b8960fb5da88d`, build `5fmWmG7ptcnCUP3NQx5Yd`.
Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1344 messages.
Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
Réserve cookies same-host portée, non aggravée.
E2-B IMPLEMENTED. E2-B MORRIS RECETTE PENDING. E2 NOT FINALLY ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

```

## Contrat visuel synchronisé

```markdown
# Contrat visuel — Dictée compositeur (ML3)

| Champ | Valeur |
|---|---|
| Date | 2026-11-27 |
| Figma file | `itgvCulInEnFY6DvgIegvP` |
| Compositeur | `NoraConversation` / `.fig-travail-composer` |
| Tokens | fond `#151c29` · bord `#273049` / `#272e49` · accent `#7368e8` · muted `#9aa9c2` · encre `#f4f6fc` |

## Principe

Le compositeur **morphe sur place** — pas de panneau flottant au-dessus du micro.
Référence Figma : **05.18 Repos** (`1382:156`), **05.21 Écoute visible** (`1382:417` / `1381:235`).

## Repos (idle)

Dans `.fig-travail-composer-row` : `+` · textarea · **micro 35×35** bord `#272e49` · **Envoyer**.

Icônes : `/figma-dictation/mic.svg` (24px), `/figma-dictation/send.svg`.

## Dictée active (shell)

`data-dictation-active="1"` sur `.fig-travail-composer` : la rangée masque `+`, textarea, Envoyer ; le shell remplit le compositeur.

```
[px 16 py 12, bg #151c29, border #273049, radius 15]
  Contenu :
    label 13px #9aa9c2 « Brouillon existant · conservé » (si baseline non vide)
    brouillon baseline 15px #f4f6fc (lecture seule, non écrasé)
    label « Transcription — vous pouvez corriger »
    transcription éditable 15px #f4f6fc (textarea du shell, même encre)
    le champ grandit et rétrécit avec le texte, jusqu'à min(36vh, 280px), puis défile à l'intérieur
  Barre de commandes h=46 gap=10 :
    Annuler 40×46 → cancel.svg
    Signal + onde fluide sur la largeur disponible (#7368e8, 3px, gap 3px, historique d'amplitude, la plus récente à droite) + MM:SS
    Stop 40×46 bg #7368e8 radius 11 → stop.svg
    Envoyer 40×46 → send.svg, disponible pendant l'écoute admissible
  En-tête de transcription : libellé + bascule. Transcription visible : chevron bas. Transcription masquée : chevron haut.
```

## Phases → attributs

| Phase UI | `data-phase` | `data-figma-state` | Figma |
|---|---|---|---|
| Connexion micro | `requesting` | `connexion` | chargement + barre désactivée |
| Écoute, texte visible | `listening` | `écoute-visible` | `1382:417` |
| Écoute, texte masqué | `listening` | `masquée` | masquée |
| Finalisation | `finalizing` | `finalisation` | stop `aria-busy` |
| Erreur / refus micro | `error` | — (retour idle) | `alert.svg` + message |
| Repos | `idle` | — | `1382:156` |

## Intégrité brouillon (NoraConversation)

- Le texte édité dans le shell est l'autorité jusqu'à la finalisation.
- Les deltas du fournisseur s'y ajoutent. Ils ne restaurent pas un passage corrigé ou supprimé.
- Jamais `onDraft` avec le provisoire pendant l’écoute. Le brouillon persistant ne bouge pas.
- Finaliser : `onDraft` du texte réconcilié, une fois. Le `draft` serveur n'écrase pas les corrections.
- Un complément fournisseur non réconcilié reste visible. La finalisation est alors partielle.
- Annuler : abandonner le texte de la session et restaurer le baseline capturé à l’ouverture.
- Dictée active : Enter du compositeur bloqué, saisie multiligne possible dans le shell.
- Amendement E2-B du 29/12/2026 : Envoyer est disponible pendant l'écoute admissible. L'envoi direct finalise d'abord la transcription, puis soumet exactement une fois le texte réconcilié. Une finalisation partielle, échouée ou ambiguë n'envoie pas.
- La capture audio ne dépend pas du focus du champ.
- `composerLocked` prime sur tout.
- L'erreur au repos reste sous la rangée `+` · texte · micro · Envoyer, sans empiler ces commandes.
- Le champ de transcription utilise le même plafond que le compositeur nominal : `min(36 % de la fenêtre, 280px)`. En dessous, sa hauteur suit le texte. Au-delà, le défilement reste dans le champ. Le curseur et la sélection ne bougent pas lors d'un agrandissement.
- L'onde est un historique glissant de l'amplitude temporelle du microphone. Une mesure nouvelle entre à droite. Le silence reste au plancher `0.12`. `prefers-reduced-motion` affiche le niveau courant sans le faire défiler.
- Amendement E2-B du 29/12/2026 : l'onde occupe la largeur disponible. La limite historique de 36 barres n'est plus la présentation nominale. Aucun signal n'est inventé.

## Accessibilité

- `aria-label` sur annuler / stop / envoyer / bascule transcription.
- `aria-expanded` sur la bascule de transcription.
- `role="status"` sur le shell actif ; `role="alert"` sur les erreurs idle.
- `focus-visible` accent sur tous les boutons et sur le champ de transcription.

## Amendement E2-B — 29/12/2026

Le contrat du 27/11 reste applicable, sauf les évolutions arbitrées :

- onde fluide au lieu des 36 barres fixes ;
- convention du chevron : bas si visible, haut si masquée ;
- Annuler, Arrêter et Envoyer distincts pendant l'écoute admissible ;
- Arrêter finalise sans envoyer ; Annuler restaure le brouillon et conserve les pièces ;
- Envoyer finalise puis soumet une seule fois le texte final exact ;
- brouillon, corrections et pièces E1 conservés ;
- garde d'intention unique contre double clic et courses Arrêter / Envoyer / Annuler ;
- états dégradés honnêtes, sans envoi automatique d'un texte provisoire.

## Hors scope

Pas de panneau flottant, pas de TTS, pas de nouvelle route.
```

## Diff utile depuis le HEAD E2-A réceptionné

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index e8fb77990..10adf5ba8 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 29/12/2026 — corrections résiduelles de défilement E2A-ZR01 et E2A-ZR02
+## ÉTAT COURANT — 29/12/2026 — E2-B compositeur et dictée
+
+E1 ACCEPTED AND INTEGRATED. E2-A ACCEPTED BY MORRIS. E2-A NOT MERGED. Candidat E2-B `454fa98d4e6bbb0de67e567c40b4c6a45996081e`, arbre web `9ddb0bcf72fa36266dfb344510e5753431a4039d`. DEV `http://127.0.0.1:3100` build `sxQQ5T60owvoBkf2b6S_h`. RECETTE `http://127.0.0.1:3200` build `tCVZ_dCS9jYv8wz9XeRpE`, worktree `sfia-wt-recette-454fa98d4`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2b-20261229T145608Z.dump` SHA-256 `cbf40e42e11e379210dfe101972aafcd7877976e7e00f48f310577faa5fe7403`, restore isolé vérifié. CI 66/66, navigateur 13/13. Dictée : onde fluide, chevron conforme, Annuler / Arrêter / Envoyer, envoi direct finalisé. Recette Morris pending. Essai microphone réel restant pour Morris. E2-B IMPLEMENTED. E2 NOT FINALLY ACCEPTED. E3 NOT STARTED. NO MERGE FOR E2. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 29/12/2026 — corrections résiduelles de défilement E2A-ZR01 et E2A-ZR02

 E1 ACCEPTED AND INTEGRATED. E2-A INITIAL FINISHES ACCEPTED BY MORRIS. E2-A DISPLAY REVIEW PERFORMED BY MORRIS. Candidat E2A-ZR `70b6c49aed85639ec5e5c28944381efbca7af7ee`, arbre web `93f08bea15d22ac7fdb9fe11e19e9677cb3ba6a3`. DEV `http://127.0.0.1:3100` build `MqJvL0_MYT58GVNivam1Z`. RECETTE `http://127.0.0.1:3200` build `5fmWmG7ptcnCUP3NQx5Yd`, worktree `sfia-wt-recette-70b6c49ae`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a-zr-20261229T142224Z.dump` SHA-256 `4b02a5ddd011afffe71b9d6ab33d8b07a16ef41b8adc92f2b6b987ebd2cfb32b`, restore isolé vérifié. CI 66/66, navigateur 13/13. Journal empilé défilable jusqu’au bas du détail sans Agrandir. Bandeau Sources Git opaque et stable pendant le défilement. Recette ciblée Morris pending. E2A-ZR01 / ZR02 DELIVERED. E2-A NOT FINALLY ACCEPTED. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/exploitation/manifestes/ml5-e2b-composer-dictation-delivery-manifest-20261229.md b/projects/sfia-studio-next/exploitation/manifestes/ml5-e2b-composer-dictation-delivery-manifest-20261229.md
new file mode 100644
index 000000000..417c87df2
--- /dev/null
+++ b/projects/sfia-studio-next/exploitation/manifestes/ml5-e2b-composer-dictation-delivery-manifest-20261229.md
@@ -0,0 +1,25 @@
+# Manifeste ENV-01 — ML5 E2-B compositeur et dictée — 2026-12-29
+
+`delivery_id`: ML5-E2B-20261229
+
+| Champ | DEV | RECETTE |
+| --- | --- | --- |
+| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
+| lane | DEV | RECETTE |
+| SHA de construction | `454fa98d4e6bbb0de67e567c40b4c6a45996081e` | idem |
+| `web_tree` | `9ddb0bcf72fa36266dfb344510e5753431a4039d` | idem |
+| `build_id` | `sxQQ5T60owvoBkf2b6S_h` | `tCVZ_dCS9jYv8wz9XeRpE` |
+| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-b` | `/Users/morris/Projects/sfia-wt-recette-454fa98d4` |
+| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
+| Schéma | 035 | 035 |
+| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
+| Version package | `0.0.0-dev` | `0.0.0-dev` |
+
+Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2b-20261229T145608Z.dump`
+SHA-256 : `cbf40e42e11e379210dfe101972aafcd7877976e7e00f48f310577faa5fe7403`
+Restore isolé `postgres:16` : compteurs 39/211/10/1344. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
+Rollback runtime : worktree `sfia-wt-recette-70b6c49ae`, SHA servi `70b6c49aed85639ec5e5c28944381efbca7af7ee`, HEAD E2-A `850afe2b327ed955b2b9c10b654b8960fb5da88d`, build `5fmWmG7ptcnCUP3NQx5Yd`.
+Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1344 messages.
+Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
+Réserve cookies same-host portée, non aggravée.
+E2-B IMPLEMENTED. E2-B MORRIS RECETTE PENDING. E2 NOT FINALLY ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md b/projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md
index 74c6d188b..fc34559f1 100644
--- a/projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md
+++ b/projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md
@@ -32,9 +32,10 @@ Icônes : `/figma-dictation/mic.svg` (24px), `/figma-dictation/send.svg`.
     le champ grandit et rétrécit avec le texte, jusqu'à min(36vh, 280px), puis défile à l'intérieur
   Barre de commandes h=46 gap=10 :
     Annuler 40×46 → cancel.svg
-    Signal + MM:SS + onde (36 barres #7368e8, 3px, gap 3px, historique d'amplitude, la plus récente à droite)
-    Réduire/Agrandir 40×46 → collapse.svg / expand.svg (masque provisoire, capture continue)
+    Signal + onde fluide sur la largeur disponible (#7368e8, 3px, gap 3px, historique d'amplitude, la plus récente à droite) + MM:SS
     Stop 40×46 bg #7368e8 radius 11 → stop.svg
+    Envoyer 40×46 → send.svg, disponible pendant l'écoute admissible
+  En-tête de transcription : libellé + bascule. Transcription visible : chevron bas. Transcription masquée : chevron haut.
 ```

 ## Phases → attributs
@@ -56,18 +57,34 @@ Icônes : `/figma-dictation/mic.svg` (24px), `/figma-dictation/send.svg`.
 - Finaliser : `onDraft` du texte réconcilié, une fois. Le `draft` serveur n'écrase pas les corrections.
 - Un complément fournisseur non réconcilié reste visible. La finalisation est alors partielle.
 - Annuler : abandonner le texte de la session et restaurer le baseline capturé à l’ouverture.
-- Dictée active : Envoyer indisponible, Enter du compositeur bloqué, saisie multiligne possible dans le shell.
+- Dictée active : Enter du compositeur bloqué, saisie multiligne possible dans le shell.
+- Amendement E2-B du 29/12/2026 : Envoyer est disponible pendant l'écoute admissible. L'envoi direct finalise d'abord la transcription, puis soumet exactement une fois le texte réconcilié. Une finalisation partielle, échouée ou ambiguë n'envoie pas.
 - La capture audio ne dépend pas du focus du champ.
 - `composerLocked` prime sur tout.
 - L'erreur au repos reste sous la rangée `+` · texte · micro · Envoyer, sans empiler ces commandes.
 - Le champ de transcription utilise le même plafond que le compositeur nominal : `min(36 % de la fenêtre, 280px)`. En dessous, sa hauteur suit le texte. Au-delà, le défilement reste dans le champ. Le curseur et la sélection ne bougent pas lors d'un agrandissement.
 - L'onde est un historique glissant de l'amplitude temporelle du microphone. Une mesure nouvelle entre à droite. Le silence reste au plancher `0.12`. `prefers-reduced-motion` affiche le niveau courant sans le faire défiler.
+- Amendement E2-B du 29/12/2026 : l'onde occupe la largeur disponible. La limite historique de 36 barres n'est plus la présentation nominale. Aucun signal n'est inventé.

 ## Accessibilité

-- `aria-label` sur annuler / stop / bascule transcription.
+- `aria-label` sur annuler / stop / envoyer / bascule transcription.
+- `aria-expanded` sur la bascule de transcription.
 - `role="status"` sur le shell actif ; `role="alert"` sur les erreurs idle.
-- `focus-visible` accent sur tous les boutons.
+- `focus-visible` accent sur tous les boutons et sur le champ de transcription.
+
+## Amendement E2-B — 29/12/2026
+
+Le contrat du 27/11 reste applicable, sauf les évolutions arbitrées :
+
+- onde fluide au lieu des 36 barres fixes ;
+- convention du chevron : bas si visible, haut si masquée ;
+- Annuler, Arrêter et Envoyer distincts pendant l'écoute admissible ;
+- Arrêter finalise sans envoyer ; Annuler restaure le brouillon et conserve les pièces ;
+- Envoyer finalise puis soumet une seule fois le texte final exact ;
+- brouillon, corrections et pièces E1 conservés ;
+- garde d'intention unique contre double clic et courses Arrêter / Envoyer / Annuler ;
+- états dégradés honnêtes, sans envoi automatique d'un texte provisoire.

 ## Hors scope

diff --git a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
index ed4e15fa9..caaca879e 100644
--- a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
@@ -578,7 +578,7 @@ export default function PreparationPage() {
     };
   }, [preparationId, surface]);

-  async function sendMessage(): Promise<ComposerAdmissionResult> {
+  async function sendMessage(overrideText?: string): Promise<ComposerAdmissionResult> {
     let pendingUploads = peekPendingImportedUploadIds(preparationId);
     let pendingRefs = peekReferencedImportedSources(preparationId);
     try {
@@ -608,11 +608,13 @@ export default function PreparationPage() {
     } catch {
       capturedPending = null;
     }
+    const liveDraft = (overrideText ?? draft).trim();
     const pendingReplay =
+      !overrideText &&
       capturedPending?.payloadCaptured === true &&
       (!draft.trim() || draft.trim() === capturedPending.content.trim());
     if (
-      !draft.trim() &&
+      !liveDraft &&
       !pendingReplay &&
       pendingUploads.length === 0 &&
       pendingRefs.length === 0
@@ -623,7 +625,7 @@ export default function PreparationPage() {
     setNoraActivity("preparing");
     setLiveActivityEvents([]);
     setLiveActivityHeadline("Nora prépare une réponse…");
-    let text = (pendingReplay ? capturedPending?.content ?? draft : draft).trim();
+    let text = (pendingReplay ? capturedPending?.content ?? liveDraft : liveDraft).trim();
     let turnIdentity = composerTurnIdentity({
       text,
       uploadIds: pendingUploads,
@@ -720,8 +722,11 @@ export default function PreparationPage() {
         },
       ];
     });
-    setDraft((current) => (current.trim() === text ? "" : current));
-    persistPrepDraft("");
+    setDraft((current) => {
+      if (current.trim() !== text) return current;
+      persistPrepDraft("");
+      return "";
+    });
     let knownTurnCommandId: string | null = null;
     const pollEpoch = ++activityPollEpochRef.current;
     const follower = followTurnActivity({
@@ -1369,7 +1374,7 @@ export default function PreparationPage() {
               setDraft(v);
               persistPrepDraft(v);
             }}
-            onSend={() => sendMessage()}
+            onSend={(overrideText) => sendMessage(overrideText)}
             showResumeBanner={isResumedPrep}
             liveActivityEvents={liveActivityEvents}
             liveActivityHeadline={liveActivityHeadline}
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 016e604b2..505ba0488 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -3562,8 +3562,11 @@ export default function ProjectPage() {
         },
       ];
     });
-    setDraft((current) => (current.trim() === text ? "" : current));
-    if (!fromChoice && draft.trim() === text) persistDraft("");
+    setDraft((current) => {
+      if (current.trim() !== text) return current;
+      if (!fromChoice) persistDraft("");
+      return "";
+    });
     let metierConfirmed = false;
     let admission: ComposerAdmissionResult = { status: "UNKNOWN" };
     try {
@@ -4302,7 +4305,7 @@ export default function ProjectPage() {
           dictationEnabled={dictationEnabled}
           dossierAttachment={dossierAttachment}
           onRemoveDossierAttachment={() => setDossierAttachment(null)}
-          onSend={() => sendMessage()}
+          onSend={(overrideText) => sendMessage(overrideText)}
           onReconcile={
             unresolvedPending
               ? () => void reconcilePending(unresolvedPending)
diff --git a/projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx b/projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx
index 4bec81150..60676cbf1 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx
@@ -16,7 +16,11 @@ export const DICTATION_FIELD_MIN_PX = 44;
 const COMPOSER_FIELD_MAX_VH = 0.36;
 const COMPOSER_FIELD_MAX_PX = 280;
 export const WAVE_FLOOR = 0.12;
+/** Historical presentation length; live rendering now follows available width. */
 export const WAVE_BARS = 36;
+export const WAVE_BAR_WIDTH_PX = 3;
+export const WAVE_BAR_GAP_PX = 3;
+export const WAVE_BARS_MIN = 12;

 export function composerFieldBox(input: {
   scrollHeight: number;
@@ -79,6 +83,38 @@ export function holdWaveLevel(length: number, level: number): number[] {
   return Array.from({ length }, () => level);
 }

+export function waveBarCountForWidth(widthPx: number): number {
+  if (!Number.isFinite(widthPx) || widthPx <= 0) return WAVE_BARS;
+  const stride = WAVE_BAR_WIDTH_PX + WAVE_BAR_GAP_PX;
+  return Math.max(WAVE_BARS_MIN, Math.floor((widthPx + WAVE_BAR_GAP_PX) / stride));
+}
+
+export function resizeWaveHistory(
+  history: readonly number[],
+  length: number,
+  floor: number = WAVE_FLOOR,
+): number[] {
+  if (length <= 0) return [];
+  if (history.length === length) return [...history];
+  if (history.length > length) return history.slice(history.length - length);
+  return [...holdWaveLevel(length - history.length, floor), ...history];
+}
+
+/** Visible transcription uses a downward chevron; hidden uses an upward chevron. */
+export function dictationToggleIcon(transcriptionHidden: boolean): "collapse" | "expand" {
+  return transcriptionHidden ? "collapse" : "expand";
+}
+
+export function canAutoSendFinalizedDictation(input: {
+  ok: boolean;
+  partial: boolean;
+  draft: string;
+  hasAdmissibleAttachments: boolean;
+}): boolean {
+  if (!input.ok || input.partial) return false;
+  return Boolean(input.draft.trim()) || input.hasAdmissibleAttachments;
+}
+
 export type ComposerDictationControlProps = {
   projectId?: string;
   preparationId?: string;
@@ -88,6 +124,9 @@ export type ComposerDictationControlProps = {
   enabled?: boolean;
   onActiveChange?: (active: boolean) => void;
   errorSlot?: HTMLElement | null;
+  sendLocked?: boolean;
+  hasAdmissibleAttachments?: boolean;
+  onSendFinalized?: (finalDraft: string) => void | Promise<void>;
 };

 /** Project dictation wins over preparation when both ids are present (shared composer). */
@@ -108,7 +147,7 @@ function dictationConversationKey(props: ComposerDictationControlProps): string
   return (props.projectId || props.preparationId || "dictation").slice(0, 120);
 }

-type UiPhase = "idle" | "requesting" | "listening" | "finalizing" | "error";
+type UiPhase = "idle" | "requesting" | "listening" | "finalizing" | "sending" | "error";

 const AUDIO_QUEUE_MAX = 8;
 const FIGMA_DICTATION = "/figma-dictation";
@@ -176,7 +215,7 @@ function figmaState(
   if (phase === "listening") {
     return provisionalHidden ? "masquée" : "écoute-visible";
   }
-  if (phase === "finalizing") return "finalisation";
+  if (phase === "finalizing" || phase === "sending") return "finalisation";
   if (phase === "error") return "interruption";
   return undefined;
 }
@@ -275,6 +314,7 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
   const [barHeights, setBarHeights] = useState<number[]>(() =>
     holdWaveLevel(WAVE_BARS, WAVE_FLOOR),
   );
+  const [waveBarCount, setWaveBarCount] = useState(WAVE_BARS);
   const [elapsedMs, setElapsedMs] = useState(0);
   const [baselineSnapshot, setBaselineSnapshot] = useState("");

@@ -304,9 +344,16 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
   const pendingUploadsRef = useRef(0);
   /** Bumps on cancel/unmount so late async starts cannot re-enter listening. */
   const generationRef = useRef(0);
+  const intentLockRef = useRef(false);
+  const waveBarCountRef = useRef(WAVE_BARS);
+  const waveRef = useRef<HTMLDivElement | null>(null);
+  const historyRef = useRef<number[]>(holdWaveLevel(WAVE_BARS, WAVE_FLOOR));

   const shellActive =
-    phase === "requesting" || phase === "listening" || phase === "finalizing";
+    phase === "requesting" ||
+    phase === "listening" ||
+    phase === "finalizing" ||
+    phase === "sending";

   useEffect(() => {
     props.onActiveChange?.(shellActive);
@@ -406,9 +453,29 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
     audioCtxRef.current = null;
     esRef.current?.close();
     esRef.current = null;
-    setBarHeights(holdWaveLevel(WAVE_BARS, WAVE_FLOOR));
+    const floor = holdWaveLevel(waveBarCountRef.current, WAVE_FLOOR);
+    historyRef.current = floor;
+    setBarHeights(floor);
   }, []);

+  useEffect(() => {
+    const el = waveRef.current;
+    if (!el || typeof ResizeObserver === "undefined") return;
+    const apply = () => {
+      const next = waveBarCountForWidth(el.clientWidth);
+      if (next === waveBarCountRef.current) return;
+      waveBarCountRef.current = next;
+      setWaveBarCount(next);
+      const resized = resizeWaveHistory(historyRef.current, next);
+      historyRef.current = resized;
+      setBarHeights(resized);
+    };
+    apply();
+    const observer = new ResizeObserver(apply);
+    observer.observe(el);
+    return () => observer.disconnect();
+  }, [phase]);
+
   // C.5 — unmount isolates session: bump generation, cancel remote, free mic/AudioContext/SSE.
   useEffect(() => {
     return () => {
@@ -503,6 +570,7 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
   const startListening = useCallback(async () => {
     if (props.disabled || props.enabled === false || !apiBase) return;
     const gen = ++generationRef.current;
+    intentLockRef.current = false;
     setError(null);
     setPhase("requesting");
     resetEditing();
@@ -701,7 +769,8 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
       setPhase("listening");
       const timeData = new Uint8Array(analyser.fftSize);
       const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
-      let history = holdWaveLevel(WAVE_BARS, WAVE_FLOOR);
+      let history = holdWaveLevel(waveBarCountRef.current, WAVE_FLOOR);
+      historyRef.current = history;
       let lastSample = 0;
       const tick = (now: number) => {
         if (aborted() || captureStoppedRef.current) return;
@@ -712,7 +781,10 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
           }
           analyser.getByteTimeDomainData(timeData);
           const level = waveLevelFromRms(timeDomainRms(timeData));
-          history = reduceMotion ? holdWaveLevel(WAVE_BARS, level) : pushWaveSample(history, level);
+          const count = waveBarCountRef.current;
+          history = resizeWaveHistory(history, count);
+          history = reduceMotion ? holdWaveLevel(count, level) : pushWaveSample(history, level);
+          historyRef.current = history;
           setBarHeights(history);
         }
         rafRef.current = requestAnimationFrame(tick);
@@ -744,6 +816,7 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {

   const cancel = useCallback(async () => {
     generationRef.current += 1;
+    intentLockRef.current = false;
     const sid = sessionIdRef.current;
     stopMedia();
     await cancelSessionRemote(sid);
@@ -759,20 +832,28 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
     setElapsedMs(0);
   }, [cancelSessionRemote, props, resetEditing, stopMedia]);

-  const finalize = useCallback(async () => {
+  const finalizeCapture = useCallback(async (): Promise<{
+    draft: string;
+    partial: boolean;
+    ok: boolean;
+    aborted: boolean;
+  } | null> => {
     const sid = sessionIdRef.current;
-    if (!sid || phase === "finalizing" || !apiBase) return;
+    if (!sid || !apiBase) return null;
     const gen = generationRef.current;
-    setPhase("finalizing");
     captureStoppedRef.current = true;
     stopMedia();
     try {
       await drainUploads();
-      if (generationRef.current !== gen) return;
+      if (generationRef.current !== gen) {
+        return { draft: baselineRef.current, partial: true, ok: false, aborted: true };
+      }
       const res = await fetch(`${apiBase}/sessions/${encodeURIComponent(sid)}/finalize`, {
         method: "POST",
       });
-      if (generationRef.current !== gen) return;
+      if (generationRef.current !== gen) {
+        return { draft: baselineRef.current, partial: true, ok: false, aborted: true };
+      }
       const body = (await res.json()) as {
         ok?: boolean;
         draft?: string;
@@ -791,6 +872,7 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
         unrecovered: unrecoveredRef.current,
       });
       props.onDraft(outcome.draft);
+      const complete = Boolean(res.ok && body.ok && !outcome.partial);
       if (!res.ok || !body.ok) {
         setError(
           dictationClientErrorMessage({
@@ -812,8 +894,11 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
       } else {
         setError(null);
       }
+      return { draft: outcome.draft, partial: outcome.partial, ok: complete, aborted: false };
     } catch {
-      if (generationRef.current !== gen) return;
+      if (generationRef.current !== gen) {
+        return { draft: baselineRef.current, partial: true, ok: false, aborted: true };
+      }
       const outcome = finalizeEditedDictation({
         baseline: baselineRef.current,
         insertOffset: insertOffsetRef.current,
@@ -825,8 +910,11 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
       });
       props.onDraft(outcome.draft);
       setError("Finalisation interrompue — le texte corrigé est conservé");
+      return { draft: outcome.draft, partial: true, ok: false, aborted: false };
     }
-    if (generationRef.current !== gen) return;
+  }, [apiBase, drainUploads, props, stopMedia]);
+
+  const releaseSessionUi = useCallback(() => {
     sessionIdRef.current = null;
     resetEditing();
     provisionalByItemRef.current = {};
@@ -835,7 +923,57 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
     setPhase("idle");
     sessionStartRef.current = null;
     setElapsedMs(0);
-  }, [apiBase, drainUploads, phase, props, resetEditing, stopMedia]);
+    intentLockRef.current = false;
+  }, [resetEditing]);
+
+  const finalize = useCallback(async () => {
+    if (intentLockRef.current || phase === "finalizing" || phase === "sending") return;
+    intentLockRef.current = true;
+    setPhase("finalizing");
+    const outcome = await finalizeCapture();
+    if (!outcome || outcome.aborted) {
+      intentLockRef.current = false;
+      return;
+    }
+    releaseSessionUi();
+  }, [finalizeCapture, phase, releaseSessionUi]);
+
+  const sendFromDictation = useCallback(async () => {
+    if (intentLockRef.current || phase !== "listening" || props.sendLocked) return;
+    if (!props.onSendFinalized) return;
+    intentLockRef.current = true;
+    setPhase("sending");
+    const gen = generationRef.current;
+    const outcome = await finalizeCapture();
+    if (!outcome || outcome.aborted || generationRef.current !== gen) {
+      intentLockRef.current = false;
+      return;
+    }
+    if (
+      !canAutoSendFinalizedDictation({
+        ok: outcome.ok,
+        partial: outcome.partial,
+        draft: outcome.draft,
+        hasAdmissibleAttachments: Boolean(props.hasAdmissibleAttachments),
+      })
+    ) {
+      releaseSessionUi();
+      return;
+    }
+    try {
+      await props.onSendFinalized(outcome.draft);
+    } finally {
+      if (generationRef.current === gen) releaseSessionUi();
+      else intentLockRef.current = false;
+    }
+  }, [
+    finalizeCapture,
+    phase,
+    props.hasAdmissibleAttachments,
+    props.onSendFinalized,
+    props.sendLocked,
+    releaseSessionUi,
+  ]);

   const hasBaseline = shellActive && baselineSnapshot.trim().length > 0;
   const showConnexion = phase === "requesting";
@@ -880,8 +1018,33 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
             </>
           ) : null}

-          <div hidden={provisionalHidden || showConnexion}>
+          <div className="fig-dictation-transcript-head">
             <p className="fig-dictation-label">Transcription — vous pouvez corriger</p>
+            <button
+              type="button"
+              className="fig-dictation-cmd-toggle"
+              data-testid="dictation-toggle-text"
+              aria-label={
+                provisionalHidden
+                  ? "Afficher la transcription"
+                  : "Masquer la transcription"
+              }
+              aria-expanded={!provisionalHidden}
+              aria-pressed={provisionalHidden}
+              onClick={() => setProvisionalHidden((v) => !v)}
+              disabled={phase === "requesting" || phase === "finalizing" || phase === "sending"}
+            >
+              <img
+                src={`${FIGMA_DICTATION}/${dictationToggleIcon(provisionalHidden)}.svg`}
+                alt=""
+                width={20}
+                height={20}
+                aria-hidden
+              />
+            </button>
+          </div>
+
+          <div hidden={provisionalHidden || showConnexion}>
             <textarea
               key={sessionKey}
               ref={editorRef}
@@ -890,7 +1053,7 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
               aria-label="Transcription en cours"
               rows={2}
               defaultValue=""
-              readOnly={phase === "finalizing" || Boolean(props.disabled)}
+              readOnly={phase === "finalizing" || phase === "sending" || Boolean(props.disabled)}
               onCompositionStart={() => {
                 composingRef.current = true;
               }}
@@ -926,7 +1089,7 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
             data-testid="dictation-cancel"
             aria-label="Annuler la dictée"
             onClick={() => void cancel()}
-            disabled={phase === "finalizing"}
+            disabled={phase === "finalizing" || phase === "sending"}
           >
             <img src={`${FIGMA_DICTATION}/cancel.svg`} alt="" width={20} height={20} aria-hidden />
           </button>
@@ -943,7 +1106,12 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
               {formatElapsed(elapsedMs)}
             </span>
             {showWave ? (
-              <div className="fig-dictation-wave" data-testid="dictation-wave">
+              <div
+                ref={waveRef}
+                className="fig-dictation-wave"
+                data-testid="dictation-wave"
+                data-wave-bars={waveBarCount}
+              >
                 {barHeights.map((h, i) => (
                   <span
                     key={i}
@@ -952,42 +1120,38 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
                   />
                 ))}
               </div>
-            ) : null}
+            ) : (
+              <div ref={waveRef} className="fig-dictation-wave" data-testid="dictation-wave" />
+            )}
           </div>

-          <button
-            type="button"
-            className="fig-dictation-cmd-toggle"
-            data-testid="dictation-toggle-text"
-            aria-label={
-              provisionalHidden
-                ? "Afficher la transcription provisoire"
-                : "Masquer la transcription provisoire"
-            }
-            aria-pressed={provisionalHidden}
-            onClick={() => setProvisionalHidden((v) => !v)}
-            disabled={phase === "requesting" || phase === "finalizing"}
-          >
-            <img
-              src={`${FIGMA_DICTATION}/${provisionalHidden ? "expand" : "collapse"}.svg`}
-              alt=""
-              width={20}
-              height={20}
-              aria-hidden
-            />
-          </button>
-
           <button
             type="button"
             className="fig-dictation-cmd-stop"
             data-testid="dictation-stop"
             aria-label="Arrêter et finaliser la dictée"
-            aria-busy={phase === "finalizing"}
-            disabled={phase === "requesting" || phase === "finalizing"}
+            aria-busy={phase === "finalizing" || phase === "sending"}
+            disabled={phase === "requesting" || phase === "finalizing" || phase === "sending"}
             onClick={() => void finalize()}
           >
             <img src={`${FIGMA_DICTATION}/stop.svg`} alt="" width={18} height={18} aria-hidden />
           </button>
+
+          <button
+            type="button"
+            className="fig-dictation-cmd-send"
+            data-testid="dictation-send"
+            aria-label="Envoyer le message dicté"
+            disabled={
+              phase !== "listening" ||
+              Boolean(props.sendLocked) ||
+              Boolean(props.disabled) ||
+              !props.onSendFinalized
+            }
+            onClick={() => void sendFromDictation()}
+          >
+            <img src={`${FIGMA_DICTATION}/send.svg`} alt="" width={18} height={18} aria-hidden />
+          </button>
         </div>
       </div>
     );
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index a7fd193e7..f21170e96 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -45,7 +45,7 @@ export function NoraConversation(props: {
   activity?: "idle" | "preparing" | "error";
   status?: string;
   onDraft: (v: string) => void;
-  onSend: () => void | Promise<void | import("@/components/figma/imported-source-client").ComposerAdmissionResult>;
+  onSend: (overrideText?: string) => void | Promise<void | import("@/components/figma/imported-source-client").ComposerAdmissionResult>;
   onReconcile?: () => void;
   aside?: React.ReactNode;
   /** When set, participates in project-travail-stage CSS grid via display:contents. */
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
index dccd29a22..0fd3a3994 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
@@ -29,7 +29,7 @@ export type NoraSharedComposerProps = {
   draft: string;
   onDraft: (value: string) => void;
   busy: boolean;
-  onSend: () => void | Promise<void | ComposerAdmissionResult>;
+  onSend: (overrideText?: string) => void | Promise<void | ComposerAdmissionResult>;
   variant: "prep" | "travail";
   projectId?: string;
   preparationId?: string;
@@ -115,11 +115,13 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
       ? "Décrivez votre idée, une question ou une hésitation…"
       : "Écrire à Nora dans ce projet…");

-  function canAdmitSend(): boolean {
-    if (props.busy || composerLocked || dictationActive) return false;
+  function canAdmitSend(overrideText?: string): boolean {
+    if (props.busy || composerLocked) return false;
+    if (dictationActive && overrideText == null) return false;
     if (uploads.some((item) => item.status === "uploading")) return false;
+    const text = (overrideText ?? props.draft).trim();
     return Boolean(
-      props.draft.trim() || hasDossier || stagedUploads.length > 0 || referencedSources.length > 0,
+      text || hasDossier || stagedUploads.length > 0 || referencedSources.length > 0,
     );
   }

@@ -185,7 +187,8 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
     });
   }

-  async function emitSend() {
+  async function emitSend(overrideText?: string) {
+    if (!canAdmitSend(overrideText)) return;
     const submittedIds = stagedUploads.map((item) => item.uploadId!).filter(Boolean);
     const submittedUploads = uploads;
     const submittedRefs = referencedSources;
@@ -195,7 +198,7 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
     setUploads([]);
     setReferencedSources([]);
     try {
-      const admission = await props.onSend();
+      const admission = await props.onSend(overrideText);
       if (!admission || admission.status !== "ADMITTED") {
         const currentUploads = readComposerUploads(scopeKey);
         if (currentUploads.length === 0) {
@@ -247,6 +250,14 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
       enabled={props.dictationEnabled === true}
       onActiveChange={setDictationActive}
       errorSlot={dictationErrorSlot}
+      sendLocked={composerLocked || props.busy || uploads.some((item) => item.status === "uploading")}
+      hasAdmissibleAttachments={
+        hasDossier || stagedUploads.length > 0 || referencedSources.length > 0
+      }
+      onSendFinalized={async (finalDraft) => {
+        props.onDraft(finalDraft);
+        await emitSend(finalDraft);
+      }}
     />
   ) : null;

diff --git a/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
index b97b4918c..0046a8b05 100644
--- a/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
@@ -42,7 +42,7 @@ export function PreparationConversation(props: {
   busy: boolean;
   noraActivity: "idle" | "preparing" | "error";
   onDraftChange: (v: string) => void;
-  onSend: () => void | Promise<void | import("@/components/figma/imported-source-client").ComposerAdmissionResult>;
+  onSend: (overrideText?: string) => void | Promise<void | import("@/components/figma/imported-source-client").ComposerAdmissionResult>;
   /** Resume banner when preparation is reopened (state 05). */
   showResumeBanner?: boolean;
   footer?: React.ReactNode;
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 5b065e382..7614ec063 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -690,6 +690,14 @@
   line-height: 1.35;
 }

+.fig-dictation-transcript-head {
+  display: flex;
+  align-items: center;
+  justify-content: space-between;
+  gap: 10px;
+  min-width: 0;
+}
+
 .fig-dictation-baseline,
 .fig-dictation-provisional {
   margin: 0;
@@ -843,6 +851,35 @@
   cursor: not-allowed;
 }

+.fig-dictation-cmd-send {
+  width: 40px;
+  height: 46px;
+  padding: 0;
+  border: 1px solid #8179c9;
+  border-radius: 11px;
+  background: #514c96;
+  cursor: pointer;
+  display: inline-flex;
+  align-items: center;
+  justify-content: center;
+  flex-shrink: 0;
+}
+
+.fig-dictation-cmd-send:disabled {
+  opacity: 0.5;
+  cursor: not-allowed;
+}
+
+.fig-dictation-cmd-send:focus-visible {
+  outline: 2px solid var(--fig-accent);
+  outline-offset: 2px;
+}
+
+.fig-dictation-cmd-toggle {
+  width: 36px;
+  height: 32px;
+}
+
 .fig-dictation-error-slot {
   width: 100%;
 }
diff --git a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-finish.test.ts b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-finish.test.ts
index 963228e87..2ec2c4a7c 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-finish.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-finish.test.ts
@@ -1,10 +1,14 @@
 import { describe, expect, it } from "vitest";
 import { reconcileProviderUpdate } from "@/domains/conversation/composer-dictation-reconcile";
 import {
+  canAutoSendFinalizedDictation,
   composerFieldBox,
+  dictationToggleIcon,
   holdWaveLevel,
   pushWaveSample,
+  resizeWaveHistory,
   timeDomainRms,
+  waveBarCountForWidth,
   waveLevelFromRms,
 } from "@/components/figma/ComposerDictationControl";

@@ -59,6 +63,58 @@ describe("dictation temporal wave", () => {
   it("holds one level when motion is reduced", () => {
     expect(holdWaveLevel(36, 0.4)).toEqual(Array.from({ length: 36 }, () => 0.4));
   });
+
+  it("adapts the live wave to the available width without inventing samples", () => {
+    expect(waveBarCountForWidth(240)).toBeGreaterThan(36);
+    expect(waveBarCountForWidth(80)).toBeGreaterThanOrEqual(12);
+    const history = pushWaveSample(holdWaveLevel(12, 0.12), 0.7);
+    const widened = resizeWaveHistory(history, 18);
+    expect(widened).toHaveLength(18);
+    expect(widened[17]).toBe(0.7);
+    expect(widened[0]).toBe(0.12);
+  });
+});
+
+describe("dictation transcription toggle and direct send gate", () => {
+  it("points the chevron down when the transcription is visible", () => {
+    expect(dictationToggleIcon(false)).toBe("expand");
+    expect(dictationToggleIcon(true)).toBe("collapse");
+  });
+
+  it("refuses automatic send on partial, failed or empty unqualified results", () => {
+    expect(
+      canAutoSendFinalizedDictation({
+        ok: true,
+        partial: false,
+        draft: "Texte final",
+        hasAdmissibleAttachments: false,
+      }),
+    ).toBe(true);
+    expect(
+      canAutoSendFinalizedDictation({
+        ok: true,
+        partial: true,
+        draft: "Texte partiel",
+        hasAdmissibleAttachments: false,
+      }),
+    ).toBe(false);
+    expect(
+      canAutoSendFinalizedDictation({
+        ok: false,
+        partial: false,
+        draft: "Texte ambigu",
+        hasAdmissibleAttachments: true,
+      }),
+    ).toBe(false);
+    expect(
+      canAutoSendFinalizedDictation({
+        ok: true,
+        partial: false,
+        draft: "   ",
+        hasAdmissibleAttachments: false,
+      }),
+    ).toBe(false);
+  });
 });

 describe("dictation correction still wins", () => {

```

## Tests

- TypeScript CI PASS
- Tests dictée ciblés : 71/71
- CI canonique : 66/66, navigateur 13/13
- Qualification navigateur DEV smoke : 2/2
- CSS chargé : `.fig-dictation-cmd-send`, `.fig-dictation-wave`, `.fig-dictation-transcript-head`
- SAS et Travail : compositeur présent, micro présent
- Refus microphone navigateur : erreur explicite, clavier disponible, brouillon conservé
- 14 échecs unitaires historiques hors CI non masqués

## Microphone

- Micro physique présent : Micro MacBook Air
- Essai navigateur Cursor : permission refusée
- Frontière réelle : NOT PROVEN
- Essai réel obligatoire en recette Morris

## Identités

| | DEV | RECETTE |
| --- | --- | --- |
| Build | `sxQQ5T60owvoBkf2b6S_h` | `tCVZ_dCS9jYv8wz9XeRpE` |
| Worktree | `sfia-wt-next-ml5-e2-b` | `sfia-wt-recette-454fa98d4` |
| `/login` | 200 | 200 |

Sauvegarde `recette-pre-ml5-e2b-20261229T145608Z.dump`
SHA-256 `cbf40e42e11e379210dfe101972aafcd7877976e7e00f48f310577faa5fe7403`
Restore isolé 39/211/10/1344
Rollback `sfia-wt-recette-70b6c49ae` build `5fmWmG7ptcnCUP3NQx5Yd`

## Limites et réserves

- Essai microphone réel non prouvé dans le navigateur d'automatisation
- Envoi direct LIVE non exercé de bout en bout faute de capture micro autorisée
- Harness visuel historique `/dev/dictation-visual` non resynchronisé
- cookies same-host, réserves E1/ML5, 14 échecs unitaires historiques
- E2 non accepté

## Verdict

READY FOR MORRIS E2-B RECETTE ACCEPTANCE — CANDIDATE PUBLISHED AND DEPLOYED — WITH CARRIED RESERVES.

E1 ACCEPTED AND INTEGRATED.
E2-A ACCEPTED BY MORRIS.
E2-A NOT MERGED.
E2-B IMPLEMENTED.
E2-B MORRIS RECETTE PENDING.
E2 NOT FINALLY ACCEPTED.
E3 NOT STARTED.
E4 NOT STARTED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO PR FOR E2.
NO MERGE FOR E2.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.
