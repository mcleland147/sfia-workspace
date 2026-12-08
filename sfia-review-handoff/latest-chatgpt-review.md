# Revue ChatGPT — conduite cognitive et conversationnelle de Nora

Date : 08/12/2026, 03h00 Europe/Paris.
Cycle : 8 — Delivery. Profil Critical. Macro-lot unique.
Aucune modification RECETTE. Aucun appel Nora LIVE. Aucun dispatch Cursor.

## 1. Mandat

GO Morris du 08/12/2026. Contrat `a8f2ab5a`, blob `a6f1b4c3`. Quatre arbitrages : exclusivité de Nora, qualification proportionnée, 32 tours nominaux, 12 000 tokens de contexte récent.

## 2. Git Truth Check

Branche `fix/next-contract-reliability-experience`. Base `5e7a6e1e`. Parent du candidat `5e7a6e1e`. HEAD publié `9e4bc73dc616cdc23183eed9e54e1752fc5f31fa`. `origin/main` `48314eb3`. RECETTE code protégée `d7308336`, non modifiée. Handoff de diagnostic `568e29e5`, blob `4bbeb1ac`. Document `a8f2ab5a` vérifié avant construction.

## 3. Sources lues

Partie III du référentiel, sections 16 à 23. Diagnostic `568e29e5`. Code de la chaîne conversationnelle au SHA de départ, puis le diff de ce lot.

## 4. Chaîne avant / après

Avant : une sortie structurée globale invalide vidait la réponse, puis Studio la remplaçait par `composeInvestigationPartialRestitution`. Le plafond SDK suivait `maxProviderCalls` (2/8/8). Le contexte récent était six extraits de 160 caractères.

Après : le texte affiché vient de Nora, ou il n'y a pas de bulle. Une réponse peut être conservée si un objet secondaire est invalide. Les effets invalides ne sont pas exécutés. Le plafond nominal est 32 tours. Les messages récents complets tiennent dans 12 000 tokens estimés. La restitution finale peut dépenser la réserve existante, sous 2 M.

## 5. Producteurs du texte Nora

Retirés du corps : `composeInvestigationPartialRestitution` (retourne une chaîne vide), `restitutionAfterEmptyInterrupt` (retourne null), `attachmentLimitQualification` (reply vide), `buildConserveOnlyQualification` (reply vide), message de suspension de ressource (contenu vide). `isTechnicalBoundaryNotice` ne lit plus le texte.

Conservés : le `replyDraft` de Nora, la poursuite `cognitiveContinueFromFacts`, les faits d'opération hors de la bulle, les bandeaux système.

## 6. KEEP / ADAPT / REMOVE

KEEP : SDK, outils, admissions, journal, autorité du Pilote, plafonds 1 M / 2 M / 120, réserve 12 000, `TEST_BOUNDARY`.
ADAPT : schéma LIVE, garde de restitution, contexte, comptage des ressources de restitution.
REMOVE : rédaction Studio sur interruption, suspension, conservation et rattachement.

## 7. Sortie retenue

`NoraTurnQualificationLiveOutputSchema` reste un objet Zod, sans `visualComposition`. `schemaVersion` et `status` ne sont plus obligatoires pour une réponse. `acceptConversationalOutput` garde `replyDraft` et écarte un intent ou une proposition invalides. Sans texte, le tour reste une interruption. Les qualifications historiques restent lisibles par le schéma complet. Pas de nouveau routeur.

## 8. Calibration

`maxTurnsForPolicy` retourne 32 pour tout profil qui n'est pas `TEST_BOUNDARY`. Les sondes de rattachement et la restitution finale restent à 2 tours, sans outils pour la restitution. `TEST_BOUNDARY` reste sur `maxProviderCalls`. La campagne expérimentale n'est plus le chemin nominal.

Preuve : `tests/unit/nora-conversational-conduct.test.ts`, `provisional-live-max-turns.test.ts`, `native-runner-32.integration.test.ts` (boucle substituée au-delà de huit tours, plafond 32).

## 9. Contexte

`selectRecentMessagesForContext` prend les messages COMPLETE les plus récents, hors message courant, dans 12 000 tokens estimés à un token pour trois caractères (majoration). Un message qui ne tient pas n'est pas tronqué : sa référence est indiquée et les outils d'historique restent le moyen de le lire. L'ordre chronologique est rétabli. Le contrat unique n'injecte plus son texte intégral : identité, version, et `read_project_contract`.

## 10. Ressources

F01 : si le travail est connu et que ses ressources ne se relisent pas, `cognitiveContinueFromFacts` ne contacte pas le fournisseur. Le texte déjà produit reste. `streamingNotes` = `COGNITIVE_RESOURCES_UNREADABLE`.
F02 : les tokens mesurés de la restitution sont ajoutés à `resourcesJson` du même travail. Un usage nul n'est pas écrit comme zéro. Les lignes de corrélation HTTP ne sont pas additionnées une seconde fois.
F03 : `finalizationOnly` permet à la restitution de dépenser la réserve de 12 000, sans dépasser 2 M et sans boucle d'outils. Une consultation ordinaire reste bloquée dans la réserve. Test `effective-output-bound.test.ts`.

## 11. Interruptions

Sans texte authentique, le message assistant reste vide et un avis système distinct est produit (`activityNotice`, et à la relecture un avis générique). Les motifs distinguent sortie structurée, plafond de tours, ressources, délai, accès et transport. Une phrase de Nora ne déclenche plus une suspension.

## 12. AC01–AC12

| ID | Résultat | Limite |
| --- | --- | --- |
| AC01 | Structure prouvée par le SDK substitué : une réponse sans qualification globale est acceptée | Pas de conversation LIVE |
| AC02 | Non exercé | Réception Morris |
| AC03 | Non rejoué dans ce lot | Lectures existantes inchangées dans leur contrat |
| AC04 | Les quatre échecs de révision ne sont pas rouverts ni desserrés | Non rejoués ici |
| AC05 | Contrat natif inchangé dans son admission | Pas de nouveau dispatch |
| AC06 | Prouvé : statut invalide, réponse conservée, intent rejeté non exécuté ; sans réponse, interruption | `ml5-structured-output-failure.test.ts` |
| AC07 | Les composeurs ne produisent plus de prose | Pas de parcours navigateur rejoué |
| AC08 | 32 tours nominaux, frontière de test distincte, enveloppe de contexte | Estimation de tokens, pas le compte fournisseur |
| AC09 | Garde 2 M et réserve rejoués ; restitution peut dépenser la réserve | Cumul PostgreSQL de la restitution non rejoué de bout en bout |
| AC10 | L'effet déjà commis n'est pas rappelé par la poursuite sans outils | Pas de nouveau cas PG d'interruption après effet |
| AC11 | Aucune admission propriétaire réécrite | Suite complète non relancée |
| AC12 | Source publiée, build servi, RECETTE intacte | Voir identité runtime |

## 13. Preuves exécutées

`tsc -p tsconfig.continuous-integration.json` : succès.
`next build` : succès, build `Tqrmw58AAZYjdzo9B6QPw`.
Vitest : conduite, politique, garde de ressources, sortie structurée, runner 32 tours.  Le runner 32 et les tests de sortie ont réussi après correction des oracles qui attendaient encore l'ancien plafond ou le rejet total d'une réponse utilisable.

Navigateur : non relancé. Le démon Docker local n'était plus joignable pour un serveur isolé. Aucune génération Nora LIVE.

## 14. Runtime DEV

Repository `mcleland147/sfia-workspace`.
Branche `fix/next-contract-reliability-experience`.
SHA `9e4bc73dc616cdc23183eed9e54e1752fc5f31fa`.
Parent `5e7a6e1e887d62dd03a1a78ae21b0eb3ddfadf75`.
Un commit.
https://github.com/mcleland147/sfia-workspace/commit/9e4bc73dc616cdc23183eed9e54e1752fc5f31fa
Arbre dépôt `a8fee961665e8d12874f657166c05b5c57eccc13`.
Arbre Next `fb1a94d7b5a55bdfda66aa1ff644cc1e8020ee74`.
Arbre web `ab34e6c7de9f56be4dd42b198d5df23306ddeba3`.
Arbre web/src `19979fa4ce48efc3d184e0101a243302baa9adc2`.
Build `Tqrmw58AAZYjdzo9B6QPw`.
PID `5101`.
Cwd `/Users/morris/Projects/sfia-wt-next-dev-9e4bc73d/projects/sfia-studio-next/web`.
Port 3100. Login 200. Lane DEV. Cursor LIVE. GitHub REAL. Login de test et session auto désactivés.
Version `0.0.0-dev`. Schéma 032, aucune migration.
Rollback : arrêter 5101 et resservir `sfia-wt-next-dev-5e7a6e1e`, build `0p_v0OuygCeSLxZ9xXx7S`.

## 15. RECETTE

Processus 985 toujours sur le port 3200. Worktree `sfia-wt-next-recette-50c4bce3`, SHA `50c4bce3`. Ce n'est pas le SHA protégé `d7308336`, qui reste sur origin et dans son worktree, non servi. Aucune action sur ce processus. La divergence de runtime RECETTE était déjà là avant ce lot. Elle est observée, pas corrigée.

## 16. Réserves

La réception du rappel Notion reste à faire par Morris. Le champ Zod du 07/12 reste non observé. L'estimation de contexte n'est pas le compteur fournisseur. Les quatre échecs documentaires de révision restent préexistants. Le navigateur n'a pas été rejoué.

## 17. Verdict

NORA COGNITIVE AND CONVERSATIONAL CONDUCT IMPLEMENTED.
NORA EXCLUSIVE CONVERSATIONAL OWNERSHIP IMPLEMENTED.
PROPORTIONATE STRUCTURED OUTPUT IMPLEMENTED.
NOMINAL SDK MAX TURNS 32 VERIFIED.
RECENT CONVERSATIONAL CONTEXT IMPLEMENTED.
COGNITIVE RESOURCE CONTINUITY VERIFIED.
APPLICATIVE AUTHORITY PRESERVED.
NO NEW COGNITIVE ENGINE.
DEV COMPLETE SOURCE PUBLISHED — REMOTE VERIFIED.
DEV CANDIDATE DELIVERED — BUILD IDENTITY VERIFIED.
READY FOR CHATGPT CRITICAL REVIEW.
MORRIS LIVE RECEPTION PENDING.

N05 ACCEPTED WITH RESERVES. CONVERSATIONAL WORKSTREAM OPEN UNTIL MORRIS LIVE RECEPTION. N06 NOT AUTHORIZED. AXE E DEFERRED AFTER N06. D06 DEFERRED. R24 SUPERSEDED. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
