# Revue ChatGPT — intégrité des usages et des refus, livraison DEV

Date : 08/12/2026, 04h05 Europe/Paris.
Cycle : 8 — Delivery. Profil Critical. Correctif du macro-lot existant.
Aucune modification RECETTE. Aucun appel Nora LIVE. Aucun dispatch Cursor.
Les données de Morris n'ont pas été réinitialisées.

## 1. Git Truth Check

Dépôt `mcleland147/sfia-workspace`.
Branche `fix/next-contract-reliability-experience`, alignée sur origin.
Entrée `9961f52fdb186803a55151e770630946d8fafd22`, parent `9e4bc73d`.
Sortie `2e488ab046abfb62a178e2fdf1a6bdf7b049bb00`, parent `9961f52f`.
`origin/main` `48314eb3`. Contrat `a8f2ab5a`, blob `a6f1b4c3`.
RECETTE protégée `d7308336`, non touchée.
Handoff précédent `afd68d1c0606bdb0a749dc478ddfa4032e0979bb`, blob `8d8e6c30`.

## 2. Écart de comptabilité

Au SHA `9961f52f`, `cognitiveContinueFromFacts` ajoutait `COGNITIVE_USAGE_UNKNOWN` ou `COGNITIVE_USAGE_UNRECONCILED` seulement dans `streamingNotes`. La reprise lisait `resources.limits`. Le garde ne voyait donc pas l'échec.

Correction. `CognitiveResources` porte désormais `usageReconciliation` (`RECONCILED`, `UNKNOWN`, `PARTIAL`, `UNRECONCILED`) et `accountedRestitutionGenerations`. Ces champs ne passent pas par la liste de diagnostics coupée à 40.

`recordRestitutionResourceDelta` écrit les tokens et l'identité de génération dans le même CAS de révision. Un usage null ne change pas les compteurs et marque `UNKNOWN`. Après trois conflits, le travail est marqué `UNRECONCILED` sans ajouter de tokens. `service.ts` et `intent-conduction.ts` rappellent ce marquage s'ils voient la note. `run-nora-cognitive-turn.ts`, le service et la conduction lisent `usageReconciliationFlags` avant la prochaine émission. Un travail `UNKNOWN` ou `UNRECONCILED` refuse l'émission. Un autre travail n'est pas concerné.

Preuve PostgreSQL, base isolée `sfia_next_e2e` : 1 000 + 40, la même génération ignorée même après vidage de `limits`, usage null laissé à 1 000 avec `usageReconciliation=UNKNOWN`. `tests/integration/nora-restitution-resource-cas.pg.test.ts`.

## 3. Idempotence

L'identité durable est `accountedRestitutionGenerations`, pas le marqueur dans `limits`. La liste de 40 diagnostics ne décide plus du double comptage. Aucune table nouvelle. Aucune migration.

## 4. Refus tronqués

`refusalRows` et `intentAdmissionRefusals` restent limités à 12 motifs. `dropUndiagnosedRefusals` retire de `intents` toute intention qui devait être refusée et dont le motif n'est plus dans la liste, ainsi que celles qui en dépendent. `effectIntents` ne peut donc pas l'exécuter. Le texte de Nora reste.

Le même retrait est appliqué après `refuseUnestablishedHumanActs` et `applyDocumentProposalIsolation`.

Preuve : un cycle de 13 intentions garde le texte, n'exécute rien, et toute intention restante est dans la liste des refus. Une intention valide à côté d'une intention illisible reste admise. `tests/unit/nora-conversational-conduct.test.ts`, 14 tests passés.

## 5. Navigateur

Le scénario `nora-conversational-ownership.spec.ts` du cycle précédent a dépassé 120 secondes. La capture montrait la première réponse fixture déjà affichée, le second texte encore dans le champ, et le bouton Envoyer désactivé pendant « Chargement du contexte projet ». Le clic attendait un bouton activé. Ce n'est pas une bulle rédigée par Studio. Le scénario n'a pas été relancé dans ce cycle. Réserve : BROWSER QUALIFICATION PENDING — MANUAL MORRIS RECEPTION REQUIRED.

## 6. Runtime servi

SHA `2e488ab046abfb62a178e2fdf1a6bdf7b049bb00`.
https://github.com/mcleland147/sfia-workspace/commit/2e488ab046abfb62a178e2fdf1a6bdf7b049bb00
Arbre dépôt `9fb5d99361b18234a2bda15c2dbd7242c9bd27af`.
Arbre Next `de26da0d196f0d6841f297e1b6386eceaac1fb77`.
Arbre web `bf93ae971205fd461846d4cde248a49ccd2b2fcb`.
Arbre web/src `b5c3465c92c52d4c1563a30f31aef3dc3d63ac9f`.
Build `IXUavwkq4cofn6jXq1Gsg`.
PID `11079`.
Cwd `/Users/morris/Projects/sfia-wt-next-dev-2e488ab0/projects/sfia-studio-next/web`.
http://127.0.0.1:3100 login 200. `/api/portfolio` sans session : 401.
Lane DEV. Cursor LIVE. GitHub REAL. Login de test et session auto désactivés.
Version `0.0.0-dev`. Schéma 032, aucune migration.
Rollback : arrêter 11079 et resservir `sfia-wt-next-dev-9961f52f`, build `Hakt59pGisw3LehKSjw5s`.

## 7. RECETTE

Processus 985, port 3200, SHA `50c4bce3`. Pas le SHA protégé `d7308336`. Divergence connue, non corrigée.
RECETTE RUNTIME DIVERGENCE — OPEN. SEPARATE MORRIS AUTHORIZATION REQUIRED.
Autre processus, autre worktree, autre port. Ce lot n'a pas écrit dans cette base.

## 8. Matrice AC utile

AC06 et l'intégrité des refus : prouvés par le test unitaire du cycle de 13.
AC09 : prouvé en PostgreSQL pour le cumul, le doublon durable et l'usage inconnu.
AC01, AC04, AC10 : preuves PostgreSQL du cycle précédent, non rejouées ici.
AC02 : non exécuté, réservé à Morris.
AC08 : 32 tours et contexte conservés, non recalibrés.
Navigateur : non conclu.

## 9. Verdict

COGNITIVE USAGE CONTINUITY VERIFIED.
RESTITUTION ACCOUNTING IDEMPOTENCY VERIFIED.
APPLICATIVE REFUSAL INTEGRITY VERIFIED.
NORA EXCLUSIVE CONVERSATIONAL OWNERSHIP PRESERVED.
NOMINAL SDK MAX TURNS 32 PRESERVED.
RECENT CONVERSATIONAL CONTEXT PRESERVED.
NO NEW COGNITIVE ENGINE.
DEV COMPLETE SOURCE PUBLISHED — REMOTE VERIFIED.
DEV CANDIDATE DELIVERED — BUILD IDENTITY VERIFIED.
DEV AVAILABLE FOR MORRIS RETEST — HTTP://127.0.0.1:3100.
READY FOR CHATGPT FINAL TECHNICAL REVIEW.
MORRIS LIVE RECEPTION PENDING.
BROWSER QUALIFICATION PENDING — MANUAL MORRIS RECEPTION REQUIRED.

N05 ACCEPTED WITH RESERVES. CONVERSATIONAL WORKSTREAM OPEN. N06 NOT AUTHORIZED. AXE E DEFERRED AFTER N06. D06 DEFERRED. R24 SUPERSEDED. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
