# Review Pack FULL — régularisation C2B — finalisation de l'analyse cognitive

Date : 1er décembre 2026, 18h35 Europe/Paris.
Ceci est la régularisation du handoff C2B. Ce n'est pas le pack C3.
Ce n'est pas une acceptation de C2B.

Périmètre : `13fe295374112d1e3b94a66e1f952fdb69806e9e` vers `b905021dd136591a64d5025ab64b8e980eb1fa53`.
17 fichiers, +1181 / −288.
HEAD servi au moment de cette régularisation : `b905021dd136591a64d5025ab64b8e980eb1fa53`.
Parent `ed8ceba9e948fd54aa1698dec80d0fdab2857091`.
Arbre `b797fc6f33444f8f97264f6f9950c15a2e63ca04`.
Arbre web `342135c3240aa8e3c4f0699cb020aa8bf644364e`.
Handoff précédent, description seule : `d9be13af20482435739ce95a1158d41fe5d643e3`, blob `1deb983b87f261aaadb2fa753105511963f7732f`.

Verdict réel conservé : LOT 3 / C2B — READY WITH DOCUMENTED RESERVES.
La revue indépendante a ensuite qualifié ce cycle CONDITIONALLY READY FOR C3, avec ce handoff incomplet. La présente publication complète le contenu. Elle ne change pas le code produit.

## Incident du premier démarrage

Le serveur du SHA `ed8ceba9e948fd54aa1698dec80d0fdab2857091`, build `n_xhyXDw3f7rMzixxrcBC`, a ouvert un superviseur sur la tentative historique `efx_44455488-c152-43ea-899d-039f8e2bff7b`.
Statut resté `AMBIGUOUS`. Horodatage devenu `2026-12-01T17:07:54.958Z`.
Aucune clé Cursor ni GitHub n'était chargée. Aucun appel fournisseur n'apparaît dans le journal de ce serveur.
La ligne n'a pas été restaurée.
Le second démarrage, SHA `b905021d`, build `zI9MEqwwASLR42AB6u6Jd`, a conservé l'empreinte `6aca6148f1388fd7360d535b05ff0198` pour 51 tentatives. Qualifications : 23, dernier horodatage `2026-11-29T20:05:56.908Z`.

## Quatre échecs de triple restitution rapportés pendant C2B

Fichier `projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts`.
Ces quatre échecs ont été observés pendant C2B, y compris lorsque le fichier autonome était revenu au parent. Ils ne sont pas rejoués par cette régularisation. Aucune preuve nouvelle n'est fabriquée.

- `collects the three objects after Oui without D8, Nora or a second send` — assertion de qualification absente, vers la ligne 371.
- `keeps the acquired report when two collections overlap` — longueur de qualifications attendue nulle, vers la ligne 587.
- `keeps the SDK report when the repository is detached during collection` — même forme, vers la ligne 613.
- `reads a previously inaccessible piece on the next collection` — pièce inaccessible, vers la ligne 905.

## Rapport C2B déjà publié, conservé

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

## Création intégrale

Fichier créé : `projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts`

```text
/**
 * Finalisation — the nominal collector, the shared analysis owner,
 * source control, continuity rights, and the DEV startup hold.
 */
import { createHash } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
vi.mock("@/domains/identity/session", () => ({
  requireStudioSession: vi.fn(),
}));
import { config } from "dotenv";
config({ path: ".env.local" });

import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, realizationQualifications } from "@/db/schema";
import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
  resumeAuthorizedAttemptsWithoutEffect,
} from "@/domains/execution/cursor-attempt-service";
import {
  __resetScriptedCursorRunsForTests,
  __setScriptedResultFactoryForTests,
} from "@/domains/execution/cursor-sdk-adapter";
import {
  devHistoricalStartupHeld,
  resumeIncompleteRestitutions,
  runAutonomousRestitutionAfterTerminal,
} from "@/domains/execution/cursor-autonomous-restitution";
import { ensureLiveSupervisorsResumedOnce } from "@/domains/execution/cursor-live-supervisor";
import { RESTITUTION_HANDOFF_HEADINGS } from "@/domains/execution/restitution-format";
import { getTechnicalContract } from "@/domains/execution/technical-contract";
import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
import type { CursorLiveProjection } from "@/domains/execution/types";
import {
  completeGitHubAuthorization,
  startGitHubAuthorization,
} from "@/domains/integrations/authorization-service";
import {
  attachRepositoryToProject,
  detachProjectLink,
} from "@/domains/integrations/project-link-service";
import { listGitRefs } from "@/domains/integrations/resource-service";
import { resetScriptedStore, scriptedPutTree } from "@/domains/integrations/scripted-github-provider";
import { POST } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route";
import { requireStudioSession } from "@/domains/identity/session";
import { readHeldProduction } from "@/domains/proofs/d8-evidence-read";
import {
  analyzePersistedRealization,
  loadRealizationAnalysisForContinuity,
  parseRealizationAnalysis,
} from "@/domains/proofs/realization-analysis";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";

function handoffMarkdown(identity: Record<string, string>): string {
  return RESTITUTION_HANDOFF_HEADINGS.map((heading) => {
    if (heading === "Identification") {
      return `## ${heading}\n\n${Object.entries(identity).map(([key, value]) => `${key}: ${value}`).join("\n")}`;
    }
    return `## ${heading}\n\nFait scripted.`;
  }).join("\n");
}

async function attachedProject() {
  resetScriptedStore();
  const seeded = await seedPilotProjectWithCognitiveFiliation("analysis-final");
  const sessionId = newId("sid");
  const started = await startGitHubAuthorization(seeded.pilotId, "/settings/integrations", sessionId);
  const status = await completeGitHubAuthorization({
    pilotId: seeded.pilotId,
    state: started.state,
    studioSessionId: sessionId,
  });
  const repo = status.repositories[0]!;
  const attached = await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repo.id);
  const listed = await listGitRefs({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    repositoryId: repo.id,
    refPrefix: repo.defaultBranch ?? "main",
  });
  const base = listed.refs.find((ref) => ref.name === (repo.defaultBranch ?? "main"));
  if (!base?.sha) throw new Error("scripted base missing");
  return { seeded, repo, baseSha: base.sha.toLowerCase(), linkId: attached.linkId };
}

async function collectedProduction(fileText: string) {
  const attached = await attachedProject();
  const { seeded, repo } = attached;
  const produced = await bridgeNoraTurnToContractPreparation({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    preparationId: seeded.preparationId,
    conversationId: newId("conv"),
    turnCommandId: newId("tcmd"),
    userText: "Publier le traitement",
    workId: seeded.cognitiveWorkId,
    workRevision: seeded.cognitiveRevision,
    qualification: {
      status: "READY",
      intents: [],
      goal: "Publier le traitement",
      desiredOutcome: "Fichier consultable",
      replyDraft: "",
    } as never,
    observedSources: [{ kind: "GIT", ref: `${repo.fullName}@main`, coverage: "CONSULTED" }],
    productionInstruction: "Publier le traitement dans le dépôt autorisé. Instruction technique assez longue.",
    acceptanceCriteria: ["le fichier contient processWidget"],
    expectedProofs: ["docs/widget.md"],
    mission: "Publier le traitement",
    willDo: "Publier le fichier",
    expectedResult: "Fichier consultable",
    attemptPrepare: true,
    realizationOperation: "first",
    gitNeed: "required",
    gitEffect: "mutate",
    repositoryFullName: repo.fullName,
  });
  const contract = await getTechnicalContract({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    contractId: produced.prepared!.contractId,
  });
  await qualifyTechnicalContractReadyServerSide({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    contractId: contract.id,
    preparationId: seeded.preparationId,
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
    statement: "Oui",
    inspectedFingerprint: contract.fingerprint,
    confirmed: true,
  });
  const identity: Record<string, string> = {
    projectId: seeded.projectId,
    contractId: contract.id,
    contractVersion: String(contract.version),
    contractFingerprint: contract.fingerprint,
    attemptId: prepared.attemptId,
    sdkRunId: `scripted-run-${prepared.attemptId}`,
    repository: repo.fullName,
  };
  if (contract.interventionId) identity.interventionId = contract.interventionId;
  const fingerprint = createHash("sha256").update(fileText, "utf8").digest("hex");
  const workSha = scriptedPutTree(seeded.pilotId, repo.fullName, "qualif/final", {
    "docs/widget.md": fileText,
  });
  const handoffSha = scriptedPutTree(seeded.pilotId, repo.fullName, "qualif/final", {
    "docs/handoff.md": handoffMarkdown(identity),
    "docs/manifest.json": JSON.stringify({
      format: "sfia.cursor.collection-manifest",
      version: "v1",
      entries: [
        {
          kind: "file",
          role: "production",
          attemptId: prepared.attemptId,
          repository: repo.fullName,
          branch: "qualif/final",
          commit: workSha,
          path: "docs/widget.md",
          nativeRef: null,
          availability: "declared",
          contentFingerprint: fingerprint,
          absenceReason: null,
        },
      ],
    }),
  });
  __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
    JSON.stringify({
      format: "sfia.cursor.sdk-report",
      version: "v1",
      projectId: seeded.projectId,
      interventionId: contract.interventionId,
      contractId: contract.id,
      contractVersion: contract.version,
      contractFingerprint: contract.fingerprint,
      attemptId,
      summary: "Traitement publié.",
      done: ["docs/widget.md"],
      notDone: [],
      declaredVerdict: "terminé",
      expectedResult: "fichier",
      testsRun: [],
      testsFailed: [],
      testsNotRun: [],
      blockers: [],
      reserves: [],
      limits: [],
      repository: repo.fullName,
      branchUsed: "qualif/final",
      workSha,
      handoffCommitSha: handoffSha,
      handoffPath: "docs/handoff.md",
      manifestPath: "docs/manifest.json",
      absences: [],
      sdkRunId: runId,
      baseSha: attached.baseSha,
    }),
  );
  await dispatchCursorExecution({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    attemptId: prepared.attemptId,
  });
  return { attached, contract, attemptId: prepared.attemptId };
}

describe("realization analysis finalization", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-analysis-final-"));
    delete process.env.OPENAI_API_KEY;
    delete process.env.SFIA_REALIZATION_ANALYSIS_LIVE;
  });

  afterEach(() => {
    __resetScriptedCursorRunsForTests();
    delete process.env.SFIA_REALIZATION_ANALYSIS_REPLY;
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
  });

  it("reads a collected production at its exact commit and refuses it after detachment", async () => {
    const fileText = "export function processWidget() { return 1 }\n";
    const { attached, attemptId } = await collectedProduction(fileText);
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson) as CursorLiveProjection;
    const stored = live.tripleRestitution?.productionRefs?.find((item) => item.path === "docs/widget.md");
    expect(stored?.availability).toBe("accessible");
    expect(stored?.content ?? null).toBeNull();
    const journal = createToolSourceJournal();
    const read = await readHeldProduction(
      {
        pilotId: attached.seeded.pilotId,
        projectId: attached.seeded.projectId,
        attemptId,
        budget: { remainingCalls: 4, remainingChars: 100_000 },
        sourceJournal: journal,
      },
      "docs/widget.md",
    );
    expect(read.coverage).toBe("CONSULTED");
    expect(read.content).toContain("processWidget");
    expect("commitSha" in read ? read.commitSha : null).toBe(stored?.commitSha);
    expect(journal.entries.some((entry) => entry.coverage === "CONSULTED" && entry.ref.includes("docs/widget.md"))).toBe(true);
    await detachProjectLink(attached.seeded.pilotId, attached.seeded.projectId, attached.linkId);
    const refused = await readHeldProduction(
      {
        pilotId: attached.seeded.pilotId,
        projectId: attached.seeded.projectId,
        attemptId,
        budget: { remainingCalls: 4, remainingChars: 100_000 },
        sourceJournal: createToolSourceJournal(),
      },
      "docs/widget.md",
    );
    expect(refused.coverage).toBe("DENIED");
    expect(refused.content).toBeNull();
  }, 60_000);

  it("uses the same analysis owner for the automatic path and the explicit call", async () => {
    const { attached, attemptId } = await collectedProduction("export function processWidget() { return 1 }\n");
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "1";
    const automatic = await runAutonomousRestitutionAfterTerminal({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
      attachNoraCognitive: true,
    });
    expect(automatic.limits?.some((item) => item.includes("NORA_AVIS_SUBSTITUTE"))).toBe(true);
    const stored = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1)
    )[0]!;
    const analysis = parseRealizationAnalysis(stored.limitsJson);
    expect(analysis?.provenance).toBe("NORA_SUBSTITUTE");
    expect(analysis?.qualificationId).toBe(stored.id);
    expect(analysis?.consultedRefs.some((ref) => ref.includes("read_authorized_contract"))).toBe(true);
    expect(analysis?.consultedRefs.some((ref) => ref.includes("read_held_production"))).toBe(true);
    const explicit = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(explicit.reason).toBe("NORA_OPINION_ALREADY_ATTACHED");
    expect(explicit.analysis?.provenance).toBe("NORA_SUBSTITUTE");
    vi.mocked(requireStudioSession).mockResolvedValue({
      pilotId: attached.seeded.pilotId,
      sessionId: "analysis-final",
      authMode: "dev",
    } as never);
    const response = await POST(
      new Request("http://127.0.0.1/qualification", {
        method: "POST",
        body: JSON.stringify({
          attachNoraCognitive: true,
          requalify: true,
          requalifyMode: "judgment_correction",
          reason: "reprise explicite",
        }),
      }),
      { params: Promise.resolve({ projectId: attached.seeded.projectId, attemptId }) },
    );
    const body = await response.json();
    expect(response.status).toBe(200);
    expect(body.noraAnalysisMarkdown).toContain("Analyse de substitution");
    const afterRoute = parseRealizationAnalysis(
      (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1))[0]!
        .limitsJson,
    );
    expect(afterRoute?.provenance).toBe("NORA_SUBSTITUTE");
    expect(afterRoute?.qualificationId).toBe(analysis?.qualificationId);
  }, 60_000);

  it("refuses an unsourced reply and keeps a valid opinion", async () => {
    const { attached, attemptId } = await collectedProduction("export function processWidget() { return 1 }\n");
    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
      opinion: "favorable",
      objective: "Publier",
      summary: "Rien n'a été consulté.",
      consultedRefs: [],
    });
    const empty = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(empty.attached).toBe(false);
    expect(empty.reason).toBe("NO_ESTABLISHED_CONSULTATION");
    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
      opinion: "favorable",
      objective: "Publier",
      summary: "Référence inventée.",
      consultedRefs: ["d8:read_authorized_contract:invented"],
    });
    const invented = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(invented.attached).toBe(false);
    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
      opinion: "favorable",
      objective: "Publier",
      summary: "Référence ambiguë.",
      consultedRefs: ["note"],
    });
    const ambiguous = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(ambiguous.attached).toBe(false);
    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
      opinion: "favorable",
      objective: "Publier",
      summary: "Autorité revendiquée.",
      consultedRefs: ["d8:read_authorized_contract:attempt"],
      conformityProven: true,
    });
    const claimed = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(claimed.attached).toBe(false);
    expect(claimed.reason).toBe("COGNITIVE_CLAIM_NOT_AUTHORITY");
    delete process.env.SFIA_REALIZATION_ANALYSIS_REPLY;
    const valid = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(valid.attached).toBe(true);
    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
      opinion: "favorable",
      objective: "Publier",
      summary: "Réponse invalide.",
      consultedRefs: [],
    });
    const kept = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(kept.reason).toBe("NORA_OPINION_ALREADY_ATTACHED");
    const still = parseRealizationAnalysis(
      (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1))[0]!
        .limitsJson,
    );
    expect(still?.provenance).toBe("NORA_SUBSTITUTE");
    expect(still?.opinion).toBe("reserved");
  }, 60_000);

  it("hides an analysis when the repository is no longer attached", async () => {
    const { attached, attemptId } = await collectedProduction("export function processWidget() { return 1 }\n");
    const produced = await analyzePersistedRealization({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(produced.attached).toBe(true);
    await detachProjectLink(attached.seeded.pilotId, attached.seeded.projectId, attached.linkId);
    const continuity = await loadRealizationAnalysisForContinuity({
      pilotId: attached.seeded.pilotId,
      projectId: attached.seeded.projectId,
      attemptId,
    });
    expect(continuity?.contentAccess).toBe("restricted");
    expect(continuity?.analysis).toBeNull();
    expect(continuity?.attemptId).toBe(attemptId);
    const stored = (
      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1)
    )[0]!;
    expect(stored.limitsJson).toContain("REALIZATION_ANALYSIS:");
  }, 60_000);

  it("does not reprocess a historical attempt while a new scripted realization still runs", async () => {
    const { attached, attemptId } = await collectedProduction("export function processWidget() { return 1 }\n");
    const before = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(before.resultJson) as CursorLiveProjection;
    live.restitutionPipelineStatus = "PARTIAL";
    await db
      .update(effectAttempts)
      .set({ status: "AMBIGUOUS", resultJson: JSON.stringify(live), updatedAt: before.updatedAt })
      .where(eq(effectAttempts.id, attemptId));
    process.env.STUDIO_LANE = "DEV";
    delete process.env.SFIA_DEV_STARTUP_HOLD;
    expect(devHistoricalStartupHeld()).toBe(true);
    const resumed = await resumeIncompleteRestitutions();
    expect(resumed.attemptIds).not.toContain(attemptId);
    expect(resumed.deferredNora).not.toContain(attemptId);
    const authorized = await resumeAuthorizedAttemptsWithoutEffect();
    expect(authorized.resumed).toBe(0);
    delete (globalThis as { __sfiaCursorLiveSupervisorResumeOnce?: boolean }).__sfiaCursorLiveSupervisorResumeOnce;
    await ensureLiveSupervisorsResumedOnce();
    const after = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
    )[0]!;
    expect(after.resultJson).toBe(JSON.stringify(live));
    const fresh = await collectedProduction("export function processWidget() { return 2 }\n");
    const created = (
      await db
        .select()
        .from(effectAttempts)
        .where(and(eq(effectAttempts.id, fresh.attemptId), eq(effectAttempts.projectId, fresh.attached.seeded.projectId)))
        .limit(1)
    )[0]!;
    expect(created.status).not.toBe("AUTHORIZED");
    expect(created.id).not.toBe(attemptId);
  }, 60_000);
});

```

## Diff complet depuis 13fe2953

Les lignes de contexte vides du diff Git, qui ne contiennent qu'une espace, sont écrites `[blank-context]` pour rester publiables. Le reste est le diff réel.

```text
diff --git a/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md b/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
index 1be06b66..c45e02de 100644
--- a/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
+++ b/projects/sfia-studio-next/construction/cahier-recette-integree-ml5-convergence-20261127.md
@@ -218,6 +218,8 @@ Preuves activation : `…-recette-build-e8e6e06961fa/…/web/.sfia-evidence/rece
[blank-context]
 ## 11. Preuves différées après l'analyse Nora — 1er décembre 2026
[blank-context]
+Le raccordement du 1er décembre rend les productions collectées consultables au commit exact, fait passer les deux parcours par le même propriétaire, et empêche le démarrage DEV de retraiter les dossiers historiques. Il ne prouve pas la pertinence d'un avis Nora LIVE ni une révocation réelle chez le fournisseur.
+
 | Scénario | Résultat attendu | Preuve obtenue | Motif | Impact C3 | Responsable | Cible | Clôture |
 |---|---|---|---|---|---|---|---|
 | Pertinence d'un avis Nora sur une réalisation réelle | L'avis explique l'attendu, le réalisé et les écarts utiles au Pilote | Substitution déterministe seulement | Pas de consommation LIVE dans ce cycle | C3 peut lire l'avis persisté, pas juger sa pertinence réelle | Morris | RECETTE | GO distinct |
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 1405771a..e4422667 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-12-01-ML5-L3-C2B-FINALIZATION
+
+- **date_local**: 2026-12-01 (Europe/Paris)
+- **lane**: DEV only — raccordement de l'analyse et démarrage protégé
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `13fe295374112d1e3b94a66e1f952fdb69806e9e`
+- **commit**: `fix(next): integrate realization analysis and secure startup`. Le SHA résultant est consigné dans le handoff.
+- **schema_revision**: inchangé, `031`. Aucune migration.
+- **scope**: lecture Git au commit de collecte, conducteur commun aux deux parcours, validation exacte des sources, attachement protégé, lecture de continuité sous le droit courant, suspension de la reprise historique au démarrage DEV.
+- **reserves**: pertinence cognitive LIVE, réalisation métier réelle, révocation réelle chez le fournisseur, interactions longues, résilience fournisseur. CI non exécutée. NO RELEASE.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-12-01-ML5-L3-C2B-NORA-ANALYSIS
[blank-context]
 - **date_local**: 2026-12-01 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 89bff777..0d8604c1 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -1,4 +1,8 @@
[blank-context]
+## Analyse de réalisation — raccordement, 1er décembre 2026
+
+Une production collectée est relue au commit enregistré, par le lecteur Git déjà utilisé pour le dépôt autorisé du projet. Le texte n'est pas recopié dans le dossier au moment de la collecte. Une production rejetée, incohérente, inaccessible ou détachée ne devient pas une preuve. Le parcours automatique et la qualification explicite appellent le même propriétaire d'analyse. Celui-ci passe par le conducteur Nora existant. Sans appel fournisseur, les outils de lecture réels sont exécutés et la réponse est une substitution, jamais un avis LIVE. Une réponse sans consultation établie, avec une référence ambiguë ou un claim d'autorité, n'est pas attachée. Un avis valide n'est pas remplacé par une réponse invalide. Une synthèse Studio ne ferme pas la possibilité d'une analyse ultérieure. La lecture destinée à la continuité ne renvoie pas le contenu lorsque le dépôt n'est plus autorisé. Au démarrage DEV, la reprise des dossiers historiques, le dispatch des tentatives autorisées sans effet et la supervision d'une tentative ambiguë qui n'est plus en cours sont suspendus tant que `SFIA_DEV_STARTUP_HOLD` n'est pas `off`. La supervision d'une tentative encore DISPATCHED reste en place. Les autres lanes ne sont pas modifiées.
+
 ## Analyse de réalisation — C2B, 1er décembre 2026
[blank-context]
 Nora lit le contrat de la tentative, le rapport SDK original, le handoff et les productions déjà détenues, par les outils du conducteur existant. Une liste ou une métadonnée de capture n'est pas une consultation. L'avis structuré n'est attaché que s'il cite des lectures réellement journalisées et le snapshot courant. Une synthèse Studio ne remplace pas un avis Nora et ne l'efface pas. Les observations internes de qualification ne sortent plus dans les API de tentative. Une preuve nouvelle n'améliore la qualification que si son contenu a été lu et répond au critère. Les quatre onglets affichent ce dossier et cet avis, sans nouvel appel à Nora.
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 41e05e4e..14546cd4 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -1,3 +1,4 @@
+| 2026-12-01 | Analyse de réalisation | Lecture au commit collecté, conducteur commun, sources exactes, continuité sous droit courant, démarrage DEV sans reprise historique | Revue Morris avant C3 |
 | 2026-12-01 | CR-C5-05b D4 | Ordre concurrent avec reviseDocument, avant et pendant l'engagement | Publication du candidat DEV |
 | 2026-12-01 | CR-C5-05a–d | Autorité Git locale, mandat sous la même transaction, refus pré-effet clos, trois compteurs | Candidat inclus dans le même commit |
 | 2026-12-01 | Lot 2 qualification technique | Autorité au point d'engagement, fixtures des neuf états, consultation du rapport | Revue Morris de sortie ouverte |
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
index 88a2a44f..a3601e22 100644
--- a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route.ts
@@ -7,18 +7,17 @@ import { getTechnicalContract } from "@/domains/execution/technical-contract";
 import type { HandoffManifest } from "@/domains/execution/handoff-integrity";
 import {
   buildDeterministicDossierSynthesis,
-  buildNoraCognitiveAnalysisPrompt,
   buildNoraFinalAnalysisBrief,
   classifyAttachedNoraPayload,
   qualifyCursorRealization,
 } from "@/domains/proofs/cursor-qualify";
-import { generateNoraReply } from "@/domains/conversation/nora-adapter";
-import { runNoraCognitiveTurn } from "@/domains/conversation/run-nora-cognitive-turn";
 import {
   collectManifestRefs,
   verifyNewProofRef,
 } from "@/domains/proofs/proof-ref-verify";
 import { listEvidenceCapturesForAttempt } from "@/domains/proofs/evidence-captures";
+import { readHeldProduction } from "@/domains/proofs/d8-evidence-read";
+import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { assessRealizationDossier } from "@/domains/execution/realization-dossier";
 import {
   commitStudioRequalification,
@@ -32,12 +31,8 @@ import {
   studioFeedFromSources,
 } from "@/domains/proofs/studio-qualification";
 import {
-  analysisStorageLine,
-  interpretRealizationReply,
+  analyzePersistedRealization,
   parseRealizationAnalysis,
-  REALIZATION_ANALYSIS_TOOL_INSTRUCTION,
-  renderRealizationAnalysis,
-  snapshotFromLimits,
 } from "@/domains/proofs/realization-analysis";
 import { requireStudioSession } from "@/domains/identity/session";
 import { newId } from "@/lib/ids";
@@ -382,136 +377,10 @@ export async function POST(
       const limits: string[] = [...q.limits];
[blank-context]
       if (body.attachNoraCognitive) {
-        const prompt = [
-          buildNoraCognitiveAnalysisPrompt({
-            qualification: q,
-            contractTitle,
-            attemptId,
-            sourcesAccessible: manifest?.sourcesConsulted,
-            studioFacts,
-          }),
-          "",
-          REALIZATION_ANALYSIS_TOOL_INSTRUCTION,
-          "Répondre par un objet JSON : objective, summary, works, appreciation, opinion, gaps, impacts, recommendations, consultedRefs, accessLimits.",
-          "opinion = favorable | reserved | unfavorable | indeterminate.",
-          "Ne pas recopier le verdict Studio comme avis. Ne pas déclarer un test vérifié s'il est seulement annoncé.",
-        ].join("\n");
-        try {
-          const reply = preparationId
-            ? await runNoraCognitiveTurn({
-                pilotId: session.pilotId,
-                preparationId,
-                projectId,
-                forceNewWork: true,
-                objective: `Qualification D8 attempt ${attemptId}`,
-                userText: prompt,
-                contextSnippets: [
-                  `attemptId=${attemptId}`,
-                  `contractTitle=${contractTitle ?? ""}`,
-                  `handoffStatus=${handoff?.status ?? "NONE"}`,
-                  `verdict=${q.verdict}`,
-                  `terminalStatus=${attempt.live.terminalStatus ?? "null"}`,
-                  `agentId=${attempt.live.agentId ?? "null"}`,
-                  `runId=${attempt.live.runId ?? "null"}`,
-                  `reportExcerptHint=${(handoff?.reportMarkdown ?? "").slice(0, 500)}`,
-                  `workspaceHint=${attempt.plan.workspaceCwd ?? ""}`,
-                ],
-                toolScope: {
-                  pilotId: session.pilotId,
-                  preparationId,
-                  operationId: `d8-nora-${attemptId}`,
-                  projectId,
-                  attemptId,
-                },
-                maxSegmentsThisInvocation: 2,
-              })
-            : await generateNoraReply({
-                userText: prompt,
-                contextSnippets: [
-                  `attemptId=${attemptId}`,
-                  `contractTitle=${contractTitle ?? ""}`,
-                  `handoffStatus=${handoff?.status ?? "NONE"}`,
-                  `verdict=${q.verdict}`,
-                  `terminalStatus=${attempt.live.terminalStatus ?? "null"}`,
-                  `agentId=${attempt.live.agentId ?? "null"}`,
-                  `runId=${attempt.live.runId ?? "null"}`,
-                  `reportExcerptHint=${(handoff?.reportMarkdown ?? "").slice(0, 500)}`,
-                  `workspaceHint=${attempt.plan.workspaceCwd ?? ""}`,
-                ],
-              });
-          const raw = (reply.content ?? "").trim();
-          if (
-            (reply.mode === "deterministic-fixture" || reply.mode === "provider-simulated") &&
-            raw.length > 0
-          ) {
-            return {
-              finalMarkdown: `[ANALYSE DE SUBSTITUTION — pas un avis Nora LIVE]\n\n${raw}`,
-              noraKind: "NORA_SUBSTITUTE" as const,
-              limits: [...limits, `NORA_SUBSTITUTE_${reply.mode}`, "NORA_LIVE_NOT_RUN"],
-            };
-          }
-          const liveOk =
-            reply.mode === "openai-agents-sdk-live" &&
-            reply.status === "COMPLETE" &&
-            raw.length > 0;
-          const toolsUsed = reply.toolCallsObserved ?? 0;
-          if (liveOk) {
-            const interpreted = interpretRealizationReply({
-              replyText: raw,
-              journal: reply.observedToolSources ?? [],
-              snapshotRef: snapshotFromLimits(q.limits),
-              qualificationId: existing?.id ?? "pending",
-              attemptId,
-              contractFingerprint: attempt.fingerprint,
-              provenance: "NORA_COGNITIVE",
-            });
-            limits.push(
-              interpreted.status === "sourced"
-                ? "NORA_COGNITIVE — run D3 post-tentative"
-                : "ANALYSIS_NOT_SOURCED",
-              `NORA_MODE_${reply.mode}`,
-              reply.modelApplied
-                ? `NORA_MODEL_${reply.modelApplied}`
-                : "NORA_MODEL_UNVERIFIED",
-              `NORA_TOOL_CALLS_${toolsUsed}`,
-              toolsUsed > 0
-                ? "NORA_D8_TOOLS_OBSERVED"
-                : "NORA_D8_TOOLS_NOT_OBSERVED — consultation originale non prouvée par toolCalls",
-            );
-            if (interpreted.analysis && interpreted.status === "sourced") {
-              limits.push(analysisStorageLine(interpreted.analysis));
-              return {
-                finalMarkdown: renderRealizationAnalysis(interpreted.analysis),
-                noraKind: "NORA_COGNITIVE" as const,
-                limits,
-              };
-            }
-            limits.push("FALLBACK_DETERMINISTIC_SYNTHESIS");
-          }
-          limits.push(
-            `NORA_COGNITIVE_UNAVAILABLE — mode=${reply.mode} status=${reply.status}`,
-            "FALLBACK_DETERMINISTIC_SYNTHESIS",
-          );
-        } catch (e) {
-          limits.push(
-            `NORA_COGNITIVE_ERROR:${String((e as Error)?.message ?? e).slice(0, 80)}`,
-            "FALLBACK_DETERMINISTIC_SYNTHESIS",
-          );
-        }
-        const syn = buildDeterministicDossierSynthesis({
-          qualification: q,
-          contractTitle,
-          attemptId,
-          sourcesAccessible: manifest?.sourcesConsulted,
-          dossierIncomplete,
-        });
         return {
-          finalMarkdown: syn,
-          noraKind: classifyAttachedNoraPayload(syn),
-          limits: [
-            ...limits,
-            "DETERMINISTIC_SYNTHESIS — pas un run cognitif Nora D3 ; CA-08 LIVE encore ouvert",
-          ],
+          finalMarkdown: null,
+          noraKind: "UNAVAILABLE" as const,
+          limits: [...limits, "REALIZATION_ANALYSIS_PENDING_CONDUCTOR"],
         };
       }
[blank-context]
@@ -572,12 +441,22 @@ export async function POST(
       const proofRef = proofCheck.ok ? proofCheck.candidate.ref : newProofRef;
       let proofLimit: string | null = null;
       if (requalifyMode === "new_proof") {
-        const consultedText =
+        const productionRead =
           proofKind === "capture" || !access.contentAuthorized
             ? null
-            : typeof held?.content === "string" && held.content.trim()
-              ? held.content
-              : null;
+            : await readHeldProduction(
+                {
+                  pilotId: session.pilotId,
+                  projectId,
+                  attemptId,
+                  budget: { remainingCalls: 4, remainingChars: 100_000 },
+                  sourceJournal: createToolSourceJournal(),
+                },
+                proofRef,
+              );
+        const consultedText =
+          productionRead?.coverage === "CONSULTED" ? productionRead.content : null;
+        if (productionRead?.coverage === "PARTIAL") proofLimit = "PARTIAL_CONSULTATION";
         const integrated = integrateConsultedProof({
           observations: retainedObservations,
           criteria: acceptanceCriteria,
@@ -585,7 +464,7 @@ export async function POST(
           consultedText,
         });
         observationsForEvaluation = integrated.observations;
-        proofLimit = integrated.limit;
+        proofLimit = proofLimit ?? integrated.limit;
       }
       const evaluated = evaluateQualificationOnly();
       const q = evaluated.qualification;
@@ -639,11 +518,25 @@ export async function POST(
           attached.limits.push("STALE_ANALYSIS_NOT_ATTACHED");
         }
       }
+      if (body.attachNoraCognitive) {
+        await analyzePersistedRealization({
+          pilotId: session.pilotId,
+          projectId,
+          attemptId,
+        });
+      }
+      const storedAfterRequalify = (
+        await db
+          .select()
+          .from(realizationQualifications)
+          .where(eq(realizationQualifications.id, txResult.qualificationId))
+          .limit(1)
+      )[0];
       const presented = presentStoredQualification({
-        rubricsJson: JSON.stringify(q.rubrics),
-        noraAnalysisMarkdown: attachedMarkdown,
-        historyJson: JSON.stringify(txResult.history),
-        limitsJson: JSON.stringify(attached.limits),
+        rubricsJson: storedAfterRequalify?.rubricsJson ?? JSON.stringify(q.rubrics),
+        noraAnalysisMarkdown: storedAfterRequalify?.noraAnalysisMarkdown ?? attachedMarkdown,
+        historyJson: storedAfterRequalify?.historyJson ?? JSON.stringify(txResult.history),
+        limitsJson: storedAfterRequalify?.limitsJson ?? JSON.stringify(attached.limits),
         contentAuthorized: access.contentAuthorized,
       });
       return NextResponse.json({
@@ -690,11 +583,25 @@ export async function POST(
       createdAt: now,
       updatedAt: now,
     });
+    if (body.attachNoraCognitive) {
+      await analyzePersistedRealization({
+        pilotId: session.pilotId,
+        projectId,
+        attemptId,
+      });
+    }
+    const storedAfterInsert = (
+      await db
+        .select()
+        .from(realizationQualifications)
+        .where(eq(realizationQualifications.id, id))
+        .limit(1)
+    )[0];
     const presented = presentStoredQualification({
-      rubricsJson: JSON.stringify(q.rubrics),
-      noraAnalysisMarkdown: finalMarkdown,
-      historyJson: "[]",
-      limitsJson: JSON.stringify(limits),
+      rubricsJson: storedAfterInsert?.rubricsJson ?? JSON.stringify(q.rubrics),
+      noraAnalysisMarkdown: storedAfterInsert?.noraAnalysisMarkdown ?? finalMarkdown,
+      historyJson: storedAfterInsert?.historyJson ?? "[]",
+      limitsJson: storedAfterInsert?.limitsJson ?? JSON.stringify(limits),
       contentAuthorized: access.contentAuthorized,
     });
     return NextResponse.json({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
index ac817847..0d30edc4 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cognitive-policy.ts
@@ -303,6 +303,10 @@ export type CognitivePolicy = {
     | "read_realization_handoff_report"
     | "read_attempt_workspace_file"
     | "read_evidence_capture_meta"
+    | "read_authorized_contract"
+    | "read_sdk_original_report"
+    | "read_held_production"
+    | "read_studio_qualification"
     | "public_web_search"
     | "public_web_open_page"
     | "consult_cognitive_guidance"
@@ -502,6 +506,10 @@ export function buildCognitivePolicy(
     "read_realization_handoff_report",
     "read_attempt_workspace_file",
     "read_evidence_capture_meta",
+    "read_authorized_contract",
+    "read_sdk_original_report",
+    "read_held_production",
+    "read_studio_qualification",
     "public_web_search",
     "public_web_open_page",
     "consult_cognitive_guidance",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index a102a41f..c2d6a957 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1166,7 +1166,11 @@ async function runLiveWithToolsInner(
       (policy.toolAllowlist.includes("list_realization_evidence") ||
         policy.toolAllowlist.includes("read_realization_handoff_report") ||
         policy.toolAllowlist.includes("read_attempt_workspace_file") ||
-        policy.toolAllowlist.includes("read_evidence_capture_meta"))
+        policy.toolAllowlist.includes("read_evidence_capture_meta") ||
+        policy.toolAllowlist.includes("read_authorized_contract") ||
+        policy.toolAllowlist.includes("read_sdk_original_report") ||
+        policy.toolAllowlist.includes("read_held_production") ||
+        policy.toolAllowlist.includes("read_studio_qualification"))
     ) {
       const { buildNoraD8EvidenceTools } = await import(
         "@/domains/proofs/d8-evidence-tools-sdk"
@@ -1180,6 +1184,52 @@ async function runLiveWithToolsInner(
       });
       tools = [...tools, ...d8Tools];
     }
+    if (
+      input.toolScope?.operationId?.startsWith("d8-nora") &&
+      process.env.SFIA_REALIZATION_ANALYSIS_LIVE !== "1"
+    ) {
+      const { executeRealizationToolPlan } = await import("@/domains/proofs/realization-analysis");
+      const plan = await executeRealizationToolPlan({
+        tools: tools as Array<{
+          name?: string;
+          execute?: (args: Record<string, unknown>) => Promise<unknown>;
+        }>,
+        journal: sourceJournal,
+      });
+      const substituteAttempt = newAttemptId();
+      return {
+        generationId,
+        mode: "provider-simulated",
+        status: "COMPLETE",
+        streamingProvisional: false,
+        streamingAttempted: false,
+        streamingDelivered: false,
+        streamingNotes: "realization_analysis_substitute",
+        content: plan.content,
+        policy,
+        modelRequested: policy.modelRequested,
+        modelApplied: "provider-simulated",
+        effortRequested: policy.effortRequested,
+        effortApplied: policy.effortRequested,
+        attempts: [
+          {
+            attemptId: substituteAttempt,
+            kind: "non_stream",
+            outcome: "SUCCESS",
+            notes: "realization_analysis_substitute",
+            providerContacted: "NO",
+          },
+        ],
+        toolCallsObserved: plan.calls,
+        d4CharsReturned: 0,
+        observedToolSources: sourceJournal.entries.slice(),
+        qualification: {
+          ...unavailableQualification("REALIZATION_ANALYSIS_SUBSTITUTE"),
+          workDisposition: "COMPLETE",
+          investigationSufficiency: "SUFFICIENT",
+        },
+      };
+    }
     // Hosted OpenAI webSearchTool remains detached — see public-web-search-frontier.
     if (policy.toolAllowlist.includes("consult_cognitive_guidance")) {
       const { buildCognitiveGuidanceTools } = await import(
@@ -1990,6 +2040,69 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
     },
   });
[blank-context]
+  if (
+    input.toolScope?.operationId?.startsWith("d8-nora") &&
+    input.toolScope.projectId &&
+    input.toolScope.attemptId &&
+    process.env.SFIA_REALIZATION_ANALYSIS_LIVE !== "1"
+  ) {
+    const { createToolSourceJournal } = await import("./tool-source-journal");
+    const sourceJournal = createToolSourceJournal();
+    const { buildNoraD8EvidenceTools } = await import("@/domains/proofs/d8-evidence-tools-sdk");
+    const d8Tools = await buildNoraD8EvidenceTools({
+      pilotId: input.toolScope.pilotId,
+      projectId: input.toolScope.projectId,
+      attemptId: input.toolScope.attemptId,
+      budget: { remainingCalls: 16, remainingChars: 200_000 },
+      sourceJournal,
+    });
+    const { executeRealizationToolPlan } = await import("@/domains/proofs/realization-analysis");
+    const plan = await executeRealizationToolPlan({
+      tools: d8Tools as Array<{
+        name?: string;
+        execute?: (args: Record<string, unknown>) => Promise<unknown>;
+      }>,
+      journal: sourceJournal,
+    });
+    const substituteAttempt = newAttemptId();
+    return stampCkiDelivery(
+      {
+        generationId,
+        mode: "provider-simulated",
+        status: "COMPLETE",
+        streamingProvisional: false,
+        streamingAttempted: false,
+        streamingDelivered: false,
+        streamingNotes: "realization_analysis_substitute",
+        content: plan.content,
+        policy,
+        modelRequested: policy.modelRequested,
+        modelApplied: "provider-simulated",
+        effortRequested: policy.effortRequested,
+        effortApplied: policy.effortRequested,
+        attempts: [
+          {
+            attemptId: substituteAttempt,
+            kind: "non_stream",
+            outcome: "SUCCESS",
+            notes: "realization_analysis_substitute",
+            providerContacted: "NO",
+          },
+        ],
+        toolCallsObserved: plan.calls,
+        d4CharsReturned: 0,
+        observedToolSources: sourceJournal.entries.slice(),
+        qualification: {
+          ...unavailableQualification("REALIZATION_ANALYSIS_SUBSTITUTE"),
+          workDisposition: "COMPLETE",
+          investigationSufficiency: "SUFFICIENT",
+        },
+      },
+      input.ckiDelivery,
+      true,
+    );
+  }
+
   if (mustUseNoraFixture()) {
     return stampCkiDelivery(await fixtureReply(input, generationId, policy), input.ckiDelivery, true);
   }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 120ad334..ed94d97c 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -2625,6 +2625,8 @@ export async function noteObservationUnavailable(input: {
 }
[blank-context]
 export async function resumeAuthorizedAttemptsWithoutEffect(): Promise<{ resumed: number; skipped: number }> {
+  const { devHistoricalStartupHeld } = await import("./cursor-autonomous-restitution");
+  if (devHistoricalStartupHeld()) return { resumed: 0, skipped: 0 };
   if (resolveCursorAdapterMode() !== "SCRIPTED") return { resumed: 0, skipped: 0 };
   const rows = await db
     .select()
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
index 90fac89a..350e5e49 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
@@ -35,10 +35,9 @@ import {
 } from "@/domains/proofs/studio-qualification";
 import {
   analysisStorageLine,
-  interpretRealizationReply,
-  REALIZATION_ANALYSIS_TOOL_INSTRUCTION,
+  analyzePersistedRealization,
+  parseRealizationAnalysis,
   renderRealizationAnalysis,
-  snapshotFromLimits,
 } from "@/domains/proofs/realization-analysis";
 import { assessRealizationDossier } from "./realization-dossier";
 import { mergeAttemptProjection } from "./attempt-observation";
@@ -864,7 +863,10 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
         .where(eq(realizationQualifications.attemptId, row.id))
         .limit(1)
     )[0];
-    const hasAvis = Boolean(existingQual?.noraAnalysisMarkdown?.trim());
+    const storedOpinion = parseRealizationAnalysis(existingQual?.limitsJson);
+    const hasAvis =
+      storedOpinion?.provenance === "NORA_COGNITIVE" ||
+      storedOpinion?.provenance === "NORA_SUBSTITUTE";
     const noraKind = live.restitutionNoraKind ?? null;
     const wantNora =
       input.attachNoraCognitive !== false &&
@@ -1410,89 +1412,32 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
     (process.env.SFIA_AUTONOMOUS_NORA_AVIS || "1").trim() !== "0";
[blank-context]
   let noraMarkdown: string | null = null;
-  if (existingQual && !existingQual.noraAnalysisMarkdown) {
+  let analysisAttached = false;
+  const opinionAlreadyAttached =
+    parseRealizationAnalysis(existingQual?.limitsJson)?.provenance === "NORA_COGNITIVE" ||
+    parseRealizationAnalysis(existingQual?.limitsJson)?.provenance === "NORA_SUBSTITUTE";
+  if (existingQual && !opinionAlreadyAttached) {
     if (wantCognitive) {
       try {
-        const { runNoraCognitiveTurn } = await import(
-          "@/domains/conversation/run-nora-cognitive-turn"
-        );
-        const prompt = buildNoraCognitiveAnalysisPrompt({
-          qualification: q,
-          contractTitle,
+        const conducted = await analyzePersistedRealization({
+          pilotId: input.pilotId,
+          projectId: input.projectId,
           attemptId: row.id,
-          sourcesAccessible: [
-            ...(manifest.sourcesConsulted ?? []),
-            ...(manifest.filesConsulted ?? []).map((f) => f.path),
-          ],
         });
-        const prepId = contract?.preparationId ?? null;
-        const reply = prepId
-          ? await runNoraCognitiveTurn({
-              pilotId: input.pilotId,
-              preparationId: prepId,
-              projectId: input.projectId,
-              forceNewWork: true,
-              objective: `Avis cognitif D8 attempt ${row.id} v${dossierVersion}`,
-              userText: [
-                prompt,
-                "",
-                REALIZATION_ANALYSIS_TOOL_INSTRUCTION,
-                "Répondre par un objet JSON structuré. Une pièce seulement listée n'est pas une source consultée.",
-              ].join("\n"),
-              contextSnippets: [
-                `attemptId=${row.id}`,
-                `dossierVersion=${dossierVersion}`,
-                `verdict=${q.verdict}`,
-                `handoffStatus=${handoff?.status ?? "NONE"}`,
-                `integrity=${handoff?.integrityHash ?? ""}`,
-                `workspace=${plan.workspaceCwd ?? ""}`,
-              ],
-              toolScope: {
-                pilotId: input.pilotId,
-                preparationId: prepId,
-                operationId: `d8-nora-auto-${row.id}-v${dossierVersion}`,
-                projectId: input.projectId,
-                attemptId: row.id,
-              },
-              maxSegmentsThisInvocation: 2,
-            })
-          : null;
-
-        if (!reply) {
-          limits.push("NORA_NO_PREPARATION_ID — fallback synthèse");
+        if (conducted.attached && conducted.analysis) {
+          analysisAttached = true;
+          noraMarkdown = renderRealizationAnalysis(conducted.analysis);
+          limits.push(
+            conducted.analysis.provenance === "NORA_COGNITIVE"
+              ? "NORA_COGNITIVE_AUTONOMOUS_CONDUCTOR"
+              : "NORA_AVIS_SUBSTITUTE",
+            analysisStorageLine(conducted.analysis),
+          );
         } else {
-          const raw = (reply.content ?? "").trim();
-          const liveOk =
-            reply.mode === "openai-agents-sdk-live" &&
-            reply.status === "COMPLETE" &&
-            raw.length > 0;
-          if (liveOk) {
-            const interpreted = interpretRealizationReply({
-              replyText: raw,
-              journal: reply.observedToolSources ?? [],
-              snapshotRef: snapshotFromLimits(q.limits),
-              qualificationId: qualificationId ?? "",
-              attemptId: row.id,
-              contractFingerprint: plan.contractFingerprint,
-              provenance: "NORA_COGNITIVE",
-            });
-            if (interpreted.status === "sourced" && interpreted.analysis) {
-              noraMarkdown = renderRealizationAnalysis(interpreted.analysis);
-              limits.push(
-                "NORA_COGNITIVE_AUTONOMOUS_CONDUCTOR",
-                analysisStorageLine(interpreted.analysis),
-                `NORA_WORK:${reply.conductor?.workId ?? "unknown"}`,
-                `NORA_TOOLS:${reply.toolCallsObserved ?? 0}`,
-              );
-            } else {
-              limits.push("ANALYSIS_NOT_SOURCED", "FALLBACK_DETERMINISTIC_SYNTHESIS");
-            }
-          } else {
-            limits.push(
-              `NORA_COGNITIVE_UNAVAILABLE_${reply.mode}`,
-              "FALLBACK_DETERMINISTIC_SYNTHESIS",
-            );
-          }
+          limits.push(
+            `ANALYSIS_NOT_ATTACHED:${conducted.reason}`,
+            "FALLBACK_DETERMINISTIC_SYNTHESIS",
+          );
         }
       } catch (e) {
         limits.push(
@@ -1546,6 +1491,29 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
         )
         .returning({ id: effectAttempts.id });
       if (!cas[0]) return { wrote: false as const, reason: "OWNERSHIP" as const };
+      if (analysisAttached) {
+        const current = (
+          await tx
+            .select({ limitsJson: realizationQualifications.limitsJson })
+            .from(realizationQualifications)
+            .where(eq(realizationQualifications.id, qualificationId!))
+            .limit(1)
+        )[0];
+        const kept = (() => {
+          try {
+            const parsed = JSON.parse(current?.limitsJson || "[]") as unknown;
+            return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
+          } catch {
+            return [];
+          }
+        })();
+        if (!kept.some((item) => item.includes("AUTONOMOUS"))) kept.push("AUTONOMOUS_REALIZATION_ANALYSIS");
+        await tx
+          .update(realizationQualifications)
+          .set({ limitsJson: JSON.stringify(kept), updatedAt: noraAt })
+          .where(eq(realizationQualifications.id, qualificationId!));
+        return { wrote: true as const, reason: "OK" as const };
+      }
       const avis = await tx
         .update(realizationQualifications)
         .set({
@@ -1592,12 +1560,7 @@ export async function runAutonomousRestitutionAfterTerminal(input: {
   }
[blank-context]
   // C24 reprise — do not assimilate handoff+qual to cognitive COMPLETE.
-  const noraLive =
-    limits.includes("NORA_COGNITIVE_AUTONOMOUS_CONDUCTOR") ||
-    Boolean(
-      existingQual?.noraAnalysisMarkdown &&
-        /ANALYSE COGNITIVE NORA \(D3\)/.test(existingQual.noraAnalysisMarkdown),
-    );
+  const noraLive = limits.includes("NORA_COGNITIVE_AUTONOMOUS_CONDUCTOR");
   const noraDeterministicOnly = limits.some((l) =>
     /DETERMINISTIC_SYNTHESIS_AUTONOMOUS/.test(l),
   );
@@ -1677,11 +1640,22 @@ export function reportContentFingerprint(markdown: string): string {
  * Deferred: schedule cognitive attach for dossiers missing Nora avis — does not
  * block register(); does not redispatch Cursor.
  */
+/** Explicit, reversible hold for a DEV process start. Other lanes are unchanged. */
+export function devHistoricalStartupHeld(): boolean {
+  const lane = (process.env.STUDIO_LANE ?? "").trim().toUpperCase();
+  if (lane !== "DEV") return false;
+  const flag = (process.env.SFIA_DEV_STARTUP_HOLD ?? "historical").trim().toLowerCase();
+  return flag !== "off" && flag !== "0";
+}
+
 export async function resumeIncompleteRestitutions(): Promise<{
   resumed: number;
   attemptIds: string[];
   deferredNora: string[];
 }> {
+  if (devHistoricalStartupHeld()) {
+    return { resumed: 0, attemptIds: [], deferredNora: [] };
+  }
   const rows = await db
     .select({
       id: effectAttempts.id,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
index 3f2d0a9c..2e8d1c11 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
@@ -279,6 +279,11 @@ export async function resumeDispatchedLiveSupervisors(): Promise<{
       skipped += 1;
       continue;
     }
+    const { devHistoricalStartupHeld } = await import("./cursor-autonomous-restitution");
+    if (devHistoricalStartupHeld() && row.status !== "DISPATCHED") {
+      skipped += 1;
+      continue;
+    }
     const r = ensureCursorLiveSupervisor({
       pilotId: row.pilotId,
       projectId: row.projectId,
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
index ce26ff4b..861bc284 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
@@ -782,11 +782,14 @@ export async function readHeldProduction(scope: D8EvidenceScope, path: string) {
   if (
     held.currentAccess === "inaccessible" ||
     held.currentAccess === "unidentified" ||
-    held.currentAccess === "not_collected"
+    held.currentAccess === "not_collected" ||
+    held.availability === "rejected" ||
+    held.availability === "incoherent" ||
+    held.availability === "inaccessible"
   ) {
     const out = {
       coverage: "DENIED" as const,
-      reason: "PRODUCTION_ACCESS_REFUSED",
+      reason: "PRODUCTION_NOT_PROVABLE",
       commitSha: held.commitSha,
       content: null,
     };
@@ -795,17 +798,16 @@ export async function readHeldProduction(scope: D8EvidenceScope, path: string) {
       ref: relativePath,
       coverage: "DENIED",
       versionOrSha: held.commitSha,
-      notes: "production access refused",
+      notes: "production refused — stored content is not probative",
     });
     charge(scope, out);
     return out;
   }
-  const text = typeof held.content === "string" ? held.content.trim() : "";
-  if (!text) {
+  const commitSha = (held.commitSha ?? "").trim();
+  if (!commitSha) {
     const out = {
       coverage: "FOUND" as const,
-      reason: "CONTENT_NOT_HELD",
-      commitSha: held.commitSha,
+      reason: "COMMIT_NOT_IDENTIFIED",
       content: null,
       consulted: false,
     };
@@ -813,28 +815,144 @@ export async function readHeldProduction(scope: D8EvidenceScope, path: string) {
       tool: "read_held_production",
       ref: relativePath,
       coverage: "FOUND",
-      versionOrSha: held.commitSha,
-      notes: "listed — content not consulted",
+      notes: "reference identified — commit absent",
+    });
+    charge(scope, out);
+    return out;
+  }
+  let plan: CursorExecutionPlan | null = null;
+  try {
+    plan = JSON.parse(attempt.planJson) as CursorExecutionPlan;
+  } catch {
+    plan = null;
+  }
+  const repository =
+    plan?.gitScope?.repositoryFullName?.trim() ||
+    live.tripleRestitution?.productions?.repository?.trim() ||
+    "";
+  if (!repository) {
+    const out = {
+      coverage: "FOUND" as const,
+      reason: "REPOSITORY_UNRESOLVED",
+      commitSha,
+      content: null,
+      consulted: false,
+    };
+    journalD8(scope, {
+      tool: "read_held_production",
+      ref: relativePath,
+      coverage: "FOUND",
+      versionOrSha: commitSha,
+      notes: "reference identified — repository unresolved",
+    });
+    charge(scope, out);
+    return out;
+  }
+  try {
+    const { listProjectGitSources, readGitCommit, readGitFile } = await import(
+      "@/domains/integrations/resource-service"
+    );
+    const sources = await listProjectGitSources(scope.pilotId, scope.projectId);
+    const source = sources.find((item) => item.fullName === repository);
+    if (!source) {
+      const out = {
+        coverage: "DENIED" as const,
+        reason: "REPOSITORY_NOT_ATTACHED",
+        commitSha,
+        content: null,
+      };
+      journalD8(scope, {
+        tool: "read_held_production",
+        ref: relativePath,
+        coverage: "DENIED",
+        versionOrSha: commitSha,
+        notes: "repository not attached",
+      });
+      charge(scope, out);
+      return out;
+    }
+    const commit = await readGitCommit({
+      pilotId: scope.pilotId,
+      projectId: scope.projectId,
+      repositoryId: source.repositoryId,
+      ref: commitSha,
+    });
+    if (commit.sha.toLowerCase() !== commitSha.toLowerCase()) {
+      const out = {
+        coverage: "DENIED" as const,
+        reason: "COMMIT_MISMATCH",
+        commitSha,
+        content: null,
+      };
+      journalD8(scope, {
+        tool: "read_held_production",
+        ref: relativePath,
+        coverage: "DENIED",
+        versionOrSha: commitSha,
+        notes: "exact commit refused",
+      });
+      charge(scope, out);
+      return out;
+    }
+    const file = await readGitFile({
+      pilotId: scope.pilotId,
+      projectId: scope.projectId,
+      repositoryId: source.repositoryId,
+      path: relativePath,
+      ref: commit.sha,
+    });
+    const text = typeof file.content === "string" ? file.content.trim() : "";
+    if (!text || file.contentKind === "too_large" || file.contentKind === "binary") {
+      const out = {
+        coverage: "PARTIAL" as const,
+        reason: text ? "CONTENT_PARTIAL" : "CONTENT_EMPTY",
+        commitSha: commit.sha,
+        content: text || null,
+        consulted: false,
+      };
+      journalD8(scope, {
+        tool: "read_held_production",
+        ref: relativePath,
+        coverage: "PARTIAL",
+        versionOrSha: commit.sha,
+        notes: "content partial — not consulted",
+      });
+      charge(scope, out);
+      return out;
+    }
+    const trimmed = trimText(text);
+    const out = {
+      coverage: trimmed.coverage,
+      commitSha: commit.sha,
+      content: trimmed.text,
+      consulted: trimmed.coverage === "CONSULTED",
+    };
+    journalD8(scope, {
+      tool: "read_held_production",
+      ref: relativePath,
+      coverage: trimmed.coverage,
+      versionOrSha: commit.sha,
+      notes: trimmed.coverage === "PARTIAL" ? "content partial" : "content consulted at exact commit",
+    });
+    charge(scope, out);
+    return out;
+  } catch {
+    const out = {
+      coverage: "DENIED" as const,
+      reason: "GIT_READ_REFUSED",
+      commitSha,
+      content: null,
+    };
+    journalD8(scope, {
+      tool: "read_held_production",
+      ref: relativePath,
+      coverage: "DENIED",
+      versionOrSha: commitSha,
+      notes: "exact read refused",
     });
     charge(scope, out);
     return out;
   }
-  const trimmed = trimText(text);
-  const out = {
-    coverage: trimmed.coverage,
-    commitSha: held.commitSha,
-    content: trimmed.text,
-    consulted: true,
-  };
-  journalD8(scope, {
-    tool: "read_held_production",
-    ref: relativePath,
-    coverage: trimmed.coverage,
-    versionOrSha: held.commitSha,
-    notes: trimmed.coverage === "PARTIAL" ? "content partial" : "content consulted",
-  });
-  charge(scope, out);
-  return out;
 }
[blank-context]
 /** Contract stored on this attempt. The model cannot substitute another contract. */
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
index f52fd765..8f431406 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-analysis.ts
@@ -5,7 +5,7 @@
  */
 import { and, eq, sql } from "drizzle-orm";
 import { db } from "@/db/client";
-import { realizationQualifications } from "@/db/schema";
+import { effectAttempts, realizationQualifications, technicalContracts } from "@/db/schema";
 import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { StudioError } from "@/lib/http-errors";
 import {
@@ -17,6 +17,7 @@ import {
   readStudioQualification,
   type D8EvidenceScope,
 } from "./d8-evidence-read";
+import { resolveStudioRestitutionAccess } from "./studio-qualification";
[blank-context]
 export const REALIZATION_ANALYSIS_PREFIX = "REALIZATION_ANALYSIS:";
[blank-context]
@@ -97,16 +98,24 @@ function consulted(entry: SourceJournalLike): boolean {
   return true;
 }
[blank-context]
+function canonicalIdentity(ref: string): string {
+  const parts = ref.split(":");
+  if (parts.length >= 3 && parts[0] === "d8" && parts[1] === "tool") {
+    return parts.slice(2).join(":");
+  }
+  return ref;
+}
+
 function refEstablished(ref: string, journal: SourceJournalLike[]): SourceJournalLike | null {
   const needle = ref.trim();
   if (!needle) return null;
-  return (
-    journal.find(
-      (entry) =>
-        consulted(entry) &&
-        (entry.ref === needle || entry.ref.endsWith(`:${needle}`) || entry.ref.includes(needle)),
-    ) ?? null
-  );
+  const consultedEntries = journal.filter(consulted);
+  const exact = consultedEntries.filter((entry) => entry.ref === needle);
+  if (exact.length === 1) return exact[0] ?? null;
+  if (exact.length > 1) return null;
+  const byIdentity = consultedEntries.filter((entry) => canonicalIdentity(entry.ref) === needle);
+  if (byIdentity.length === 1) return byIdentity[0] ?? null;
+  return null;
 }
[blank-context]
 function asStringList(value: unknown): string[] {
@@ -141,6 +150,14 @@ export function interpretRealizationReply(input: {
     return { status: "invalid", analysis: null, reason: "OPINION_INVALID" };
   }
   const consultedRefs = asStringList(parsed.consultedRefs);
+  const established = consultedRefs.filter((ref) => refEstablished(ref, input.journal));
+  if (established.length === 0) {
+    return {
+      status: "incomplete",
+      analysis: incomplete(input, ["NO_ESTABLISHED_CONSULTATION"]),
+      reason: "NO_ESTABLISHED_CONSULTATION",
+    };
+  }
   const missing = consultedRefs.filter((ref) => !refEstablished(ref, input.journal));
   const gaps = normalizeGaps(parsed.gaps);
   const gapRefs = gaps.flatMap((gap) => gap.refs);
@@ -330,6 +347,61 @@ export function parseRealizationAnalysis(limitsJson: string | null | undefined):
   }
 }
[blank-context]
+type CallableTool = {
+  name?: string;
+  execute?: (args: Record<string, unknown>) => Promise<unknown>;
+  invoke?: (context: unknown, input: string) => Promise<unknown>;
+};
+
+/** Provider substitute: the same D8 tools the model receives, then a bounded reply. */
+export async function executeRealizationToolPlan(input: {
+  tools: CallableTool[];
+  journal: { entries: SourceJournalLike[] };
+}): Promise<{ content: string; calls: number }> {
+  let calls = 0;
+  const call = async (name: string, args: Record<string, unknown>) => {
+    const tool = input.tools.find((item) => item.name === name);
+    if (!tool) return null;
+    calls += 1;
+    if (tool.invoke) return tool.invoke({}, JSON.stringify(args));
+    if (tool.execute) return tool.execute(args);
+    calls -= 1;
+    return null;
+  };
+  const listed = (await call("list_realization_evidence", {})) as {
+    pieces?: Array<{ kind?: string; path?: string }>;
+  } | null;
+  await call("read_authorized_contract", {});
+  await call("read_sdk_original_report", {});
+  await call("read_realization_handoff_report", {});
+  await call("read_studio_qualification", {});
+  for (const piece of listed?.pieces ?? []) {
+    if (piece.kind === "GIT_PRODUCTION" && piece.path) {
+      await call("read_held_production", { path: piece.path });
+    }
+  }
+  const override = process.env.SFIA_REALIZATION_ANALYSIS_REPLY?.trim();
+  if (override) return { content: override, calls };
+  const consultedRefs = input.journal.entries.filter(consulted).map((entry) => entry.ref);
+  return {
+    calls,
+    content: JSON.stringify({
+      opinion: consultedRefs.length > 0 ? "reserved" : "indeterminate",
+      objective: "Analyse de la réalisation persistée",
+      summary:
+        consultedRefs.length > 0
+          ? "Pièces accessibles consultées. Cet avis ne certifie ni la conformité ni l'adoption."
+          : "Aucune consultation établie.",
+      consultedRefs,
+      works: [],
+      appreciation: "Avis consultatif, non certifiant.",
+      gaps: [],
+      impacts: [],
+      recommendations: [],
+    }),
+  };
+}
+
 export function snapshotFromLimits(limits: string[]): string {
   const found = limits.find((item) => item.startsWith("STUDIO_SNAPSHOT:"));
   return found ? found.slice("STUDIO_SNAPSHOT:".length) : "";
@@ -381,12 +453,165 @@ export async function conductRealizationAnalysis(input: {
   return { ...interpreted, readings };
 }
[blank-context]
+export async function analyzePersistedRealization(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+}): Promise<{
+  attached: boolean;
+  reason: string;
+  analysis: RealizationAnalysis | null;
+  mode: string | null;
+}> {
+  const row = (
+    await db
+      .select()
+      .from(realizationQualifications)
+      .where(
+        and(
+          eq(realizationQualifications.attemptId, input.attemptId),
+          eq(realizationQualifications.projectId, input.projectId),
+          eq(realizationQualifications.pilotId, input.pilotId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!row || row.id === "pending") {
+    return { attached: false, reason: "QUALIFICATION_ABSENT", analysis: null, mode: null };
+  }
+  const limits = (() => {
+    try {
+      const parsed = JSON.parse(row.limitsJson || "[]") as unknown;
+      return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
+    } catch {
+      return [];
+    }
+  })();
+  const snapshotRef = snapshotFromLimits(limits);
+  if (!snapshotRef) {
+    return { attached: false, reason: "SNAPSHOT_ABSENT", analysis: null, mode: null };
+  }
+  const current = parseRealizationAnalysis(row.limitsJson);
+  if (
+    current &&
+    (current.provenance === "NORA_COGNITIVE" || current.provenance === "NORA_SUBSTITUTE") &&
+    current.snapshotRef === snapshotRef
+  ) {
+    return { attached: false, reason: "NORA_OPINION_ALREADY_ATTACHED", analysis: current, mode: current.mode };
+  }
+  const access = await resolveStudioRestitutionAccess({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: input.attemptId,
+  });
+  if (!access.contentAuthorized) {
+    return { attached: false, reason: access.reason, analysis: null, mode: null };
+  }
+  const attempt = (
+    await db
+      .select()
+      .from(effectAttempts)
+      .where(
+        and(
+          eq(effectAttempts.id, input.attemptId),
+          eq(effectAttempts.projectId, input.projectId),
+          eq(effectAttempts.pilotId, input.pilotId),
+        ),
+      )
+      .limit(1)
+  )[0];
+  if (!attempt) {
+    return { attached: false, reason: "ATTEMPT_NOT_IN_SCOPE", analysis: null, mode: null };
+  }
+  let plan: { contractFingerprint?: string; contractId?: string; preparationId?: string } | null = null;
+  try {
+    plan = JSON.parse(attempt.planJson) as { contractFingerprint?: string; contractId?: string; preparationId?: string };
+  } catch {
+    plan = null;
+  }
+  const contract = plan?.contractId
+    ? (
+        await db
+          .select({ preparationId: technicalContracts.preparationId, fingerprint: technicalContracts.fingerprint })
+          .from(technicalContracts)
+          .where(eq(technicalContracts.id, plan.contractId))
+          .limit(1)
+      )[0]
+    : null;
+  const preparationId = plan?.preparationId || contract?.preparationId || "";
+  const contractFingerprint = plan?.contractFingerprint || contract?.fingerprint || "";
+  if (!preparationId || !contractFingerprint) {
+    return { attached: false, reason: "ANALYSIS_CONTEXT_ABSENT", analysis: null, mode: null };
+  }
+  const { runNoraCognitiveTurn } = await import("@/domains/conversation/run-nora-cognitive-turn");
+  const reply = await runNoraCognitiveTurn({
+    pilotId: input.pilotId,
+    preparationId,
+    projectId: input.projectId,
+    forceNewWork: true,
+    objective: `Analyse de réalisation ${input.attemptId}`,
+    userText: [
+      REALIZATION_ANALYSIS_TOOL_INSTRUCTION,
+      "Répondre par un objet JSON. Une pièce seulement listée n'est pas une source consultée.",
+      "Ne revendiquer ni conformité, ni adoption, ni acceptation.",
+    ].join("\n"),
+    contextSnippets: [`attemptId=${input.attemptId}`, `snapshot=${snapshotRef}`],
+    toolScope: {
+      pilotId: input.pilotId,
+      preparationId,
+      operationId: `d8-nora-${input.attemptId}`,
+      projectId: input.projectId,
+      attemptId: input.attemptId,
+    },
+    maxSegmentsThisInvocation: 1,
+  });
+  const provenance = reply.mode === "openai-agents-sdk-live" ? "NORA_COGNITIVE" : "NORA_SUBSTITUTE";
+  const interpreted = interpretRealizationReply({
+    replyText: reply.content ?? "",
+    journal: reply.observedToolSources ?? [],
+    snapshotRef,
+    qualificationId: row.id,
+    attemptId: row.attemptId,
+    contractFingerprint,
+    provenance,
+  });
+  if (interpreted.status !== "sourced" || !interpreted.analysis) {
+    return {
+      attached: false,
+      reason: interpreted.reason,
+      analysis: interpreted.analysis,
+      mode: reply.mode,
+    };
+  }
+  const attached = await attachValidatedRealizationAnalysis({
+    qualificationId: row.id,
+    observedUpdatedAt: row.updatedAt.toISOString(),
+    snapshotRef,
+    analysis: interpreted.analysis,
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: input.attemptId,
+  });
+  return {
+    attached: attached.attached,
+    reason: attached.reason,
+    analysis: interpreted.analysis,
+    mode: reply.mode,
+  };
+}
+
 export async function attachValidatedRealizationAnalysis(input: {
   qualificationId: string;
   observedUpdatedAt: string;
   snapshotRef: string;
   analysis: RealizationAnalysis;
+  pilotId?: string;
+  projectId?: string;
+  attemptId?: string;
 }) {
+  if (!input.qualificationId || input.qualificationId === "pending") {
+    throw new StudioError("CONFLICT", "QUALIFICATION_IDENTITY_ABSENT", { exposeMessage: true });
+  }
   if (input.analysis.snapshotRef !== input.snapshotRef) {
     throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
   }
@@ -405,6 +630,18 @@ export async function attachValidatedRealizationAnalysis(input: {
         .limit(1)
     )[0];
     if (!locked) throw new StudioError("NOT_FOUND", "Qualification introuvable");
+    if (input.pilotId && locked.pilotId !== input.pilotId) {
+      throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
+    }
+    if (input.projectId && locked.projectId !== input.projectId) {
+      throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
+    }
+    if (input.attemptId && locked.attemptId !== input.attemptId) {
+      throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
+    }
+    if (input.analysis.qualificationId !== locked.id || input.analysis.attemptId !== locked.attemptId) {
+      throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
+    }
     if (locked.updatedAt.toISOString() !== input.observedUpdatedAt) {
       throw new StudioError("CONFLICT", "STALE_ANALYSIS_NOT_ATTACHED", { exposeMessage: true });
     }
@@ -424,7 +661,8 @@ export async function attachValidatedRealizationAnalysis(input: {
     if (
       current &&
       (current.provenance === "NORA_COGNITIVE" || current.provenance === "NORA_SUBSTITUTE") &&
-      (input.analysis.provenance === "STUDIO_SYNTHESIS" || input.analysis.provenance === "UNAVAILABLE")
+      input.analysis.provenance !== "NORA_COGNITIVE" &&
+      input.analysis.provenance !== "NORA_SUBSTITUTE"
     ) {
       return { attached: false, reason: "NORA_OPINION_PRESERVED" };
     }
@@ -471,7 +709,12 @@ export async function loadRealizationAnalysisForContinuity(input: {
       .limit(1)
   )[0];
   if (!row) return null;
-  const analysis = parseRealizationAnalysis(row.limitsJson);
+  const access = await resolveStudioRestitutionAccess({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: input.attemptId,
+  });
+  const analysis = access.contentAuthorized ? parseRealizationAnalysis(row.limitsJson) : null;
   const limits = (() => {
     try {
       const parsed = JSON.parse(row.limitsJson || "[]") as unknown;
@@ -481,15 +724,22 @@ export async function loadRealizationAnalysisForContinuity(input: {
     }
   })();
   const snapshotRef = snapshotFromLimits(limits);
+  const stored = parseRealizationAnalysis(row.limitsJson);
+  const consumable =
+    access.contentAuthorized &&
+    analysis &&
+    analysis.snapshotRef === snapshotRef &&
+    analysis.attemptId === row.attemptId &&
+    analysis.qualificationId === row.id
+      ? analysis
+      : null;
   return {
     qualificationId: row.id,
     attemptId: row.attemptId,
     snapshotRef,
     verdict: row.verdict,
-    analysis:
-      analysis && analysis.snapshotRef === snapshotRef && analysis.attemptId === row.attemptId
-        ? analysis
-        : null,
-    historical: analysis && analysis.snapshotRef !== snapshotRef,
+    contentAccess: access.contentAuthorized ? "authorized" : "restricted",
+    analysis: consumable,
+    historical: Boolean(stored),
   };
 }
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
index d8f55aad..d45c72cd 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
@@ -339,11 +339,21 @@ export function integrateConsultedProof(input: {
     };
   }
   let upgraded = false;
+  let runtimeRefused = false;
   for (const criterion of input.criteria) {
     const current = evidence[criterion];
     if (current?.verified) continue;
     const check = staticEvaluateContentAgainstCriterion(criterion, input.consultedText);
     if (!check.ok) continue;
+    if (/runtime|exécut|execution|comportement observ/i.test(criterion)) {
+      runtimeRefused = true;
+      evidence[criterion] = {
+        refs: [...new Set([...(current?.refs ?? []), input.proofRef])],
+        verified: false,
+        contradicted: current?.contradicted,
+      };
+      continue;
+    }
     evidence[criterion] = {
       refs: [...new Set([...(current?.refs ?? []), input.proofRef])],
       verified: true,
@@ -354,7 +364,11 @@ export function integrateConsultedProof(input: {
   return {
     observations: { ...base, criterionEvidence: evidence },
     upgraded,
-    limit: upgraded ? "NEW_PROOF_INTEGRATED" : "NEW_PROOF_CONSULTED_NOT_RELEVANT",
+    limit: upgraded
+      ? "NEW_PROOF_INTEGRATED"
+      : runtimeRefused
+        ? "STATIC_CONTENT_IS_NOT_RUNTIME"
+        : "NEW_PROOF_CONSULTED_NOT_RELEVANT",
   };
 }
[blank-context]
diff --git a/projects/sfia-studio-next/web/src/instrumentation.ts b/projects/sfia-studio-next/web/src/instrumentation.ts
index ef1c46f6..ced7e40c 100644
--- a/projects/sfia-studio-next/web/src/instrumentation.ts
+++ b/projects/sfia-studio-next/web/src/instrumentation.ts
@@ -10,7 +10,7 @@ export async function register() {
     const { resolveCursorAdapterMode } = await import("@/domains/execution/cursor-sdk-adapter");
     const { resolveConfiguredEffectProviderMode } = await import("@/domains/integrations/github-provider");
     console.info(
-      `SFIA_EFFECTIVE_MODE cursor=${resolveCursorAdapterMode()} github=${resolveConfiguredEffectProviderMode()} lane=${process.env.STUDIO_LANE ?? "unset"}`,
+      `SFIA_EFFECTIVE_MODE cursor=${resolveCursorAdapterMode()} github=${resolveConfiguredEffectProviderMode()} lane=${process.env.STUDIO_LANE ?? "unset"} startupHold=${(process.env.SFIA_DEV_STARTUP_HOLD ?? "historical").trim() || "historical"}`,
     );
   } catch {
     /* diagnostic must not crash boot */
@@ -21,6 +21,12 @@ export async function register() {
     return;
   }
   try {
+    const { devHistoricalStartupHeld } = await import(
+      "@/domains/execution/cursor-autonomous-restitution"
+    );
+    console.info(
+      `SFIA_DEV_STARTUP_HOLD ${devHistoricalStartupHeld() ? "historical" : "off"}`,
+    );
     const { ensureLiveSupervisorsResumedOnce } = await import(
       "@/domains/execution/cursor-live-supervisor"
     );
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts
index 0c03d7e2..8dc06826 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts
@@ -247,7 +247,7 @@ describe("C21 autonomous restitution (SCRIPTED / PostgreSQL)", () => {
     expect(qual).toBeTruthy();
     expect(qual!.verdict).toBeTruthy();
     expect(qual!.noraAnalysisMarkdown || "").toMatch(
-      /SYNTHÈSE DÉTERMINISTE|ANALYSE COGNITIVE NORA/,
+      /SYNTHÈSE DÉTERMINISTE|ANALYSE COGNITIVE NORA|Analyse de substitution|Avis consultatif Nora/,
     );
     expect(qual!.limitsJson).toMatch(/AUTONOMOUS/);
   });
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts
index 3f8e2ed1..2da9623c 100644
--- a/projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/studio-c2b-realization-analysis.pg.test.ts
@@ -301,7 +301,7 @@ describe.skipIf(!hasDb)("C2B realization analysis", () => {
     expect(body.cursorRedispatch).toBe(false);
   });
[blank-context]
-  it("integrates a consulted production into the qualification snapshot", async () => {
+  it("does not treat a stored production string as a consulted proof", async () => {
     const response = await POST(
       new Request("http://127.0.0.1/qualification", {
         method: "POST",
@@ -316,16 +316,15 @@ describe.skipIf(!hasDb)("C2B realization analysis", () => {
     );
     const body = await response.json();
     expect(response.status).toBe(200);
-    expect(body.verdict).toBe("CONFORMING");
-    expect(body.limits.join("\n")).toContain("NEW_PROOF_INTEGRATED");
+    expect(body.verdict).not.toBe("CONFORMING");
+    expect(body.limits.join("\n")).not.toContain("NEW_PROOF_INTEGRATED");
     const stored = (
       await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
     )[0]!;
     const live = JSON.parse(stored.resultJson) as {
       studioQualificationObservations?: { criterionEvidence?: Record<string, { verified?: boolean; refs?: string[] }> };
     };
-    expect(live.studioQualificationObservations?.criterionEvidence?.[criterion]?.verified).toBe(true);
-    expect(live.studioQualificationObservations?.criterionEvidence?.[criterion]?.refs).toContain("src/widget.ts");
+    expect(live.studioQualificationObservations?.criterionEvidence?.[criterion]?.verified).not.toBe(true);
     const qualification = (
       await db.select().from(realizationQualifications).where(eq(realizationQualifications.id, qualId)).limit(1)
     )[0]!;
@@ -352,7 +351,7 @@ describe.skipIf(!hasDb)("C2B realization analysis", () => {
     expect(consulted.some((ref) => ref.includes("read_authorized_contract"))).toBe(true);
     expect(consulted.some((ref) => ref.includes("read_sdk_original_report"))).toBe(true);
     expect(consulted.some((ref) => ref.includes("read_realization_handoff_report"))).toBe(true);
-    expect(consulted.some((ref) => ref.includes("read_held_production"))).toBe(true);
+    expect(consulted.some((ref) => ref.includes("read_held_production"))).toBe(false);
     expect(probed.readings.sdk.content).toContain("annoncé PASS");
     expect(probed.readings.handoff.content).toContain("annoncé PASS");
     expect(probed.readings.contract.content).toContain("processWidget");
diff --git a/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
new file mode 100644
index 00000000..16221987
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/studio-realization-analysis-finalization.pg.test.ts
@@ -0,0 +1,478 @@
+/**
+ * Finalisation — the nominal collector, the shared analysis owner,
+ * source control, continuity rights, and the DEV startup hold.
+ */
+import { createHash } from "node:crypto";
+import { mkdtempSync } from "node:fs";
+import { tmpdir } from "node:os";
+import { join } from "node:path";
+import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
+vi.mock("@/domains/identity/session", () => ({
+  requireStudioSession: vi.fn(),
+}));
+import { config } from "dotenv";
+config({ path: ".env.local" });
+
+import { and, eq } from "drizzle-orm";
+import { db } from "@/db/client";
+import { effectAttempts, realizationQualifications } from "@/db/schema";
+import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
+import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
+import {
+  authorizeCursorExecution,
+  dispatchCursorExecution,
+  prepareCursorExecution,
+  resumeAuthorizedAttemptsWithoutEffect,
+} from "@/domains/execution/cursor-attempt-service";
+import {
+  __resetScriptedCursorRunsForTests,
+  __setScriptedResultFactoryForTests,
+} from "@/domains/execution/cursor-sdk-adapter";
+import {
+  devHistoricalStartupHeld,
+  resumeIncompleteRestitutions,
+  runAutonomousRestitutionAfterTerminal,
+} from "@/domains/execution/cursor-autonomous-restitution";
+import { ensureLiveSupervisorsResumedOnce } from "@/domains/execution/cursor-live-supervisor";
+import { RESTITUTION_HANDOFF_HEADINGS } from "@/domains/execution/restitution-format";
+import { getTechnicalContract } from "@/domains/execution/technical-contract";
+import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
+import type { CursorLiveProjection } from "@/domains/execution/types";
+import {
+  completeGitHubAuthorization,
+  startGitHubAuthorization,
+} from "@/domains/integrations/authorization-service";
+import {
+  attachRepositoryToProject,
+  detachProjectLink,
+} from "@/domains/integrations/project-link-service";
+import { listGitRefs } from "@/domains/integrations/resource-service";
+import { resetScriptedStore, scriptedPutTree } from "@/domains/integrations/scripted-github-provider";
+import { POST } from "@/app/api/projects/[projectId]/realization/attempts/[attemptId]/qualification/route";
+import { requireStudioSession } from "@/domains/identity/session";
+import { readHeldProduction } from "@/domains/proofs/d8-evidence-read";
+import {
+  analyzePersistedRealization,
+  loadRealizationAnalysisForContinuity,
+  parseRealizationAnalysis,
+} from "@/domains/proofs/realization-analysis";
+import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
+import { newId } from "@/lib/ids";
+
+function handoffMarkdown(identity: Record<string, string>): string {
+  return RESTITUTION_HANDOFF_HEADINGS.map((heading) => {
+    if (heading === "Identification") {
+      return `## ${heading}\n\n${Object.entries(identity).map(([key, value]) => `${key}: ${value}`).join("\n")}`;
+    }
+    return `## ${heading}\n\nFait scripted.`;
+  }).join("\n");
+}
+
+async function attachedProject() {
+  resetScriptedStore();
+  const seeded = await seedPilotProjectWithCognitiveFiliation("analysis-final");
+  const sessionId = newId("sid");
+  const started = await startGitHubAuthorization(seeded.pilotId, "/settings/integrations", sessionId);
+  const status = await completeGitHubAuthorization({
+    pilotId: seeded.pilotId,
+    state: started.state,
+    studioSessionId: sessionId,
+  });
+  const repo = status.repositories[0]!;
+  const attached = await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repo.id);
+  const listed = await listGitRefs({
+    pilotId: seeded.pilotId,
+    projectId: seeded.projectId,
+    repositoryId: repo.id,
+    refPrefix: repo.defaultBranch ?? "main",
+  });
+  const base = listed.refs.find((ref) => ref.name === (repo.defaultBranch ?? "main"));
+  if (!base?.sha) throw new Error("scripted base missing");
+  return { seeded, repo, baseSha: base.sha.toLowerCase(), linkId: attached.linkId };
+}
+
+async function collectedProduction(fileText: string) {
+  const attached = await attachedProject();
+  const { seeded, repo } = attached;
+  const produced = await bridgeNoraTurnToContractPreparation({
+    pilotId: seeded.pilotId,
+    projectId: seeded.projectId,
+    preparationId: seeded.preparationId,
+    conversationId: newId("conv"),
+    turnCommandId: newId("tcmd"),
+    userText: "Publier le traitement",
+    workId: seeded.cognitiveWorkId,
+    workRevision: seeded.cognitiveRevision,
+    qualification: {
+      status: "READY",
+      intents: [],
+      goal: "Publier le traitement",
+      desiredOutcome: "Fichier consultable",
+      replyDraft: "",
+    } as never,
+    observedSources: [{ kind: "GIT", ref: `${repo.fullName}@main`, coverage: "CONSULTED" }],
+    productionInstruction: "Publier le traitement dans le dépôt autorisé. Instruction technique assez longue.",
+    acceptanceCriteria: ["le fichier contient processWidget"],
+    expectedProofs: ["docs/widget.md"],
+    mission: "Publier le traitement",
+    willDo: "Publier le fichier",
+    expectedResult: "Fichier consultable",
+    attemptPrepare: true,
+    realizationOperation: "first",
+    gitNeed: "required",
+    gitEffect: "mutate",
+    repositoryFullName: repo.fullName,
+  });
+  const contract = await getTechnicalContract({
+    pilotId: seeded.pilotId,
+    projectId: seeded.projectId,
+    contractId: produced.prepared!.contractId,
+  });
+  await qualifyTechnicalContractReadyServerSide({
+    pilotId: seeded.pilotId,
+    projectId: seeded.projectId,
+    contractId: contract.id,
+    preparationId: seeded.preparationId,
+  });
+  const prepared = await prepareCursorExecution({
+    pilotId: seeded.pilotId,
+    projectId: seeded.projectId,
+    contractId: contract.id,
+    correlationKey: newId("corr"),
+    workspaceKey: "default",
+  });
+  await authorizeCursorExecution({
+    pilotId: seeded.pilotId,
+    projectId: seeded.projectId,
+    attemptId: prepared.attemptId,
+    statement: "Oui",
+    inspectedFingerprint: contract.fingerprint,
+    confirmed: true,
+  });
+  const identity: Record<string, string> = {
+    projectId: seeded.projectId,
+    contractId: contract.id,
+    contractVersion: String(contract.version),
+    contractFingerprint: contract.fingerprint,
+    attemptId: prepared.attemptId,
+    sdkRunId: `scripted-run-${prepared.attemptId}`,
+    repository: repo.fullName,
+  };
+  if (contract.interventionId) identity.interventionId = contract.interventionId;
+  const fingerprint = createHash("sha256").update(fileText, "utf8").digest("hex");
+  const workSha = scriptedPutTree(seeded.pilotId, repo.fullName, "qualif/final", {
+    "docs/widget.md": fileText,
+  });
+  const handoffSha = scriptedPutTree(seeded.pilotId, repo.fullName, "qualif/final", {
+    "docs/handoff.md": handoffMarkdown(identity),
+    "docs/manifest.json": JSON.stringify({
+      format: "sfia.cursor.collection-manifest",
+      version: "v1",
+      entries: [
+        {
+          kind: "file",
+          role: "production",
+          attemptId: prepared.attemptId,
+          repository: repo.fullName,
+          branch: "qualif/final",
+          commit: workSha,
+          path: "docs/widget.md",
+          nativeRef: null,
+          availability: "declared",
+          contentFingerprint: fingerprint,
+          absenceReason: null,
+        },
+      ],
+    }),
+  });
+  __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
+    JSON.stringify({
+      format: "sfia.cursor.sdk-report",
+      version: "v1",
+      projectId: seeded.projectId,
+      interventionId: contract.interventionId,
+      contractId: contract.id,
+      contractVersion: contract.version,
+      contractFingerprint: contract.fingerprint,
+      attemptId,
+      summary: "Traitement publié.",
+      done: ["docs/widget.md"],
+      notDone: [],
+      declaredVerdict: "terminé",
+      expectedResult: "fichier",
+      testsRun: [],
+      testsFailed: [],
+      testsNotRun: [],
+      blockers: [],
+      reserves: [],
+      limits: [],
+      repository: repo.fullName,
+      branchUsed: "qualif/final",
+      workSha,
+      handoffCommitSha: handoffSha,
+      handoffPath: "docs/handoff.md",
+      manifestPath: "docs/manifest.json",
+      absences: [],
+      sdkRunId: runId,
+      baseSha: attached.baseSha,
+    }),
+  );
+  await dispatchCursorExecution({
+    pilotId: seeded.pilotId,
+    projectId: seeded.projectId,
+    attemptId: prepared.attemptId,
+  });
+  return { attached, contract, attemptId: prepared.attemptId };
+}
+
+describe("realization analysis finalization", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
+    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
+    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
+    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
+    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-analysis-final-"));
+    delete process.env.OPENAI_API_KEY;
+    delete process.env.SFIA_REALIZATION_ANALYSIS_LIVE;
+  });
+
+  afterEach(() => {
+    __resetScriptedCursorRunsForTests();
+    delete process.env.SFIA_REALIZATION_ANALYSIS_REPLY;
+    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
+    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
+  });
+
+  it("reads a collected production at its exact commit and refuses it after detachment", async () => {
+    const fileText = "export function processWidget() { return 1 }\n";
+    const { attached, attemptId } = await collectedProduction(fileText);
+    const row = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
+    )[0]!;
+    const live = JSON.parse(row.resultJson) as CursorLiveProjection;
+    const stored = live.tripleRestitution?.productionRefs?.find((item) => item.path === "docs/widget.md");
+    expect(stored?.availability).toBe("accessible");
+    expect(stored?.content ?? null).toBeNull();
+    const journal = createToolSourceJournal();
+    const read = await readHeldProduction(
+      {
+        pilotId: attached.seeded.pilotId,
+        projectId: attached.seeded.projectId,
+        attemptId,
+        budget: { remainingCalls: 4, remainingChars: 100_000 },
+        sourceJournal: journal,
+      },
+      "docs/widget.md",
+    );
+    expect(read.coverage).toBe("CONSULTED");
+    expect(read.content).toContain("processWidget");
+    expect("commitSha" in read ? read.commitSha : null).toBe(stored?.commitSha);
+    expect(journal.entries.some((entry) => entry.coverage === "CONSULTED" && entry.ref.includes("docs/widget.md"))).toBe(true);
+    await detachProjectLink(attached.seeded.pilotId, attached.seeded.projectId, attached.linkId);
+    const refused = await readHeldProduction(
+      {
+        pilotId: attached.seeded.pilotId,
+        projectId: attached.seeded.projectId,
+        attemptId,
+        budget: { remainingCalls: 4, remainingChars: 100_000 },
+        sourceJournal: createToolSourceJournal(),
+      },
+      "docs/widget.md",
+    );
+    expect(refused.coverage).toBe("DENIED");
+    expect(refused.content).toBeNull();
+  }, 60_000);
+
+  it("uses the same analysis owner for the automatic path and the explicit call", async () => {
+    const { attached, attemptId } = await collectedProduction("export function processWidget() { return 1 }\n");
+    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "1";
+    const automatic = await runAutonomousRestitutionAfterTerminal({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      attemptId,
+      attachNoraCognitive: true,
+    });
+    expect(automatic.limits?.some((item) => item.includes("NORA_AVIS_SUBSTITUTE"))).toBe(true);
+    const stored = (
+      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1)
+    )[0]!;
+    const analysis = parseRealizationAnalysis(stored.limitsJson);
+    expect(analysis?.provenance).toBe("NORA_SUBSTITUTE");
+    expect(analysis?.qualificationId).toBe(stored.id);
+    expect(analysis?.consultedRefs.some((ref) => ref.includes("read_authorized_contract"))).toBe(true);
+    expect(analysis?.consultedRefs.some((ref) => ref.includes("read_held_production"))).toBe(true);
+    const explicit = await analyzePersistedRealization({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      attemptId,
+    });
+    expect(explicit.reason).toBe("NORA_OPINION_ALREADY_ATTACHED");
+    expect(explicit.analysis?.provenance).toBe("NORA_SUBSTITUTE");
+    vi.mocked(requireStudioSession).mockResolvedValue({
+      pilotId: attached.seeded.pilotId,
+      sessionId: "analysis-final",
+      authMode: "dev",
+    } as never);
+    const response = await POST(
+      new Request("http://127.0.0.1/qualification", {
+        method: "POST",
+        body: JSON.stringify({
+          attachNoraCognitive: true,
+          requalify: true,
+          requalifyMode: "judgment_correction",
+          reason: "reprise explicite",
+        }),
+      }),
+      { params: Promise.resolve({ projectId: attached.seeded.projectId, attemptId }) },
+    );
+    const body = await response.json();
+    expect(response.status).toBe(200);
+    expect(body.noraAnalysisMarkdown).toContain("Analyse de substitution");
+    const afterRoute = parseRealizationAnalysis(
+      (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1))[0]!
+        .limitsJson,
+    );
+    expect(afterRoute?.provenance).toBe("NORA_SUBSTITUTE");
+    expect(afterRoute?.qualificationId).toBe(analysis?.qualificationId);
+  }, 60_000);
+
+  it("refuses an unsourced reply and keeps a valid opinion", async () => {
+    const { attached, attemptId } = await collectedProduction("export function processWidget() { return 1 }\n");
+    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
+      opinion: "favorable",
+      objective: "Publier",
+      summary: "Rien n'a été consulté.",
+      consultedRefs: [],
+    });
+    const empty = await analyzePersistedRealization({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      attemptId,
+    });
+    expect(empty.attached).toBe(false);
+    expect(empty.reason).toBe("NO_ESTABLISHED_CONSULTATION");
+    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
+      opinion: "favorable",
+      objective: "Publier",
+      summary: "Référence inventée.",
+      consultedRefs: ["d8:read_authorized_contract:invented"],
+    });
+    const invented = await analyzePersistedRealization({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      attemptId,
+    });
+    expect(invented.attached).toBe(false);
+    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
+      opinion: "favorable",
+      objective: "Publier",
+      summary: "Référence ambiguë.",
+      consultedRefs: ["note"],
+    });
+    const ambiguous = await analyzePersistedRealization({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      attemptId,
+    });
+    expect(ambiguous.attached).toBe(false);
+    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
+      opinion: "favorable",
+      objective: "Publier",
+      summary: "Autorité revendiquée.",
+      consultedRefs: ["d8:read_authorized_contract:attempt"],
+      conformityProven: true,
+    });
+    const claimed = await analyzePersistedRealization({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      attemptId,
+    });
+    expect(claimed.attached).toBe(false);
+    expect(claimed.reason).toBe("COGNITIVE_CLAIM_NOT_AUTHORITY");
+    delete process.env.SFIA_REALIZATION_ANALYSIS_REPLY;
+    const valid = await analyzePersistedRealization({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      attemptId,
+    });
+    expect(valid.attached).toBe(true);
+    process.env.SFIA_REALIZATION_ANALYSIS_REPLY = JSON.stringify({
+      opinion: "favorable",
+      objective: "Publier",
+      summary: "Réponse invalide.",
+      consultedRefs: [],
+    });
+    const kept = await analyzePersistedRealization({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      attemptId,
+    });
+    expect(kept.reason).toBe("NORA_OPINION_ALREADY_ATTACHED");
+    const still = parseRealizationAnalysis(
+      (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1))[0]!
+        .limitsJson,
+    );
+    expect(still?.provenance).toBe("NORA_SUBSTITUTE");
+    expect(still?.opinion).toBe("reserved");
+  }, 60_000);
+
+  it("hides an analysis when the repository is no longer attached", async () => {
+    const { attached, attemptId } = await collectedProduction("export function processWidget() { return 1 }\n");
+    const produced = await analyzePersistedRealization({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      attemptId,
+    });
+    expect(produced.attached).toBe(true);
+    await detachProjectLink(attached.seeded.pilotId, attached.seeded.projectId, attached.linkId);
+    const continuity = await loadRealizationAnalysisForContinuity({
+      pilotId: attached.seeded.pilotId,
+      projectId: attached.seeded.projectId,
+      attemptId,
+    });
+    expect(continuity?.contentAccess).toBe("restricted");
+    expect(continuity?.analysis).toBeNull();
+    expect(continuity?.attemptId).toBe(attemptId);
+    const stored = (
+      await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, attemptId)).limit(1)
+    )[0]!;
+    expect(stored.limitsJson).toContain("REALIZATION_ANALYSIS:");
+  }, 60_000);
+
+  it("does not reprocess a historical attempt while a new scripted realization still runs", async () => {
+    const { attached, attemptId } = await collectedProduction("export function processWidget() { return 1 }\n");
+    const before = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
+    )[0]!;
+    const live = JSON.parse(before.resultJson) as CursorLiveProjection;
+    live.restitutionPipelineStatus = "PARTIAL";
+    await db
+      .update(effectAttempts)
+      .set({ status: "AMBIGUOUS", resultJson: JSON.stringify(live), updatedAt: before.updatedAt })
+      .where(eq(effectAttempts.id, attemptId));
+    process.env.STUDIO_LANE = "DEV";
+    delete process.env.SFIA_DEV_STARTUP_HOLD;
+    expect(devHistoricalStartupHeld()).toBe(true);
+    const resumed = await resumeIncompleteRestitutions();
+    expect(resumed.attemptIds).not.toContain(attemptId);
+    expect(resumed.deferredNora).not.toContain(attemptId);
+    const authorized = await resumeAuthorizedAttemptsWithoutEffect();
+    expect(authorized.resumed).toBe(0);
+    delete (globalThis as { __sfiaCursorLiveSupervisorResumeOnce?: boolean }).__sfiaCursorLiveSupervisorResumeOnce;
+    await ensureLiveSupervisorsResumedOnce();
+    const after = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
+    )[0]!;
+    expect(after.resultJson).toBe(JSON.stringify(live));
+    const fresh = await collectedProduction("export function processWidget() { return 2 }\n");
+    const created = (
+      await db
+        .select()
+        .from(effectAttempts)
+        .where(and(eq(effectAttempts.id, fresh.attemptId), eq(effectAttempts.projectId, fresh.attached.seeded.projectId)))
+        .limit(1)
+    )[0]!;
+    expect(created.status).not.toBe("AUTHORIZED");
+    expect(created.id).not.toBe(attemptId);
+  }, 60_000);
+});
```
