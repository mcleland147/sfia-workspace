# Revue ChatGPT — diagnostic conduite cognitive et conversationnelle de Nora

Date : 08/12/2026
Cycle : 6 — Architecture technique — Standard — RUN / analyse
Périmètre : `projects/sfia-studio-next/`
SHA technique : `5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75`
Aucune modification produit. Aucun appel Nora LIVE. Aucune écriture PostgreSQL.

## 1. Git Truth Check

| Référence | Observé |
| --- | --- |
| Dépôt | `mcleland147/sfia-workspace` |
| Branche technique | `fix/next-contract-reliability-experience` = `origin` = `5e7a6e1e` |
| Parent | `7ba76ff7b577b3bfd120612db52737fd52ae704d` |
| Base conversationnelle | `db69c4e39a87b8b9f06b7c99bb48d4e849fcb5a6` |
| `origin/main` | `48314eb3f66ce4df7d1b7736196da12d78991cce` |
| RECETTE code | `d73083369d622f2b01e1cd879d8fe8a784e7c33f` |
| Handoff précédent | `f20bdf4eff2def85f371fe1fbe79ece6b4040cc0` blob `5e0366081268d11379a9ff94477f25a577b973a7` |
| Document d'analyse | `docs/next-n05-qualification-consolidated` `eb9d30e5602d184f9e7e4d2b6ad7fa42fc319fca` parent `d5684df4` blob `ed1609c7716bc7861e76d5139c4f1bc95a7059a5` |
| Worktree construction | propre, aligné sur origin |

## 2. Identité runtime

DEV servi : PID `45639`, cwd `sfia-wt-next-dev-5e7a6e1e/.../web`, HEAD `5e7a6e1e`, build `0p_v0OuygCeSLxZ9xXx7S`, port 3100, schéma 032, lane DEV, Nora LIVE, GitHub REAL, login test et session auto désactivés. RECETTE PID `49313`, build `9wEaE4oJwCrvn1ofMhYSS`, login 200, non modifié.

Le runtime servi est l'arbre déjà publié. Aucun commit artificiel.

## 3. Sources consultées

Référentiel lu en entier : `construction/chantiers-actifs/analyse-conduite-cognitive-et-conversation-nora.md`.
Code lu au SHA `5e7a6e1e` : `investigation-continuation.ts`, `run-nora-cognitive-turn.ts`, `cognitive-policy.ts`, `nora-adapter.ts`, `cognitive-work-attachment.ts`, `service.ts` (fenêtre de contexte), schéma des tables `messages`, `conversation_turn_commands`, `cognitive_works`, `provider_usage_observations`.
PostgreSQL DEV en lecture seule. Aucune relecture du tour.

## 4. Référentiel documentaire

Commit `eb9d30e5`, message `docs(next): document Nora cognitive conduct analysis and diagnostic`, parent `d5684df4`, blob du document `ed1609c7`. Constats C01–C09 repris comme questions, pas comme neuf chantiers.

## 5. Chronologie du tour de 19h25

Projet `SFIA — Synchronisation Notion` (`proj_597aaef0`). Conversation `conv_47b572f4`.

| Heure Paris | Fait |
| --- | --- |
| 19:24:21 | Message Pilote `msg_209ea8f3`, ordinal 25, COMPLETE. Demande de rappel de la solution Notion. |
| 19:24–19:25 | Sonde de rattachement `gen_fa3b453d` : 1 368 tokens d'entrée, 478 de sortie, 1 requête fournisseur, 7,6 s, statut succeeded, modèle appliqué UNVERIFIED. |
| 19:24–19:25 | Génération principale `gen_2b73044f` : 101 767 / 6 965 tokens, 3 239 de raisonnement, 4 requêtes fournisseur, 55,6 s, statut uncertain. |
| 19:25:25 | Travail `cgw_96d45d62` révision 3, SUSPENDED, cause `TECHNICAL_SEGMENT_BOUNDARY`. Production `NONE` / `IDLE`. |
| 19:25:25 | Tour `tcmd_52634a15` statut UNKNOWN, catégorie INTERRUPTED. Message assistant `msg_59e26077` statut INTERRUPTED, 719 caractères. |

Profil résolu : `OPERATIONAL_PROVISIONAL` / `analyse`. Modèle demandé `gpt-6-luna`, effort `medium`. Modèle et effort appliqués : `null` sur le résultat de tour, `UNVERIFIED` sur les observations d'usage. `maxTurns` dérivé du budget historique : 8. Quatre requêtes fournisseur, donc le plafond de tours n'est pas atteint.

Sources journalisées : document D4 `Synchronisation GitHub–Notion` CONSULTED ; dépôt Git `mcleland147/sfia-notion-sync` DISCOVERED. 36 097 caractères documentaires retournés, sous le plafond opérationnel de 64 000. Outils : 1 lecture Git, 1 lecture interne, aucune recherche web. Conclusions et questions du travail : 0.

## 6. Cause réelle

Cause démontrée : `PROVIDER_SCHEMA_OR_OUTPUT`.

`streaming.notes` = `PROVIDER_SCHEMA_OR_OUTPUT|TECHNICAL_SEGMENT_BOUNDARY`.
`isTechnicalSegmentBoundaryCategory` classe une sortie structurée invalide comme frontière technique, au même titre que `max_turns`. L'adaptateur renvoie alors un contenu vide et une qualification indisponible. Le conducteur, suspendu, remplace ce vide par `composeInvestigationPartialRestitution`. La phrase affichée « Une limite technique de génération a interrompu l'investigation » est la traduction de `TECHNICAL_SEGMENT_BOUNDARY` dans `humanizeSuspendReason`. Ce n'est pas l'exception fournisseur.

Ce n'est pas `MaxTurnsExceeded`. Ce n'est pas le budget de tokens (103 135 d'entrée cumulés, loin du million). Ce n'est pas le plafond documentaire ni Git. La durée totale est d'environ 64 secondes, sous les 10 minutes du profil analyse.

NON OBSERVÉ : le chemin Zod ou le champ exact rejeté par le fournisseur. Aucune prose intermédiaire de Nora n'est conservée : `production_json` est `IDLE` et l'adaptateur force le contenu à une chaîne vide avant la substitution Studio.

## 7. Appels SDK et outils

Un segment propriétaire (`segmentsRun: 1`, `continueWork = false`).
Deux générations : la sonde de rattachement, puis la boucle native.
Quatre requêtes fournisseur sur la génération principale, plus une sur la sonde.
Les lignes d'usage suivantes sont des corrélations HTTP sans tokens : elles ne s'additionnent pas aux 4 + 1.
Outils observés sur le tour : 5 appels journalisés côté résultat, dont 1 Git et 1 lecture interne dans les limites d'usage.

## 8. Configuration effective

`ml5-cog-policy-v5-provisional-v0.2-20261126`. Lane DEV. Profil analyse opérationnel provisoire. Raisons : `BUDGET_DEFAULT_ANALYSE_NO_LENGTH_ROUTING`, `RESOURCE_ADMITTED_OPERATIONAL`, `RESOURCE_CONTINUITY_DEFAULT`. L'exception expérimentale de 32 tours n'est pas active.

## 9. Consommations observées

| Génération | Entrée | Sortie | Raisonnement | Requêtes | Durée | Statut |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Sonde `gen_fa3b453d` | 1 368 | 478 | 453 | 1 | 7,6 s | succeeded |
| Principale `gen_2b73044f` | 101 767 | 6 965 | 3 239 | 4 | 55,6 s | uncertain |
| Travail `resourcesJson` | 103 135 | 7 443 | 3 239 | 4 | 55,6 s | — |

Le total du travail égale la somme des deux générations mesurées (1 368 + 101 767 = 103 135 ; 478 + 6 965 = 7 443). Coût estimé : null. Cache : 70 049 tokens sur le travail.

## 10. Chaîne cognitive

Message Pilote → six extraits de 160 caractères → sonde de rattachement → travail cognitif → Agents SDK (outils Git et document) → sortie structurée invalide → adaptateur contenu vide + `TECHNICAL_SEGMENT_BOUNDARY` → conducteur suspendu, un seul segment → `composeInvestigationPartialRestitution` → message INTERRUPTED persisté → bulle Nora. Aucun second appel de restitution : le tour n'atteint pas la matérialisation d'effets.

## 11. Producteurs du texte enregistré comme Nora

Sur ce tour, le corps est entièrement Studio. Les chaînes « J'ai consulté des références… », « Une limite technique de génération… » et « Je n'invente pas de synthèse… » sont dans `composeInvestigationPartialRestitution` (`investigation-continuation.ts` vers 232–275). Appelants : `run-nora-cognitive-turn.ts` ligne 2192, `cognitive-conductor.ts` lignes 380 et 664, et `restitutionAfterEmptyInterrupt` ligne 192.

`composeTechnicalBoundaryReply` (`nora-adapter.ts` 379–394) ne rédige plus : contenu vide. La phrase que `isTechnicalBoundaryNotice` cherche (« Limite technique de génération atteinte ») n'est plus produite par cet adaptateur. Le détecteur est donc décalé par rapport au texte réellement affiché.

Autres rédacteurs encore présents, non déclenchés sur ce tour : `attachmentLimitQualification`, `buildResourceContinuitySuspendMessage`, `buildConserveOnlyQualification`. Les fixtures déterministes restent hors du chemin LIVE.

## 12. Limites effectives

| Limite | Valeur résolue ce tour | Frontière | A-t-elle arrêté le tour ? |
| --- | --- | --- | --- |
| Tours SDK / appels fournisseur historiques | 8 (analyse opérationnelle) | `maxTurnsForPolicy` | Non — 4 requêtes |
| Appels documentaires | 10 | budget analyse | Non — 1 lecture interne |
| Appels Git | 12 | budget analyse | Non — 1 découverte |
| Caractères D4 | 64 000 | budget analyse | Non — 36 097 |
| Durée | 10 min | budget analyse | Non — ~64 s |
| Segments propriétaires | `continueWork = false` | un segment | Oui comme absence de reprise, pas comme cause initiale |
| Enveloppe | 1 M / 2 M, réserve 12 000 | non touchée | Non |
| Sortie structurée | schéma obligatoire | adaptateur | Oui |

## 13. Calibration proposée, non décidée

L'hypothèse 16–24 tours pour l'analyse n'aurait pas évité cet échec : le fournisseur a rejeté la sortie avant le plafond de 8. Augmenter `maxTurns` ne répare pas une enveloppe structurée invalide.

Recommandation : traiter la sortie invalide comme un incident distinct d'une limite de tours. Conserver le plafond de tours comme protection, pas comme objectif. Ne pas relever 1 M / 2 M ni la réserve de 12 000 pour ce cas. Si Morris veut plus de marge pour les lectures utiles, le faire après que la sortie structurée d'une question de rappel réussisse dans le plafond actuel. Les fourchettes 8–12 / 16–24 / 24–32 restent des hypothèses, pas un réglage.

## 14. Contexte

La fenêtre récente est bien de six messages COMPLETE, 160 caractères. Le message précédent dans le fil (ordinal 24) est la proposition de contrat d'audit, pas une synthèse de la solution. Les échanges de fond sont aux ordinaux 7, 9, 17 et 23, donc hors des six derniers ou tronqués. Nora avait les outils d'historique et a plutôt ouvert un document et découvert le dépôt. Le contexte court explique la nécessité de relire ; il n'est pas la cause de l'interruption, qui survient après ces lectures.

Recommandation : transmettre les messages récents complets dans une enveloppe bornée, et laisser les outils pour l'historique plus ancien. Ne pas construire un moteur de mémoire.

## 15. Matrice C01–C09

| Id | Statut | Constat |
| --- | --- | --- |
| C01 | CONFIRMED | Le corps persisté est la restitution partielle Studio. |
| C02 | CONFIRMED | Cause : `PROVIDER_SCHEMA_OR_OUTPUT`, pas MaxTurns. Champ Zod NON OBSERVÉ. |
| C03 | CONFIRMED | `continueWork = false` et plafonds courts coexistent. Ce tour n'a pas buté sur le plafond. |
| C04 | PARTIALLY CONFIRMED | L'enveloppe structurée est obligatoire et a été rejetée. Le champ fautif n'est pas stocké. |
| C05 | CONFIRMED | 6 × 160. Les échanges de fond ne sont pas dans cette fenêtre. |
| C06 | NOT OBSERVED sur ce tour | Pas de second appel : interruption avant les effets. Le mécanisme existe dans le code. |
| C07 | CONFIRMED dans le code | Si `getCognitiveWork` échoue, les compteurs repartent à zéro. Non déclenché ici. |
| C08 | PARTIALLY CONFIRMED | Sur ce tour, `resourcesJson` égale la somme des deux générations. Les lignes de corrélation n'ont pas de tokens. L'écart après restitution n'est pas observable ici. |
| C09 | CONFIRMED | Les tests au transport substitué ne montrent pas cet échec de schéma LIVE. |

## 16. Responsabilités

Nora devait comprendre, lire et répondre. Elle a lu, puis sa sortie finale n'a pas été admise. Studio devait protéger l'interruption. Il l'a fait, puis a rédigé la bulle à la place de Nora. Le Pilote a reçu une synthèse technique, pas un rappel.

## 17. KEEP / ADAPT / REMOVE

KEEP : SDK, outils, persistance, journal, autorité du Pilote, garde de ressources, contenu vide de `composeTechnicalBoundaryReply`.
ADAPT : la qualification structurée des questions ordinaires ; la fenêtre de contexte ; le classement qui mélange schéma invalide et limite de tours.
REMOVE (recommandé, non fait) : le remplacement du corps par `composeInvestigationPartialRestitution` sur le chemin suspendu. Conserver les sources dans le journal, pas dans la voix de Nora.
UNKNOWN : le champ de schéma rejeté.

## 18. Macro-lot proposé

Un seul lot : une question de rappel reçoit la voix de Nora, ou une interruption système distincte si la sortie est invalide. Studio ne rédige plus la bulle. Les lectures restent dans le journal. La fenêtre récente porte les messages complets dans une enveloppe bornée. Les plafonds de tours ne sont pas relevés tant que cet échec de schéma n'est pas compris. Pas neuf cycles.

## 19. Arbitrages Morris

1. Retirer la rédaction Studio sur suspension, oui ou non.
2. Alléger l'enveloppe structurée pour une question sans effet, oui ou non.
3. Relever les tours SDK, seulement après preuve que le schéma passe.
4. Taille de la fenêtre de messages récents complets.

## 20. Critères d'acceptation futurs

La même demande, sur ce projet, produit un rappel au nom de Nora, ou une bannière système qui nomme `PROVIDER_SCHEMA_OR_OUTPUT` sans phrase à la première personne. Le journal conserve le document CONSULTED et le dépôt DISCOVERED. Aucun second effet. Le travail n'est pas rouvert par le diagnostic.

## 21. Limites des preuves

Pas de rejeu. Chemin Zod absent des traces. Prose intermédiaire absente. Modèle appliqué non vérifié. Coût null. Les quatre échecs documentaires de révision restent préexistants et hors de ce tour.

## 22. Source DEV complète

https://github.com/mcleland147/sfia-workspace/commit/5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75
Arbre Next : `0e72c43ad65733125315cd5bf2fa42e55d8be803`
https://github.com/mcleland147/sfia-workspace/tree/5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75/projects/sfia-studio-next

## 23. RECETTE

PID 49313, SHA `d7308336`, build `9wEaE4oJwCrvn1ofMhYSS`, port 3200, login 200. Aucune action.

## 24. Verdict

DIAGNOSTIC PARTIAL — EVIDENCE GAPS EXPLICIT.
READY FOR MORRIS DESIGN REVIEW.
DEV COMPLETE SOURCE REMOTE VERIFIED.
Aucune correction réalisée. Aucune réception.

N05 ACCEPTED WITH RESERVES. CONVERSATIONAL WORKSTREAM OPEN. N06 NOT AUTHORIZED. AXE E DEFERRED AFTER N06. D06 DEFERRED. R24 SUPERSEDED. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
