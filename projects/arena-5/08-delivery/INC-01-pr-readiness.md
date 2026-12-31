# Arena Five — PR readiness INC-01

[Projet](../README.md) · [QA-G3 V1.0](../08-qa-test/inc-01/qa-readiness.md) · **V0.1 PROPOSÉE — READY FOR PR WITH RESERVES** · 31 décembre 2026 (Europe/Paris) · Cycle 13 PR readiness · Standard · contrôle read-only du dépôt technique.

## Mandat et périmètre

Aibō a répondu « go » à « GO pour préparer la PR ? ». Autorisation de préparation/revue uniquement ; pas de création automatique, push, merge, suppression de branche ou nouvelle fonctionnalité. Destination future : dépôt technique privé `Ludo243/arena-five`, `delivery/inc-01` → `main`. Ne pas toucher au dépôt documentaire SFIA partagé hors publication de la présente revue Arena Five.

## Contrôles de readiness

| Contrôle | Constat |
|---|---|
| Référentiel | Dépôt personnel privé vérifié, main `f2cc520ba746c1eacc2c6e9358d39e9c1964b251`, candidat `10f57be0dcec60a7966ec927d262b783aff8e569`, socle `7fdc6db2deb83402c0b9933884c347aef2f747c1`. |
| État Git distant | Comparaison main...delivery/inc-01 : 4 commits d'avance, 0 de retard, 74 fichiers (+12 212 / -2), essentiellement sources, migrations, tests, configuration, lockfile généré. Aucune PR ouverte pour cette source/cible au contrôle. |
| État local | Dernier handoff `97b6e53893d0250faece1fb63ef6fd5d97ce8bc9` rapporte worktree propre et branche alignée sur origin au SHA candidat. Pas de nouveau contrôle local indépendant par ChatGPT ; recontrôler au besoin avant intervention locale. |
| Scope / chemins protégés | Noms et contenus des 74 fichiers vérifiés via GitHub ; aucune modification de méthode, autre projet, workflow CI, .sfia, .env, node_modules, .tmp-sfia-review. .gitignore exclut les secrets et artefacts locaux. |
| Secrets | Scan ciblé du contenu courant des 74 fichiers (patterns de tokens, clés, URI avec credentials et mots de passe de recette connus ; aucun résultat correspondant). Pas une preuve exhaustive. Lockfile npm V3 lisible, résolutions registry npm ; 14 SVG également lus. Un ancien commit contient un mot de passe temporaire de test fictif, remplacé dans la version actuelle et comptes rétablis selon rapport ; historique conservé sur la branche privée. Aucune valeur reproduite. |
| QA-G3 | V1.0 validée avec réserves, cinq US et retests validés par Aibō. 14 Vitest, 53 Playwright passés, 9 ignorés justifiés, 0 échec rapporté ; build/lint/typecheck OK. Preuves Cursor et tests utilisateur, non réexécutés par ChatGPT. |
| CI distante | Aucun statut CI retourné sur le SHA candidat. Pas de pipeline requis au mandat local fictif ; preuves locales seulement. |
| Verdict proposé | READY FOR PR WITH RESERVES ; pas de GO PR présumé ni GO merge. |

## Réserves

- Local fictif seulement ; pas de cloud, SMTP réel, production ni preuve de sécurité de production.
- Récupération : preuve liée à la session mais consommation strictement unique non démontrée ; secret de signature à séparer du secret d'administration. Périmètre local, réserve tracée et portée au pilote lors de QA-G3.
- 9 tests mobile non répétés, captures non exhaustives des 68 frames, expiration naturelle de session et coupure réseau physique non démontrées ; redémarrage après build.
- Avant première écriture métier, isoler les fixtures seed/reseed par identité exacte et atomicité ; valider cohérence snapshot G07 et transactions concurrentes CA-01.
- Historique : l'ancien mot de passe temporaire fictif de test est absent du candidat courant, mais subsiste dans un commit antérieur. Ne pas réécrire l'historique ; ne pas prétendre avoir effacé l'information. Recommander squash merge dans main pour ne pas y rejouer ce commit intermédiaire, uniquement si Aibō autorise le merge et cette stratégie ; branche historique conservée.

## Brouillon de PR

**Titre :** feat(arena-five): INC-01 — authentification et planning en lecture seule

**Source / cible :** `delivery/inc-01` → `main` (dépôt technique privé).

**Contenu :** socle Next.js/Supabase local, Auth e-mail/mot de passe et réinitialisation via Mailpit, refus des profils non autorisés, déconnexion, grille du planning PostgreSQL en lecture seule, navigation date/calendrier, modes clair/sombre et responsive. Inclus : seed fictif, migrations D2, tests et guide local. Aucun développement d'écriture métier, aucun paiement ni cloud.

**Preuves :** QA-G3 V1.0 validée par Aibō ; 14 Vitest + 53 Playwright passés, 9 ignorés justifiés, build/typecheck/lint OK (source : [handoff final](https://github.com/Ludo243/arena-five/blob/97b6e53893d0250faece1fb63ef6fd5d97ce8bc9/sfia-review-handoff/latest-chatgpt-review.md)). Réserves ci-dessus. Commit candidat : `10f57be0dcec60a7966ec927d262b783aff8e569`.

**Suite de la PR :** GO explicite de création, recontrôle head/base, revue du diff final, GO merge distinct, puis QA-G4 de non-régression sur main ; clôture documentée de l'INC-01 ensuite. Ne pas ouvrir INC-02 avant arbitrage du prochain lot.

## Qualification méthode

Cycle 13 Standard ; routage PR readiness §5.9, template de validation PR readiness (§6), template cycle §6.11, Delivery Pipeline, Decision Engine, checklist §12/12.1, closure standard et QA-G3 consultés sur main `c3f8895804ab0df784f16fe27775430e6e675355`. CKC cycle 13 détaillé absent (fallback carte synthétique ; aucune autorité d'exécution). Référentiel documentaire au départ `a5f36a70c834b93da06070be35f9d741c90d5929`. Lecture du handoff technique final et contrôle Git distant ; aucun rapport Cursor supplémentaire nécessaire pour cette revue ChatGPT read-only. Publication documentaire consolidée du résultat de préparation, aucun changement de code ni création PR.
