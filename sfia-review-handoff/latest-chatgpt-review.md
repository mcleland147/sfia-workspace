# Revue ChatGPT — complétion de la conduite cognitive et conversationnelle de Nora

Date : 08/12/2026, 03h40 Europe/Paris.
Cycle : 8 — Delivery. Profil Critical. Complétion du macro-lot, pas un nouveau chantier.
Aucune modification RECETTE. Aucun appel Nora LIVE. Aucun dispatch Cursor.

## 1. Git Truth Check

Dépôt `mcleland147/sfia-workspace`.
Branche `fix/next-contract-reliability-experience`, alignée sur origin.
Entrée : `9e4bc73dc616cdc23183eed9e54e1752fc5f31fa`, parent `5e7a6e1e`.
Sortie : `9961f52fdb186803a55151e770630946d8fafd22`, parent `9e4bc73d`.
`origin/main` `48314eb3`. Document `a8f2ab5a`, blob du contrat `a6f1b4c3`.
RECETTE protégée `d7308336`, non touchée.
Handoff précédent `9ee279467b10c2a0b3a8ffa0f9481ab26e318c2e`, blob `294d1a0a`.
Worktree de construction propre, hors le pack local non versionné.

## 2. Sources

Partie III du contrat `a8f2ab5a`, sections 16 à 23, déjà lue au lot précédent et reprise pour les écarts B01 à B04.
Code au SHA `9e4bc73d` des chemins signalés, puis leurs consommateurs.

## 3. B01 — exclusivité

Écart confirmé. `run-nora-cognitive-turn.ts` écrivait « Plusieurs travaux cognitifs sont candidats… » dans le contenu et le `replyDraft`, avec le statut COMPLETE.

Correction : ce chemin ne produit plus de phrase. Le contenu assistant est vide. Le statut du tour est UNKNOWN, pas COMPLETE. Les choix de rattachement restent sur la qualification (`continueChoices`), avec `attachmentRecoveryEligible`. L'avis système dit que le choix se fait parmi les propositions, sans se présenter comme Nora.

Retirés, parce qu'ils ne faisaient plus que renvoyer vide, null ou false :

- `composeInvestigationPartialRestitution`
- `restitutionAfterEmptyInterrupt`
- `isTechnicalBoundaryNotice`

Le conducteur ne les appelle plus. La décision de ne pas prendre un fragment comme corps de document repose sur `streamingNotes` (`TECHNICAL_SEGMENT_BOUNDARY`, `SEGMENT_MAX_TURNS_BOUNDARY`), plus sur une phrase.

Deux phrases de pré-contact dans `nora-adapter.ts` (« Nora LIVE refusée… », « Nora boundary FAILED… ») ne sont plus mises dans le contenu. Le motif reste dans les notes.

## 4. B02 — validation des opérations

Écart confirmé. `acceptConversationalOutput` s'arrêtait à `safeParse` et pouvait rendre une enveloppe QUALIFIED sans passer par `validateNoraTurnQualification`.

Correction : après extraction du `replyDraft`, chaque intent est parsé. Un intent illisible est refusé, ainsi que ceux qui en dépendent. Le validateur existant est ensuite appelé. S'il accepte, ses refus isolés et la propagation aux dépendances sont conservés. S'il refuse le graphe (doublon, dépendance inconnue, cycle, conflit de proposition), les intents concernés reçoivent le motif et `effectIntents` ne les exécute pas. Le texte reste. Une opération indépendante et valide peut encore passer.

Preuve unitaire : un intent valide est admis ; un cycle, des identifiants dupliqués et un intent illisible à côté d'un intent valide ne laissent exécuter que ce qui est valide. `tests/unit/nora-conversational-conduct.test.ts`. Le Runner SDK substitué de `ml5-structured-output-failure.test.ts` passe encore : réponse conservée si le statut est inutilisable, rejet s'il n'y a pas de texte.

## 5. B03 — indépendance de la réponse

Le schéma LIVE reste un objet Zod, avec `replyDraft` et les champs d'opération encore nécessaires. `schemaVersion` et `status` ne sont pas exigés pour qu'une réponse existe. Le garde du Runner récupère le texte brut quand le schéma local échoue, puis passe par le validateur ci-dessus. Une sortie sans texte reste une interruption.

Ce n'est pas une preuve que le fournisseur livrera toujours un JSON récupérable. Le rejet du 07/12, champ exact non observé, n'est pas déclaré corrigé en LIVE.

## 6. B04 — ressources

`recordRestitutionResourceDelta` relit le travail, ajoute les tokens mesurés et n'écrit que si la révision lue est encore celle attendue. Trois essais. La même génération est reconnue par le marqueur `RESTITUTION_USAGE:<generationId>` et n'est pas comptée deux fois. Un usage null n'est pas écrit comme zéro : le résultat est `USAGE_UNKNOWN`. Un échec d'écriture n'est plus avalé : la note `COGNITIVE_USAGE_UNRECONCILED` est ajoutée au tour. L'effet déjà réalisé n'est pas annulé.

`finalizationOnly` est réécrit à chaque liaison du garde. Un appel suivant sans ce drapeau ne garde pas le droit de dépenser la réserve.

Preuve PostgreSQL : `tests/integration/nora-restitution-resource-cas.pg.test.ts`, 2 tests, base isolée `sfia_next_e2e`. 1000+40 et 200+10, seconde écriture de la même génération ignorée, révision avancée, usage inconnu laissé à 1000.

## 7. Acquis conservés

32 tours nominaux hors `TEST_BOUNDARY`. Sondes et restitution finale à 2 tours, restitution sans outils. Contexte récent 12 000 tokens estimés, messages complets. Contrat unique non injecté en texte intégral. Ressources illisibles : pas d'émission. Plafonds 1 M, 2 M, 120 et réserve 12 000 inchangés.

## 8. Matrice AC

| ID | Résultat de ce cycle | Niveau |
| --- | --- | --- |
| AC01 | Le service PostgreSQL conserve le texte du transport pour un dialogue simple. `nora-conversational-ownership.pg.test.ts`, 5 tests passés | PostgreSQL, transport fixture, pas LIVE |
| AC02 | Non exécuté | Réservé à Morris |
| AC03 | Non rejoué | Pas un nouveau parcours de lecture |
| AC04 | Création documentaire du test d'exclusivité : effet AVAILABLE, restitution Nora. Les quatre révisions historiques ne sont pas rouvertes | PostgreSQL fixture |
| AC05 | Non rejoué | Admission native inchangée |
| AC06 | Runner substitué et validateur : texte gardé, effet invalide non exécuté, absence de texte rejetée | SDK réel / transport substitué et déterministe |
| AC07 | Phrase de rattachement supprimée. Statut UNKNOWN, pas COMPLETE | Déterministe. Navigateur non conclu |
| AC08 | Plafond 32 et contexte couverts au lot précédent, non réouverts | Déterministe |
| AC09 | Cumul, anti-doublon et usage inconnu prouvés en PostgreSQL. Concurrence réelle à deux écrivains non jouée : le CAS de révision est le mécanisme | PostgreSQL |
| AC10 | Le test d'exclusivité garde le document si Nora ne restitue pas, sans phrase Studio | PostgreSQL |
| AC11 | Pas de nouvelle suite D5–D9 complète | Non PASS global |
| AC12 | Source, build et runtime ci-dessous | Git et fumée HTTP |

## 9. Navigateur

`tests/e2e/nora-conversational-ownership.spec.ts` a été lancé sur le serveur isolé du port 3101. Il a dépassé 120 secondes. La page du projet était ouverte, avec une bulle de création en fixture. Le test n'a pas atteint ses assertions. Résultat : NOT PASSED. Ce n'est pas un PASS.

## 10. Runtime

SHA `9961f52fdb186803a55151e770630946d8fafd22`.
Parent `9e4bc73dc616cdc23183eed9e54e1752fc5f31fa`.
https://github.com/mcleland147/sfia-workspace/commit/9961f52fdb186803a55151e770630946d8fafd22
Arbre dépôt `f9671f4645cde4fe19611136589592333e74794f`.
Arbre Next `22265f9963d739773134150e69e233eb9e2dfe00`.
Arbre web `a8ac8c880af6bd43bd1ec0c0478da8f17d07af79`.
Arbre web/src `893a99da6a094f7fd32209a5c55c22dfd79cd5c8`.
Build `Hakt59pGisw3LehKSjw5s`.
PID `8832`.
Cwd `/Users/morris/Projects/sfia-wt-next-dev-9961f52f/projects/sfia-studio-next/web`.
Port 3100. Login 200. Lane DEV. Cursor LIVE. GitHub REAL. Login de test et session auto désactivés.
Version `0.0.0-dev`. Schéma 032, aucune migration.
Rollback : arrêter 8832 et resservir `sfia-wt-next-dev-9e4bc73d`, build `Tqrmw58AAZYjdzo9B6QPw`.

## 11. RECETTE

Processus 985 toujours sur le port 3200. SHA servi `50c4bce3`, pas le SHA protégé `d7308336`. Divergence connue, non corrigée.
RECETTE RUNTIME DIVERGENCE — OPEN. SEPARATE MORRIS AUTHORIZATION REQUIRED.
L'isolation est réelle : autre processus, autre worktree, autre port. Ce lot n'a pas écrit dans cette base.

## 12. Verdict

NORA EXCLUSIVE CONVERSATIONAL OWNERSHIP IMPLEMENTED.
APPLICATIVE VALIDATION AND AUTHORITY PRESERVED.
COGNITIVE RESOURCE CONTINUITY VERIFIED.
NOMINAL SDK MAX TURNS 32 PRESERVED.
NO NEW COGNITIVE ENGINE.
DEV COMPLETE SOURCE PUBLISHED — REMOTE VERIFIED.
DEV CANDIDATE DELIVERED — BUILD IDENTITY VERIFIED.
READY FOR CHATGPT CRITICAL REVIEW.
MORRIS LIVE RECEPTION PENDING.
BROWSER SPEC NOT PASSED THIS CYCLE.

N05 ACCEPTED WITH RESERVES. CONVERSATIONAL WORKSTREAM OPEN. N06 NOT AUTHORIZED. AXE E DEFERRED AFTER N06. D06 DEFERRED. R24 SUPERSEDED. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
