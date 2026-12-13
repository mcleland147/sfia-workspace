# N07 — PR readiness

Date : 2026-12-14 00:56 CET
Cycle : 13 — PR readiness. Profil STANDARD. Typologie RUN. SFIA v2.6. SEF v0.2.
Jalon R5. Macro-lot ML5. Capacité N07.

La PR n'est pas ouverte dans ce cycle.

## Décision d'entrée

N07 ACCEPTED WITH RESERVES — MORRIS FINAL ACCEPTANCE, 14/12/2026, sur le candidat runtime b32517a53a0293bb3ca934e330e56790505ecaec.
Cycles 1 à 4 reçus avec réserves. Lots A et B reçus avec réserves.
Menu secondaire PASS. Alignement Consulter PASS. VIS-04 CLOSED.
COG-01 LIVE HQA ACCEPTED — PROCURA OBSERVED SCENARIO.
La consolidation documentaire a été faite directement sur Git par ChatGPT. Ce cycle vérifie la readiness et prépare le résumé de PR.

## Git Truth

Repository mcleland147/sfia-workspace. Remote origin unique.
Branche feat/next-realization-bilan.
Entrée locale : b32517a53a0293bb3ca934e330e56790505ecaec, arbre de travail propre hormis .tmp-sfia-review/.
Distant consolidé : 6bf97738929a7dbb7f1e84958a97ff472133fab5.
Alignement : fast-forward uniquement. HEAD local et origin/feat/next-realization-bilan sont ce SHA.
origin/main : 3532536d2a224611e99ea77f83d17d3880c1f7ca, ancêtre. 0 commit derrière, 39 commits devant.
Branche documentaire d'origine : 354b1c94345f0178dcc89de851d55230e69322b7, non mergée séparément.
Handoff de qualification : 0caebb1cbb4a0da763ce09e74c87c00296e52da6, blob 5e81e0725424339dbf1246d9c12a9fe3a5c6467a.
Aucun amend, rebase, reset, force push, push de la branche technique, PR ou merge dans ce cycle.

## Sources lues

Routing guide blob 3315bbae4757ad42255d16cba47d9e32be2a7842.
Template v2.6 blob f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1, §6.11.
Templates de readiness et de résumé de PR présents sur main : blobs bd93622d0fa61c4bb7ae5547bf03747ff1f093f4 et d28608df74713350c66d05dfa7968c0a1d4ebaa7.
ENV-01 blob 5d5fa3e50b10060bf9161bac5d22e6650819c477.
Versioning blob 8bc93e0fafac0f981c446e978a37f5f93d183875.
Roadmap du candidat consolidé, suivi N07 §13, registre §31, suivi ML5 §61, dossier V0.14.

## Consolidation documentaire

Douze commits documentaires après le runtime reçu. Onze fichiers. Aucun fichier sous web/.

Blob du dossier d'architecture : f3f97cb6c5bd4bbba132236d8070c032b2f0037e, conforme à l'attendu. Le dossier est ajouté sur la branche technique. Il reste une référence de conception historique, pas un statut ADOPTED.

Le suivi détaillé N07 est présent. La réception globale est consignée au §13 du suivi, au §31 du registre et au §61 du macro-lot. VIS-04 y est CLOSED. Les réserves COG-LIVE-300K, PERF-01, provenance sans empreinte, Runner SDK, compléments LIVE, ENV-01, les 119 diagnostics, TRA-01, CA07/S6 et N05/N06 sont conservées. Les annexes D13–D16 et les checkpoints antérieurs du macro-lot restent historiques. La Roadmap ouvre sur « N07 reçu, intégration Git en attente » et ne déclare pas N07 mergé ni adopté. Les mentions MERGED ON MAIN qui subsistent concernent N05/N06 déjà intégrés.

suivi-travaux-bilan-realisation.md est désormais sur la branche technique. La branche documentaire 354b1c94 n'est pas mergée à part.

## Identité runtime

Arbre web de b32517a5 : 4c2ddb9931707913885d31ea20c457b5e9bb6bf9.
Arbre web de 6bf97738 : identique.
RECETTE observée, non modifiée : http://127.0.0.1:3200, PID 48544, cwd du worktree qualify, SHA b32517a53, BUILD_ID 0s1_WdjA4fo4UekEBeRZ2, next start, /login 200, /api/projects 404.
DEV observé, non modifié : PID 95067, port 3100.
Version technique 0.0.0-dev. Aucun fichier de migration dans le différentiel. Aucun tag. NO RELEASE. STABLE NOT AVAILABLE.

Les preuves du cycle 4 restent applicables : le différentiel postérieur est exclusivement documentaire.

## Différentiel cumulé main...HEAD

39 commits. 62 fichiers. +8719 / −318.
Classification : 43 fichiers de code, 8 fichiers de tests, 11 fichiers de documentation.
Tous sous projects/sfia-studio-next/.
Aucun fichier hors Studio Next. Aucune migration. Aucun secret correspondant aux motifs recherchés. Le nom tokens.css a été écarté comme faux positif.
Aucun staged. Seul .tmp-sfia-review/ est non versionné.

Intégration prospective : main est ancêtre, 0 commit derrière. git merge-tree ne signale pas de conflit de contenu. Le seul motif CONFLICT relevé est le code d'erreur STALE_ANALYSIS_NOT_ATTACHED, déjà dans le source. Le résultat d'un merge commit serait l'arbre du HEAD consolidé, donc l'arbre web reçu 4c2ddb99. Aucun merge n'a été exécuté.

## Preuves capitalisées

15 tests ciblés PASS. 20 tests PostgreSQL PASS au premier passage. Typecheck du delta source PASS. Lint ciblé PASS. Build de production PASS, BUILD_ID 0s1_WdjA4fo4UekEBeRZ2. Recette humaine finale PASS sur le menu et l'alignement. Aucune campagne ML5 relancée. Aucun résultat de CI inventé : la CI sera lue sur le SHA de la PR ouverte.

## Réserves conservées

VIS-04 CLOSED.
COG-01 accepté sur le scénario Procura observé. COG-LIVE-300K NOT RUN.
PERF-01 accepté en usage, mesures techniques non établies.
Provenance historique sans empreinte : limite de preuve.
Runner SDK réel, compléments et rectification LIVE : partiels.
ENV-01 : restauration complète non exécutée. L'archive du cycle 4 reste lisible, pas restaurée.
119 diagnostics TypeScript historiques.
TRA-01 et CA07/S6 différés.
Réserves N05/N06 maintenues.
Ces réserves ne sont pas des travaux préalables au merge.

## Titre et corps de PR préparés

Titre : feat(next): integrate N07 realization bilan
Base : main
Head : feat/next-realization-bilan
HEAD à ouvrir : 6bf97738929a7dbb7f1e84958a97ff472133fab5
Le runtime reçu est b32517a53. Les douze commits suivants sont documentaires. L'arbre web ne change pas.

Corps :

## Summary

- N07 permet au Pilote de demander un bilan à Nora après une réalisation, de recevoir une réponse terminale, de consulter le même bilan canonique depuis Résultats & preuves et Travail, et d'ouvrir les pièces autorisées sans réécrire l'historique.
- Quatre cycles : autonomie de consultation, persistance canonique d'un bilan par tentative, restitution et parcours, qualification intégrée.
- Morris a reçu N07 avec réserves le 14/12/2026 sur le candidat runtime b32517a53a0293bb3ca934e330e56790505ecaec, arbre web 4c2ddb9931707913885d31ea20c457b5e9bb6bf9, RECETTE port 3200, BUILD_ID 0s1_WdjA4fo4UekEBeRZ2.
- Le HEAD 6bf97738929a7dbb7f1e84958a97ff472133fab5 ajoute uniquement la consolidation documentaire. Il n'est pas encore mergé.

## Test plan

- [ ] Vérifier que la PR compare main 3532536d et feat/next-realization-bilan 6bf97738.
- [ ] Vérifier l'arbre web 4c2ddb9931707913885d31ea20c457b5e9bb6bf9.
- [ ] Lire la CI sur le SHA exact de la PR. Ne pas reporter les résultats du cycle 4 comme une CI de PR.
- [ ] Confirmer l'absence de conflit et de migration.
- [ ] Merge commit classique, sans auto-merge, sous GO Morris.
- [ ] Contrôle post-merge sur le commit réellement intégré.

## Réserves acceptées

- COG-01 est accepté sur le scénario Procura observé. La mobilisation naturelle au-delà de 300 000 caractères reste NOT RUN.
- PERF-01 est accepté en usage. Les durées ne sont pas mesurées.
- Une référence historique sans empreinte n'établit pas l'identité du contenu.
- Runner SDK réel, compléments et rectification LIVE restent partiels.
- TRA-01 et CA07/S6 restent différés. N08 n'est pas ouvert.
- Version 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Gates préparés, non exécutés

Ouverture de PR autorisée par ce rapport, puis contrôle du head et de la base, CI Next, required checks, absence de conflit, revue du SHA, merge sous GO Morris, contrôle post-merge et CI du commit intégré. Recommandation : merge commit, comme les PR #701 à #704. Pas d'auto-merge. Pas de contournement de protection. N08 après intégration vérifiée, pas dans ce cycle.

## Commits

6bf977389 docs(next): record factual N07 acceptance checkpoint
30861075b docs(next): preserve prior delivery heading as historical checkpoint
64b6d8370 docs(next): record N07 final acceptance in results and evidence
e20dc679f docs(next): record N07 final acceptance in contexte-et-conduite-gouvernee-de-nora.md
498c72dcf docs(next): record N07 final acceptance in contrat-technique-travail-avec-nora.md
5930ccee7 docs(next): record N07 final acceptance in conducteur-cognitif-et-production-nora.md
df045ff0c docs(next): record N07 final acceptance in dossier-qualification-integree.md
93bbe1a27 docs(next): record N07 final acceptance in delivery-history.md
9a3baead7 docs(next): reconcile N07 acceptance and suivi-macro-lot.md
fab7a4c9b docs(next): reconcile N07 acceptance and registre-anomalies-simplification-realisation.md
7b6f82d56 docs(next): preserve N07 suivi-travaux-bilan-realisation.md
fe708b524 docs(next): preserve N07 dossier-architecture-bilan-realisation.md
b32517a53 fix(next): qualify the exact consultation shown on a piece
346376666 fix(next): attach a consultation only to the exact piece
a93a442e9 fix(next): keep the bilan readable across the full panel
0b69d75dc fix(next): open a production only at one exact git identity
cbcc29dc6 fix(next): read the realization bilan in one consultation panel
53f6b44bb fix(next): separate the bilan result from Nora's reply
9ceaf2f84 fix(next): keep project opening from rereading every bilan
da0288552 fix(next): bind workspace bilan sources to the owning attempt
7aab6522b fix(next): share one bilan reading and stop hiding an existing bilan
166cac546 fix(next): resolve recorded d8 sources when reading a bilan
1622a335c fix(next): keep one results surface and record the reply mask
734a70133 docs(next): record the RECETTE delivery of the realization bilan
3592043f2 fix(next): withhold a reply that depends on a restricted bilan
5f2394697 fix(next): show the held SDK report from the bilan sources tab
76b28257f fix(next): open the recorded bilan from the conversation
37f83c4ec docs(next): note the canonical bilan reading on the results surface
daf8d9f3f fix(next): protect consulted bilan sources and read them in one place
d73a2c5ea test(next): restore access to a complementary bilan source
21cb2a5bc fix(next): make the stored bilan admission the write authority
bcd5b286f test(next): race concurrent bilan complements and rectifications
c97cecd7c fix(next): bind bilan writes to the admitted turn operation
9dd8b5cfe test(next): withhold bilan text when repository access is gone
24b6a4a9e test(next): prove a canonical bilan survives analysis attach and requalification
2b88adb26 fix(next): keep a realization bilan distinct from a studio judgment
c43f7c3a8 feat(next): record a canonical realization bilan without a studio verdict
6c221e8f7 fix(next): bind consultation extensions to an observed read limit
f0d4342ba feat(next): open autonomous consultation inside the existing envelope

## Fichiers

M	projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
M	projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
M	projects/sfia-studio-next/conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md
M	projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
A	projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/dossier-architecture-bilan-realisation.md
M	projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
M	projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
A	projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-travaux-bilan-realisation.md
M	projects/sfia-studio-next/construction/delivery-history.md
M	projects/sfia-studio-next/governance/roadmap.md
M	projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
A	projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/bilan/route.ts
M	projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
M	projects/sfia-studio-next/web/src/app/api/projects/[projectId]/route.ts
M	projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
A	projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
A	projects/sfia-studio-next/web/src/components/figma/ConsultationWindow.tsx
M	projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
M	projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
M	projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
M	projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
M	projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
M	projects/sfia-studio-next/web/src/components/figma/TravailViewer.tsx
A	projects/sfia-studio-next/web/src/components/figma/bilan-draft.ts
M	projects/sfia-studio-next/web/src/components/figma/tokens.css
M	projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
M	projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
A	projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts
A	projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
M	projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
A	projects/sfia-studio-next/web/src/domains/conversation/decision-read-tools.ts
M	projects/sfia-studio-next/web/src/domains/conversation/dossier-composer-attachment.ts
M	projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
A	projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
M	projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
M	projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
M	projects/sfia-studio-next/web/src/domains/conversation/service.ts
A	projects/sfia-studio-next/web/src/domains/conversation/trajectory-read-tools.ts
M	projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
M	projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
M	projects/sfia-studio-next/web/src/domains/conversation/visual-composition.ts
M	projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
M	projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
M	projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
M	projects/sfia-studio-next/web/src/domains/integrations/authorization-service.ts
A	projects/sfia-studio-next/web/src/domains/integrations/request-resolution-cache.ts
M	projects/sfia-studio-next/web/src/domains/integrations/resource-service.ts
M	projects/sfia-studio-next/web/src/domains/knowledge/derived-consultation.ts
M	projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
M	projects/sfia-studio-next/web/src/domains/proofs/d8-path-confine.ts
A	projects/sfia-studio-next/web/src/domains/proofs/piece-consultation.ts
M	projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
A	projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
M	projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
A	projects/sfia-studio-next/web/tests/integration/consultation-autonomy.pg.test.ts
M	projects/sfia-studio-next/web/tests/integration/ml5-c24-fencing-lease.pg.test.ts
A	projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
A	projects/sfia-studio-next/web/tests/unit/bilan-draft.test.ts
A	projects/sfia-studio-next/web/tests/unit/canonical-bilan-presentation.test.ts
A	projects/sfia-studio-next/web/tests/unit/canonical-bilan-selection.test.ts
A	projects/sfia-studio-next/web/tests/unit/consultation-autonomy.test.ts
M	projects/sfia-studio-next/web/tests/unit/ml5-c13-d8-path-confine.test.ts

## Verdict

READY FOR PR WITH RESERVES.
N07 INTEGRATION PENDING.
N08 NOT RUN. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
