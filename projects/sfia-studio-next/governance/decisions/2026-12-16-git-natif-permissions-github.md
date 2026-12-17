# Décision — Git natif selon les permissions GitHub (16/12/2026)

Morris, 16 décembre 2026, dans le cadre de la qualification N08 Atlas.

Le refus `MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE` et les listes de dépôts ou de noms de fichiers ne sont pas des règles GitHub.

## Arbitrage

- Le Pilote définit le besoin.
- Nora qualifie et conduit les opérations Git.
- Studio exécute et restitue.
- GitHub applique les permissions de l'App, l'installation et les dépôts accordés.

Studio ne conserve pas `STUDIO_GITHUB_ALLOW_MUTATIONS`, ni d'allowlist READ/WRITE, ni de refus fondé sur le nom du fichier. Il conserve la forme du chemin, l'identité d'App par lane, le propriétaire d'installation et le jeton de l'intégration du Pilote.

`git_native` crée ou met à jour un fichier via l'API Contents (sha du blob existant). Le jeton d'installation reprend les dépôts et permissions de l'installation, sans dépôt sandbox. Les logs Actions suivent la redirection GitHub et distinguent une archive zip d'un texte.

Les décisions historiques ML4 ne sont pas réécrites. Ce document les supplante pour le fonctionnement nominal.

Profil GitHub App inchangé (Contents, Pull requests, Actions, Workflows, Issues en écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture).

## Arbitrages Morris — 17/12/2026 (cycle 8 EVOL)

- **Publications Studio** : l'onglet ne liste que les documents internes effectivement publiés via le propriétaire D7 (`document_publication_refs`). Les fichiers Git génériques (`git_native` / `put_file` seul) n'y figurent pas.
- **Publication documentaire** : `publish_document_revision` dans `git_native` réutilise `preparePublication` / `authorizePublication` / `dispatchPublication` ; pas de second index.
- **Réconciliation Atlas V2** : rattachement DB idempotent sans nouveau commit GitHub ; `effect_attempt_id` nul autorisé pour une publication **historique réconciliée** lorsque la provenance Studio est attestée (traces historiques ou décision courante `GIT_PUBLICATION_HISTORICAL_ATTACH`) ; la voie **nominale** exige toujours une tentative D7 `COMPLETED` ; exécution RECETTE soumise à un gate distinct.
- **Cycles de vie Git** : suppression fichier, déplacement atomique (Git Data), suppression de branche, mise à jour issue/PR, jobs/steps Actions, extraction bornée des logs ZIP.
- **Statuts de commit** : check-runs et combined legacy distingués ; `pending` legacy sans statuts détaillés n'est pas une preuve de blocage.


## Complément factuel — 17/12/2026 — complétion Git native

Transcription du candidat de complétion, sans nouvelle doctrine.

- `publish_document_revision` prépare une publication D7. Il ne crée pas de HumanDecision. Un `mandateStatement` d'outil est ignoré comme autorité. Le dispatch n'a lieu que si un mandat `GIT_PUBLICATION_MANDATE` applicable existe déjà.
- La réconciliation distingue publication **nominale** (tentative D7 `COMPLETED` sur le même commit) et publication **historique réconciliée** (preuves Studio historiques ou confirmation Pilote `GIT_PUBLICATION_HISTORICAL_ATTACH`, `effect_attempt_id` nul si honnête). Un statut MERGED ou un SHA de merge déclaré par l'appelant est toujours refusé s'il n'est pas observé sur GitHub. L'égalité de contenu seule ne suffit pas. Verrou d'idempotence sur l'identité stable document/révision/chemin/commit (pas seulement `correlationKey`). Aucune exécution RECETTE dans ce cycle.
- Cycles ajoutés ou complétés : suppression et déplacement de fichier, suppression de branche, mise à jour d'issue (titre, corps, état, labels, assignations sans effacement implicite), mise à jour de PR, commentaires et reviews de PR, jobs d'un run par tentative, logs ZIP, lecture d'artefact textuel ou archive, expiration distinguée.
- Check runs et commit statuses sont restitués sans hiérarchie. `legacyCombinedPendingWithoutStatuses` signale un combined `pending` sans statuts détaillés, sans en faire un blocage ni une autorisation.
- Preuve de ce complément : tests unitaires ciblés et `git-collaboration.pg.test.ts` (93 PASS) sur PostgreSQL DEV. Pas de retest LIVE/REAL Atlas. NO RELEASE.

## Complément du 17 décembre 2026 — Accès Git transverse et rattachement contextuel

**Autorité : Morris**

### Accès aux ressources Git

Nora dispose, depuis tout projet Studio, des capacités Git effectivement accordées par l'intégration GitHub du Pilote.

Le périmètre des dépôts accessibles est déterminé par l'intégration GitHub et ses permissions effectives. Studio n'introduit aucune restriction supplémentaire fondée sur le projet depuis lequel Nora travaille.

### Rattachement contextuel

Le rattachement d'un dépôt à un projet constitue exclusivement une information de contexte permettant d'identifier les ressources habituelles de travail.

Il ne constitue ni une autorisation, ni une condition préalable d'accès, ni une frontière de sécurité.

L'absence de rattachement ne doit empêcher aucune opération Git par ailleurs autorisée.

La consultation ou l'utilisation d'un dépôt non rattaché n'entraîne pas automatiquement son rattachement au projet.

### Identification des ressources

Nora utilise les références naturelles des ressources Git, notamment l'identité `owner/repository`, les branches, les chemins et les commits.

La résolution des identifiants techniques internes relève exclusivement de Studio.

Aucune capacité Git ne doit imposer à Nora une découverte préalable d'identifiants internes lorsque la ressource est déjà identifiable.

Les identifiants techniques nécessaires à la persistance, à la corrélation et à la provenance restent des détails d'implémentation.

### Responsabilités

Le Pilote définit l'autorité métier applicable aux opérations à effet.

Nora conduit les opérations et les investigations selon le besoin et les capacités disponibles.

Studio fournit les capacités, résout les références, exécute les opérations et restitue leurs résultats réels.

GitHub applique les permissions effectives de l'intégration.

Aucun contrôle compensatoire ne doit être introduit pour remplacer la restriction de rattachement supprimée.

### Investigation et refus d'accès

Nora respecte les refus d'accès réellement opposés par les capacités disponibles.

La profondeur de son investigation relève de son appréciation cognitive, selon le besoin, le contrat, les résultats obtenus et les incertitudes pertinentes.

Studio n'impose ni stratégie de récupération, ni ordre de consultation, ni quantité minimale de sources, ni approfondissement systématique.

La qualification N07 doit apprécier la pertinence de l'investigation et la solidité du bilan, et non le nombre d'outils mobilisés.
