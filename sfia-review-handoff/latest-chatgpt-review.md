# Review Pack FULL — qualification du rapport de réalisation unifié et des capacités de lecture de Nora

- Date : 2026-12-12 19:09 Europe/Paris
- Cycle : 9 — QA / validation
- Profil : Critical
- Typologie : RUN / investigation. Aucun GO de construction.
- Périmètre : `projects/sfia-studio-next/` uniquement
- Jalon conservé : R5 IN PROGRESS, ML5 OPEN, N05 FINALIZATION IN PROGRESS, N06 RECEPTION NOT GRANTED, N07 DEFERRED, N08 NOT RUN, NO RELEASE, STABLE NOT AVAILABLE, NOT ADOPTED
- Produit modifié : non

## 1. Git Truth

| Référence | Valeur observée |
|---|---|
| Workspace | `/Users/morris/Projects/sfia-wt-next-governed-realization` |
| Dépôt | `mcleland147/sfia-workspace` |
| Branche | `fix/next-governed-realization` |
| HEAD local avant et après | `d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f` |
| `origin/fix/next-governed-realization` | `b0c02117ac0b876c701a8d148b15dcb1e9829e9f` |
| `origin/main` et merge-base | `c2fd6f0551ae396d07a6e1d108a7b906b1702a43` |
| Avance / retard sur main | 34 commits d'avance, 0 de retard |
| Avance / retard sur la branche distante | 0 d'avance, 1 de retard |
| Arbre web HEAD et arbre web distant | identiques : `498edf90919d6144ff8eb0fa4159a5bbae50c6d2` |
| Écart local / distant | trois documents seulement : contrat d'architecture, registre d'anomalies, suivi de macro-lot |
| `git status --short` | `?? .tmp-sfia-review/` |
| Indexé | rien |
| `git diff --stat` / `--name-status` | vide |

Le HEAD local `d7ee47c5` est admissible. Aucun pull, reset, checkout ni stash.

Aucun fast-forward vers `b0c02117` : le runtime DEV tourne dans ce worktree.

## 2. Environnements — observation, sans intervention

| Lane | Observation |
|---|---|
| DEV | `127.0.0.1:3100`, PID 64071, inchangé avant et après |
| RECETTE | `127.0.0.1:3200`, PID 87118, SHA `d7ee47c5`, BUILD_ID `ZXv-czGJ0corKYJr7uemN`, inchangé |
| Postgres DEV / RECETTE | non contactés |
| Données Procura | non lues, non rejouées |

Isolation des essais : script temporaire hors dépôt (`/tmp/sfia-volume-probe.ts`) et test unitaire existant. Aucune base, aucun runtime, aucun appel fournisseur.

## 3. Sources consultées

Méthode : le cycle applique le template v2.6 déjà en usage (profil Critical, handoff L3, pas de modification de `method/` ni du publisher). Le guide historique v2.5 n'a pas été relu dans ce cycle ; il n'est pas inventé.

Code au SHA `d7ee47c5`, arbre web `498edf90` :

- `web/src/domains/conversation/cognitive-policy.ts` — budgets opérationnels et budget partagé
- `web/src/domains/conversation/d4-read-tools.ts` — fenêtre documentaire
- `web/src/domains/conversation/git-read-tools.ts` — page Git
- `web/src/domains/conversation/contract-read-tools.ts` — fenêtre de contrat
- `web/src/domains/conversation/history-tools-sdk.ts` — budget d'historique
- `web/src/domains/conversation/nora-adapter.ts` — budget réellement passé aux outils
- `web/src/domains/proofs/d8-evidence-read.ts` — lecteurs de résultat
- `web/src/domains/proofs/d8-evidence-tools-sdk.ts` — outils exposés
- `web/src/domains/execution/restitution-format.ts` — plafonds d'octets
- `web/src/domains/execution/handoff-integrity.ts` — `restrictIncomingContent`
- `web/src/domains/execution/cursor-sdk-adapter.ts` — `run.wait()`, `sdkResultText`
- `web/src/db/schema.ts` — `effect_attempts.result_json` en `text`
- `web/node_modules/@cursor/sdk/package.json` et `dist/esm/run.d.ts`
- `web/package.json`, `web/package-lock.json`
- `web/src/components/figma/CursorRealizationSurface.tsx`

Mesure Git des handoffs engineering : commits `f447d9f1`, `1fee6be9`, `125b37c3`, plus les tailles des 30 derniers commits de `origin/sfia/review-handoff`.

## 4. Axe A — inventaire des lecteurs

Les plafonds ci-dessous sont lus dans le code et, pour D4 et Git, exercés par le probe ou par le test unitaire. Ce ne sont pas des observations de runtime Nora.

| Outil exposé | Propriétaire | Défaut | Plafond | Unité | Demander moins | Demander plus | Continuation | Budget |
|---|---|---:|---:|---|---|---|---|---|
| `read_project_document_revision` | `d4-read-tools.ts` | 64 000 | 64 000 | caractères | oui, `maxChars` | non : une demande de 250 000 est ramenée à 64 000 | `charOffset` | partagé, caractères du JSON |
| `read_git_file` | `git-read-tools.ts` | 64 000 | 64 000 | caractères | oui | non : au-dessus de 64 000 la demande est invalide | `charOffset`, commit et blob | partagé |
| `read_project_contract` | `contract-read-tools.ts` | fenêtre 8 000 si le texte dépasse 12 000 | budget 12 000 | caractères du JSON sérialisé | non exposé comme taille libre | non | `offset`, version, empreinte | budget propre de la fonction, puis charge du budget partagé via l'outil |
| `read_subject_knowledge` | `d4-read-tools.ts` | fenêtre de synthèse 12 000 | 12 000 | caractères | offsets dédiés | non | `summaryCharOffset`, pages d'acquis | partagé |
| `read_sdk_original_report` | `d8-evidence-read.ts` | 24 000 | 24 000 | caractères | non | non | aucune | partagé sur le chemin nominal |
| `read_realization_handoff_report` | idem | 24 000 | 24 000 | caractères | non | non | aucune | partagé |
| `read_held_production` | idem | 24 000 après un plafond de 256 000 octets | 24 000 | caractères | non | non | aucune | partagé |
| `read_attempt_workspace_file` | idem | 24 000 | 24 000 | caractères | non | non | aucune | partagé |
| `read_studio_qualification` | idem | 24 000 | 24 000 | caractères | non | non | aucune | partagé |
| `read_conversation_messages` | `history-tools-sdk.ts` | pas de fenêtre fixe relevée | budget restant | caractères du JSON | le retour entier est refusé si le budget ne suffit pas | non | curseur d'historique | partagé |
| `read_git_pdf` | `git-read-tools.ts` | extraction de pages | distinct du texte | pages | — | — | outil PDF dédié | partagé |

`MAX_TEXT_CHARS = 24_000` est privé dans `d8-evidence-read.ts`. `trimText` coupe le début et marque `PARTIAL`. Il ne renvoie ni offset ni suite.

Le champ `byteLength` de `readSdkOriginalReport` contient `text.length`, donc des caractères, pas des octets UTF-8.

### Budgets réellement câblés

Profil opérationnel provisoire, identique pour simple, analyse et investigation (`OPERATIONAL_CONSULTATION_CAPACITY`) :

- 300 000 caractères partagés par génération (`maxD4CharsReturned`)
- 50 appels D4
- 100 appels Git
- horloge et tours fournisseur inchangés (32 tours nominaux)

`createSharedToolBudget` passe ce sac aux familles D4, Git, contrats, historique et D8 sur le chemin nominal (`nora-adapter.ts`, `sharedToolBudget`).

Un second câblage existe : si `operationId` commence par `d8-nora` et `SFIA_REALIZATION_ANALYSIS_LIVE !== "1"`, le budget D8 est fixé à 16 appels et 200 000 caractères. Ce n'est pas le chemin RECETTE, où `SFIA_REALIZATION_ANALYSIS_LIVE=1`.

`TEST_BOUNDARY` reste à part (64 000 caractères au plus, profil investigation). Il ne doit pas devenir le défaut.

La majoration interne `estimateContextTokens` compte un jeton pour trois caractères. Elle n'est pas le décompte fournisseur. Une lecture de 250 000 caractères représenterait environ 83 000 jetons selon cette majoration. L'acceptation réelle de ce volume dans la fenêtre du modèle n'est pas prouvée.

### Comportement mesuré

Probe hors dépôt, fonctions réelles importées. Commande :

```
cd projects/sfia-studio-next/web
npx tsx --tsconfig tsconfig.json /tmp/sfia-volume-probe.ts
```

| Demande | Résultat |
|---|---|
| D4 sans taille, budget 300 000 | 64 000, pas 250 000 |
| D4 taille 1 000 | 1 000 |
| D4 taille 250 000 | 64 000 |
| D4 sans taille, budget restant 1 000 | 1 000 |
| Git 64 000 | une page, couverture `COMPLETE` |
| Git 64 001 | première page 64 000, `PARTIAL`, `nextCharOffset` 64 000 |
| Git 200 000 et 250 000 | 4 pages, 200 000 et 250 000 caractères consommés, marqueur de début sur la première page, marqueur de fin absent de la première |
| Git 500 000 | 8 pages, totalité consommée par le pagineur |
| Offset hors fichier | refusé par le test unitaire existant |
| Budget restant 0 | refusé par le test unitaire existant |

La couverture d'une page Git n'est `COMPLETE` que si l'offset est 0 et que la page finit le fichier. La dernière page d'un fichier long reste `PARTIAL` même lorsque `nextCharOffset` est nul. La couverture cumulée est `gitRangesCoverFile` sur les plages déjà renvoyées. Le probe qui s'arrête à `nextCharOffset == null` a bien consommé tous les caractères ; il ne faut pas lire `PARTIAL` sur la dernière page comme une troncature.

Test existant : `tests/unit/git-text-page.test.ts`, 7 tests, PASS, 4 ms. Il couvre déjà un fichier de 100 000 caractères en deux pages (64 000 puis 36 000).

### Faisabilité du plafond commun de 250 000

Le mécanisme de page existe pour D4 et Git. Il n'existe pas pour les lecteurs D8.

Porter le plafond maximal de D4 et Git de 64 000 à 250 000, sans changer le défaut, est une modification de constante et de schéma d'outil. Elle n'est pas faite ici. Elle ne créerait pas un nouveau moteur : `documentRevisionReadWindow` et `pageGitTextRead` calculent déjà `min(demandé, reste, plafond)`.

Si le défaut restait 64 000 et que 250 000 n'était atteint que sur demande explicite, les lectures nominales déjà qualifiées ne grossiraient pas. Remplacer le défaut par 250 000 les ferait grossir. Cette substitution n'est pas recommandée.

Pour le rapport SDK, le handoff, le workspace et les productions, le même calcul peut être réutilisé. Aujourd'hui Nora ne peut pas demander la suite : au-delà de 24 000 caractères, la lecture s'arrête. Une seconde génération ne peut pas reprendre, faute d'offset.

Un retour de 250 000 caractères tient numériquement dans le budget de 300 000, une fois les métadonnées JSON déduites, et laisse peu de place aux autres outils de la même génération. La page suivante exigerait une génération nouvelle, dont le budget repart de 300 000. Cela reste compatible avec la règle « le plafond n'est pas un volume obligatoire », à condition que le défaut ne change pas.

Les budgets globaux, le modèle, l'effort et les 32 tours ne sont pas à modifier pour cette convergence.

## 5. Axe B — transport SDK

### Volumétrie des handoffs engineering

Fichier `sfia-review-handoff/latest-chatgpt-review.md`, mesuré par `git show` (caractères Unicode et octets UTF-8).

| Commit | Caractères | Octets |
|---|---:|---:|
| `f447d9f19eac0164a6879d1f3f2e693e118f8254` | 196 572 | 197 879 |
| `1fee6be97145955f93ede06ee5c31f2fdddea527` | 145 521 | 146 630 |
| `125b37c3474c9843b3db46e5ac8f9078d91c8861` | 84 594 | 85 086 |

Ces trois mesures confirment les chiffres fournis. Sur les 30 derniers commits de `origin/sfia/review-handoff`, le plus volumineux est `f447d9f1`. Deux autres dépassent 90 000 caractères : `39eab9ee8e90` (93 160 / 93 515) et `dfa61f292891` (90 611 / 91 457).

Ce sont des dossiers engineering publiés sur Git. Ce ne sont pas des résultats `RunResult.result` du SDK. Leur taille ne prouve pas le transport SDK. Le ratio observé sur le plus gros dossier est d'environ 1,007 octet par caractère.

### SDK installé

| Élément | Valeur |
|---|---|
| Déclaré | `@cursor/sdk` `^1.4.2` |
| Résolu | `1.4.2` (`sdk-1.4.2.tgz`) |
| Node | `v24.16.0` |
| Modèle par défaut dans l'adaptateur | `composer-2.5` |
| `SFIA_CURSOR_MODEL_ID` RECETTE | `composer-2.5` (clé lue, aucune autre valeur d'environnement recopiée) |
| Type du résultat | `RunResult.result?: string` dans `dist/esm/run.d.ts` |
| Autres issues | `conversation(): Promise<ConversationTurn[]>`, `stream()`, `usage?: TokenUsage` |
| Plafond documenté dans ce type | aucun |

L'adaptateur ne conserve comme rapport que `sdkResultText(waited.result)`, c'est-à-dire la chaîne terminale. Une chaîne absente devient `null`. Les tours de `conversation()` ne sont pas le rapport canonique. Rien dans ce cycle ne compare les deux chemins sur un run réel : ils peuvent diverger. L'égalité de deux lectures du même champ ne prouverait pas l'absence de troncature en amont.

Il n'existe pas d'API native, dans le type public consulté, pour injecter un résultat déterministe. Un run réel ferait générer le texte par le modèle. Le transport et la génération ne seraient pas séparables. Conformément au mandat, aucun des trois runs fournisseur autorisés n'a été consommé. Aucune substitution locale n'est présentée comme preuve REAL.

### Porte Studio, distincte du transport

`restrictIncomingContent` et `validateSdkReportText` refusent le texte entier lorsque les octets UTF-8 dépassent 256 000. Ils ne le coupent pas.

| Entrée | Octets | Porte 256 000 | Format |
|---|---:|---|---|
| 200 000 caractères ASCII | 200 000 | acceptée | `not_json` (markdown libre, pas un refus de taille) |
| 250 000 caractères ASCII | 250 000 | acceptée | `not_json` |
| 256 000 caractères ASCII | 256 000 | acceptée (`>` strict) | `not_json` |
| 130 000 caractères `é` | 260 000 | `CONTENT_TOO_LARGE`, texte retiré | `too_large` |
| 500 000 caractères ASCII | 500 000 | `CONTENT_TOO_LARGE`, texte retiré | `too_large` |

Empreintes SHA-256 (16 premiers hex) du probe : 200 000 `b1d1414504185a58`, 250 000 `c41971b29a3474f7`, 256 000 `101338bb9a75a3cd`, 500 000 `b4e7a4efdaab8c08`.

Le plus gros handoff mesuré (197 879 octets) passerait cette porte s'il arrivait intact comme chaîne SDK. Cette condition n'est pas prouvée.

`effect_attempts.result_json` est une colonne PostgreSQL `text`. Aucune limite de 256 000 octets n'y est déclarée. La limite appliquée est applicative, avant persistance. Aucun essai d'insertion, même en base jetable, n'a été fait : la fonction de refus suffit à qualifier la porte, et une insertion n'aurait pas appris la capacité du SDK.

### Matrice de capacité de transport

| Volume | Statut |
|---|---|
| Rapports SDK historiquement reçus en RECETTE (ordre de quelques milliers à environ 20 000 caractères, cycles précédents) | REAL déjà observé hors de ce cycle. Non remesuré ici. |
| 197 879 octets, taille du plus gros handoff engineering | non transporté par le SDK dans ce cycle |
| 256 000 octets ASCII | acceptés par la porte Studio, non transportés |
| 260 000 octets et au-delà | refusés par Studio, texte entier écarté |
| Premier facteur limitant établi | porte applicative Studio à 256 000 octets UTF-8. La limite fournisseur reste inconnue. |
| Capacité maximale prouvée du transport SDK | non établie au-delà des rapports courts déjà reçus |
| Preuve complémentaire | un run isolé, workspace vide, contenu synthétique d'empreinte connue, dont le modèle n'est pas la source du texte. Tant que le SDK ne permet pas d'injecter `result`, ce protocole n'existe pas. Un run qui demande au modèle d'écrire un long texte ne sépare pas génération et transport. |

## 6. Axe C — réception, conservation, lecture

Flux actuel :

1. `dispatchCursorRun` envoie la transmission dont l'empreinte est vérifiée.
2. `run.wait()` fournit `result?: string`.
3. L'adaptateur copie cette chaîne dans `resultText`.
4. L'ingestion applique `restrictIncomingContent` (256 000 octets, secrets par motif) puis `validateSdkReportText`.
5. Le texte retenu est stocké dans `result_json.sdkOriginalReport` de la tentative.
6. La projection API et le dossier factuel exposent ce texte au Pilote si l'accès SDK est autorisé.
7. Nora le relit par `read_sdk_original_report`, borné à 24 000 caractères, sans suite.
8. Les productions Git restent un canal séparé : `read_held_production` et `read_git_file`, soumis au droit Git courant.

Un rapport markdown de 200 000 caractères ASCII passerait la porte de taille et serait classé `not_json` / format incomplet. Les cycles précédents ont établi qu'un rapport markdown incomplet reste consultable. Ce cycle ne rejoue pas cette persistance.

Un rapport de 500 000, 750 000 ou 1 000 000 caractères est refusé aujourd'hui, en entier. Aucune migration ni nouveau stockage n'est nécessaire pour expliquer ce refus : la constante suffit. L'élever est une décision de produit, pas une contrainte PostgreSQL observée.

### Lecture intégrale par Nora

Nora ne peut pas atteindre la fin d'un rapport SDK supérieur à 24 000 caractères. Elle ne reçoit pas d'identité de page, et le champ de longueur est un nombre de caractères mal nommé `byteLength`. L'empreinte du rapport stocké existe (`contentFingerprint` sur la projection), mais l'outil de lecture ne la renvoie pas dans l'objet consulté ci-dessus : il renvoie le texte coupé.

Le budget partagé permettrait plusieurs pages si l'outil acceptait `charOffset` et `maxChars`, avec un défaut inchangé de 24 000. Ce paramètre n'existe pas. La revue N07 ne peut donc pas s'appuyer, aujourd'hui, sur une lecture intégrale du rapport par Nora dès que le rapport dépasse 24 000 caractères.

Les productions Git référencées restent lisibles par le canal Git, page par page, tant que le droit courant est `current`. Studio ne choisit pas les sections : il coupe mécaniquement à 24 000.

### Protection

`read_sdk_original_report` dépend de `sdkAuthorized` et des statuts `rejected`, `incoherent`, `too_large`, secret. Il ne redemande pas le droit Git courant.

`read_realization_handoff_report` et `read_held_production` refusent un dépôt qui n'est plus `current`.

Si le rapport SDK absorbe des diffs ou des sources, ce contenu resterait lisible après retrait du droit Git, dans la limite des 24 000 premiers caractères, et en entier côté Pilote via la projection. Ce serait un contournement du canal Git.

Option minimale, sans nouvelle doctrine : le rapport unifié cite les références immuables (dépôt, SHA, chemin) et le récit des travaux. Le code et les diffs restent sur les lecteurs Git, qui vérifient le droit courant. Ne pas affaiblir la lecture SDK du récit pour obtenir cette séparation, et ne pas copier le code dans le rapport pour éviter le lecteur Git.

Le filtre de secrets est un motif, non exhaustif. Un rapport plus long augmente la surface, il ne change pas la nature du filtre.

## 7. Dépendances du Review Handoff métier

Trois objets distincts :

1. Le fichier engineering `sfia-review-handoff/latest-chatgpt-review.md` sur `sfia/review-handoff`. Hors de cette simplification. Il reste obligatoire.
2. Le document métier que Cursor publie dans le dépôt du projet (handoff de réalisation). C'est le seul candidat à une suppression future, pour les nouvelles réalisations, après décision Morris.
3. Les structures internes `realizationHandoffs`, `handoffMarkdown`, attentes de contrat, corrélation et continuité. Elles portent encore la preuve, l'historique et l'affichage des réalisations déjà reçues.

Consommateurs actifs dans Next, non exhaustifs au-delà de cette recherche, tous sous `projects/sfia-studio-next/web/` :

| Zone | Fichiers | Rôle encore assuré |
|---|---|---|
| Contrat | `technical-contract.ts`, `restitution-obligations.ts` | attente handoff / productions |
| Envoi | `git-mandate.ts`, `cursor-sdk-adapter.ts` | instruction de publication, pas le document reçu |
| Réception | `cursor-handoff.ts`, `cursor-autonomous-restitution.ts`, `triple-restitution.ts`, `restitution-format.ts` | collecte, empreinte, droit courant, projection |
| Dossier | `realization-dossier.ts`, `attempt-observation.ts` | disponibilité factuelle |
| Nora | `d8-evidence-read.ts`, `d8-evidence-tools-sdk.ts`, `realization-continuity-context.ts`, `nora-adapter.ts` | lecture et continuité |
| UI | `CursorRealizationSurface.tsx`, `realization-followup.ts`, `realization-presentation.ts`, `RealizationFollowup.tsx` | rubriques rapport, handoff, productions |
| Preuves | `studio-qualification.ts`, route `qualification/route.ts` | qualification explicite, pas le pipeline automatique |
| Tests | `ml5-c4`, `ml5-c21`, `realization-dossier`, `realization-followup`, `governed-realization-remediation` | oracles actuels |

Retirer le document métier externe ne retire pas ces structures. Les réalisations déjà stockées doivent continuer à afficher leur handoff.

### UI, sans modification

Écrans concernés par le code : préparation des attentes dans le contrat, cockpit de réalisation (`CursorRealizationSurface`), suivi (`RealizationFollowup`). Trois rubriques existent : rapport SDK, handoff, productions Git.

Cible éventuelle pour les nouvelles réalisations seulement : une rubrique rapport, une rubrique productions lorsque la mission en produit. Les anciennes tentatives gardent la rubrique handoff. Aucun écran n'a été modifié. Aucune maquette.

Les réserves 24-R3, UX-01, UX-02, S1-OBS-01, S1-OBS-02, S4-OBS-01, S4-OBS-02 et S4-OBS-03 ne sont pas traitées. S4-OBS-03 (lisibilité des activités selon le SDK) touche le même adaptateur, pas la capacité de transport du rapport.

## 8. Matrice d'impact

| Composant | Action candidate | Risque si on retire trop tôt | Preuve de ce cycle |
|---|---|---|---|
| Plafonds D4 / Git 64 000 | réutiliser, défaut inchangé, plafond relevé seulement sur demande | régression de volume nominal si le défaut monte | déterministe |
| Lecteurs D8 24 000 sans offset | instruire une page sur le modèle Git avant de fusionner les dossiers | Nora ne voit pas la fin du rapport | déterministe, code + probe Git seulement |
| Porte 256 000 octets | conserver tant que le dossier tient dessous | un rapport UTF-8 au-delà est perdu en entier, pas tronqué | déterministe |
| `RunResult.result` | ne pas le déclarer illimité | construction sur une capacité non prouvée | type lu, aucun run |
| Handoff métier externe | ne pas supprimer | perte du dossier détaillé | inventaire |
| Structures internes de handoff | conserver pour l'historique | cassage des tentatives déjà reçues | inventaire |
| Droit SDK vs droit Git | ne pas mélanger le code dans le rapport | contournement après retrait Git | lecture du code |
| Budgets 300 000 / 50 / 100 | ne pas les modifier | consommation et latence | lecture du code |
| UI trois rubriques | adapter plus tard, nouvelles tentatives seulement | historique illisible | lecture du composant |

Chemin critique d'un futur lot, dans l'ordre :

1. Prouver le retour SDK d'une chaîne d'environ 200 000 octets, ou constater le refus fournisseur.
2. Ajouter la lecture progressive D8, défaut 24 000, sans nouveau moteur.
3. Décider si le rapport cite les références Git ou embarque le code.
4. Ensuite seulement, retirer l'obligation de handoff autonome pour les nouvelles réalisations, en laissant l'historique.

## 9. Options

### Option A — handoff autonome conservé

Le rapport SDK reste la synthèse courte déjà reçue. Le dossier détaillé reste le handoff Git, lisible par pages de 64 000 via `read_git_file` lorsque le droit est courant, ou par `read_realization_handoff_report` limité à 24 000.

Équivalence actuelle conservée. Transport du gros dossier déjà assuré par Git, pas par le SDK. Nora peut parcourir un fichier Git jusqu'au bout. Elle ne peut pas parcourir le handoff D8 au-delà de 24 000. Complexité inchangée. Réversible par définition.

### Option B — rapport SDK unifié

Un seul document canonique porte la synthèse et le dossier. Les productions Git restent les livrables de projet. Le handoff autonome n'est plus exigé des nouvelles réalisations.

Condition de taille : le plus gros dossier engineering mesuré (197 879 octets) passe la porte Studio. Un document français d'environ 250 000 caractères, au ratio observé de 1,007, avoisine 252 000 octets et reste sous la porte. Le même document en caractères à deux octets la dépasse et serait refusé en entier. 250 000 caractères ne sont donc pas un plafond de stockage.

Condition de lecture : sans page D8, Nora n'en verrait que 24 000 caractères. L'option B sans ce paramètre n'est pas équivalente au handoff Git paginé.

Condition de transport : non prouvée. C'est le point qui empêche de traiter B comme constructible.

Condition de sécurité : le code ne doit pas suivre le récit dans le rapport, sinon le droit Git courant est contourné.

Compatibilité : les tentatives anciennes gardent leur handoff. Coût de construction limité si on réutilise `pageGitTextRead` et la porte existante. Coût de maintenance moindre seulement après le retrait réel de l'obligation, pas avant.

### Option C — mécanisme supplémentaire

Non justifiée en dessous de 256 000 octets. La colonne `text` et le pagineur Git existent. Au-dessus, le refus est la constante `SDK_REPORT_MAX_BYTES`. La relever, ou paginer le stockage, serait une décision séparée si Morris voulait des dossiers au-delà de cette porte. Aucun nouveau service n'est exigé par un fait de ce cycle.

Comparaison : A est qualifiée par l'existant. B est l'orientation Morris, et elle est faisable sous les conditions ci-dessus, dont une reste non prouvée. C n'est pas requise par une limite structurelle autre que la constante de 256 000 octets.

Ce cycle ne choisit pas. La décision appartient à Morris après revue ChatGPT.

## 10. Non-régression pour un lot futur

- Défaut D4 et Git maintenu à 64 000. Une demande plus petite reste plus petite.
- Défaut D8 maintenu à 24 000 tant que l'appel ne demande pas une taille.
- Budget 300 000, 50 appels D4, 100 appels Git, 32 tours : non modifiés.
- Porte 256 000 : refus entier, jamais une troncature silencieuse.
- Droit Git courant inchangé sur les pièces Git.
- Tentatives historiques toujours affichées avec leur handoff.
- Tests déjà verts à rejouer : `git-text-page.test.ts`, et les suites de restitution du macro-lot (`ml5-c4`, `realization-dossier`) si le lecteur D8 ou la porte change.

## 11. Essais et script

Test : `npx vitest run tests/unit/git-text-page.test.ts` — 7 PASS.

Probe : `/tmp/sfia-volume-probe.ts`, non versionné. Sortie reproduite aux sections 4 et 5. Script intégral :

```ts
import { createHash } from "node:crypto";
import { restrictIncomingContent } from "@/domains/execution/handoff-integrity";
import {
  HANDOFF_MAX_BYTES,
  SDK_REPORT_MAX_BYTES,
  validateSdkReportText,
} from "@/domains/execution/restitution-format";
import {
  DOCUMENT_REVISION_READ_DEFAULT_CHARS,
  DOCUMENT_REVISION_READ_MAX_CHARS,
  documentRevisionReadWindow,
} from "@/domains/conversation/d4-read-tools";
import { GIT_FILE_READ_MAX_CHARS, pageGitTextRead } from "@/domains/conversation/git-read-tools";
import { CONTRACT_READ_BUDGET, CONTRACT_READ_WINDOW } from "@/domains/conversation/contract-read-tools";

function sample(n: number): string {
  const head = "BEGIN\n";
  const tail = "\nEND";
  const text = head + "x".repeat(Math.max(0, n - head.length - tail.length)) + tail;
  if (text.length !== n) throw new Error(`size ${text.length} != ${n}`);
  return text;
}

const sizes = [23_999, 24_000, 24_001, 63_999, 64_000, 64_001, 200_000, 250_000, 256_000, 500_000];
console.log(
  JSON.stringify({
    sdkMaxBytes: SDK_REPORT_MAX_BYTES,
    handoffMaxBytes: HANDOFF_MAX_BYTES,
    d4Default: DOCUMENT_REVISION_READ_DEFAULT_CHARS,
    d4Max: DOCUMENT_REVISION_READ_MAX_CHARS,
    gitMax: GIT_FILE_READ_MAX_CHARS,
    contractBudget: CONTRACT_READ_BUDGET,
    contractWindow: CONTRACT_READ_WINDOW,
    d4DefaultWindow: documentRevisionReadWindow(undefined, 300_000),
    d4Asked1000: documentRevisionReadWindow(1_000, 300_000),
    d4Asked250k: documentRevisionReadWindow(250_000, 300_000),
    d4BudgetCapped: documentRevisionReadWindow(undefined, 1_000),
  }),
);

for (const n of sizes) {
  const text = sample(n);
  const bytes = Buffer.byteLength(text, "utf8");
  const fp = createHash("sha256").update(text).digest("hex").slice(0, 16);
  const guarded = restrictIncomingContent(text, SDK_REPORT_MAX_BYTES);
  const validated = validateSdkReportText(text);
  const page = pageGitTextRead({ content: text, remainingChars: 300_000 });
  let consumed = 0;
  let pages = 0;
  let offset = 0;
  let lastCoverage: string | null = null;
  while (pages < 40) {
    const step = pageGitTextRead({ content: text, charOffset: offset, remainingChars: 300_000 });
    if (!step.ok) break;
    pages += 1;
    consumed += step.charsReturned;
    lastCoverage = step.coverage;
    if (step.nextCharOffset == null) break;
    offset = step.nextCharOffset;
  }
  console.log(
    JSON.stringify({
      chars: n,
      bytes,
      fp,
      sdkGate: guarded.tooLarge ? guarded.reason : "accepted",
      sdkReturnedChars: guarded.text?.length ?? 0,
      formatKind: validated.kind,
      gitFirst: page.ok ? page.charsReturned : page.reason,
      gitFirstCoverage: page.ok ? page.coverage : "DENIED",
      gitPagesToEnd: pages,
      gitConsumed: consumed,
      gitLastCoverage: lastCoverage,
      beginKept: page.ok ? page.excerpt.startsWith("BEGIN") : false,
      endOnFirst: page.ok ? page.excerpt.endsWith("END") : false,
    }),
  );
}

const unicode = "é".repeat(130_000);
const unicodeGuard = restrictIncomingContent(unicode, SDK_REPORT_MAX_BYTES);
console.log(
  JSON.stringify({
    unicodeChars: unicode.length,
    unicodeBytes: Buffer.byteLength(unicode, "utf8"),
    unicodeGate: unicodeGuard.tooLarge ? unicodeGuard.reason : "accepted",
  }),
);
```

Aucun fichier produit créé ou modifié. Le probe n'est pas un livrable de projet.

## 12. Fake / Real

| Frontière | Niveau |
|---|---|
| Fenêtres D4, Git, porte 256 000 octets | DETERMINISTIC PROVEN |
| Pagination Git jusqu'à 500 000 caractères | DETERMINISTIC PROVEN sur la fonction, pas sur un fichier Git réel de cette taille |
| Transport SDK d'un rapport de la taille d'un dossier | NOT PROVEN. Aucun run. TOOLING GAP : pas d'injection native de `result` |
| Lecture D8 au-delà de 24 000 | NOT IMPLEMENTED |
| Rapport unifié | NOT IMPLEMENTED |
| Nora LIVE, continuité entre générations sur un gros rapport | NOT RUN |
| Persistance PostgreSQL d'un texte de 200 000 octets | NOT RUN. La colonne `text` n'a pas de plafond dans le schéma ; la porte applicative est prouvée |

DETERMINISTIC PROVEN n'est pas READY FOR REAL. Ce cycle n'est pas un end-to-end du produit unifié.

## 13. Décisions Morris requises

1. Autoriser ou non, dans un cycle ultérieur, un essai SDK borné dont le texte source est connu indépendamment du modèle. Sans cela, l'option B reste non prouvée sur le transport.
2. Confirmer que 250 000 caractères est un plafond disponible sur demande, et que les défauts 64 000 (D4, Git) et 24 000 (D8) restent les volumes nominaux.
3. Confirmer que le code et les diffs restent sur le canal Git, le rapport n'en portant que les références.
4. Ne pas tenir ce dossier pour un GO de suppression du handoff métier, ni pour un changement de budget ou de constante.

## 14. Git Review Index

- Branche de base : `origin/main` `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`
- HEAD avant : `d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f`
- HEAD après : `d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f`
- Fichiers créés : aucun fichier produit. Review pack local non versionné.
- Fichiers modifiés : N/A
- Commits projet : aucun
- Tests : `git-text-page.test.ts` 7 PASS ; probe `tsx` sur les fonctions réelles
- Diff stat : vide
- Diff name-status : vide
- Décisions Morris : section 13
- Niveau review pack : FULL
- Fake/Real applicable : oui
- Niveau de preuve : déterministe sur les fonctions exercées ; frontière SDK non exercée
- Realism gaps : génération modèle, transport réel, contexte Nora, latence, coût
- Réserves : transport SDK non prouvé ; lecture D8 non paginée ; 250 000 caractères n'est pas 250 000 octets
- Created files full content : N/A (aucun fichier produit)
- Modified sections complete : N/A
- Useful diff included : N/A
- Synthesis only : no
- Review pack verdict : complete

## 15. Verdict

FEASIBILITY PARTIAL — ADDITIONAL REAL BOUNDARY PROOF REQUIRED

Statut QA : READY WITH RESERVES pour le dossier d'architecture. NOT READY pour une construction ou pour la suppression du handoff métier.

Le plafond commun est faisable en réutilisant les pages D4 et Git, à condition de ne pas changer les défauts. La conservation Studio accepte un dossier de la taille du plus gros handoff mesuré et refuse au-delà de 256 000 octets UTF-8. Nora ne peut pas lire un rapport SDK au-delà de 24 000 caractères. Le SDK installé expose `result?: string` sans plafond dans le type, et aucun essai réel n'a montré qu'il restitue une chaîne de cette taille.

Handoff engineering : publication L3 attendue après ce dossier. Le SHA résultant ne peut pas figurer dans le fichier qu'il commite. Il est rapporté dans le rapport Cursor après vérification distante.

SHA distant du handoff avant ce cycle : `c99921ec54e3e185e6c5a03b21ab3d54b92ca06a`, blob `bbed330a2560ba7bab3d01ab6b12504930300859`.
