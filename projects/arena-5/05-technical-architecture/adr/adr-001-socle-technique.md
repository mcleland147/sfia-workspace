# ADR-001 — Socle technique commun

[Architecture technique](../README.md) · Cycle 06 · **V1.0 VALIDÉE (socle de travail de l'exercice)** · 30 décembre 2026 (Europe/Paris) · AT-02 · Profil Critical motivé : stack, persistance et sécurité structurantes.

**Décision Aibō — 30 décembre 2026 : « je valide go ». T2 VALIDÉE comme socle de travail d'Arena Five : Next.js + TypeScript, PostgreSQL/Auth via Supabase, services métier serveur dans une seule application.** Portée : choix de la base de travail et autorisation d'étudier le modèle de données ; pas de validation globale de l'architecture, d'hébergement, de schéma physique, de configuration Auth/droits, de souscription, de code ni de déploiement. Morris conserve les gates pour les actes structurants sur dépôt partagé et la méthode officielle ; aucun choix pour Studio. [Jet V0.1](https://github.com/mcleland147/sfia-workspace/commit/1edb9d8fbd2f5a4d7c85cb076c1fdfdf861f27dc) préservé.

## Contexte

Trois terrains, gérant et collaborateur ; 4–5 k€ envisagés, environ un mois souhaité, interventions ponctuelles. Offre métier A (gestion) et extension B (espace client) non confondues avec les options techniques ci-dessous. Préserver le découpage AF-01/DAF-05, la conception métier, UX-01 V1.3 et DUX-01. Une seule application web responsive, un serveur applicatif modulaire, une persistance relationnelle commune ; pas de déploiement séparé par domaine. Ce principe reste une proposition AT-01 ; DUX-01 valide la progression par domaine/parcours, pas toute la V0.1.

## Options comparées

Les variantes T1/T2 affinent A/B techniques de la vue V0.1 (et ne sont pas des offres commerciales). Elles partagent Next.js (React, App Router) et TypeScript pour les écrans et le code serveur, PostgreSQL pour les données. La différence majeure est la responsabilité d'exploitation de l'identité et du stockage.

| Critère | T1 — Next.js + PostgreSQL indépendant + Better Auth (candidats) | T2 — Next.js + Supabase (PostgreSQL et Auth managés) |
|---|---|---|
| Développement initial | Interface et services sur mesure ; intégrer et maintenir la bibliothèque Auth et les fonctions d'envoi/session | Interface et services sur mesure ; capitaliser sur Auth et DB hébergés, intégrer les SDK et les droits |
| Maintenance | Plus de liberté sur les services et choix d'hébergement ; plus de configuration/tests/coordination et de mises à jour Auth à charge | Moins d'exploitation DB/Auth à charge ; mises à jour applicatives, politiques, supervision, sauvegarde/restore et incidents restent à maîtriser |
| Intégrité métier | PostgreSQL, transactions et contraintes, à implémenter/tester | Même PostgreSQL ; transactions/contraintes, à implémenter/tester (SDK ≠ atomicité automatique) |
| Accès et sécurité | Bibliothèque éprouvée, autorisation et SMTP à intégrer et maintenir | Auth géré, contrôle côté serveur et permissions DB ; configuration d'identité/SMTP, politiques et vérifications à faire ; pas de clé privilégiée dans le navigateur |
| Coût | Dépend hébergeurs, plan DB, e-mail, et travail d'exploitation ; devis non calculé | Prix public Pro indicatif à partir de 25 USD/mois pour un projet au 30/12/2026, hors hébergement Next.js, taxes, autres projets et dépassements, e-mail/SMS/CB éventuels ; coût global non calculé |
| Réversibilité | DB SQL portable, auth intégrée au code ; changement d'hébergeur à organiser | PostgreSQL exportable ; dépendance supplémentaire à Supabase Auth/SDK/config et migration identités à qualifier ; limiter les références fournisseur aux adaptateurs |
| Délai/capacité équipe | Plus de responsabilités techniques propres | Démarrage potentiellement plus rapide, même besoin de contrôles, aucune promesse de délai |
| Adéquation | Bonne si besoin de contrôle de l'infrastructure ou compétences d'exploitation disponibles | Favorable pour petite structure et interventions ponctuelles, sous réserve de coûts et preuves |

La séparation en microservices n'apporte pas de valeur démontrée. Le low-code reste un outil possible pour fonctions périphériques, mais pour l'occupation concurrente, privilégier la garantie transactionnelle explicite au cœur métier. Aucun jugement général sur les capacités d'autres outils. Pas de n8n ajouté pour les opérations synchrones de réservation.

## Décision de socle — T2, validée par Aibō

Next.js + TypeScript : **interface et serveur applicatif dans un même projet de code**, organisée en modules Planning/Réservations, Identité des réservataires, Paiements ; transverses Auth/Droits, Historique, Notifications. Supabase : **base PostgreSQL commune et service d'identification**, pas un deuxième moteur métier. L'hôte de l'application, les versions exactes, la bibliothèque UI, la stratégie d'accès SQL/migrations, l'auth détaillée et les services externes restent à qualifier.

```mermaid
flowchart TD
    subgraph APP["Application Arena Five — Next.js / TypeScript"]
      direction TB
      subgraph UI["Interface web"]
        direction LR
        C["Espace client (si offre B)"] ~~~ G["Espace gestion (socle)"]
      end
      UI --> S["Serveur : services métier et contrôle des droits"]
      subgraph DOMAIN["Modules dans le même serveur"]
        direction LR
        P["Planning et réservations"] ~~~ I["Identité des réservataires"] ~~~ E["Paiements"]
      end
      S --> DOMAIN
      S --- T["Historique / notifications"]
    end
    subgraph SB["Supabase — services managés"]
      direction LR
      A["Auth : identité et session"]
      DB["PostgreSQL : données et contraintes"]
    end
    S --> A
    DOMAIN --> DB
    T --> DB
```

Schéma de responsabilités, pas de flux d'API définitif. Auth atteste l'identité ; le serveur contrôle les permissions applicatives à chaque opération. Les accès clients et notifications ne seront ouverts que si leur périmètre est décidé. Le stockage de chaque domaine est logique dans une base commune. Aucun choix de prestataire SMS, CB, e-mail ou hébergement applicatif.

## Garanties et limites

- **Concurrence.** Autorité commune côté base : à un instant donné, une heure de terrain ne peut être occupée activement que par une réservation (y compris attente qui bloque selon règle validée) ou un blocage. Candidat pour le modèle physique : registre commun d'occupation active contraint par (terrain, début de créneau), dans une transaction qui alloue toutes les heures ou aucune. Ne pas arrêter les tables/contraintes avant analyse du modèle et des cas de déplacement, annulation et expiration. Pas de vérification uniquement en UI, ni de suite d'écritures indépendantes pour une réservation de deux heures.
- **Autorisations.** Gérant et collaborateur disposent des droits opérationnels convenus ; tarifs/paramétrage au gérant, historique en lecture seule. Auth par invitation pour comptes internes ; e-mail/mot de passe et réinitialisation proposés, identité vérifiée côté serveur ; fiche client sans compte ≠ compte authentifié. En offre B, client ne peut accéder qu'à ses propres données ; rattachement par numéro vérifié selon spécification. Ne pas accepter des rôles autodéclarés. Écritures métier uniquement via services/transaction autorisés ; mettre en place privilèges minimaux et RLS là où une API DB est exposée. Ne jamais exposer de clé privilégiée au navigateur ; ne pas compter sur RLS quand le rôle utilisé la contourne. L'auth et les droits doivent être testés avant usages réels.
- **Exploitation.** Projet et hébergement contrôlés par le client en exploitation, selon futur contrat. Choisir région de données adaptée ; secrets hors dépôt et logs sans données sensibles. Vérifier conditions contractuelles et coûts, sauvegarde/restauration, export DB et reprise des identités, rétention, support ponctuel, réversibilité et responsabilités. Ne pas assimiler sauvegarde annoncée à restauration testée. Plan gratuit adapté éventuellement à la recette fictive, pas retenu comme garantie de disponibilité de production (pause pour inactivité). Aucun engagement d'achat ni de production.
- **UI.** Adapter le code aux maquettes Figma validées clair/sombre et navigation ; pas de refonte ni choix de bibliothèque UI dans cet ADR. Vérifier responsive mobile et accessibilité lors du lot concerné.

## Impact QA et trajectoire

INC-01 reste une proposition de consultation du planning journalier avec données fictives et comptes internes. Prouver accès staff, refus non autorisé, rendu des disponibilités/états, changement de date/clair-sombre, erreur de lecture et conformité UX. Avant première création/déplacement/blocage : 2 requêtes concurrentes sur même créneau → une seule réussit ; réservation multi-heures → aucune allocation partielle ; déplacement concurrent → réservation initiale conservée si échec ; permissions et traçabilité vérifiées. Avant encaissement : idempotence, solde exact, aucune écriture dupliquée. Les preuves sont attendues, pas obtenues.

Restent : modèle de données et contrat d'accès minimal, détails Auth et autorisations, stratégie environnement/recette, coût et hébergement (AT-04), backlog/critères du premier incrément et GO delivery séparé. R2/R5, politique de trop-perçu et UX non finalisées sont conservées. Aucune activation externe, code, migration ou application réelle.

## Qualification SFIA et références

Cycle 06, profil Critical sur l'arbitrage structurant, phase documentaire de qualification uniquement. Blocs : options applicatives, persistance, Auth/droits, NFR, conséquences QA, coût et risques ; aucun contrat d'exécution ou prompt Cursor. Gate : Aibō a choisi T2 comme base de travail de l'exercice ; l'autorité compétente tranche les décisions techniques complémentaires et autorise séparément les actes d'exécution structurants. Stop si divergence HEAD, changement de règle source, extension de périmètre ou risque non qualifié. Verdict : **VALIDÉ (socle de travail uniquement) / architecture et delivery NON READY**. Revue : ADR complet, registre/index/journal et diff GitHub ; seul `projects/arena-5/` sur `docs/arena-5` autorisé. Main/méthode/autres projets protégés. Studio N/A.

Sources projet : [architecture V0.1](../README.md), [AF](../../03-architecture-fonctionnelle/README.md), [conception](../../02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md), [UX](../../04-ux-ui/README.md), [cadrage](../../01-cadrage/cadrage.md), [journal](../../decisions.md). Reprise HEAD `5aa7fea9f5688ef634e67519f0efcc8b871cfdd0`, méthode main `c3f8895804ab0df784f16fe27775430e6e675355`. Template canonique et routage cycle 06, Engineering Principles, Architecture Standards, Rules and Guardrails, standard ADR light candidat (non promu) consultés.

Sources techniques officielles consultées le 30/12/2026 : [Next.js — App Router](https://nextjs.org/docs/app), [Next.js — serveur applicatif](https://nextjs.org/docs/app/guides/backend-for-frontend), [Better Auth — e-mail/mot de passe](https://better-auth.com/docs/authentication/email-password), [Supabase — SSR et Auth](https://supabase.com/docs/guides/auth/server-side/creating-a-client), [Auth par mot de passe](https://supabase.com/docs/guides/auth/passwords), [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security), [sauvegarde/restauration](https://supabase.com/docs/guides/platform/backups), [tarifs](https://supabase.com/pricing). Sources de capacités, non preuves d'implémentation ni de prix contractuel.

V0.1 : premier jet comparatif préservé par le commit 1edb9d8fbd2f5a4d7c85cb076c1fdfdf861f27dc. V1.0 : première validation explicite du socle T2, portée et réserves indiquées ci-dessus. T1 non retenue pour Arena Five, sans jugement général.
