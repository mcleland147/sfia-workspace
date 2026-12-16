# Décision — Git natif selon les permissions GitHub (16/12/2026)

Morris, 16 décembre 2026, dans le cadre de la qualification N08 Atlas.

Le refus `MARKDOWN_OUTSIDE_DOCUMENTARY_ZONE` sur `atlas/architecture/dossier-architecture-fonctionnelle/v2.md` est une restriction applicative Studio, pas une règle GitHub.

## Arbitrage

- Le Pilote définit le besoin.
- Nora qualifie et conduit les opérations Git.
- Studio exécute et restitue.
- GitHub applique les permissions de l'App et les accès aux dépôts accordés.

Studio n'ajoute pas de zone documentaire, d'allowlist de chemins, ni d'interdiction de `README.md`, de code, de workflows ou de branches `main`/`master` en supplément de GitHub.

Conservé : forme technique du chemin (pas de traversée), refus des noms à caractère de secret, armement explicite des mutations REAL (`STUDIO_GITHUB_ALLOW_MUTATIONS=documentary|native`), identité de l'intégration du Pilote.

Les décisions historiques ML4 ne sont pas réécrites. Elles décrivent le périmètre de qualification d'alors. Ce document les supplante pour le fonctionnement nominal Git.

Profil GitHub App inchangé (Contents, Pull requests, Actions, Workflows, Issues en écriture ; Administration, Checks, Commit statuses, Deployments, Metadata en lecture).
