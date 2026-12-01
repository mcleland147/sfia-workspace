# Review Pack FULL — LOT 3 / C2B — finalisation de l'analyse cognitive

Cycle 8 Delivery, profil Critical, typologie INC. Branche produit `sfia/next-ml5-integrated-delivery-20261123`.
Livraison `DELIV-2026-12-01-ML5-L3-C2B-FINALIZATION`. Version technique `0.0.0-dev`. Classe NO RELEASE.
CI NOT RUN — BY MANDATE.

HEAD initial `13fe295374112d1e3b94a66e1f952fdb69806e9e`.
Parent initial `49b5c2f552b77294d8d9fb9ae636eaf9dacccf1d`.
Arbre initial `14c5eab5d9502e35c10500f72fe49ba579deb068`.
Arbre web initial `a41aee34e6ff8142a8c8799762c18bb2cb37ced3`.
Base main et merge-base `997897fd7cf914771e7d08e8030dc7123fab7d25`.
HEAD publié et servi `b905021dd136591a64d5025ab64b8e980eb1fa53`.
Parent publié `ed8ceba9e948fd54aa1698dec80d0fdab2857091`.
Arbre publié `b797fc6f33444f8f97264f6f9950c15a2e63ca04`.
Arbre web publié `342135c3240aa8e3c4f0699cb020aa8bf644364e`.
Premier commit de ce cycle, remplacé comme candidat servi : `ed8ceba9e948fd54aa1698dec80d0fdab2857091`, parent `13fe2953`, arbre `48a86fc2ec471e1b1902457f1e1736430e499461`, arbre web `8246f709b67b8b5b02a3550ec778c71fa2da8689`.

Branche documentaire consultée sans fusion : `docs/next-openai-studio-convergence-20261126` à `5bedc99a1fbdc9ed4af04ce377686ad4dd12bf92`.
Handoff d'entrée : `sfia/review-handoff` à `8ccbac8c34baecf7e772925e64e6f79af9b551d2`, blob `18670190de01ac0a9ae047248d94f332e332bd13`.

## Verdict

LOT 3 / C2B — READY WITH DOCUMENTED RESERVES

Les quatre corrections sont construites et exercées sur les propriétaires du parcours. Le candidat servi est `b905021d`, build `zI9MEqwwASLR42AB6u6Jd`, sur `http://127.0.0.1:3100`. Le second démarrage n'a pas modifié les 51 tentatives ni les 23 qualifications. Le premier démarrage, sur `ed8ceba9`, a mis à jour l'horodatage d'une tentative historique ambiguë avant que le maintien ne couvre ce chemin. Cette ligne n'a pas été corrigée. C3 n'est pas commencé.

## Sources lues pour ce cycle

- `method/sfia-fast-track/core/sfia-cycle-routing-guide.md`, blob `3315bbae4757ad42255d16cba47d9e32be2a7842`, §4.3.0b. Conséquence : lane DEV seule, version `0.0.0-dev`, pas d'écriture RECETTE.
- `prompts/templates/sfia-cycle-execution-template.md`, blob `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`, §6.7, §6.8 et §6.16. Conséquence : pas de secret, pas de second moteur, substitution limitée à la frontière fournisseur, DETERMINISTIC PROVEN n'est pas READY FOR REAL.
- Conception à `5bedc99a`, `construction/convergence-realisation-gouvernee-et-resultats.md` v0.19, §6.7 et §9.2.3. Conséquence : un propriétaire D8/D3, Nora lit les restitutions par le conducteur existant, pas de certification, pas de migration, C3 non construit.
- Handoff C2B à `8ccbac8c`, sections verdict, sources, CR-C2A-05, CR-C2A-06, outils, persistance, contrat C3 et tableau AC-01 à AC-06. Conséquence : les preuves qui injectaient un contenu ou un `replyText` ne sont pas reprises comme preuve du parcours nominal.
- Code propriétaire à `13fe2953` puis les modifications de ce cycle : lecteurs Git, analyse, route de qualification, restitution autonome, supervision, instrumentation.

La doctrine 30, 33, 34, 35 et 37 et la méthodologie Figma v1.2 n'ont pas été relues. Aucun fichier de doctrine, de gouvernance normative ou de Figma n'a été modifié. Aucune surface UI n'a été modifiée.

## CR-C2B-01 — lecture au commit exact

`readHeldProduction` ne renvoie plus un contenu stocké sur la tentative. Une disponibilité rejetée, incohérente ou inaccessible est refusée même si une chaîne est présente. Sans SHA, le journal dit `FOUND` et « reference identified — commit absent ». Sans dépôt résolu, `FOUND` et « reference identified — repository unresolved ». Sinon le serveur résout le dépôt depuis le plan ou la restitution, exige un rattachement `ATTACHED`, `ACTIVE` et `CONNECTED`, puis appelle `readGitCommit` et `readGitFile` à ce SHA et à ce chemin. Un contenu vide, binaire ou trop grand est `PARTIAL` avec « content partial — not consulted ». Une lecture texte est `CONSULTED` avec « content consulted at exact commit ». Un détachement ou un SHA divergent est `DENIED`.

La requalification passe par ce lecteur. Seule une couverture `CONSULTED` fournit le texte à `integrateConsultedProof`. Un critère dont l'énoncé porte sur le runtime, l'exécution ou le comportement observé n'est pas vérifié par un texte statique. La limite est alors `STATIC_CONTENT_IS_NOT_RUNTIME`.

Appelant produit : le collecteur de `triple-restitution.ts` persiste le chemin, le SHA, la disponibilité et le motif, pas le contenu. La route de qualification appelle `readHeldProduction`.

## CR-C2B-02 — un propriétaire

`analyzePersistedRealization` charge la qualification persistée. L'identité `pending` est refusée. Il lit le snapshot `STUDIO_SNAPSHOT`, refuse si un avis `NORA_COGNITIVE` ou `NORA_SUBSTITUTE` porte déjà ce snapshot, contrôle `resolveStudioRestitutionAccess`, charge la tentative, l'empreinte et la préparation, puis appelle `runNoraCognitiveTurn` avec `operationId` `d8-nora-${attemptId}`, le scope d'outils et `maxSegmentsThisInvocation` 1. La provenance est `NORA_COGNITIVE` seulement si le mode est `openai-agents-sdk-live`. Sinon elle est `NORA_SUBSTITUTE`. Seul un statut `sourced` est attaché.

Le chemin autonome appelle cette fonction quand l'avis structuré est absent. La route explicite l'appelle après l'insertion ou la requalification. Les deux ne réécrivent pas l'analyse déjà attachée.

La politique cognitive autorise `read_authorized_contract`, `read_sdk_original_report`, `read_held_production` et `read_studio_qualification`. L'adaptateur monte ces outils. Sous `STUDIO_NORA_SIMULATED_PROVIDER`, `generateNoraReply` exécute `executeRealizationToolPlan` avant de rendre le texte substitué. Le plan appelle `list_realization_evidence`, le contrat, le rapport SDK, le handoff, la qualification, puis `read_held_production` pour chaque production. L'invocation SDK est `invoke({}, JSON.stringify(args))`. Aucune clé fournisseur n'est chargée. `SFIA_REALIZATION_ANALYSIS_LIVE` n'est pas activé.

## CR-C2B-03 — sources, attachement, reprise

`refEstablished` compare la référence à l'identité exacte du journal, ou à l'identité après le préfixe `d8:tool:`, et seulement s'il y a une seule entrée consultée. Une liste vide ou aucune référence établie donne `NO_ESTABLISHED_CONSULTATION`. `conformityProven`, `adopted` ou `morrisAcceptance` donne `COGNITIVE_CLAIM_NOT_AUTHORITY`. Une pièce partielle conserve `PARTIAL_CONSULTATION`.

`attachValidatedRealizationAnalysis` refuse `pending`, un snapshot divergent, un pilote, un projet ou une tentative différents, et un `updatedAt` qui n'est plus celui observé. Un avis `NORA_COGNITIVE` ou `NORA_SUBSTITUTE` n'est pas remplacé par une synthèse, une absence ou une analyse incomplète. L'écriture reste la ligne `REALIZATION_ANALYSIS:` dans `limitsJson`. Pas de nouvelle table.

`hasAvis` n'est vrai que pour `NORA_COGNITIVE` ou `NORA_SUBSTITUTE`. Une synthèse Studio ne ferme pas l'analyse. Le marqueur Markdown n'est pas une preuve LIVE. Aucune reprise n'est déclenchée par un GET.

Limite de preuve : le test de ce cycle refuse la liste vide, la référence inventée, la référence ambiguë `note` et le claim d'autorité, puis conserve l'avis valide. Le test C2B précédent refuse encore, par `attachValidatedRealizationAnalysis`, une synthèse qui remplacerait un avis et un snapshot obsolète. La modification concurrente de `updatedAt` pendant l'appel fournisseur et la reprise autonome d'un dossier qui ne contiendrait qu'une synthèse n'ont pas de fixture propre dans ce cycle. Le code les traite par le même verrou et par `hasAvis`.

## CR-C2B-04 — lecture destinée à C3

`loadRealizationAnalysisForContinuity` revérifie `resolveStudioRestitutionAccess`. Si le contenu n'est plus autorisé, `analysis` est nul et `contentAccess` vaut `restricted`. La ligne stockée reste. Les identités de qualification, de tentative et de snapshot sont rendues. Aucun appel cognitif. C3 n'est pas implémenté.

## Démarrage DEV

`devHistoricalStartupHeld` est vrai lorsque `STUDIO_LANE=DEV` et que `SFIA_DEV_STARTUP_HOLD` n'est ni `off` ni `0`. Les autres lanes ne sont pas tenues. Le maintien est réversible.

Sous ce maintien :

- `resumeIncompleteRestitutions` retourne immédiatement sans recollecte.
- `resumeAuthorizedAttemptsWithoutEffect` retourne sans dispatch.
- `resumeDispatchedLiveSupervisors` ignore toute tentative qui n'est pas `DISPATCHED`. Une tentative `AMBIGUOUS` historique n'ouvre plus de superviseur. Une tentative encore `DISPATCHED` peut rester observée. Aucun second système de reprise. Le mode visual-reference n'est pas utilisé.

Le premier serveur, build `n_xhyXDw3f7rMzixxrcBC`, SHA `ed8ceba9`, a ouvert un superviseur sur la tentative historique `efx_44455488-c152-43ea-899d-039f8e2bff7b`, statut `AMBIGUOUS`, pipeline `PARTIAL`. Son `updated_at` est passé à `2026-12-01T17:07:54.958Z`. Le statut est resté `AMBIGUOUS`. Aucune clé Cursor ni GitHub n'était chargée. Le journal du serveur ne montre pas d'appel fournisseur. La ligne n'a pas été remise en arrière.

Ce serveur a été arrêté. Le maintien a été étendu, publié dans `b905021d`, et le build `zI9MEqwwASLR42AB6u6Jd` a été servi. Empreinte avant et après ce second démarrage : `6aca6148f1388fd7360d535b05ff0198`, 51 tentatives. Qualifications : 23, dernier `updated_at` `2026-11-29T20:05:56.908Z`. Inventaire d'entrée, avant le premier démarrage : 51 tentatives, empreinte `5c1848f87bf89d71a60895d035938b74`. Répartition lue sans mutation : `AMBIGUOUS` 2, `AUTHORIZED` 1, `CANCELLED` 9, `COMPLETED` 23, `PREPARED` 4, `REQUIRES_REQUALIFICATION` 12. Aucune tentative `DISPATCHED`. Les 9 `PARTIAL` du rapport précédent se décomposent en 1 `AMBIGUOUS/PARTIAL` et 8 `COMPLETED/PARTIAL`. Les 30 sans pipeline comprennent des tentatives `CANCELLED` et des tentatives déjà terminales.

## Identité DEV servie

URL `http://127.0.0.1:3100`. Processus node `82264`. Build `zI9MEqwwASLR42AB6u6Jd`. SHA `b905021dd136591a64d5025ab64b8e980eb1fa53`. Schéma 031. Lane DEV. Cursor LIVE, GitHub REAL, hold `historical`. `SFIA_BOOT_DEFER_NORA=0`, `SFIA_AUTONOMOUS_NORA_AVIS=0`, `SFIA_D8_COGNITIVE_CRITERIA_LIVE=0`. Clé Nora non chargée. `/login` répond 200. `POST /api/dev/login` répond 200. RECETTE `http://127.0.0.1:3200`, processus `68594`, `/login` 200, non modifié.

Rollback conservé : build `OsQ1Dz1KfrUEm-ooBj8t6` et build `n_xhyXDw3f7rMzixxrcBC`. Aucun n'est servi.

Les quatre onglets n'ont pas été rouverts dans le navigateur. Aucun fichier UI n'a changé. Aucune tentative historique n'a été ouverte pour une démonstration.

## Tableau AC-F

| AC | Fonction propriétaire | Appelant produit | Test | Résultat | Limite |
|---|---|---|---|---|---|
| AC-F01 | `readHeldProduction` | collecteur `triple-restitution`, route de qualification | T1, collecte scriptée, contenu non injecté, lecture au SHA, refus après détachement | BEHAVIOR PROVEN | Révocation réelle chez GitHub non rejouée |
| AC-F02 | `analyzePersistedRealization` | `runAutonomousRestitutionAfterTerminal` et POST qualification | T2, outils réels, réponse substituée, même qualification des deux côtés | BEHAVIOR PROVEN | Pertinence Nora LIVE non prouvée |
| AC-F03 | `interpretRealizationReply`, `attachValidatedRealizationAnalysis`, `hasAvis` | les deux mêmes appelants | T3 et le test C2B d'attachement | BEHAVIOR PROVEN sur les refus exercés | Reprise d'une synthèse seule et collision d'`updatedAt` en vol non fixturees séparément |
| AC-F04 | `loadRealizationAnalysisForContinuity` | service de continuité, C3 non construit | T4, détachement, analyse nulle, ligne conservée | BEHAVIOR PROVEN | C3 non implémenté |
| AC-F05 | `devHistoricalStartupHeld` et les trois reprises | `instrumentation.ts` et premier appel HTTP | T5, puis second démarrage réel | BEHAVIOR PROVEN sur le SHA servi | Le SHA `ed8ceba9` a modifié une ligne avant la correction |

## Réconciliation AC-01 à AC-06

| AC | Statut après ce cycle | Ce qui change |
|---|---|---|
| AC-01 | BEHAVIOR PROVEN pour le contrôle d'accès déjà livré | Une chaîne stockée dans `productionRefs` n'est plus une preuve consultée |
| AC-02 | BEHAVIOR PROVEN par le propriétaire commun | L'ancien appel avec `replyText` injecté n'est plus la preuve du parcours |
| AC-03 | BEHAVIOR PROVEN pour les refus de source et d'autorité | La pertinence LIVE reste différée |
| AC-04 | BEHAVIOR PROVEN pour le snapshot et la conservation de l'avis | La concurrence de deux navigateurs n'est pas rejouée |
| AC-05 | BEHAVIOR PROVEN par le test de rendu existant | Les quatre onglets n'ont pas été rouverts sur le build servi |
| AC-06 | BEHAVIOR PROVEN avec les droits courants | La lecture d'identité seule ne suffit plus. C3 reste non construit |

## Création intégrale

Un seul fichier créé : `projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts`.

Il exerce, dans l'ordre :

1. Collecte GitHub scriptée, `productionRefs` sans contenu, `readHeldProduction` en `CONSULTED` au `commitSha` stocké, journal `CONSULTED`, puis `DENIED` et contenu nul après `detachProjectLink`.
2. `runAutonomousRestitutionAfterTerminal` avec `SFIA_AUTONOMOUS_NORA_AVIS=1`, provenance `NORA_SUBSTITUTE`, `qualificationId` égal à la ligne, références `read_authorized_contract` et `read_held_production`, second appel `NORA_OPINION_ALREADY_ATTACHED`, puis POST réel `attachNoraCognitive` dont le Markdown contient « Analyse de substitution » et la même qualification.
3. Réponses substituées : `consultedRefs` vide, référence inventée, référence `note`, `conformityProven: true`. Aucune n'est attachée. La dernière a le motif `COGNITIVE_CLAIM_NOT_AUTHORITY`. La réponse valide est attachée avec l'avis `reserved`. Une réponse invalide suivante retourne `NORA_OPINION_ALREADY_ATTACHED` et l'avis stocké reste `reserved`.
4. Analyse attachée, dépôt détaché, continuité `restricted`, `analysis` nul, `attemptId` exact, `REALIZATION_ANALYSIS:` encore présent.
5. Tentative passée à `AMBIGUOUS` et pipeline `PARTIAL`. `resumeIncompleteRestitutions`, `resumeAuthorizedAttemptsWithoutEffect` et `ensureLiveSupervisorsResumedOnce` ne changent pas `resultJson`. Une seconde collecte scriptée crée une autre tentative, qui n'est pas `AUTHORIZED`.

## Modifications

17 fichiers, +1181 / −288 depuis `13fe2953`. `git diff --check` propre.

- `d8-evidence-read.ts` : lecture Git au commit exact, plus de contenu stocké.
- `studio-qualification.ts` : un texte statique ne vérifie pas un critère de comportement.
- `realization-analysis.ts` : comparaison exacte, plan d'outils, propriétaire `analyzePersistedRealization`, attachement verrouillé, projection C3 restreinte.
- `nora-adapter.ts` : substitution `d8-nora` qui exécute les outils réels.
- `cognitive-policy.ts` : les quatre outils de lecture sont dans la politique.
- `cursor-autonomous-restitution.ts` : `hasAvis` structuré et maintien des dossiers incomplets.
- `cursor-attempt-service.ts` : maintien du dispatch sans effet.
- `cursor-live-supervisor.ts` : sous le maintien, seule une tentative `DISPATCHED` est supervisée.
- `instrumentation.ts` : le diagnostic non sensible porte `startupHold`.
- route `qualification/route.ts` : le POST appelle le propriétaire commun. Des variables locales devenues inutilisées restent. Elles n'empêchent pas le build.
- tests C2B et C21 ajustés au nouveau contrat de lecture et au libellé « Analyse de substitution ».
- `delivery-history.md`, as-built, registre et cahier de recette : la livraison, les garanties et les limites sont écrites. Pas de changement semver.

## Tests

`studio-realization-analysis-finalization.pg.test.ts` : 5/5. Rejoués ensemble et passés : ce fichier, `studio-c2b-realization-analysis.pg.test.ts`, `realization-analysis-bilan.test.ts`, `studio-qualification-finalization.pg.test.ts`, `studio-qualification-rights.pg.test.ts`, `ml5-c21-autonomous-restitution.pg.test.ts`, `ml5-c24-nora-avis-resume.pg.test.ts`. Soit 7 fichiers, 20 tests. Le cas ambigu du démarrage a été rejoué seul après le resserrement : 1/1. TypeScript : 16 diagnostics historiques, aucun dans les fichiers de ce cycle. Build de production réussi. `ml5-c4-triple-restitution.pg.test.ts` a 4 échecs déjà présents sur le fichier autonome d'avant ce cycle. Ils ne sont pas corrigés ici.

## Contrat C3

Le service de continuité rend la qualification, la tentative, le snapshot, le verdict, l'accès et l'analyse seulement si les droits courants et les identités coïncident. Il ne lance pas d'analyse, n'ouvre pas de surface Travail et ne prend pas de décision. C3 reste la capacité suivante.

## Preuves différées

| Preuve | Justification | Impact | Cible | Clôture |
|---|---|---|---|---|
| Pertinence Nora LIVE | Le fournisseur est substitué | L'avis peut être moins pertinent qu'un avis LIVE | RECETTE | Un avis LIVE relu sur un dossier autorisé |
| Réalisation métier réelle | Aucune campagne REAL nouvelle | Le comportement métier complet n'est pas montré | RECETTE | Une réalisation autorisée, complète ou incomplète |
| Révocation GitHub réelle | Le détachement est scripté | La révocation fournisseur peut différer | RECETTE | Une révocation réelle refusant la lecture |
| Interactions longues du Pilote | Hors de ce raccordement | Le parcours long n'est pas exercé | RECETTE | Une session Pilote sur le dossier servi |
| Résilience fournisseur | Aucun appel fournisseur | Une panne réelle n'est pas montrée | RECETTE | Une indisponibilité fournisseur maîtrisée |

## Fake/Real

Applicable. Frontières : OpenAI/Nora, Cursor SDK, GitHub. Substitutions : GitHub scripté, Cursor scripté, fournisseur simulé, PostgreSQL isolé `sfia_next_e2e`. Mêmes propriétaires, contrats, outils, droits et persistance. Seule la frontière fournisseur est substituée. Niveau d'entrée : C2B partiel, runtime encore sur C2A. Niveau obtenu : DETERMINISTIC PROVEN sur les invariants exercés, livraison DEV consultable. Hors scope : NORA LIVE PROVEN, E2E REAL global, F2, recette complète, adoption. Gate Morris REAL non donné. DETERMINISTIC PROVEN n'est pas READY FOR REAL.

## Réserves

- La tentative `efx_44455488-c152-43ea-899d-039f8e2bff7b` a été horodatée par le premier démarrage. Son statut est resté `AMBIGUOUS`. Elle n'a pas été remise en état.
- La reprise autonome d'une synthèse seule et la collision d'`updatedAt` pendant l'appel n'ont pas de fixture séparée.
- Les quatre onglets du build servi n'ont pas été ouverts.
- Les cinq preuves du tableau précédent restent différées en RECETTE.
- F2 reste à C4. CI non exécutée. Aucune promotion.

## Décisions Morris

Accepter ou non C2B après la revue indépendante, avant tout démarrage de C3. Aucun GO C3 n'est demandé par ce pack.

## Liens

- Commit servi : https://github.com/mcleland147/sfia-workspace/commit/b905021dd136591a64d5025ab64b8e980eb1fa53
- Premier commit du cycle : https://github.com/mcleland147/sfia-workspace/commit/ed8ceba9e948fd54aa1698dec80d0fdab2857091
- Comparaison : https://github.com/mcleland147/sfia-workspace/compare/13fe295374112d1e3b94a66e1f952fdb69806e9e...b905021dd136591a64d5025ab64b8e980eb1fa53
- Arbre : https://github.com/mcleland147/sfia-workspace/tree/b905021dd136591a64d5025ab64b8e980eb1fa53

ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
