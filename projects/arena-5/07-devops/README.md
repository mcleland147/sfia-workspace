# Arena Five — Cycle 07 Intégration / DevOps

[Projet](../README.md) · **V1.0 — ENVIRONMENT READY, clôture avec réserves** · 31 décembre 2026 (Europe/Paris) · Standard · AP-01 / INC-01 · Exercice fictif.

## Décision de périmètre et résultat

Le pilote a demandé un dépôt technique privé indépendant sur son GitHub personnel au lieu d'un dépôt uniquement local. Le dépôt `arena-five` a été créé et l'accès du connecteur vérifié ; son `main` est à `f2cc520ba746c1eacc2c6e9358d39e9c1964b251` (README et .gitignore initiaux). La documentation reste sur `docs/arena-5` dans le référentiel SFIA. L'exécution technique se fait dans le clone séparé `~/Developer/arena-five`, branche locale `setup/cycle-07`, distinct de tout workspace SFIA. Aucun commit ni push du socle sur la branche de réalisation à date.

Le pilote a également précisé qu'il ne souhaite pas de coexistence simultanée obligatoire des environnements : Arena Five est un exercice temporaire, jetable à terme sur décision distincte ; arrêt temporaire SFIA et redémarrage Docker autorisés, volumes préservés, pas de mécanisme supplémentaire de coexistence. Pas d'hébergement, abonnement, service réel ou production. Cette décision ne vaut pas autorisation de supprimer des données ou de modifier SFIA.

## Preuves de réalisation

| Contrôle | Résultat observé dans le review handoff |
|---|---|
| Prérequis | Git 2.50.1, Node 24.22.3, npm 11.19.1, Docker Desktop 4.103 / Engine 29.10.2 ; Supabase CLI 3.8.0 épinglée et locale au projet |
| Démarrage | `npm run db:start` fonctionne avec contrôle loopback ; projet fictif `arena-five-inc01` |
| PostgreSQL | 17.12 ; `pg_isready` OK, TCP localhost IPv4/IPv6 ; 55422 |
| Auth | GoTrue 2.200.0, health HTTP 200; 55421 |
| Studio | HTTP 307 vers interface, 55423 |
| Mailpit | v1.31.3, HTTP 200, 55424 ; aucun e-mail externe |
| Isolation réseau | Docker HostIp 127.0.0.1 / ::1, écoute host constatée, connexion aux IP LAN de la machine refusée sur les quatre ports principaux ; pas de test depuis un second appareil |
| Reprise | Stop/restart ciblé, volumes conservés, services de nouveau accessibles ; conteneurs SFIA arrêtés et redémarrés conformément au mandat, mêmes identités et volumes, disponibilité PostgreSQL OK |
| Secret / démarrage | Contrôle de bind vide refusé, ports attendus vérifiés, sortie CLI de démarrage non persistée ; aucun secret versionné ou recopié dans les preuves |

Trois reprises du même cycle :
- `4ed86a61d0d1448e2610767422fa4879eac44e33` : installation et test initial, BLOCKED (bind sur toutes interfaces) ; pile arrêtée.
- `c3c932d24e06afa58d015777981cdaad5629e8b8` : réglage identifié, garde de démarrage ajouté, BLOCKED avant application, sans interruption SFIA.
- `0e4415c1d65de2b68e6701cf3b51275cadd2237c` : ENVIRONMENT READY proposé ; handoff canonique vérifié sur `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md` du dépôt technique privé. SHA-256 du rapport déclaré : `d5be5e79dd9a3e0013752efcb1c825d7603f38a1a8d96bea0d5fd081411ced2e`.

Les versions et les contenus créés/modifiés figurent dans les packs des trois reprises ; la revue a confirmé les références de branche et les éléments utiles. Ne pas recopier des identifiants locaux, adresses réseau ou secrets dans le référentiel public.

## Réserves et suite

- Écart de réalisation : le réglage global Docker `local-only-port-binding` (plus restrictif que le défaut localhost recommandé) a finalement été appliqué par modification directe de settings-store.json et redémarrage après autorisation de l'interruption SFIA. Le réglage et le résultat sont documentés et observés; la procédure d'édition interne n'est pas assimilée à une procédure officielle supportée ni une recommandation de reproduction. Aucun autre réglage signalé. Préférer l'interface Docker si une évolution est nécessaire, sans réintroduire de mécanismes d'exploitation lourds.
- Environnement prêt pour l'exercice local : pas de preuve de sécurité de production, de réseau externe indépendant ou d'application métier. Pas de test depuis un autre appareil. Le script de démarrage protège le cas constaté; il n'est pas un dispositif de sécurité certifié.
- Le socle (package/lock, .gitignore, guide, config Supabase et script) est encore local non commité. La branche de code distante main reste le commit initial. Un commit/push borné sur une branche de travail du dépôt personnel doit être autorisé avant publication du code ; aucun push projet n'est inclus dans cette clôture documentaire.
- Avant Auth : désactiver l'inscription publique par défaut (`auth.enable_signup` encore true), définir les profils fictifs et droits serveur, justifier les contraintes et accès DB (ADR-003/PL-01), qualifier le seed et schéma exact. Aucun DDL métier réalisé.
- Avant implémentation UI : contrat Figma extrait depuis les frames validées ; comparaison runtime et QA cycle 09. R2/R5, UX-02 et trop-perçu restent hors lot. Aucune production, aucun engagement commercial.
- Prochaine étape : cycle 08 delivery INC-01, enchaîner Auth C1, planning lecture et navigation, récupération et déconnexion selon dépendances, avec revue de code et preuves ciblées. Contrat et mandat Cursor séparés nécessaires, sans industrialisation disproportionnée ni boucles de validation de micro-étapes.

**Verdict de revue ChatGPT : ENVIRONMENT READY — socle local prouvé, cycle 07 clôturé avec réserves limitées.** Le GO du pilote à une préparation suivie de développement était conditionné à la recette; la revue conclut que le blocage réseau est levé sur cette machine. Ni DELIVERY READY ni validation des US ; aucun GO de publication du code ou développement implicite. Aibō a montré une capacité de pilotage et d'arbitrage proportionnée (préservation des actifs, simplification du mandat, contrôle des preuves). Aucun niveau SFIA ni autonomie technique attribué.

Sources : [architecture](../05-technical-architecture/README.md), [G09/G10/G11 et AP-01](../05-technical-architecture/arbitrages-cycle-06.md), [revue cycle 06](../05-technical-architecture/revue-sortie-cycle-06.md), [backlog INC-01](../06-backlog/INC-01.md), [UX ciblée](../04-ux-ui/INC-01.md), registre décisions. Méthode main en lecture seule `c3f8895804ab0df784f16fe27775430e6e675355` : template v2.6 §6.8, §7 ; routage ; méthode cycles §4.7 candidate. HEAD documentaire avant clôture `c8ff968b2b9a59b1af138771510a5a0b6f93ad7b`. Périmètre uniquement documentation Arena Five sur sa branche autorisée. Main, autres projets et méthode protégés. Pas de code, PR/merge, nouveau compte ou service dans cette publication.
