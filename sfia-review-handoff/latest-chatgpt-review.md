# Review Pack — C1 finalisation corrective

- Date : 30 novembre 2026, 11:31 Europe/Paris
- GO Morris : accordé pour la reprise corrective, l'intégration DEV et la publication sur la branche produit
- Cycle : 8 Delivery / Critical / INC
- Projet : projects/sfia-studio-next/
- Branche : sfia/next-ml5-integrated-delivery-20261123
- HEAD initial : 69f36cb4ae0b2acf5d66feb461d1a6c106342dab
- Tree initial : 4b777cb65251f6c0c29fc50688053f1da6f3eab8
- HEAD final : c21c54b9efee2844f0a97282f2d9bd151c7e6719
- Tree final : 8dcb2756e73445272f9f4d3217ea3e1199f9b3b5
- origin/main : 997897fd7cf914771e7d08e8030dc7123fab7d25
- Branche documentaire non modifiée : docs/next-openai-studio-convergence-20261126 @ 078510876986d1cbacc65f3656a909d5f6f5fbc7
- Handoff d'entrée : 6421154d65920ae6e85e3170d875d445d3a0d863 blob 19eed690ffe15fb6b431f5a07808cd2245b2220f
- Diff de revue : 69f36cb4..c21c54b9
- Aucune PR ouverte observée sur la branche produit avant le push
- CI : les workflows observés se déclenchent sur push ou pull request vers main. Ce push ne vise pas main. CI NOT RUN — BY MANDATE.

## Verdict

C1 — DEV READY FOR CRITICAL REVIEW WITH DOCUMENTED RESERVES

La capacité C1 est construite sur le candidat publié. Les tests bloquants de destination, d'autorité et de non-régression exécutés sont verts. Le runtime DEV sert ce build. La comparaison graphique exhaustive et seize erreurs TypeScript hors périmètre restent des réserves, pas des écarts d'autorité.

C2 NON AUTORISÉ. LOT 1 NOT ACCEPTED. LOT 2 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## Arbitrages Morris du 30 novembre

- La destination de restitution est le dépôt Git autorisé rattaché au projet.
- Studio n'impose pas la branche, le SHA de base, le dossier ni le chemin du Review Handoff.
- Cursor choisit ces modalités dans le dépôt autorisé, après l'autorisation du Pilote. Ce choix n'est pas exécuté dans C1.
- Une restriction déterminante propre à la mission reste opposable.
- Les trois restitutions ont un format v1 explicite, injecté par Studio.
- Le volet 5 est le propriétaire visuel. Les cartes séparées sont retirées.
- La comparaison graphique exhaustive Figma/runtime est reportée à la RECETTE intégrée.
- Publication DEV et handoff externe sont demandés dans ce cycle.

## Git et environnement

- Worktree : /Users/morris/Projects/sfia-wt-next-ml5-20261123
- Remote : https://github.com/mcleland147/sfia-workspace.git
- Push vérifié : c21c54b9efee2844f0a97282f2d9bd151c7e6719 sur sfia/next-ml5-integrated-delivery-20261123
- DEV : http://127.0.0.1:3100 processus 90462 build RCVlX5COxoDR7taIqA3Gf mode SCRIPTED
- RECETTE : 127.0.0.1:3200 processus 68594 inchangée, source 61976b98, build jPuqiNPLoh9eKUdBF_ttz
- PostgreSQL : 5433 DEV, 5434 RECETTE, schéma 031, aucune migration
- Version : 0.0.0-dev, NO RELEASE

## Traitement B01 à B08

| Écart | Statut | Preuve | Réserve / sortie |
|---|---|---|---|
| B01 Destination | Traité | resolveAuthorizedRestitutionDestination ; test nominal PostgreSQL | Le SHA de restitution n'est plus une condition de READY, par arbitrage |
| B02 Autorité | Traité | restitutionAuthorityGap ; détachement et révocation refusent le nouvel effet | Dépôt d'un autre projet couvert par l'absence de rattachement |
| B03 Incertitudes | Traité | determinantUnknown conservé ; gitEffect read, mutate ou none | Aucune |
| B04 Branche | Traité et simplifié | Aucune branche imposée ; main reste contradictoire si elle est déclarée | Le choix de branche appartient à Cursor en C2 |
| B05 Option A | Traité dans la limite C1 | Opérations autorisables sans exécution ; pas de mutation artificielle | Le raccord au point d'effet est C2 |
| B06 Applicabilité | Traité | READY, préparation, autorisation, dispatch ; contrat protégé et effet autorisé puis révoqué | Les routes HTTP délèguent à ces fonctions. Aucun second contrôle n'y est ajouté |
| B07 UX | Partiel par arbitrage | Volet 5, cartes retirées, build et serveur | Comparaison graphique exhaustive reportée en RECETTE. Pas de contournement de session |
| B08 Documentation | Traité pour la branche produit | Conception, architecture, as-built, registre, acceptation, delivery | Branche documentaire non poussée. Sections à synchroniser indiquées plus bas |

## Matrice C1-01 à C1-20

| Exigence | Statut | Fichiers | Preuve | Réserve / propriétaire / sortie |
|---|---|---|---|---|
| C1-01 Trois obligations canoniques | Traité | restitution-obligations.ts | test unitaire | Aucune |
| C1-02 Critères et preuves Nora conservés | Traité | applyCommonRestitution | test unitaire et PostgreSQL | Aucune |
| C1-03 Dépôt autorisé comme destination | Traité | resolveAuthorizedRestitutionDestination | trois missions READY | Aucune |
| C1-04 Branche, SHA et chemin non exigés | Traité | restitutionBlockedReasons | contrat READY avec ces champs nuls | Choix Cursor en C2 |
| C1-05 Restriction déterminante opposable | Traité | branche main, SHA abc123, chemin dangereux | tests unitaire et PostgreSQL | Aucune |
| C1-06 Besoin Git inconnu conservé | Traité | gitScopeFromNora | test unitaire GIT_UNKNOWN | Aucune |
| C1-07 Lecture distincte de la mutation | Traité | gitEffect | audit businessMutation false | Aucune |
| C1-08 Opérations autorisables non exécutées | Traité | publicationOps | aucun createBranch produit | Exécution en C2 |
| C1-09 Pas de second moteur Git | Traité | resource-service existant | revue du diff | Aucune |
| C1-10 Contrôle rejoué avant effet | Traité | server-ready, prepare, authorize, dispatch | test de révocation | Aucune |
| C1-11 Détachement et révocation | Traité | restitutionAuthorityGap | PostgreSQL | Aucune |
| C1-12 Historique non réécrit | Traité | empreinte sans clés nouvelles | test d'empreinte | Les lignes historiques restent en base |
| C1-13 LIVE refusé | Traité | cursorLiveDispatchBlocked | test adaptateur | Aucun appel SDK LIVE |
| C1-14 Format v1 | Traité | COMMON_RESTITUTION_OBLIGATIONS | formatVersion v1 persisté | Parsing et collecte en C4 |
| C1-15 Volet 5 propriétaire | Traité | ContractViewer | structure du composant | Pixels Figma non comparés |
| C1-16 Cartes séparées retirées | Traité | ContractViewer | section retirée du diff | Aucune |
| C1-17 Trois familles de mission | Traité | ml5-c1-restitution-destination.pg.test.ts | mutation, audit, externe | Aucune |
| C1-18 Empreinte | Traité | technicalContractFingerprint | changement de destination change l'empreinte | Empreinte de transmission = C2 |
| C1-19 Schéma inchangé | Traité | aucune migration | revue du diff | 031 |
| C1-20 Transmission hors cycle | Hors C1 | dette assumée | l'instruction seule resterait transmise | Exit C2. T-03 partiel |

## Réconciliation des 99 exigences

C1 ne déclare pas la conformité ML5. Une exigence non citée comme touchée conserve le statut du registre et reste hors de ce cycle.

| ID | Statut registre | Rapport à C1 | Réserve / sortie |
|---|---|---|---|
| A01 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| A02 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| A03 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| A04 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| A05 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| A06 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| A07 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| A08 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| A09 | PARTIEL | C1 conserve le blocage d'une restriction inconnue. Hors clôture. | Propriétaire du registre. Pas de clôture ML5. |
| A10 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| A11 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| A12 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| B01 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| B02 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| B03 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| B04 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| B05 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| B06 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| B07 | PARTIEL→C22 | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| B08 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| B09 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| C01 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| C02 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| C03 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| C04 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| C05 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| C06 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| C07 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| C08 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| D01 | PARTIEL | C1 : préparation Nora résout le dépôt autorisé. Investigation LIVE non prouvée. | Propriétaire du registre. Pas de clôture ML5. |
| D02 | PARTIEL | C1 : READY refuse dépôt absent, contradictoire, branche protégée, SHA invalide. | Propriétaire du registre. Pas de clôture ML5. |
| D03 | PARTIEL | C1 : format v1 entre dans l'empreinte des contrats neufs. Historique non réécrit. | Propriétaire du registre. Pas de clôture ML5. |
| D04 | PARTIEL | Quatre engagements conservés. | Propriétaire du registre. Pas de clôture ML5. |
| D05 | PARTIEL | Volet 5 porte les trois restitutions et le dépôt. Comparaison Figma reportée. | Propriétaire du registre. Pas de clôture ML5. |
| D06 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| D07 | PARTIEL | Empreinte inspectée. Transmission intégrale absente : T-03 partiel, exit C2. | Propriétaire du registre. Pas de clôture ML5. |
| D08 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| D09 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| D10 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| D11 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| D12 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| E01 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| E02 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| E03 | PARTIEL | Préparation d'effet refusée si le dépôt n'est plus autorisé. | Propriétaire du registre. Pas de clôture ML5. |
| E04 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| E05 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| E06 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| E07 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| E08 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| E09 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| E10 | PARTIEL→C19 | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| E11 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| E12 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| E13 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| E14 | PARTIEL | Restitution Git distincte de la mutation. Git non requis hors réalisation Cursor. | Propriétaire du registre. Pas de clôture ML5. |
| E15 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| F01 | PARTIEL | Lisibilité du dépôt vérifiée. Branche et SHA ne sont plus une précondition générale. | Propriétaire du registre. Pas de clôture ML5. |
| F02 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| F03 | PARTIEL | Opérations autorisables bornées. Elles ne sont pas exécutées dans C1. | Propriétaire du registre. Pas de clôture ML5. |
| F04 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| F05 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| F06 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| F07 | PARTIEL | Pull request, merge et force-push exclus du périmètre autorisable. | Propriétaire du registre. Pas de clôture ML5. |
| F08 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| F09 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| G01 | PARTIEL | Le contrat demande le handoff. Aucun dossier physique imposé. Collecte = C4. | Propriétaire du registre. Pas de clôture ML5. |
| G02 | PARTIEL | Le format v1 demande ces identités. Elles ne sont pas collectées ici. | Propriétaire du registre. Pas de clôture ML5. |
| G03 | PARTIEL | Le format v1 demande ces rubriques. Aucun rapport de réalisation n'est produit. | Propriétaire du registre. Pas de clôture ML5. |
| G04 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| G05 | EC | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| G06 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| G07 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| G08 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| G09 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| G10 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| G11 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| G12 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| G13 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| G14 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| G15 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| H01 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| H02 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| H03 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| H04 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| H05 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| H06 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| H07 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| H08 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| I01 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| I02 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| I03 | PARTIEL | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| I04 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| I05 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| I06 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| I07 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| I08 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| I09 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| I10 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |
| I11 | NV | Hors C1. Statut registre conservé. | Propriétaire du registre. Pas de clôture ML5. |

Exigences lues dans le registre : 99.

## Contrats de restitution v1

Les textes exacts sont COMMON_RESTITUTION_OBLIGATIONS dans restitution-obligations.ts, version v1. Ils demandent le rapport SDK structuré, le Review Handoff en dix-huit rubriques et le manifeste de collecte. Le SDK n'est pas déclaré capable de garantir ce schéma. Le retour original doit être conservé. La collecte est C4.

## Réserves

- Comparaison graphique exhaustive Figma/runtime : propriétaire Morris, sortie à la RECETTE intégrée. Frames restantes utiles : 12.02c 1553:1141, 12.05c 1553:1360, 12.14c 1553:1433, 12.16c 1558:2331. 12.04c et 12.04d sont retirées des contrôles. 12.06a est hors C1. Non conforme n'est pas déclaré : la comparaison n'a pas été faite.
- TypeScript : seize erreurs préexistantes, aucune dans les fichiers de ce diff, aucune introduite ou aggravée par C1. Le build Next et le runtime passent. Acceptation demandée à Morris. Fichiers : ml3-composer-dictation-integrated.pg.test.ts, ml5-documentary-autonomy.pg.test.ts, ml5-web-query-authority.pg.test.ts, ml3-composer-dictation-session.test.ts, ml5-activity-hierarchy.test.ts, ml5-http-attempt-finops-correlation.test.ts, ml5-pdf-extract.test.ts, ml5-provider-sdk-agents-tool-loop.integration.test.ts, ml5-provider-sdk-frontier.integration.test.ts. Sortie : un cycle qui possède ces modules, pas un durcissement transverse dans C1.
- Réserves lot 1 non levées : requalification cognitive positive, parcours navigateur Q1 vers Q2, campagne métier neuve, traçabilité du manifeste, unicité d'autorité.
- T-03 partiel jusqu'à C2.

## Synchronisation documentaire à faire sous mandat distinct

Ne pas pousser docs/next-openai-studio-convergence-20261126 dans ce cycle. Sections à aligner plus tard sur l'arbitrage du 30 novembre :

- suivi-realisation-gouvernee-et-resultats-ml5.md, passage qui exige encore branch, base, chemins et six frames pour C1, et qui propose le profil Standard.
- conception v0.10 §§5.13, 5.14, 5.15 et 5.16 : destination réduite au dépôt autorisé, choix technique de Cursor, format v1, volet 5, report de la comparaison graphique, frames 12.04c et 12.04d retirées.

## Tests exécutés

- ml5-restitution-obligations, readiness, technical-contract, nora-contract-bridge, cursor-git-option-a, realization-presentation : verts
- ml5-c1-restitution-destination.pg.test.ts : 3 verts, dont mutation, audit, mission externe, absence, détachement, branche protégée, autorisation puis révocation
- dispatch, autorité, continuité, C21, C22, C24, invariants et anti-duplicat : verts
- next build : réussi, identifiant RCVlX5COxoDR7taIqA3Gf
- git diff --check : propre avant commit
- TypeScript intégral : non vert, seize erreurs hors C1

## Fichier créé

Le contenu intégral suit.

```
/**
 * C1 corrective — nominal Nora production resolves the Git SHA at the provider boundary.
 * The contract body does not receive a prebuilt destination.
 */
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
import { getTechnicalContract } from "@/domains/execution/technical-contract";
import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
import {
  completeGitHubAuthorization,
  disconnectIntegration,
  startGitHubAuthorization,
} from "@/domains/integrations/authorization-service";
import { attachRepositoryToProject, detachProjectLink } from "@/domains/integrations/project-link-service";
import { listGitRefs, listProjectGitSources } from "@/domains/integrations/resource-service";
import { resetScriptedStore } from "@/domains/integrations/scripted-github-provider";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";

async function attachedProject() {
  resetScriptedStore();
  const seeded = await seedPilotProjectWithCognitiveFiliation("c1-destination");
  const sessionId = newId("sid");
  const started = await startGitHubAuthorization(seeded.pilotId, "/settings/integrations", sessionId);
  const status = await completeGitHubAuthorization({
    pilotId: seeded.pilotId,
    state: started.state,
    studioSessionId: sessionId,
  });
  const repo = status.repositories[0]!;
  await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repo.id);
  const listed = await listGitRefs({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    repositoryId: repo.id,
    refPrefix: repo.defaultBranch ?? "main",
  });
  const base = listed.refs.find((ref) => ref.name === (repo.defaultBranch ?? "main"));
  if (!base?.sha) throw new Error("scripted base SHA missing");
  await resolveGitHubProvider().createBranch(
    seeded.pilotId,
    repo.fullName,
    "qualif/restitution",
    base.sha,
  );
  return { seeded, repo, baseSha: base.sha.toLowerCase() };
}

async function produce(
  attached: Awaited<ReturnType<typeof attachedProject>>,
  git: {
    gitNeed: "required" | "not_required";
    gitEffect: "read" | "mutate" | "none";
    mission: string;
    proof: string;
  },
) {
  const { seeded, repo } = attached;
  const produced = await bridgeNoraTurnToContractPreparation({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    preparationId: seeded.preparationId,
    conversationId: newId("conv"),
    turnCommandId: newId("tcmd"),
    userText: git.mission,
    workId: seeded.cognitiveWorkId,
    workRevision: seeded.cognitiveRevision,
    qualification: {
      status: "READY",
      intents: [],
      goal: git.mission,
      desiredOutcome: "Un résultat vérifiable",
      replyDraft: "",
    } as never,
    observedSources: [{ kind: "GIT", ref: "acme/docs-projet@main", coverage: "CONSULTED" }],
    productionInstruction: `${git.mission}. Instruction technique assez longue pour le contrat.`,
    acceptanceCriteria: ["le critère Nora reste présent"],
    expectedProofs: [git.proof],
    mission: git.mission,
    willDo: git.mission,
    expectedResult: "Un résultat vérifiable",
    attemptPrepare: true,
    realizationOperation: "first",
    gitNeed: git.gitNeed,
    gitEffect: git.gitEffect,
    repositoryFullName: repo.fullName,
  });
  expect(produced.prepared?.contractId).toBeTruthy();
  const contract = await getTechnicalContract({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    contractId: produced.prepared!.contractId,
  });
  return { seeded, contract };
}

describe("C1 nominal restitution destination", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-c1-ws-"));
  });

  it("reaches READY for a mutation, an audit and an external mission from the provider SHA", async () => {
    for (const git of [
      { gitNeed: "required" as const, gitEffect: "mutate" as const, mission: "Modifier le module local", proof: "diff du module" },
      { gitNeed: "required" as const, gitEffect: "read" as const, mission: "Auditer le module sans le modifier", proof: "note de lecture" },
      { gitNeed: "not_required" as const, gitEffect: "none" as const, mission: "Concevoir hors du dépôt", proof: "référence native de l'outil" },
    ]) {
      const attached = await attachedProject();
      const { seeded, contract } = await produce(attached, git);
      expect(contract.body.acceptance.criteria).toContain("le critère Nora reste présent");
      expect(contract.body.acceptance.expectedProofs).toContain(git.proof);
      expect(contract.body.acceptance.commonObligations?.sdkReport).toMatch(/Rapport SDK/);
      expect(contract.body.acceptance.commonObligations?.reviewHandoff).toMatch(/Review Handoff/);
      expect(contract.body.acceptance.commonObligations?.gitProductions).toMatch(/Productions Git/);
      expect(contract.body.gitScope?.repositoryFullName).toBe(attached.repo.fullName);
      expect(contract.body.gitScope?.workBranch).toBeNull();
      expect(contract.body.gitScope?.baseSha).toBeNull();
      expect(contract.body.gitScope?.restitutionFolderRule).toBeNull();
      expect(contract.body.gitScope?.publicationOps).toEqual(["create_branch", "commit", "push"]);
      expect(contract.body.gitScope?.businessMutation).toBe(git.gitEffect === "mutate");
      expect(contract.body.acceptance.commonObligations?.formatVersion).toBe("v1");
      const ready = await qualifyTechnicalContractReadyServerSide({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: contract.id,
        preparationId: seeded.preparationId,
      });
      expect(ready.status).toBe("READY");
    }
  });

  it("stays DRAFT without an attached repository and refuses a detached one", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("c1-absent");
    const missing = await bridgeNoraTurnToContractPreparation({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Préparer sans dépôt",
      workId: seeded.cognitiveWorkId,
      workRevision: seeded.cognitiveRevision,
      qualification: {
        status: "READY",
        intents: [],
        goal: "Préparer sans dépôt",
        desiredOutcome: "Un constat",
        replyDraft: "",
      } as never,
      observedSources: [{ kind: "GIT", ref: "acme/docs-projet@main", coverage: "CONSULTED" }],
      productionInstruction: "Préparer sans dépôt. Instruction technique assez longue pour le contrat.",
      acceptanceCriteria: ["le critère Nora reste présent"],
      mission: "Préparer sans dépôt",
      willDo: "Préparer sans dépôt",
      expectedResult: "Un constat",
      attemptPrepare: true,
      realizationOperation: "first",
      gitNeed: "not_required",
      gitEffect: "none",
    });
    const draft = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: missing.prepared!.contractId,
    });
    expect(draft.status).toBe("DRAFT");
    expect(draft.body.gitScope?.baseSha).toBeNull();
    await expect(
      qualifyTechnicalContractReadyServerSide({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        contractId: draft.id,
        preparationId: seeded.preparationId,
      }),
    ).rejects.toThrow(/GIT_DESTINATION_ABSENT/);

    const attached = await attachedProject();
    const { seeded: readySeed, contract } = await produce(attached, {
      gitNeed: "required",
      gitEffect: "read",
      mission: "Auditer puis détacher",
      proof: "note de lecture",
    });
    await qualifyTechnicalContractReadyServerSide({
      pilotId: readySeed.pilotId,
      projectId: readySeed.projectId,
      contractId: contract.id,
      preparationId: readySeed.preparationId,
    });
    const sources = await listProjectGitSources(readySeed.pilotId, readySeed.projectId);
    await detachProjectLink(readySeed.pilotId, readySeed.projectId, sources[0]!.linkId);
    await expect(
      prepareCursorExecution({
        pilotId: readySeed.pilotId,
        projectId: readySeed.projectId,
        contractId: contract.id,
        correlationKey: newId("corr"),
        workspaceKey: "default",
      }),
    ).rejects.toThrow(/GIT_NOT_AUTHORIZED/);
  });

  it("refuses a protected branch, a revoked integration, and a new effect after authorization", async () => {
    const attached = await attachedProject();
    const blocked = await bridgeNoraTurnToContractPreparation({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      preparationId: attached.seeded.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Modifier sur main",
      workId: attached.seeded.cognitiveWorkId,
      workRevision: attached.seeded.cognitiveRevision,
      qualification: {
        status: "READY",
        intents: [],
        goal: "Modifier sur main",
        desiredOutcome: "Un résultat vérifiable",
        replyDraft: "",
      } as never,
      observedSources: [{ kind: "GIT", ref: "acme/docs-projet@main", coverage: "CONSULTED" }],
      productionInstruction: "Modifier sur main. Instruction technique assez longue pour le contrat.",
      acceptanceCriteria: ["le critère Nora reste présent"],
      mission: "Modifier sur main",
      willDo: "Modifier sur main",
      expectedResult: "Un résultat vérifiable",
      attemptPrepare: true,
      realizationOperation: "first",
      gitNeed: "required",
      gitEffect: "mutate",
      workBranch: "main",
      repositoryFullName: attached.repo.fullName,
    });
    const protectedContract = await getTechnicalContract({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      contractId: blocked.prepared!.contractId,
    });
    await expect(
      qualifyTechnicalContractReadyServerSide({
        pilotId: attached.seeded.pilotId,
        projectId: attached.seeded.projectId,
        contractId: protectedContract.id,
        preparationId: attached.seeded.preparationId,
      }),
    ).rejects.toThrow(/GIT_DESTINATION_CONTRADICTORY/);

    const revokedAttachment = await attachedProject();
    const { seeded, contract } = await produce(revokedAttachment, {
      gitNeed: "required",
      gitEffect: "read",
      mission: "Auditer puis révoquer",
      proof: "note de lecture",
    });
    await qualifyTechnicalContractReadyServerSide({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.id,
      preparationId: seeded.preparationId,
    });
    const ready = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.id,
    });
    const prepared = await prepareCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: contract.id,
      correlationKey: newId("corr"),
      workspaceKey: "default",
    });
    await authorizeCursorExecution({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      attemptId: prepared.attemptId,
      statement: "Oui, cette version",
      inspectedFingerprint: ready.fingerprint,
      confirmed: true,
      inspectedQualificationRef: prepared.plan.qualificationRef ?? null,
    });
    await disconnectIntegration(seeded.pilotId);
    await expect(
      dispatchCursorExecution({
        pilotId: seeded.pilotId,
        projectId: seeded.projectId,
        attemptId: prepared.attemptId,
      }),
    ).rejects.toThrow(/GIT_NOT_AUTHORIZED/);
  });
});
```

## Diff 69f36cb4..c21c54b9

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 7345f3ca..7af91fb4 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1632,3 +1632,7 @@ Morris conserve la composition runtime de Travail. Les frames 12.02, 12.03, 12.1
 La projection d'un tour n'ajoute une référence de contrat que si la ligne persistée a ce tour comme `sourceTurnCommandId`, pour le même projet et le même Pilote. Un retour UNCHANGED ne crée pas de lien de production sur le tour courant. Le JSON historique n'est pas réécrit.

 Le tour Nora LIVE unique du 30 novembre, fixture `proj_5df7937b-744f-4a7c-90d1-364e7ce0c140`, a conclu « examen insuffisant ». Le contrat, sa version et son empreinte sont restés inchangés. Aucune qualification Q2 n'a été établie. Aucun second tour n'a été lancé. Le produit n'est pas publié.
+
+## 18.14.11. Correction C1 — destination résolue, transmission non construite
+
+`resolveAuthorizedRestitutionDestination` est le seul propriétaire de la destination pour la préparation Nora et la création manuelle. Il confirme le dépôt autorisé et sa lisibilité. Il n'inscrit ni branche, ni SHA, ni chemin, sauf restriction déterminante déclarée. `restitutionAuthorityGap` est rejoué à READY, à la préparation, à l'autorisation et au dispatch. L'absence de `repositoryId` sur un contrat historique ne réécrit pas la ligne. Le format de restitution v1 est écrit dans `acceptance.commonObligations`. La transmission intégrale et son empreinte restent hors de ce cycle. La comparaison graphique exhaustive est une réserve de RECETTE, pas une preuve de conformité.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 49e2a984..09b0e67d 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -785,3 +785,9 @@ La préparation fonctionnelle est suffisamment cadrée pour une revue de clôtur
 - **Transposition UX** : source Figma validée ≠ implémentation. Extraction L0/L1/L2, composants, assets, états, scroll, navigation et capture-source hashée avant le code concerné ; comparaison BROWSER/runtime et preuves après construction sous gate distinct.

 **Verdict de conception : ALIGNEMENT DOCUMENTÉ — NOT IMPLEMENTED / NOT BEHAVIOR PROVEN / GATE C OPEN.**
+
+## 19.9. Complément C1 — restitution Git distincte de la mutation métier
+
+**Constat de construction du 30 novembre 2026, sur la branche produit.** Il n'ouvre pas la branche documentaire et ne remplace pas la conception v0.10.
+
+Une réalisation Cursor emporte trois obligations de restitution au format v1 : le rapport SDK, le Review Handoff Markdown et les productions Git avec leur manifeste. La destination est le dépôt autorisé rattaché au projet. Studio n'impose ni branche, ni SHA, ni chemin. Cursor les choisit dans ce dépôt, sans élargir la mission. Une restriction déterminante propre à la mission reste opposable. La restitution ne transforme pas une lecture ou une mission externe en modification du dépôt. Un besoin Git encore indéterminé bloque le contrat prêt. Le volet 5 porte ces exigences. Les exemples des frames restent fictifs. La transmission intégrale vers le SDK n'est pas établie par ce complément. La comparaison graphique exhaustive est reportée à la RECETTE intégrée.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index 0ab7aab5..db56a055 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -169,3 +169,7 @@ Pour chaque exigence : **source R1/R2/ML5 → test Q/PF/ T-xx → composant/flux
 Verdicts applicables : `ML5 PARTIAL — GOVERNED GAPS`, `ML5 INTEGRATED — QUALIFICATION IN PROGRESS`, `ML5 QUALIFIED FOR MORRIS REVIEW — WITH RESERVES`, `ML5 ACCEPTED BY MORRIS — SCOPE AND RESERVES EXPLICIT`.

 **État de création :** `CONFORMITY REVIEW DOCUMENTED / ACCEPTANCE CONTRACT CANDIDATE / NOT MERGED / NOT BEHAVIOR PROVEN / NOT ADOPTED`. Ce document ne donne aucun GO de push projet, PR/merge, recette, LIVE/REAL mutatif ou promotion.
+
+## 7. Fait C1 du 30 novembre 2026
+
+La restitution Git d'une réalisation Cursor vise le dépôt autorisé du projet. Elle n'impose pas la branche, le SHA ni le chemin. Elle ne rend pas Git obligatoire pour créer un projet ou pour le travail cognitif de Nora. Le format v1 des trois restitutions est une exigence du contrat, pas une collecte. T-03 reste partiel jusqu'à C2. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 60b1a41f..d1407e67 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -5991,3 +5991,15 @@ Cette synchronisation ne modifie ni code ni RECETTE/STABLE, ne clôt pas les ré
 - **Réserve** : le SHA de base n'est pas observé dans ce cycle. Un contrat Nora dont le dépôt est rattaché reste DRAFT tant que ce SHA n'est pas établi. Les six frames Figma C1 ne sont pas encore comparées au runtime.
 - **Statut** : SHA consigné dans le Review Pack · C2 NON AUTORISÉ · LOT 1 NOT ACCEPTED — NOT ADOPTED

+## DELIV-2026-11-30-ML5-C1-RESTITUTION-DESTINATION
+
+- **Date** : 2026-11-30
+- **Cycle** : 08 Delivery / Critical · lot 2 · C1 finalisation corrective
+- **Base** : `69f36cb4ae0b2acf5d66feb461d1a6c106342dab`
+- **Nature** : la destination de restitution est le dépôt autorisé rattaché au projet. Branche, SHA et chemin ne sont plus exigés pour READY. Les trois restitutions portent le format v1 et s'inspectent dans le volet 5. Une restriction déterminante reste opposable. Un nouvel effet est refusé si le dépôt n'est plus autorisé. Le dispatch LIVE reste refusé.
+- **Schéma** : 031 inchangé · aucune migration
+- **Build DEV** : `RCVlX5COxoDR7taIqA3Gf` · 127.0.0.1:3100 · SCRIPTED
+- **Versioning** : 0.0.0-dev · NO RELEASE · STABLE NOT AVAILABLE
+- **Réserve** : comparaison graphique exhaustive Figma/runtime reportée à la RECETTE intégrée, propriétaire Morris, sortie lors de cette recette. La transmission intégrale reste C2.
+- **Statut** : correction locale · C2 NON AUTORISÉ · LOT 1 NOT ACCEPTED — NOT ADOPTED
+
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 47eb0e09..758a9c99 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -179,5 +179,13 @@ Conformité globale : **0 VÉRIFIÉ** — preuves BROWSER/F2/LIVE/REAL absentes.

 Les trois obligations communes sont écrites par Studio dans `acceptance.commonObligations`. La destination de restitution est portée par `gitScope`. Aucune table nouvelle. Un contrat historique sans ces champs conserve son empreinte. Un tel contrat, même encore marqué READY, ne peut plus préparer d'effet. Le dispatch Cursor LIVE est refusé avant l'appel fournisseur. L'instruction seule reste ce qui serait transmis : cette transmission intégrale est C2, non construit ici.

-Limite : le SHA de base n'est pas lu sur le dépôt distant. Tant qu'il manque, la qualification reste DRAFT avec la cause `GIT_DESTINATION_ABSENT`. Le dépôt, la branche de restitution `sfia/restitution` et la règle de dossier sont néanmoins inscrits lorsqu'un seul dépôt rattaché est résolu.
+Limite du premier passage : le SHA de base n'était pas lu sur le dépôt. Cette limite est corrigée dans le même cycle.
+
+## C1 — correction de destination (2026-11-30)
+
+`resolveAuthorizedRestitutionDestination` est le propriétaire unique, appelé par la préparation Nora et par la création manuelle. La destination exigée pour READY est le dépôt autorisé rattaché au projet : intégration connectée, dépôt actif, rattachement présent, lecture possible. Aucune branche, aucun SHA et aucun chemin de restitution ne sont imposés. Cursor les choisit dans ce dépôt après l'autorisation du Pilote. Une branche protégée, un SHA invalide ou un chemin dangereux déclarés comme restriction de la mission restent opposables.
+
+Le besoin Git inconnu reste inconnu. `required` ne signifie plus que le dépôt métier est modifié. Les opérations `create_branch`, `commit` et `push` sont autorisables et ne sont pas exécutées d'office. Le contrôle est rejoué à READY, à la préparation, à l'autorisation et au dispatch. Un dépôt détaché ou une intégration révoquée refuse le nouvel effet. Les effets déjà terminés ne sont pas annulés.
+
+Les trois obligations portent le format v1 : rapport SDK, Review Handoff Markdown et productions Git avec manifeste. Elles sont inspectables dans le volet 5. Les cartes séparées ont été retirées. La comparaison graphique exhaustive Figma/runtime est reportée à la RECETTE intégrée, sur décision de Morris. La transmission intégrale vers le SDK reste C2.

diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 2ef784d8..5b756a40 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -168,7 +168,7 @@ Les colonnes `État`/`Preuve et revue` sont **éditables à chaque revue signifi
 | ☐ | `E11` | Retrouver durablement interventions, contrats, versions, événements et tentatives, y compris hors cycle. | PARTIEL | Tables durables ; UI historique 12.04 non câblée |
 | ☐ | `E12` | Vérifier seulement les MCP indispensables à la mission : chargement, authentification, invocabilité et permissions réelles. | NV | mcpRequired listé dans plan ; vérification LIVE non faite |
 | ☐ | `E13` | Ne pas construire un gestionnaire MCP/approbations dans Studio, ni désactiver globalement les protections pour rendre un test vert. | PARTIEL | Aucun admin MCP ajouté |
-| ☐ | `E14` | Ne pas forcer Git/MCP sur une mission qui n'en a pas besoin ; production et DEV utilisent le même sens du contrat avec environnements distincts. | PARTIEL | gitScope/mcp optionnels sur plan |
+| ☐ | `E14` | Ne pas forcer Git/MCP sur une mission qui n'en a pas besoin ; production et DEV utilisent le même sens du contrat avec environnements distincts. | PARTIEL | C1 : la restitution Git est obligatoire pour une réalisation Cursor, y compris sans mutation du dépôt métier. La mutation métier et MCP restent non forcés. Git n'est pas un prérequis de toute activité Studio. |
 | ☐ | `E15` | Isoler concurrents, projets, workspaces, identités SDK, secrets et rapports ; aucun croisement de tentative. | PARTIEL | P0-02 + refus racines dans arbres produit ; client cwd refusé ; LIVE isolation OS NOT PROVEN |

 ### F. Git de travail et continuité des réalisations
@@ -303,7 +303,7 @@ Les colonnes `État`/`Preuve et revue` sont **éditables à chaque revue signifi
 | `E11` | PARTIAL | D7/UX | attempts list execution | Historique Figma 12.04/05 non équivalent |
 | `E12` | PARTIAL | D7 | mcp-capability-check + prepare gate | Cycle 7 — check conditionnel ; inventaire déclaratif ; MCP REAL gated |
 | `E13` | IMPLEMENTED | D7 | pas d'admin MCP Studio | Exigence négative respectée |
-| `E14` | PARTIAL | D7 | gitScope/mcp optionnels | — |
+| `E14` | PARTIAL | D7 | restitution Git distincte de la mutation métier | C1 — `resolveAuthorizedRestitutionDestination` |
 | `E15` | PARTIAL | D7 | workspace-resolver root | Isolation OS/Pilotes non prouvée |
 | `F01` | PARTIAL | D7/D9 | observeWorkspaceGitFacts + preflight | CP-01 C7 — observations indépendantes ; GitHub REAL NON |
 | `F02` | PARTIAL | D7/D9 | cursor-git-option-a harness | Workspace isolé test ; OS multi-Pilote ouvert |
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
index 3d9e401c..1afb0f42 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/route.ts
@@ -5,8 +5,10 @@ import {
   listTechnicalContracts,
 } from "@/domains/execution/technical-contract";
 import { prepareTechnicalContractFromNora } from "@/domains/execution/nora-contract-prepare";
-import { applyCommonRestitution } from "@/domains/execution/restitution-obligations";
-import { listProjectGitLinks } from "@/domains/integrations/project-link-service";
+import {
+  applyCommonRestitution,
+  resolveAuthorizedRestitutionDestination,
+} from "@/domains/execution/restitution-obligations";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import { requireStudioSession } from "@/domains/identity/session";
 import { studioErrorResponse } from "@/lib/http-errors";
@@ -78,24 +80,12 @@ export async function POST(req: Request, ctx: { params: Promise<{ projectId: str

     // Manual/API create: always DRAFT. READY only via server-side /ready route (CF-02).
     // Obligations are rewritten canonically. A client text cannot add or remove them.
-    const links = await listProjectGitLinks(session.pilotId, projectId);
-    const proposed = body.body.gitScope?.repositoryFullName?.trim() || null;
-    const usable = links.filter((link) => link.fullName.trim() && link.defaultBranch?.trim());
-    const matched = proposed ? usable.filter((link) => link.fullName === proposed) : usable;
-    const normalized = applyCommonRestitution(
-      body.body,
-      matched.length === 1
-        ? {
-            repositoryFullName: matched[0].fullName,
-            baseRef: matched[0].defaultBranch!.trim(),
-            baseSha: null,
-            workBranch: "sfia/restitution",
-            businessMutation: body.body.gitScope?.required === true,
-            contradictory: false,
-          }
-        : null,
-      body.contractKey,
-    );
+    const destination = await resolveAuthorizedRestitutionDestination({
+      pilotId: session.pilotId,
+      projectId,
+      body: body.body,
+    });
+    const normalized = applyCommonRestitution(body.body, destination, body.contractKey);
     const result = await createTechnicalContract({
       pilotId: session.pilotId,
       projectId,
diff --git a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
index 51d00708..2fc02315 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ContractViewer.tsx
@@ -298,24 +298,28 @@ export function ContractViewer(props: {
                         testId="contract-proofs"
                       />
                       <Lines
-                        title="Obligations de restitution"
-                        items={
-                          c.acceptance?.commonObligations
-                            ? [
-                                c.acceptance.commonObligations.sdkReport,
-                                c.acceptance.commonObligations.reviewHandoff,
-                                c.acceptance.commonObligations.gitProductions,
-                              ]
-                            : []
-                        }
-                        empty="Les obligations de restitution ne sont pas au contrat. Reprenez-le avec Nora."
+                        title="Rapport SDK"
+                        items={c.acceptance?.commonObligations ? [c.acceptance.commonObligations.sdkReport] : []}
+                        empty="Le rapport SDK n'est pas au contrat."
+                        testId="contract-restitution-sdk"
+                      />
+                      <Lines
+                        title="Review Handoff"
+                        items={c.acceptance?.commonObligations ? [c.acceptance.commonObligations.reviewHandoff] : []}
+                        empty="Le Review Handoff n'est pas au contrat."
+                        testId="contract-restitution-handoff"
+                      />
+                      <Lines
+                        title="Productions Git"
+                        items={c.acceptance?.commonObligations ? [c.acceptance.commonObligations.gitProductions] : []}
+                        empty="Les productions Git ne sont pas au contrat."
                         testId="contract-restitution"
                       />
                       <p data-testid="contract-git">{gitScopeLabel(c.gitScope)}</p>
                       <p data-testid="contract-git-ops">
                         {c.gitScope?.publicationOps?.length
-                          ? `Opérations prévues : ${c.gitScope.publicationOps.join(", ")}. Pull request, merge et force-push sont exclus.`
-                          : "Aucune opération de publication n'est encore établie."}
+                          ? `Opérations autorisables : ${c.gitScope.publicationOps.join(", ")}. Elles ne sont pas exécutées d'office. Pull request, merge et force-push sont exclus.`
+                          : "Aucune opération de publication n'est encore autorisable."}
                       </p>
                     </>
                   ) : null}
diff --git a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
index fa2051f2..8177d38e 100644
--- a/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/realization-presentation.ts
@@ -30,6 +30,11 @@ const BLOCKED_REASON: Record<string, string> = {
   COMMON_OBLIGATIONS_ABSENT: "Les obligations de restitution ne sont pas au contrat. Reprenez-le avec Nora.",
   GIT_DESTINATION_ABSENT: "La destination Git de restitution n'est pas établie.",
   GIT_DESTINATION_CONTRADICTORY: "La destination Git est contradictoire.",
+  GIT_EFFECT_UNKNOWN: "Le besoin Git est établi, mais la mission ne dit pas s'il s'agit d'une lecture ou d'une modification.",
+  GIT_NOT_AUTHORIZED: "Le dépôt n'est plus rattaché, actif ou lisible pour ce projet.",
+  GIT_BASE_SHA_INVALID: "La référence de base n'a pas de SHA qualifié.",
+  GIT_BASE_UNRESOLVED: "La référence de base ne se résout plus.",
+  GIT_FOLDER_RULE_INVALID: "La règle de dossier de restitution n'est pas sûre.",
 };

 const INTERVENTION_STATUS: Record<string, string> = {
@@ -106,20 +111,14 @@ export function gitScopeLabel(scope: {
   restitutionFolderRule?: string | null;
   businessMutation?: boolean;
 } | null | undefined): string {
-  if (!scope) return "Le besoin d'un dépôt n'a pas été indiqué.";
-  if (scope.determinantUnknown) return "Le besoin d'un dépôt n'est pas encore établi.";
-  if ("restitutionFolderRule" in scope && scope.restitutionFolderRule) {
-    const name = scope.repositoryFullName?.trim();
-    const mutation = "businessMutation" in scope && scope.businessMutation;
-    return name
-      ? `Restitution Git : ${name}. ${mutation ? "La mission modifie aussi le dépôt." : "La mission ne modifie pas le dépôt métier."} Dossier : ${scope.restitutionFolderRule}.`
-      : "La restitution Git est exigée. Le dépôt de destination n'est pas encore établi.";
-  }
-  if (!scope.required) return "Aucun dépôt n'est requis pour cette réalisation.";
+  if (!scope) return "La destination Git n'est pas au contrat.";
+  if (scope.determinantUnknown) return "Le besoin Git de la mission n'est pas encore établi.";
   const name = scope.repositoryFullName?.trim();
-  return name
-    ? `Un dépôt est nécessaire : ${name}.`
-    : "Un dépôt est nécessaire. Son identité n'est pas encore précisée.";
+  if (!name) return "Le dépôt autorisé rattaché au projet n'est pas établi.";
+  const mutation = "businessMutation" in scope && scope.businessMutation;
+  return mutation
+    ? `Dépôt autorisé : ${name}. La mission modifie ce dépôt. Cursor choisit la branche et les chemins dans ce dépôt.`
+    : `Dépôt autorisé : ${name}. La mission ne modifie pas ce dépôt. La restitution est publiée dans ce dépôt.`;
 }

 /** Maps a known technical message to a sentence the Pilot can act on. */
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index 99616b3f..42e2e335 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -45,6 +45,11 @@ export const CursorContractProductionArgsSchema = z.object({
    */
   applicability: z.enum(["unchanged_applicable", "changed", "insufficient"]).optional(),
   gitNeed: z.enum(["required", "not_required", "unknown"]).optional(),
+  /** Structured effect. Studio does not infer it from the mission wording. */
+  gitEffect: z.enum(["read", "mutate", "none"]).optional(),
+  repositoryFullName: z.string().min(3).max(200).optional(),
+  baseRef: z.string().min(1).max(200).optional(),
+  workBranch: z.string().min(1).max(200).optional(),
   realizationOperation: RealizationOperationSchema.optional(),
   /** References Studio must verify. They are not creation authority. */
   contractKey: z.string().min(3).max(120).optional(),
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 7a79ad01..b4955ddd 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -93,6 +93,36 @@ export function detectsCorrectiveDraftIntent(text: string): boolean {
   return false;
 }

+function gitScopeFromNora(input: {
+  gitNeed: "required" | "not_required" | "unknown";
+  gitEffect: "read" | "mutate" | "none" | null;
+  repositoryFullName: string | null;
+  baseRef: string | null;
+  workBranch: string | null;
+}): TechnicalContractBody["gitScope"] {
+  const stated = {
+    ...(input.repositoryFullName ? { repositoryFullName: input.repositoryFullName } : {}),
+    ...(input.baseRef ? { baseRef: input.baseRef } : {}),
+    ...(input.workBranch ? { workBranch: input.workBranch } : {}),
+  };
+  if (input.gitNeed === "unknown") {
+    return { required: false, determinantUnknown: true, ...stated };
+  }
+  if (input.gitNeed === "not_required") {
+    return { required: false, determinantUnknown: false, gitEffect: "none", businessMutation: false, ...stated };
+  }
+  if (input.gitEffect === "read" || input.gitEffect === "mutate") {
+    return {
+      required: true,
+      determinantUnknown: false,
+      gitEffect: input.gitEffect,
+      businessMutation: input.gitEffect === "mutate",
+      ...stated,
+    };
+  }
+  return { required: true, determinantUnknown: false, ...stated };
+}
+
 export function draftBodyFromInvestigation(
   inv: InvestigationState,
   opts?: {
@@ -115,6 +145,10 @@ export function draftBodyFromInvestigation(
     stopConditions?: string[] | null;
     reversibilityLimits?: string[] | null;
     gitNeed?: "required" | "not_required" | "unknown" | null;
+    gitEffect?: "read" | "mutate" | "none" | null;
+    repositoryFullName?: string | null;
+    baseRef?: string | null;
+    workBranch?: string | null;
   },
 ): TechnicalContractBody {
   const title =
@@ -230,14 +264,13 @@ export function draftBodyFromInvestigation(
       "Pas de rollback automatique des effets Cursor",
       ...missionReversibility,
     ],
-    gitScope:
-      gitNeed === "required"
-        ? { required: true }
-        : gitNeed === "not_required"
-          ? { required: false }
-          : gitNeed === "unknown"
-            ? { required: false, determinantUnknown: true }
-            : null,
+    gitScope: gitScopeFromNora({
+      gitNeed,
+      gitEffect: opts?.gitEffect ?? null,
+      repositoryFullName: opts?.repositoryFullName ?? null,
+      baseRef: opts?.baseRef ?? null,
+      workBranch: opts?.workBranch ?? null,
+    }),
   };
 }

@@ -293,6 +326,10 @@ export type NoraContractBridgeInput = {
   /** Existing version Nora asks to confirm. Studio verifies it; it creates nothing. */
   contractId?: string | null;
   gitNeed?: "required" | "not_required" | "unknown" | null;
+  gitEffect?: "read" | "mutate" | "none" | null;
+  repositoryFullName?: string | null;
+  baseRef?: string | null;
+  workBranch?: string | null;
   interventionId?: string | null;
 };

@@ -541,6 +578,10 @@ export async function bridgeNoraTurnToContractPreparation(
     stopConditions: input.stopConditions,
     reversibilityLimits: input.reversibilityLimits,
     gitNeed: input.gitNeed,
+    gitEffect: input.gitEffect,
+    repositoryFullName: input.repositoryFullName,
+    baseRef: input.baseRef,
+    workBranch: input.workBranch,
   });
   const { resolvePreparationContractKey } = await import(
     "@/domains/execution/realization-continuity"
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index e233f034..0483d8c6 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1963,6 +1963,10 @@ export async function postUserMessageAndNora(
               applicability: production?.applicability ?? null,
               contractId: production?.contractId ?? parameters?.contractId ?? null,
               gitNeed: production?.gitNeed ?? null,
+              gitEffect: production?.gitEffect ?? null,
+              repositoryFullName: production?.repositoryFullName ?? null,
+              baseRef: production?.baseRef ?? null,
+              workBranch: production?.workBranch ?? null,
             });
             preparedContract = bridge.prepared;
             if (!preparedContract) {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 1d89398c..c2e3aa50 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -118,15 +118,21 @@ export async function prepareCursorExecution(input: {
       { exposeMessage: true },
     );
   }
-  const { restitutionBlockedReasons } = await import("./restitution-obligations");
-  const restitutionGaps = restitutionBlockedReasons({
+  const { restitutionBlockedReasons, restitutionAuthorityGap } = await import("./restitution-obligations");
+  const restitutionBody = {
     acceptance: JSON.parse(contract.acceptanceJson || "{}"),
     gitScope: contract.gitScopeJson ? JSON.parse(contract.gitScopeJson) : null,
-  } as import("./types").TechnicalContractBody);
-  if (restitutionGaps.length > 0) {
+  } as import("./types").TechnicalContractBody;
+  const restitutionGaps = restitutionBlockedReasons(restitutionBody);
+  const authorityGap = await restitutionAuthorityGap({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    body: restitutionBody,
+  });
+  if (restitutionGaps.length > 0 || authorityGap) {
     throw new StudioError(
       "REQUIRES_REQUALIFICATION",
-      `Ce contrat ne peut plus produire d'effet : ${restitutionGaps.join(", ")}. Reprenez-le avec Nora.`,
+      `Ce contrat ne peut plus produire d'effet : ${[...restitutionGaps, authorityGap].filter(Boolean).join(", ")}. Reprenez-le avec Nora.`,
       { exposeMessage: true },
     );
   }
@@ -161,7 +167,7 @@ export async function prepareCursorExecution(input: {
     ? (JSON.parse(contract.gitScopeJson) as CursorExecutionPlan["gitScope"])
     : null;
   // DÉC-ML5-GIT Option A — CP-01 independent Git observations (never contract SHA echo).
-  if (gitScope?.required) {
+  if (gitScope?.businessMutation && gitScope.workBranch) {
     const {
       buildCursorGitMandateFromScope,
       observeWorkspaceGitFacts,
@@ -601,6 +607,26 @@ export async function authorizeCursorExecution(input: {
     if (contract.fingerprint !== row.fingerprint) {
       throw new StudioError("REQUIRES_REQUALIFICATION", "Contrat divergé depuis prepare");
     }
+    const { restitutionBlockedReasons, restitutionAuthorityGap } = await import("./restitution-obligations");
+    const restitutionBody = {
+      acceptance: JSON.parse(contract.acceptanceJson || "{}"),
+      gitScope: contract.gitScopeJson ? JSON.parse(contract.gitScopeJson) : null,
+    } as import("./types").TechnicalContractBody;
+    const restitutionGaps = [
+      ...restitutionBlockedReasons(restitutionBody),
+      await restitutionAuthorityGap({
+        pilotId: input.pilotId,
+        projectId: input.projectId,
+        body: restitutionBody,
+      }),
+    ].filter(Boolean);
+    if (restitutionGaps.length > 0) {
+      throw new StudioError(
+        "REQUIRES_REQUALIFICATION",
+        `Autorisation refusée : ${restitutionGaps.join(", ")}. Reprenez le contrat avec Nora.`,
+        { exposeMessage: true },
+      );
+    }
     await assertInterventionAllowsNewEffect(tx, {
       interventionId: contract.interventionId,
       projectId: input.projectId,
@@ -862,6 +888,26 @@ export async function dispatchCursorExecution(input: {
       .limit(1)
   )[0];
   if (!contract) throw new StudioError("NOT_FOUND", "Contrat disparu");
+  const { restitutionBlockedReasons, restitutionAuthorityGap } = await import("./restitution-obligations");
+  const dispatchBody = {
+    acceptance: JSON.parse(contract.acceptanceJson || "{}"),
+    gitScope: contract.gitScopeJson ? JSON.parse(contract.gitScopeJson) : null,
+  } as import("./types").TechnicalContractBody;
+  const dispatchGaps = [
+    ...restitutionBlockedReasons(dispatchBody),
+    await restitutionAuthorityGap({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      body: dispatchBody,
+    }),
+  ].filter(Boolean);
+  if (dispatchGaps.length > 0) {
+    throw new StudioError(
+      "REQUIRES_REQUALIFICATION",
+      `Dispatch refusé : ${dispatchGaps.join(", ")}. Aucun appel fournisseur.`,
+      { exposeMessage: true },
+    );
+  }
   if (contract.fingerprint !== row.fingerprint || contract.status !== "READY") {
     throw new StudioError(
       "REQUIRES_REQUALIFICATION",
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts
index 58363526..daa1897e 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts
@@ -112,25 +112,33 @@ export function buildCursorGitMandateFromScope(
     baseRef?: string | null;
     workBranch?: string | null;
     baseSha?: string | null;
+    restitutionFolderRule?: string | null;
+    publicationOps?: Array<"create_branch" | "commit" | "push">;
+    businessMutation?: boolean;
   } | null | undefined,
   opts?: { allowPullRequest?: boolean; allowMerge?: boolean },
 ): CursorGitMandate | null {
-  if (!gitScope?.required) return null;
-  const repositoryFullName = (gitScope.repositoryFullName ?? "").trim();
-  const baseRef = (gitScope.baseRef ?? "").trim();
-  const workBranch = (gitScope.workBranch ?? "").trim();
+  const repositoryFullName = (gitScope?.repositoryFullName ?? "").trim();
+  const baseRef = (gitScope?.baseRef ?? "").trim();
+  const workBranch = (gitScope?.workBranch ?? "").trim();
+  const restitution = Boolean(gitScope?.restitutionFolderRule?.trim());
+  if (!gitScope || (!gitScope.required && !restitution)) return null;
   if (!repositoryFullName || !baseRef || !workBranch) return null;
-  if (workBranch === "main" || workBranch === "master") {
-    return null;
-  }
+  if (workBranch === "main" || workBranch === "master") return null;
+  const declared = (gitScope.publicationOps ?? []).filter(
+    (op): op is "create_branch" | "commit" | "push" =>
+      op === "create_branch" || op === "commit" || op === "push",
+  );
+  const allowedOps: Array<"create_branch" | "commit" | "push"> =
+    declared.length > 0 ? declared : ["commit", "push", "create_branch"];
   return {
     repositoryFullName,
     baseRef,
     workBranch,
     baseSha: gitScope.baseSha?.trim() || null,
-    allowedOps: ["commit", "push", "create_branch"],
-    allowPullRequest: Boolean(opts?.allowPullRequest),
-    allowMerge: Boolean(opts?.allowMerge),
+    allowedOps,
+    allowPullRequest: gitScope.publicationOps ? false : Boolean(opts?.allowPullRequest),
+    allowMerge: gitScope.publicationOps ? false : Boolean(opts?.allowMerge),
   };
 }

diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index b9d224db..eab6a80f 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -295,6 +295,10 @@ function buildScriptedReport(
 }

 /** C1 guard. True when a provider call would be LIVE or the modes disagree. */
+function sdkResultText(value: unknown): string | null {
+  return typeof value === "string" ? value : null;
+}
+
 export function cursorLiveDispatchBlocked(planMode: string, resolvedMode: string): boolean {
   return planMode === "LIVE" || resolvedMode === "LIVE" || planMode !== resolvedMode;
 }
@@ -385,8 +389,12 @@ export async function dispatchCursorRun(
   }
   const modelId = resolveCursorModelId(input.modelId);
   const { Agent } = await import("@cursor/sdk");
+  const apiKey = keyResolved.apiKey ?? undefined;
+  if (!apiKey) {
+    throw new Error("CURSOR_SDK_UNAVAILABLE — clé absente après résolution");
+  }
   const agent = await Agent.create({
-    apiKey: keyResolved.apiKey,
+    apiKey,
     model: { id: modelId },
     local: { cwd: input.workspaceCwd },
   });
@@ -444,6 +452,7 @@ export async function dispatchCursorRun(
     waited.status === "cancelled"
       ? waited.status
       : "unknown";
+  const waitedResult = sdkResultText(waited.result);
   return {
     mode,
     sendRequestedAt,
@@ -453,7 +462,7 @@ export async function dispatchCursorRun(
     runId: run.id ?? null,
     terminalStatus: terminal,
     lastActivitySummary: lastActivitySummary ?? `SDK_${String(waited.status).toUpperCase()}`,
-    resultText: typeof waited.result === "string" ? waited.result : null,
+    resultText: waitedResult,
     limits: [
       "LIVE_SDK",
       `API_KEY_SOURCE_${keyResolved.source}`,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts b/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
index 069afde6..9124cdee 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
@@ -4,8 +4,10 @@
  */

 import { StudioError } from "@/lib/http-errors";
-import { listProjectGitLinks } from "@/domains/integrations/project-link-service";
-import { applyCommonRestitution, type RestitutionDestination } from "./restitution-obligations";
+import {
+  applyCommonRestitution,
+  resolveAuthorizedRestitutionDestination,
+} from "./restitution-obligations";
 import {
   loadInvestigationSnapshot,
   saveInvestigationSnapshot,
@@ -88,30 +90,11 @@ export async function prepareTechnicalContractFromNora(
       : []),
   ];

-  const links = await listProjectGitLinks(input.pilotId, input.projectId);
-  const proposed = input.body.gitScope?.repositoryFullName?.trim() || null;
-  const usable = links.filter((link) => link.fullName.trim() && link.defaultBranch?.trim());
-  const matched = proposed ? usable.filter((link) => link.fullName === proposed) : usable;
-  const destination: RestitutionDestination | null =
-    matched.length === 1
-      ? {
-          repositoryFullName: matched[0].fullName,
-          baseRef: matched[0].defaultBranch!.trim(),
-          baseSha: null,
-          workBranch: "sfia/restitution",
-          businessMutation: input.body.gitScope?.required === true,
-          contradictory: false,
-        }
-      : usable.length > 1
-        ? {
-            repositoryFullName: proposed ?? "",
-            baseRef: "",
-            baseSha: null,
-            workBranch: "sfia/restitution",
-            businessMutation: input.body.gitScope?.required === true,
-            contradictory: true,
-          }
-        : null;
+  const destination = await resolveAuthorizedRestitutionDestination({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    body: input.body,
+  });
   const body = applyCommonRestitution(input.body, destination, input.contractKey);
   const docReadiness = evaluateContractReadiness({
     body,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
index 9d367f24..ffb9b3bd 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-obligations.ts
@@ -1,3 +1,4 @@
+import { listGitRefs, listProjectGitSources } from "@/domains/integrations/resource-service";
 import type { TechnicalContractBody } from "./types";

 /**
@@ -5,28 +6,45 @@ import type { TechnicalContractBody } from "./types";
  * Studio writes these texts. Nora's criteria and proofs stay beside them.
  * A client-supplied paraphrase is not accepted as the obligation.
  */
+/** Version of the canonical restitution texts. Historical contracts omit it. */
+export const RESTITUTION_FORMAT_VERSION = "v1";
+
 export const COMMON_RESTITUTION_OBLIGATIONS = {
   sdkReport:
-    "Rapport SDK : synthèse avec les identités de corrélation, le réalisé et le non réalisé, le verdict déclaré, les tests et leurs résultats, les blocages et les réserves, l'état des publications, le dépôt, la branche, le SHA de base et le SHA de travail, ainsi que la référence immuable du Review Handoff et les pièces déterminantes.",
+    "Rapport SDK v1, dans la réponse finale, en conservant le retour original. Le SDK ne garantit pas ce schéma : Cursor le produit s'il le peut. Identification : projet, intervention, contrat, version, empreinte, tentative et références SDK. Les identités de tentative viennent de Studio au lancement. Résultat : résumé, réalisé, non réalisé, verdict déclaré, résultat attendu atteint, partiel ou non atteint. Vérifications : tests exécutés, résultats, échecs, tests non exécutés et motifs. Blocages résolus et persistants, écarts, réserves, limites des preuves. Publication : dépôt, branche utilisée, référence et SHA de base observés s'ils s'appliquent, SHA de travail, état réel. Références : commit et chemin du Review Handoff, commit et chemin du manifeste, productions immuables, pièces déterminantes, absences avec motif. Ne pas inventer un test, une preuve ou une publication.",
   reviewHandoff:
-    "Review Handoff produit sur Git : mission, contrat, version et tentative, sources consultées, travaux détaillés, inventaire des créations, modifications, suppressions et déplacements, contenus ou références exactes, diffs et sections modifiées, commandes, tests et résultats, captures et pièces, écarts, risques, dette et condition de sortie, verdict déclaré et limites, manifeste exploitable pour une collecte ultérieure.",
+    "Review Handoff produit v1, en Markdown, proportionné à la mission. Rubriques : identification ; objectif et périmètre autorisé ; sources consultées ; travaux réalisés ; travaux non réalisés ; créations, modifications, déplacements et suppressions ; contenus ou références immuables ; diffs et sections modifiées ; commandes et vérifications ; tests, résultats, échecs et scénarios non exécutés ; preuves, captures originales et journaux ; productions externes et références natives ; écarts ; blocages, réserves et risques ; dette et condition de sortie ; informations Git et publications ; verdict déclaré et limites ; référence du manifeste. Une rubrique non applicable, absente ou incomplète est indiquée. Un résumé seul ne suffit pas. Ne pas inventer un test, une preuve ou une publication.",
   gitProductions:
-    "Productions Git : publier les productions versionnables sur la destination autorisée. Pour un outil externe, conserver l'artefact natif dans son outil et publier sa référence exacte et ses preuves. Cette publication ne remplace ni le rapport SDK ni le Review Handoff.",
+    "Productions Git v1 : publier sur le dépôt autorisé rattaché au projet les productions versionnables dans leur format natif, y compris le code, la documentation, les tests, les scripts et les autres livrables utiles. Un artefact externe reste dans son outil ; publier sa référence exacte et ses preuves, sans le dupliquer. Cursor choisit la branche et les chemins dans ce dépôt, sans autre distant, sans push sur une branche protégée ou par défaut non autorisée, sans pull request, merge, force-push ni suppression de branche. La création de branche, le commit et le push sont autorisables et ne sont pas exécutés d'office. Aucun commit de code artificiel si la mission ne modifie pas le dépôt. Distinguer le SHA de travail et le SHA du handoff. Le manifeste JSON identifie chaque élément par sa nature, son rôle, la tentative, le dépôt et la branche s'il est sur Git, le commit et le chemin, ou la référence native, sa disponibilité, son empreinte lorsqu'elle s'applique, et le motif d'absence. Le rapport SDK porte la référence du manifeste. Ne pas référencer le SHA du commit qui contient le manifeste lui-même.",
 } as const;

+export type PublicationOp = "create_branch" | "commit" | "push";
+
 export type RestitutionDestination = {
   repositoryFullName: string;
+  repositoryId?: string | null;
   baseRef: string;
   baseSha: string | null;
-  workBranch: string;
-  businessMutation: boolean;
+  workBranch: string | null;
+  publicationOps: PublicationOp[];
   contradictory: boolean;
+  authorityGap?: "disconnected" | "detached" | "revoked" | "unreadable" | null;
 };

-const RESTITUTION_BRANCH = "sfia/restitution";
+const SHA40 = /^[0-9a-f]{40}$/i;
+
+export function qualifiedCommitSha(value: string | null | undefined): string | null {
+  const text = value?.trim().toLowerCase() ?? "";
+  return SHA40.test(text) ? text : null;
+}

-export function restitutionFolderRule(contractKey: string): string {
-  return `restitution/${contractKey}/<attemptId>`;
+export function safeWorkBranch(value: string | null | undefined): string | null {
+  const text = value?.trim() ?? "";
+  if (!text || text === "main" || text === "master") return null;
+  if (text.includes("..") || text.startsWith("/") || text.includes("//") || text.endsWith("/")) {
+    return null;
+  }
+  return /^[A-Za-z0-9][A-Za-z0-9._/-]{0,120}$/.test(text) ? text : null;
 }

 export function obligationsMatchCanonical(
@@ -34,6 +52,7 @@ export function obligationsMatchCanonical(
 ): boolean {
   if (!obligations) return false;
   return (
+    obligations.formatVersion === RESTITUTION_FORMAT_VERSION &&
     obligations.sdkReport === COMMON_RESTITUTION_OBLIGATIONS.sdkReport &&
     obligations.reviewHandoff === COMMON_RESTITUTION_OBLIGATIONS.reviewHandoff &&
     obligations.gitProductions === COMMON_RESTITUTION_OBLIGATIONS.gitProductions
@@ -48,33 +67,45 @@ export function obligationsMatchCanonical(
 export function applyCommonRestitution(
   body: TechnicalContractBody,
   destination: RestitutionDestination | null,
-  contractKey: string,
+  _contractKey: string,
 ): TechnicalContractBody {
-  const businessMutation = body.gitScope?.required === true;
-  const proposed = body.gitScope?.repositoryFullName?.trim() || null;
+  const prior = body.gitScope;
+  const proposed = prior?.repositoryFullName?.trim() || null;
   const contradicts =
     Boolean(destination?.contradictory) ||
-    Boolean(proposed && destination && proposed !== destination.repositoryFullName);
+    Boolean(proposed && destination?.repositoryFullName && proposed !== destination.repositoryFullName);
   const established = destination && !contradicts ? destination : null;
+  const gitEffect = prior?.gitEffect;
+  const businessMutation = gitEffect === "mutate" || prior?.businessMutation === true;
+  const statedSha = prior?.baseSha?.trim() || null;
+  const statedFolder = prior?.restitutionFolderRule?.trim() || null;
+  const authorized = Boolean(established?.repositoryFullName) && !established?.authorityGap;
+  const scope: NonNullable<TechnicalContractBody["gitScope"]> = {
+    required: prior?.required === true,
+    determinantUnknown: prior?.determinantUnknown === true,
+    repositoryFullName: established?.repositoryFullName || null,
+    baseRef: prior?.baseRef?.trim() || null,
+    baseSha: statedSha,
+    workBranch: safeWorkBranch(prior?.workBranch),
+    restitutionFolderRule: statedFolder,
+    publicationOps: authorized ? ["create_branch", "commit", "push"] : [],
+    businessMutation,
+    contradictory: contradicts || Boolean(prior?.workBranch?.trim() && !safeWorkBranch(prior.workBranch)),
+  };
+  if (gitEffect) scope.gitEffect = gitEffect;
+  if (established?.repositoryId) scope.repositoryId = established.repositoryId;
+  if (destination?.authorityGap) scope.authorityGap = destination.authorityGap;
   return {
     ...body,
     acceptance: {
       criteria: [...body.acceptance.criteria],
       expectedProofs: [...body.acceptance.expectedProofs],
-      commonObligations: { ...COMMON_RESTITUTION_OBLIGATIONS },
-    },
-    gitScope: {
-      required: businessMutation,
-      determinantUnknown: false,
-      repositoryFullName: established?.repositoryFullName ?? null,
-      baseRef: established?.baseRef ?? null,
-      baseSha: established?.baseSha ?? null,
-      workBranch: established ? RESTITUTION_BRANCH : null,
-      restitutionFolderRule: restitutionFolderRule(contractKey),
-      publicationOps: ["create_branch", "commit", "push"],
-      businessMutation,
-      contradictory: contradicts,
+      commonObligations: {
+        formatVersion: RESTITUTION_FORMAT_VERSION,
+        ...COMMON_RESTITUTION_OBLIGATIONS,
+      },
     },
+    gitScope: scope,
   };
 }

@@ -85,21 +116,116 @@ export function restitutionBlockedReasons(body: TechnicalContractBody): string[]
   }
   const git = body.gitScope;
   const repo = git?.repositoryFullName?.trim() ?? "";
-  const baseRef = git?.baseRef?.trim() ?? "";
   const workBranch = git?.workBranch?.trim() ?? "";
   const baseSha = git?.baseSha?.trim() ?? "";
   const folder = git?.restitutionFolderRule?.trim() ?? "";
-  if (!repo || !baseRef || !workBranch || !baseSha || !folder) {
-    reasons.push("GIT_DESTINATION_ABSENT");
+  if (!repo) reasons.push("GIT_DESTINATION_ABSENT");
+  if (baseSha && !qualifiedCommitSha(baseSha)) reasons.push("GIT_BASE_SHA_INVALID");
+  if (folder && (folder.includes("..") || folder.startsWith("/") || folder.includes("//"))) {
+    reasons.push("GIT_FOLDER_RULE_INVALID");
   }
   if (workBranch === "main" || workBranch === "master" || git?.contradictory) {
     reasons.push("GIT_DESTINATION_CONTRADICTORY");
   }
+  if (git?.required === true && git.gitEffect !== "read" && git.gitEffect !== "mutate") {
+    reasons.push("GIT_EFFECT_UNKNOWN");
+  }
+  if (git?.authorityGap) reasons.push("GIT_NOT_AUTHORIZED");
   const ops = git?.publicationOps ?? [];
   if (ops.some((op) => op !== "create_branch" && op !== "commit" && op !== "push")) {
     reasons.push("GIT_DESTINATION_CONTRADICTORY");
   }
-  return reasons;
+  if (repo && (!ops.includes("commit") || !ops.includes("push"))) reasons.push("GIT_DESTINATION_ABSENT");
+  return [...new Set(reasons)];
+}
+
+/**
+ * One resolution for the Nora path and the manual API.
+ * The SHA comes from listGitRefs. An empty string or a short token is not a SHA.
+ * No branch is created here.
+ */
+export async function resolveAuthorizedRestitutionDestination(input: {
+  pilotId: string;
+  projectId: string;
+  body: TechnicalContractBody;
+}): Promise<RestitutionDestination | null> {
+  const sources = await listProjectGitSources(input.pilotId, input.projectId);
+  const proposed = input.body.gitScope?.repositoryFullName?.trim() || null;
+  const matched = proposed ? sources.filter((source) => source.fullName === proposed) : sources;
+  if (matched.length !== 1) {
+    const knownMismatch = Boolean(proposed) && sources.length > 0 && matched.length === 0;
+    if (matched.length === 0 && !knownMismatch) return null;
+    return {
+      repositoryFullName: "",
+      baseRef: "",
+      baseSha: null,
+      workBranch: null,
+      publicationOps: [],
+      contradictory: true,
+    };
+  }
+  const source = matched[0]!;
+  const declared = input.body.gitScope?.workBranch?.trim() || null;
+  try {
+    await listGitRefs({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      repositoryId: source.repositoryId,
+    });
+  } catch {
+    return {
+      repositoryFullName: source.fullName,
+      repositoryId: source.repositoryId,
+      baseRef: "",
+      baseSha: null,
+      workBranch: null,
+      publicationOps: [],
+      contradictory: false,
+      authorityGap: "unreadable",
+    };
+  }
+  return {
+    repositoryFullName: source.fullName,
+    repositoryId: source.repositoryId,
+    baseRef: "",
+    baseSha: null,
+    workBranch: safeWorkBranch(declared),
+    publicationOps: ["create_branch", "commit", "push"],
+    contradictory: Boolean(declared && !safeWorkBranch(declared)),
+  };
+}
+
+/** Re-read the attachment and the base SHA. No repositoryId means there is nothing current to revoke. */
+export async function restitutionAuthorityGap(input: {
+  pilotId: string;
+  projectId: string;
+  body: TechnicalContractBody;
+}): Promise<string | null> {
+  const scope = input.body.gitScope;
+  if (!scope?.repositoryId) return null;
+  let sources: Awaited<ReturnType<typeof listProjectGitSources>>;
+  try {
+    sources = await listProjectGitSources(input.pilotId, input.projectId);
+  } catch {
+    return "GIT_NOT_AUTHORIZED";
+  }
+  const source = sources.find((item) => item.repositoryId === scope.repositoryId);
+  if (!source || source.fullName !== scope.repositoryFullName) return "GIT_NOT_AUTHORIZED";
+  try {
+    const listed = await listGitRefs({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      repositoryId: source.repositoryId,
+    });
+    const requiredSha = qualifiedCommitSha(scope.baseSha);
+    if (requiredSha && !listed.incompleteCoverage) {
+      const seen = listed.refs.some((ref) => qualifiedCommitSha(ref.sha) === requiredSha);
+      if (!seen) return "GIT_BASE_UNRESOLVED";
+    }
+  } catch {
+    return "GIT_NOT_AUTHORIZED";
+  }
+  return null;
 }

 /** Explicit destination for SCRIPTED regression contracts. Not a product default. */
@@ -111,10 +237,10 @@ export function withScriptedRestitution(
     body,
     {
       repositoryFullName: "local-bare/scripted-restitution",
-      baseRef: "main",
-      baseSha: "0000000000000000000000000000000000000001",
-      workBranch: RESTITUTION_BRANCH,
-      businessMutation: body.gitScope?.required === true,
+      baseRef: "",
+      baseSha: null,
+      workBranch: null,
+      publicationOps: ["create_branch", "commit", "push"],
       contradictory: false,
     },
     contractKey,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
index b3f63f20..5addd937 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract-server-ready.ts
@@ -176,6 +176,19 @@ export async function qualifyTechnicalContractReadyServerSide(input: {
       { exposeMessage: true },
     );
   }
+  const { restitutionAuthorityGap } = await import("./restitution-obligations");
+  const authorityGap = await restitutionAuthorityGap({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    body: row.body,
+  });
+  if (authorityGap) {
+    throw new StudioError(
+      "REQUIRES_REQUALIFICATION",
+      `Promotion READY refusée: ${authorityGap}`,
+      { exposeMessage: true },
+    );
+  }

   const recomputed = technicalContractFingerprint(row.body);
   if (recomputed !== row.fingerprint) {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index 1fed0bbd..e9248a6f 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -71,14 +71,12 @@ export function projectIntegralContract(input: {
   const gitLines = git
     ? [
         `Git requis : ${git.determinantUnknown ? "inconnu" : git.required ? "oui" : "non"}`,
-        `Dépôt : ${git.repositoryFullName ?? "non établi"}`,
-        `Référence de base : ${git.baseRef ?? "non établie"}`,
-        `Branche : ${git.workBranch ?? "non établie"}`,
-        `SHA de base : ${git.baseSha ?? "non établi"}`,
-        `Branche de restitution : ${git.workBranch ?? "non établie"}`,
-        `Dossier de restitution : ${git.restitutionFolderRule ?? "non établi"}`,
-        `Opérations : ${(git.publicationOps ?? []).join(", ") || "non établies"}`,
+        `Dépôt autorisé : ${git.repositoryFullName ?? "non établi"}`,
+        `Opérations autorisables : ${(git.publicationOps ?? []).join(", ") || "non établies"}`,
         `Modification du dépôt métier : ${git.businessMutation ? "oui" : "non"}`,
+        `Restriction de branche : ${git.workBranch ?? "aucune — Cursor la choisit"}`,
+        `Restriction de SHA : ${git.baseSha ?? "aucune"}`,
+        `Restriction de chemin : ${git.restitutionFolderRule ?? "aucune — Cursor l'organise"}`,
       ]
     : ["Git : besoin non établi"];
   const lines = [
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index 07e6d605..f12d9358 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -45,6 +45,7 @@ export type TechnicalContractBody = {
      * into a historical fingerprint.
      */
     commonObligations?: {
+      formatVersion?: string;
       sdkReport: string;
       reviewHandoff: string;
       gitProductions: string;
@@ -65,13 +66,19 @@ export type TechnicalContractBody = {
     baseRef?: string | null;
     workBranch?: string | null;
     baseSha?: string | null;
-    /** Canonical per-attempt folder rule. The attempt id is bound in C2. */
+    /** Optional path restriction stated for the mission. Not a universal folder. */
     restitutionFolderRule?: string | null;
     publicationOps?: Array<"create_branch" | "commit" | "push">;
-    /** True when the mission itself modifies the business repository. */
+    /** True only when Nora stated that the mission modifies the business repository. */
     businessMutation?: boolean;
+    /** Structured effect stated by Nora. Absent means the effect is not established. */
+    gitEffect?: "read" | "mutate" | "none";
+    /** Repository row verified by Studio. Absent on historical and fixture contracts. */
+    repositoryId?: string | null;
     /** Nora proposed a repository that does not match the attached one. */
     contradictory?: boolean;
+    /** Set only when the current attachment or integration no longer authorizes the destination. */
+    authorityGap?: "disconnected" | "detached" | "revoked" | "unreadable" | null;
   } | null;
 };

diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
new file mode 100644
index 00000000..4286d3f7
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c1-restitution-destination.pg.test.ts
@@ -0,0 +1,306 @@
+/**
+ * C1 corrective — nominal Nora production resolves the Git SHA at the provider boundary.
+ * The contract body does not receive a prebuilt destination.
+ */
+import { mkdtempSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { join } from "node:path";
+import { beforeAll, describe, expect, it } from "vitest";
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
+import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
+import {
+  authorizeCursorExecution,
+  dispatchCursorExecution,
+  prepareCursorExecution,
+} from "@/domains/execution/cursor-attempt-service";
+import { getTechnicalContract } from "@/domains/execution/technical-contract";
+import { resolveGitHubProvider } from "@/domains/integrations/github-provider";
+import {
+  completeGitHubAuthorization,
+  disconnectIntegration,
+  startGitHubAuthorization,
+} from "@/domains/integrations/authorization-service";
+import { attachRepositoryToProject, detachProjectLink } from "@/domains/integrations/project-link-service";
+import { listGitRefs, listProjectGitSources } from "@/domains/integrations/resource-service";
+import { resetScriptedStore } from "@/domains/integrations/scripted-github-provider";
+import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
+import { newId } from "@/lib/ids";
+
+async function attachedProject() {
+  resetScriptedStore();
+  const seeded = await seedPilotProjectWithCognitiveFiliation("c1-destination");
+  const sessionId = newId("sid");
+  const started = await startGitHubAuthorization(seeded.pilotId, "/settings/integrations", sessionId);
+  const status = await completeGitHubAuthorization({
+    pilotId: seeded.pilotId,
+    state: started.state,
+    studioSessionId: sessionId,
+  });
+  const repo = status.repositories[0]!;
+  await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repo.id);
+  const listed = await listGitRefs({
+    pilotId: seeded.pilotId,
+    projectId: seeded.projectId,
+    repositoryId: repo.id,
+    refPrefix: repo.defaultBranch ?? "main",
+  });
+  const base = listed.refs.find((ref) => ref.name === (repo.defaultBranch ?? "main"));
+  if (!base?.sha) throw new Error("scripted base SHA missing");
+  await resolveGitHubProvider().createBranch(
+    seeded.pilotId,
+    repo.fullName,
+    "qualif/restitution",
+    base.sha,
+  );
+  return { seeded, repo, baseSha: base.sha.toLowerCase() };
+}
+
+async function produce(
+  attached: Awaited<ReturnType<typeof attachedProject>>,
+  git: {
+    gitNeed: "required" | "not_required";
+    gitEffect: "read" | "mutate" | "none";
+    mission: string;
+    proof: string;
+  },
+) {
+  const { seeded, repo } = attached;
+  const produced = await bridgeNoraTurnToContractPreparation({
+    pilotId: seeded.pilotId,
+    projectId: seeded.projectId,
+    preparationId: seeded.preparationId,
+    conversationId: newId("conv"),
+    turnCommandId: newId("tcmd"),
+    userText: git.mission,
+    workId: seeded.cognitiveWorkId,
+    workRevision: seeded.cognitiveRevision,
+    qualification: {
+      status: "READY",
+      intents: [],
+      goal: git.mission,
+      desiredOutcome: "Un résultat vérifiable",
+      replyDraft: "",
+    } as never,
+    observedSources: [{ kind: "GIT", ref: "acme/docs-projet@main", coverage: "CONSULTED" }],
+    productionInstruction: `${git.mission}. Instruction technique assez longue pour le contrat.`,
+    acceptanceCriteria: ["le critère Nora reste présent"],
+    expectedProofs: [git.proof],
+    mission: git.mission,
+    willDo: git.mission,
+    expectedResult: "Un résultat vérifiable",
+    attemptPrepare: true,
+    realizationOperation: "first",
+    gitNeed: git.gitNeed,
+    gitEffect: git.gitEffect,
+    repositoryFullName: repo.fullName,
+  });
+  expect(produced.prepared?.contractId).toBeTruthy();
+  const contract = await getTechnicalContract({
+    pilotId: seeded.pilotId,
+    projectId: seeded.projectId,
+    contractId: produced.prepared!.contractId,
+  });
+  return { seeded, contract };
+}
+
+describe("C1 nominal restitution destination", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
+    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
+    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-c1-ws-"));
+  });
+
+  it("reaches READY for a mutation, an audit and an external mission from the provider SHA", async () => {
+    for (const git of [
+      { gitNeed: "required" as const, gitEffect: "mutate" as const, mission: "Modifier le module local", proof: "diff du module" },
+      { gitNeed: "required" as const, gitEffect: "read" as const, mission: "Auditer le module sans le modifier", proof: "note de lecture" },
+      { gitNeed: "not_required" as const, gitEffect: "none" as const, mission: "Concevoir hors du dépôt", proof: "référence native de l'outil" },
+    ]) {
+      const attached = await attachedProject();
+      const { seeded, contract } = await produce(attached, git);
+      expect(contract.body.acceptance.criteria).toContain("le critère Nora reste présent");
+      expect(contract.body.acceptance.expectedProofs).toContain(git.proof);
+      expect(contract.body.acceptance.commonObligations?.sdkReport).toMatch(/Rapport SDK/);
+      expect(contract.body.acceptance.commonObligations?.reviewHandoff).toMatch(/Review Handoff/);
+      expect(contract.body.acceptance.commonObligations?.gitProductions).toMatch(/Productions Git/);
+      expect(contract.body.gitScope?.repositoryFullName).toBe(attached.repo.fullName);
+      expect(contract.body.gitScope?.workBranch).toBeNull();
+      expect(contract.body.gitScope?.baseSha).toBeNull();
+      expect(contract.body.gitScope?.restitutionFolderRule).toBeNull();
+      expect(contract.body.gitScope?.publicationOps).toEqual(["create_branch", "commit", "push"]);
+      expect(contract.body.gitScope?.businessMutation).toBe(git.gitEffect === "mutate");
+      expect(contract.body.acceptance.commonObligations?.formatVersion).toBe("v1");
+      const ready = await qualifyTechnicalContractReadyServerSide({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: contract.id,
+        preparationId: seeded.preparationId,
+      });
+      expect(ready.status).toBe("READY");
+    }
+  });
+
+  it("stays DRAFT without an attached repository and refuses a detached one", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("c1-absent");
+    const missing = await bridgeNoraTurnToContractPreparation({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Préparer sans dépôt",
+      workId: seeded.cognitiveWorkId,
+      workRevision: seeded.cognitiveRevision,
+      qualification: {
+        status: "READY",
+        intents: [],
+        goal: "Préparer sans dépôt",
+        desiredOutcome: "Un constat",
+        replyDraft: "",
+      } as never,
+      observedSources: [{ kind: "GIT", ref: "acme/docs-projet@main", coverage: "CONSULTED" }],
+      productionInstruction: "Préparer sans dépôt. Instruction technique assez longue pour le contrat.",
+      acceptanceCriteria: ["le critère Nora reste présent"],
+      mission: "Préparer sans dépôt",
+      willDo: "Préparer sans dépôt",
+      expectedResult: "Un constat",
+      attemptPrepare: true,
+      realizationOperation: "first",
+      gitNeed: "not_required",
+      gitEffect: "none",
+    });
+    const draft = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: missing.prepared!.contractId,
+    });
+    expect(draft.status).toBe("DRAFT");
+    expect(draft.body.gitScope?.baseSha).toBeNull();
+    await expect(
+      qualifyTechnicalContractReadyServerSide({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: draft.id,
+        preparationId: seeded.preparationId,
+      }),
+    ).rejects.toThrow(/GIT_DESTINATION_ABSENT/);
+
+    const attached = await attachedProject();
+    const { seeded: readySeed, contract } = await produce(attached, {
+      gitNeed: "required",
+      gitEffect: "read",
+      mission: "Auditer puis détacher",
+      proof: "note de lecture",
+    });
+    await qualifyTechnicalContractReadyServerSide({
+      pilotId: readySeed.pilotId,
+      projectId: readySeed.projectId,
+      contractId: contract.id,
+      preparationId: readySeed.preparationId,
+    });
+    const sources = await listProjectGitSources(readySeed.pilotId, readySeed.projectId);
+    await detachProjectLink(readySeed.pilotId, readySeed.projectId, sources[0]!.linkId);
+    await expect(
+      prepareCursorExecution({
+        pilotId: readySeed.pilotId,
+        projectId: readySeed.projectId,
+        contractId: contract.id,
+        correlationKey: newId("corr"),
+        workspaceKey: "default",
+      }),
+    ).rejects.toThrow(/GIT_NOT_AUTHORIZED/);
+  });
+
+  it("refuses a protected branch, a revoked integration, and a new effect after authorization", async () => {
+    const attached = await attachedProject();
+    const blocked = await bridgeNoraTurnToContractPreparation({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      preparationId: attached.seeded.preparationId,
+      conversationId: newId("conv"),
+      turnCommandId: newId("tcmd"),
+      userText: "Modifier sur main",
+      workId: attached.seeded.cognitiveWorkId,
+      workRevision: attached.seeded.cognitiveRevision,
+      qualification: {
+        status: "READY",
+        intents: [],
+        goal: "Modifier sur main",
+        desiredOutcome: "Un résultat vérifiable",
+        replyDraft: "",
+      } as never,
+      observedSources: [{ kind: "GIT", ref: "acme/docs-projet@main", coverage: "CONSULTED" }],
+      productionInstruction: "Modifier sur main. Instruction technique assez longue pour le contrat.",
+      acceptanceCriteria: ["le critère Nora reste présent"],
+      mission: "Modifier sur main",
+      willDo: "Modifier sur main",
+      expectedResult: "Un résultat vérifiable",
+      attemptPrepare: true,
+      realizationOperation: "first",
+      gitNeed: "required",
+      gitEffect: "mutate",
+      workBranch: "main",
+      repositoryFullName: attached.repo.fullName,
+    });
+    const protectedContract = await getTechnicalContract({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      contractId: blocked.prepared!.contractId,
+    });
+    await expect(
+      qualifyTechnicalContractReadyServerSide({
+        pilotId: attached.seeded.pilotId,
+        projectId: attached.seeded.projectId,
+        contractId: protectedContract.id,
+        preparationId: attached.seeded.preparationId,
+      }),
+    ).rejects.toThrow(/GIT_DESTINATION_CONTRADICTORY/);
+
+    const revokedAttachment = await attachedProject();
+    const { seeded, contract } = await produce(revokedAttachment, {
+      gitNeed: "required",
+      gitEffect: "read",
+      mission: "Auditer puis révoquer",
+      proof: "note de lecture",
+    });
+    await qualifyTechnicalContractReadyServerSide({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.id,
+      preparationId: seeded.preparationId,
+    });
+    const ready = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.id,
+    });
+    const prepared = await prepareCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: contract.id,
+      correlationKey: newId("corr"),
+      workspaceKey: "default",
+    });
+    await authorizeCursorExecution({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      attemptId: prepared.attemptId,
+      statement: "Oui, cette version",
+      inspectedFingerprint: ready.fingerprint,
+      confirmed: true,
+      inspectedQualificationRef: prepared.plan.qualificationRef ?? null,
+    });
+    await disconnectIntegration(seeded.pilotId);
+    await expect(
+      dispatchCursorExecution({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        attemptId: prepared.attemptId,
+      }),
+    ).rejects.toThrow(/GIT_NOT_AUTHORIZED/);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts
index f88214f0..d844ee82 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-nora-contract-bridge.test.ts
@@ -103,7 +103,12 @@ describe("ML5 CA-01 Nora contract bridge helpers", () => {
     expect(body.engagements.expectedResult).toBe("Un écran affiche les situations");
     expect(body.exclusions).toEqual(["Pas d'accès au réseau"]);
     expect(body.acceptance.criteria).toEqual([]);
-    expect(body.gitScope).toEqual({ required: false });
+    expect(body.gitScope).toEqual({
+      required: false,
+      determinantUnknown: false,
+      gitEffect: "none",
+      businessMutation: false,
+    });
   });

   it("uses the realization mission rather than Nora's preparation objective", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
index 66a87c4d..db950600 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-restitution-obligations.test.ts
@@ -1,5 +1,6 @@
 import { describe, expect, it } from "vitest";
 import { dispatchCursorRun } from "@/domains/execution/cursor-sdk-adapter";
+import { buildCursorGitMandateFromScope } from "@/domains/execution/cursor-git-option-a";
 import { evaluateContractReadiness } from "@/domains/execution/technical-contract";
 import { technicalContractFingerprint } from "@/domains/execution/technical-contract-fingerprint";
 import {
@@ -46,31 +47,79 @@ describe("C1 restitution obligations", () => {
     const enriched = applyCommonRestitution(noraBody(), null, "rctr_audit");
     expect(enriched.acceptance.criteria).toEqual(["le constat cite le fichier lu"]);
     expect(enriched.acceptance.expectedProofs).toEqual(["note Nora: capture de l'écran d'audit"]);
-    expect(enriched.acceptance.commonObligations).toEqual(COMMON_RESTITUTION_OBLIGATIONS);
+    expect(enriched.acceptance.commonObligations).toEqual({
+      formatVersion: "v1",
+      ...COMMON_RESTITUTION_OBLIGATIONS,
+    });
     expect(enriched.gitScope?.businessMutation).toBe(false);
-    expect(enriched.gitScope?.restitutionFolderRule).toBe("restitution/rctr_audit/<attemptId>");
+    expect(enriched.gitScope?.restitutionFolderRule).toBeNull();
+    expect(enriched.gitScope?.workBranch).toBeNull();
     expect(enriched.gitScope?.required).toBe(false);
   });

   it("keeps a code mission as a business mutation and a complete destination ready", () => {
     const source = noraBody();
-    source.gitScope = { required: true, repositoryFullName: "equipe/produit" };
+    source.gitScope = {
+      required: true,
+      gitEffect: "mutate",
+      repositoryFullName: "equipe/produit",
+      workBranch: "qualif/restitution",
+    };
     const enriched = applyCommonRestitution(
       source,
       {
         repositoryFullName: "equipe/produit",
         baseRef: "main",
-        baseSha: "abc123",
-        workBranch: "sfia/restitution",
-        businessMutation: true,
+        baseSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
+        workBranch: "qualif/restitution",
+        publicationOps: ["commit", "push"],
         contradictory: false,
       },
       "rctr_code",
     );
     expect(enriched.gitScope?.businessMutation).toBe(true);
     expect(enriched.gitScope?.required).toBe(true);
-    expect(enriched.gitScope?.workBranch).toBe("sfia/restitution");
+    expect(enriched.gitScope?.determinantUnknown).toBe(false);
+    expect(enriched.gitScope?.workBranch).toBe("qualif/restitution");
+    expect(enriched.gitScope?.baseSha).toBeNull();
+    expect(enriched.gitScope?.publicationOps).toEqual(["create_branch", "commit", "push"]);
     expect(restitutionBlockedReasons(enriched)).toEqual([]);
+    const restricted = noraBody();
+    restricted.gitScope = {
+      required: true,
+      gitEffect: "mutate",
+      repositoryFullName: "equipe/produit",
+      baseSha: "abc123",
+    };
+    const fakeSha = applyCommonRestitution(
+      restricted,
+      {
+        repositoryFullName: "equipe/produit",
+        baseRef: "",
+        baseSha: null,
+        workBranch: null,
+        publicationOps: ["create_branch", "commit", "push"],
+        contradictory: false,
+      },
+      "rctr_code",
+    );
+    expect(restitutionBlockedReasons(fakeSha)).toContain("GIT_BASE_SHA_INVALID");
+    const open = noraBody();
+    open.gitScope = { required: true, gitEffect: "mutate", repositoryFullName: "equipe/produit" };
+    const withoutBranch = applyCommonRestitution(
+      open,
+      {
+        repositoryFullName: "equipe/produit",
+        baseRef: "",
+        baseSha: null,
+        workBranch: null,
+        publicationOps: ["create_branch", "commit", "push"],
+        contradictory: false,
+      },
+      "rctr_code",
+    );
+    expect(withoutBranch.gitScope?.workBranch).toBeNull();
+    expect(restitutionBlockedReasons(withoutBranch)).toEqual([]);
   });

   it("refuses a missing destination and a contradictory proposal", () => {
@@ -85,9 +134,9 @@ describe("C1 restitution obligations", () => {
       {
         repositoryFullName: "equipe/produit",
         baseRef: "main",
-        baseSha: "abc123",
-        workBranch: "sfia/restitution",
-        businessMutation: false,
+        baseSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
+        workBranch: "qualif/restitution",
+        publicationOps: ["commit", "push"],
         contradictory: false,
       },
       "rctr_audit",
@@ -96,6 +145,28 @@ describe("C1 restitution obligations", () => {
     expect(conflict.gitScope?.repositoryFullName).toBeNull();
   });

+  it("keeps an unknown Git need unknown", () => {
+    const source = noraBody();
+    source.gitScope = { required: false, determinantUnknown: true };
+    const enriched = applyCommonRestitution(
+      source,
+      {
+        repositoryFullName: "equipe/produit",
+        baseRef: "main",
+        baseSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
+        workBranch: "qualif/restitution",
+        publicationOps: ["commit", "push"],
+        contradictory: false,
+      },
+      "rctr_audit",
+    );
+    expect(enriched.gitScope?.determinantUnknown).toBe(true);
+    expect(enriched.gitScope?.businessMutation).toBe(false);
+    expect(evaluateContractReadiness({ body: enriched, sourcesSufficient: true }).blockedReasons).toContain(
+      "GIT_UNKNOWN",
+    );
+  });
+
   it("does not accept a client paraphrase as the obligation", () => {
     const enriched = withScriptedRestitution(noraBody());
     enriched.acceptance.commonObligations = {
@@ -105,6 +176,33 @@ describe("C1 restitution obligations", () => {
     expect(restitutionBlockedReasons(enriched)).toContain("COMMON_OBLIGATIONS_ABSENT");
   });

+  it("builds a restitution mandate for an audit that does not mutate the repository", () => {
+    const source = noraBody();
+    source.gitScope = {
+      required: true,
+      gitEffect: "read",
+      baseRef: "main",
+      workBranch: "qualif/restitution",
+    };
+    const enriched = applyCommonRestitution(
+      source,
+      {
+        repositoryFullName: "equipe/produit",
+        baseRef: "main",
+        baseSha: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
+        workBranch: "qualif/restitution",
+        publicationOps: ["commit", "push"],
+        contradictory: false,
+      },
+      "rctr_audit",
+    );
+    const mandate = buildCursorGitMandateFromScope(enriched.gitScope);
+    expect(mandate?.allowedOps).toEqual(["create_branch", "commit", "push"]);
+    expect(mandate?.allowPullRequest).toBe(false);
+    expect(mandate?.allowMerge).toBe(false);
+    expect(enriched.gitScope?.businessMutation).toBe(false);
+  });
+
   it("refuses a LIVE provider call before any SDK send", async () => {
     await expect(
       dispatchCursorRun(
```
