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
- **Réconciliation Atlas V2** : rattachement DB idempotent sans nouveau commit GitHub ; `effect_attempt_id` nul autorisé avec provenance explicite ; exécution RECETTE soumise à un gate distinct.
- **Cycles de vie Git** : suppression fichier, déplacement atomique (Git Data), suppression de branche, mise à jour issue/PR, jobs/steps Actions, extraction bornée des logs ZIP.
- **Statuts de commit** : check-runs et combined legacy distingués ; `pending` legacy sans statuts détaillés n'est pas une preuve de blocage.


## Complément factuel — 17/12/2026 — complétion Git native

Transcription du candidat de complétion, sans nouvelle doctrine.

- `publish_document_revision` prépare une publication D7. Il ne crée pas de HumanDecision. Un `mandateStatement` d'outil est ignoré comme autorité. Le dispatch n'a lieu que si un mandat `GIT_PUBLICATION_MANDATE` applicable existe déjà.
- La réconciliation n'inscrit une référence que si le contenu, le blob, le dépôt rattaché et une tentative D7 `COMPLETED` concordent. Un statut MERGED ou un SHA de merge déclaré par l'appelant est refusé s'il n'est pas observé. Sans tentative D7, le motif est `STUDIO_PROVENANCE_NOT_AVAILABLE` : le cas Atlas V2 reste bloqué tant que cette provenance n'est pas démontrée. Aucune exécution RECETTE.
- Cycles ajoutés ou complétés : suppression et déplacement de fichier, suppression de branche, mise à jour d'issue (titre, corps, état, labels, assignations sans effacement implicite), mise à jour de PR, commentaires et reviews de PR, jobs d'un run par tentative, logs ZIP, lecture d'artefact textuel ou archive, expiration distinguée.
- Check runs et commit statuses sont restitués sans hiérarchie. `legacyCombinedPendingWithoutStatuses` signale un combined `pending` sans statuts détaillés, sans en faire un blocage ni une autorisation.
- Preuve de ce complément : tests unitaires ciblés et `git-collaboration.pg.test.ts` (93 PASS) sur PostgreSQL DEV. Pas de retest LIVE/REAL Atlas. NO RELEASE.
