# ADR-003 — Persistance et accès aux données en local

[Architecture technique](../README.md) · Cycle 06 · **V0.1 — formalisation PROPOSÉE de G03/G04 validés** · 30 décembre 2026 (Europe/Paris) · AP-01, AT-02/06/07/08 · Profil Critical, choix central de persistance et contrôle d'accès. Aucun DDL ni accès réel.

## Contexte et décision de référence

Le choix T2, D2, la structure de travail du planning et C1 sont validés. Aibō a validé G01–G11 par « oui » le 30 décembre 2026, [grille V1.0, commit de décision](https://github.com/mcleland147/sfia-workspace/commit/646b5f6761196d1be0d340058d9673df95b64c9e). **G03/G04 sont les décisions retenues, pas de nouvel arbitrage récusant les précédents.** Ce premier jet formalise leur portée, les conséquences et preuves attendues. La solution est une application locale fictive, sans cloud ni compte réel, sans ORM initial ni doublon de persistance.

| Option | Avantage | Limite | État |
|---|---|---|---|
| SDK Supabase Data API pour données métier + fonctions RPC SQL contrôlées | SDK commun Auth/données, opérations SQL atomiques possibles | Contrôler surface d'API et fonctions, pas d'accès brut aux tables depuis navigateur | Non retenue en G03 dans ce cas local |
| SQL serveur via pilote PostgreSQL `pg` + SDK Supabase uniquement pour Auth | Chemin métier unique, SQL et transactions explicites, rôles/privilèges bornés | Connexion et requêtes à contrôler, SQL à maintenir | **Retenue G03** |
| Modifications de schéma par console/ORM générateur | Rapide pour tâtonnement | Risque de dérive, génération/outil supplémentaire | Non retenue G04 |
| Migrations SQL versionnées + données fictives séparées, Supabase CLI | Rejouable, contrôlable et cohérent avec l'apprentissage | Documenter/revoir les migrations avant exécution | **Retenue G04** |

## Conséquences sur le code et la sécurité

- Next.js App Router, runtime Node.js ; module métier et service de lecture restent distincts de l'interface et de l'accès DB. Le navigateur n'effectue aucune lecture ou écriture métier directe. Supabase Auth gère identité/session ; le service Next.js vérifie le jeton, récupère le profil métier actif et contrôle le rôle avant consultation. Contrôles de profil et rôle issus de G05, pas de profil auto-attribué par le navigateur.
- Pilote `pg`, connexion à PostgreSQL local, requêtes paramétrées. Pas de pooler d'hébergement ni de seconde API de données. Rôle de service à privilèges minimaux (lecture seule pour INC-01) distinct des identités d'administration/migration/seed. Pas d'utilisation du rôle postgres ou service_role généraliste dans le runtime. Fermer Data API métier ou vérifier que grants/RLS empêchent l'accès direct (y compris depuis un client muni d'un jeton valide) ; Auth doit rester opérationnelle localement. Pas de clé privilégiée côté navigateur. Ne pas s'appuyer sur RLS si le rôle utilisé la contourne. Cette frontière est à prouver, pas présumée.
- Reprendre [dictionnaire Planning V1.0](../domaines/planning-reservations/donnees-planning.md), sept tables de travail. Modèle D2, UUID stables, références fonctionnelles distinctes, FK, instants horodatés, unicité composée terrain/heure et XOR ; cohérence parent/terrain/période, fuseau métier Europe/Paris pour ce scénario. Migrations SQL dans le futur dépôt de code explicitement autorisé, seed fictif séparé/rejouable, aucune migration sur la branche documentaire. Les noms/champs/types définitifs, index/contraintes composées et DDL complet restent à relire avant exécution et à vérifier en recette. Pas de stockage d'une disponibilité libre.
- Lecture cohérente du planning pour une date ; contrôler la cohérence du résultat (snapshot cohérent même si plusieurs requêtes, traitement des erreurs sans faux Libre). Pour les futurs parcours de création/déplacement/blocage, transaction PostgreSQL tout ou rien, intégrité des allocations et concurrence (CA-01/02/37). Aucun write métier en INC-01 ; aucune implémentation anticipée de retenue R2, paiement ou journal d'écriture. Les règles métier restent celles de la conception ; les écritures futures nécessiteront contrats, données tarifaires et traçabilité qualifiés.
- AP-01 : Supabase CLI et moteur de conteneurs compatible à vérifier, base Auth/PostgreSQL locale, Mailpit de recette ; aucune connexion au cloud, aucun SMTP, coût ou compte réel. Secrets locaux hors Git, pas de réutilisation d'instances existantes non qualifiées, seed/reset seulement dans l'environnement isolé de l'exercice et après mandat. Préserver la documentation GitHub unique ; code en espace technique autorisé séparément.

## NFR et preuves attendues

| Critère | Preuve |
|---|---|
| Confidentialité / autorisation | Gérant et collaborateur fictifs, accès/refus, profil inactif, appel direct Data API non autorisé ; aucun détail client/financier renvoyé |
| Intégrité | FK et XOR, allocations distinctes, réservation de deux heures regroupée ; données fictives reproductibles ; avant écrire, épreuve concurrence et rollback CA-01/37 |
| Testabilité / maintenabilité | Migrations contrôlées et seed isolé, démarrage/arrêt/reprise local, erreurs de lecture, tests reproductibles |
| Réversibilité | Export et SQL versionné, pas de dépendance de persistance propriétaire ajoutée ; aucun besoin d'engagement de support de production |

Aucun test exécuté, aucun schéma physique installé, aucun environnement vérifié. Le modèle d'accès devra être confronté au runtime local et à son périmètre d'autorisation avant toute conclusion de sécurité.

## Gate et références

Cycle 06 Critical, formalisation documentaire des décisions G03/G04 déjà approuvées par Aibō ; détails du présent ADR proposés à la revue de sortie. Prochaine étape : contrat PL-01, compléments UX, backlog cycle 05, preuve prérequis environnement et mandat distinct cycle 07/08 selon qualification ; QA cycle 09. Aucun élargissement de périmètre ni action structurante dépôt partagé sans autorité compétente ; Studio N/A. Sources : [grille G01–G11 V1.0](../arbitrages-cycle-06.md), [ADR-001](adr-001-socle-technique.md), [ADR-002](adr-002-authentification-habilitations.md) (G05/AP-01 complètent les dispositions), [D2](../modele-donnees.md), [PL-01](../domaines/planning-reservations/ecrans/planning.md), [journal](../../decisions.md). Reprise HEAD `646b5f6761196d1be0d340058d9673df95b64c9e`, méthode main `c3f8895804ab0df784f16fe27775430e6e675355`, sources techniques officielles déjà consultées et référencées dans grille V1.0. Aucun choix/changement de doctrine. Verdict : **décisions de principe validées, formalisation V0.1 PROPOSÉE, aucun READY**.
