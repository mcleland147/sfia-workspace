# Review Pack FULL — ML5 Macro-lot B — Diagnostic de la pertinence et de l’allocation des ressources cognitives

Date : 2026-12-24, 04:20 Europe/Paris (CET).
Cycle : C09 — QA / Validation. Analyse complémentaire : architecture technique et flux existants.
Profil : Standard. Review Pack : Full. Review Handoff : required / publish-in-cycle.
Mandat : diagnostic uniquement. Aucune construction corrective. Aucune mutation du code produit, de l’architecture, de la politique cognitive, des budgets, des données historiques Atlas, ni de configuration.

CKC : `pilots/04-qa-validation.md`, `pilots/03-architecture-technique.md`. Statut candidate. Usage : experimental cognitive guidance. Aucune autorité d’exécution propre.

Verdict du cycle :

**MACRO-LOT B DIAGNOSTIC COMPLETE WITH RESERVES — ADDITIONAL QUALIFICATION REQUIRED.**

Ce verdict n’est pas une réception du macro-lot B. États maintenus : ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## 1. Local Git Truth Check

Dépôt : `mcleland147/sfia-workspace`.

| Référence | Valeur observée |
|---|---|
| `origin/main` | `51430bafe96396b793c6362a57f058098d5809cf` |
| Arbre web de `origin/main` | `601e5a8c49ab6d0ba83453c2a7958a954bab2de9` |
| Worktree d’inspection | `/tmp/sfia-ml5-b-main`, HEAD détachée `51430bafe96396b793c6362a57f058098d5809cf`, propre |
| Worktree courant de session | `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-a`, branche `fix/next-ml5-consolidation-a` @ `e2e45dfaaf0a11bd5a6a6099e72555440026f001`, arbre web identique `601e5a8c…` |
| Worktree main historique | `/Users/morris/Projects/sfia-workspace`, `main` @ `4b1a058050ae81d56cb6d96b88e8a57380799a86`, ahead 1258 / behind 1149, fichiers non suivis. Non synchronisé. |
| Handoff distant avant publication | `sfia/review-handoff` @ `228357ff5d542179b23b3a875b5122de7c4ff789` — handoff métier Atlas « Socle opérationnel minimal », distinct du rapport d’intégration A `24d0c1b849a9fc6fdfc3020ce19a62ca0cc6082f` |
| ENV-01 blob | `5d5fa3e50b10060bf9161bac5d22e6650819c477` |
| Versioning blob | `8bc93e0fafac0f981c446e978a37f5f93d183875` |

Aucun reset, rebase, force-push, suppression de branche, push projet, PR ou merge.

Contenu créé/modifié dans le projet : N/A. Seuls des fichiers de revue non suivis existent sous `.tmp-sfia-review/`.

## 2. ENV-01 et identités runtime

| Lane | Observation |
|---|---|
| DEV :3100 | Arrêté au début du cycle. Redémarré sans rebuild pour les appels LIVE isolés, build existant `dabUsEfqBjQ1jvHsNiAo_`, worktree `sfia-wt-next-ml5-consolidation-a`, base `sfia_next_dev` :5433 confirmée par `pg_stat_activity`. Log de démarrage : `cursor=LIVE github=REAL lane=DEV`. Auto-session DEV déjà configurée. SHA de construction du build : `1aa496310009f208c995245c77d03e225379da78`, arbre web identique à main. |
| RECETTE :3200 | En service. Build `jSjfPBdOmRG3eTzHw-2J9`. SHA de construction `1aa496310009f208c995245c77d03e225379da78`. Base `sfia_next_recette_ml4` :5434. Politique fichier : `SFIA_COG_PROVISIONAL_POLICY=v0.2`, `SFIA_COG_PROVISIONAL_RECETTE_ADMIT=qualified-v0.2`. Login GitHub requis ; `STUDIO_DEV_TEST_LOGIN=0`. Aucun tour RECETTE créé pendant ce cycle. |
| CI :5436 | `sfia_studio_next_ci` présent. Non utilisé pour les tests mutatifs de ce cycle. |
| E2E | Tests Vitest mutatifs réécrits par le gate vers `sfia_next_e2e` :5433. Écritures de test confinées à cette base. `sfia_next_dev` et RECETTE : 0 tour créé par les tests. |
| Shell | `DATABASE_URL` absent du shell avant les tests. La présence éventuelle n’a pas été prise comme preuve de destination. |

Aucune modification de configuration, migration, reset, redéploiement ou promotion. Le redémarrage DEV a réutilisé le build déjà présent. RECETTE n’a pas été basculée vers SCRIPTED.

## 3. Sources consultées

Sur `origin/main@51430baf` :

- `projects/sfia-studio-next/governance/SEF.md` blob `ef85ba1eda6ce5eaddd75eca3ca299a10cd05ad4`
- `projects/sfia-studio-next/governance/roadmap.md` blob `3b4398e7d4772729d9dbad271cfea433738e667d`
- décisions 12/11, 03/12, 04/12, 05/12, 06/12, 08/12, 09/12, 12/12
- `architecture-technique/nora/contrat-efficience-investigations-cognitives.md`
- `architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md`
- `conception-fonctionnelle/nora/conception-qualification-semantique-mobilisation-gouvernee.md`
- `conception-fonctionnelle/nora/contrat-convergence-fonctionnelle-integree.md`
- doctrine produit 30–37 sous `projects/sfia-studio/sfia-v3-framing/`, sans importer la gouvernance du Studio historique
- campagne Atlas README, dossier de qualification intégrée, manifeste `ml5-a-business-titles-recette-manifest-20261223.md`
- référentiel SFIA v2.6 : routing guide, operating model, rules and guardrails, template de cycle

Le checkpoint roadmap/dossier du 23/12 décrit encore l’intégration A comme non mergée. C’est un décalage documentaire post-merge, hors construction de ce cycle.

## 4. Chaîne cognitive réellement implémentée

Demande Pilote
→ contexte borné, acquis de travail, historique récent
→ qualification d’attachement puis qualification sémantique Nora (Agents SDK, `outputType` LIVE)
→ proposition cognitive éventuelle dans le schéma canonique, mais champs d’allocation et de mode retirés du schéma LIVE
→ admission Studio du couple modèle/effort
→ invocation fournisseur demandée
→ outils D4/Git/historique, spécialiste facultatif
→ fusion des sources, clarifications, suffisance
→ continuation de segment seulement si changement d’allocation admis, ou frontière technique
→ restitution
→ capitalisation gouvernée si Nora émet un intent admis.

Responsabilités observées :

- Pilote : intention, décisions, autorisations d’effet.
- Nora : qualification, choix de lecture, suffisance, restitution, proposition éventuelle.
- Studio : admission, droits, budgets, outils, persistance, projection d’activité, comptabilité.
- Agents SDK : boucle native d’outils dans un segment, `maxTurns` nominal 32.
- Services propriétaires D1–D9 : effets et lectures selon leurs contrats.

Chemins :

- Actif nominal : `postUserMessageAndNora` → `runNoraCognitiveTurn` → `runCognitiveConductor` → `generateNoraReply`.
- Attachement : sonde sans outils, puis rattachement ou nouveau travail.
- Continuation de segment : `continueWork = workContinues && admittedChange`.
- Frontière technique : `TECHNICAL_SEGMENT_BOUNDARY`, réévaluation unique.
- Délégation : `lancer_mission_lecture` / `recuperer_mission_lecture`, un spécialiste, lecture seule.
- Historique Agents as Tools synchrone : conception 04/12 amendée le 08/12 pour le parallèle borné.

## 5. Extraíts de code déterminants

Continuation : un CONTINUE sans changement d’allocation n’ouvre pas de segment. Le commentaire attribue la boucle d’outils au Runner.

```2369:2375:projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
      // CONTINUE keeps the work open. Only an admitted resource change opens
      // another segment. The Runner already held the tool loop.
      const workContinues =
        !technicalFailure &&
        !technicalBoundary &&
        reply.qualification?.workDisposition === "CONTINUE";
      const continueWork = workContinues && admittedChange;
```

Le conducteur confirme l’arrêt d’un CONTINUE nu :

```636:644:projects/sfia-studio-next/web/src/domains/conversation/cognitive-conductor.ts
    // RESOURCE_CHANGE_CONTINUATION only asks for the next admission. It is not
    // itself an admission: the next segment admits, refuses, or holds. A bare
    // CONTINUE stops here.
    if (
      !(segment.resourcesDelta?.limits ?? []).includes(
        "RESOURCE_CHANGE_CONTINUATION",
      )
    ) {
      break;
    }
```

Le schéma LIVE retire notamment la proposition d’allocation et le mode d’investigation, alors que les instructions Nora demandent encore ces champs :

```605:620:projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
export const NoraTurnQualificationLiveOutputSchema =
  NoraTurnQualificationSchema.omit({
    visualComposition: true,
    intentAdmissionRefusals: true,
    documentProposalIsolation: true,
    editorialProduction: true,
    determiningQuestions: true,
    remainingWorkItems: true,
    contradictions: true,
    restrictions: true,
    acceptanceCriteria: true,
    productionInstruction: true,
    resourceReferences: true,
    proposedCognitiveModel: true,
    proposedCognitiveEffort: true,
    investigationMode: true,
```

```1823:1826:projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
    // LIVE outputType: soft bounds + strip unknown parameter keys (E05 code retained).
    outputType: E05_VISUAL_COMPOSITION_FROZEN
      ? NoraTurnQualificationLiveOutputSchema
      : NoraTurnQualificationAgentSchema,
```

Les clarifications LIVE sont transformées en questions DETERMINANT ouvertes :

```295:318:projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
  for (const text of clarifications) {
    const trimmed = text.trim();
    if (!trimmed) continue;
    ...
    byId.set(id, {
      id,
      text: trimmed,
      status: "OPEN",
      importance: "DETERMINANT",
    });
  }
```

Lecture documentaire : une couverture COMPLETE devient CONSULTED. Comparaison : l’outil lit la révision de base en base et renvoie des comptages et des échantillons de lignes.

Ressource appliquée : le chemin LIVE persiste `UNVERIFIED`. La comptabilité tarife alors le modèle demandé avec couverture partielle.

## 6. Observations historiques Atlas, lecture seule, RECETTE

Base interrogée : `sfia_next_recette_ml4`. Aucune écriture métier.

### Allocation

- 93 tours Atlas. 91 admissions `gpt-6-luna`. Aucun événement `allocation.proposal` ni `allocation.refusal`.
- 1 867 observations d’usage Luna medium, `model_applied=UNVERIFIED`, `effort_applied=UNVERIFIED`.
- 15 observations Terra historiques, modèle appliqué vide.
- 39 travaux cognitifs : `proposedCognitiveModel` toujours vide ; `investigationMode` absent sur les 39.
- 0 résultat de tour Atlas ne contient une valeur `proposedCognitiveModel`.
- Les admissions récentes portent `LANE_RECETTE`, `COG_POLICY_RECETTE_ADMIT_QUALIFIED`, `COG_POLICY_RECETTE_ADMIT_VERSION_v0.2`.

Le maintien de Luna medium est le comportement observé. Ce n’est pas, à lui seul, un défaut. En revanche, la boucle « Nora propose / Studio admet » n’est pas observée sur Atlas LIVE.

### Délégation

Un seul tour Atlas a engagé un spécialiste : `tcmd_4a408612-e437-42cc-974c-3d0413e9588b`, mission `msn_595c1fa7-5109-4fd0-afdc-5418f04bb0d2`, 15/12.

- 19:12:25 mission admise.
- Pendant la mission, Nora a poursuivi des lectures Git.
- 19:12:52 résultat disponible.
- 19:12:59 résultat récupéré.
- Chevauchement observé. Contribution utile à la synthèse : PARTIALLY ESTABLISHED. La restitution parle du repérage, sans distinguer explicitement le constat spécialiste.
- Aucune délégation n’a été provoquée dans ce cycle.

### Travaux ouverts

8 OPEN, tous `AWAIT_PILOT`, suffisance SUFFICIENT. 2 SUSPENDED. Aucun `interrupt_cause=CONTINUE` sur Atlas. Les OPEN historiques ne démontrent donc pas le chemin CONTINUE nu.

### ATLAS-005

Tour `tcmd_bd1ba33a-bcd7-4bb4-a5d9-5babb162ac91`, 16/12, travail `cgw_be1ae677-f469-4e0c-9170-b0de8f3f621f`.

Faits attestés :

- Lecture `read_project_document_revision` de `drev_bf950523-6149-45e9-a824-16c50cfb187f`, couverture journal CONSULTED, plage `0-16029`.
- Longueur de la révision 1 : 16 030 caractères, sous le plafond de lecture 64 000.
- `compare_document_proposal` COMPLETED : +25 / −10 / 108 inchangées.
- Restitution Nora : « le texte intégral de la révision 1 n’étant pas disponible pour une comparaison ligne à ligne dans ce tour, je ne peux pas certifier une préservation exhaustive ».

Distinction :

- Capacité Studio disponible et opération de comparaison réussie : DEMONSTRATED.
- Couverture de lecture enregistrée comme intégrale : DEMONSTRATED au journal d’investigation.
- Restitution affirmant l’indisponibilité du texte intégral : DEMONSTRATED.
- Contenu exact reçu par le modèle dans son contexte fournisseur : NOT ESTABLISHED. Le journal conserve un extrait, pas le payload brut renvoyé au Runner.
- Cause unique « limite cognitive » versus « contexte tronqué » : PARTIALLY ESTABLISHED comme écart de restitution, pas comme mécanisme interne du modèle.

Le bilan RECETTE du 23/12 `tcmd_8f22919b-5faa-44fb-ae71-7e2d87307fc4` est plus fidèle : sources consultées, limites réelles distinguées, pas d’affirmation d’incapacité alors que l’opération a réussi. ATLAS-005 n’est donc pas un comportement constant du runtime actuel.

### ATLAS-018

La phrase d’interface « La restitution de Nora n'a pas intégré le résultat de l'opération » n’a pas été retrouvée dans les messages assistant Atlas. Cause commune avec ATLAS-005 : NOT ESTABLISHED. Réserve conservée, non rejouée, car le rejeu toucherait une publication.

## 7. Appels LIVE réellement effectués

Environnement : DEV :3100, base `sfia_next_dev`, projet isolé déjà existant `Adaptive S1 Simple` `proj_d53a0b04-b6ac-4970-98e1-bcd9fc2d64b3`, conversation `conv_7b80ade3-eed0-42b6-b106-b6b88457ebc6`, Pilote A DEV. Mode observé : `openai-agents-sdk-live`. Aucun fixture, aucune simulation.

Écritures inhérentes : messages, activité, travaux cognitifs, comptabilité. Aucune décision humaine, aucun document, aucune capitalisation.

RECETTE Atlas n’a pas été sollicitée : login GitHub interactif requis, et le diagnostic Atlas historique était déjà lisible en lecture seule. Rejeu LIVE ATLAS-005 sur le runtime actuel : NOT RUN.

### LIVE-1 — demande simple

Prompt : « Bonjour Nora. En une phrase, où en est ce projet aujourd'hui ? »

- Tour `tcmd_af641ac5-4eea-4832-9368-5c92844146b5`, 10,3 s, COMPLETE, 0 outil.
- Réponse : « Le projet en est encore au cadrage initial : le premier résultat utile et le type de cycle de départ restent à préciser. »
- Luna medium demandé, appliqué UNVERIFIED. Contributions : 539+164 puis 18 673+351 tokens.
- Qualification : pas de `workDisposition`, pas de proposition, pas de `investigationMode`. Deux clarifications.
- Travail `cgw_6628d774-09ee-479b-a1d7-e9e81ca765fc` laissé OPEN / CONTINUE, suffisance UNKNOWN, deux questions DETERMINANT issues des clarifications.
- L’interface affiche pourtant « Aucun point ouvert ».

### LIVE-2 — réutilisation sans nouvelle analyse

Prompt : « Merci. Sans relancer d'analyse, peux-tu me redire ce qui reste à préciser pour ce projet ? »

- Tour `tcmd_9514f40a-bac5-4bab-9d73-1dbebe4a5e60`, 7,8 s, COMPLETE, 0 outil.
- Même travail repris (`resumed=true`, `segmentsRun=1`).
- `workDisposition=COMPLETE`, `investigationSufficiency=SUFFICIENT`, `cognitiveProfileHint=simple`, `cognitiveWorkRelation=CONTINUE`.
- Toujours aucune proposition de modèle/effort ni mode d’investigation.
- Travail ensuite OPEN / AWAIT_PILOT, suffisance SUFFICIENT, questions déterminantes toujours OPEN.
- Réponse réutilise le constat précédent, sans nouvelle lecture.

### LIVE-3 — consultation du contenu existant

Prompt : « Peux-tu regarder ce que ce projet contient déjà et me dire s'il existe des documents ou des décisions à réutiliser ? »

- Tour `tcmd_e3e63187-0b2a-453b-a538-a027c328ff01`, 16,7 s, COMPLETE, 3 appels d’outils.
- `search_project_resources` : matched 0, coverage EMPTY, observé deux fois dans les logs.
- Restitution fidèle : aucun document ni décision à reprendre. Pas d’affirmation d’incapacité.
- `cognitiveWorkRelation=MATERIAL_CHANGE` : nouveau travail `cgw_a8932669-7cdf-4dab-9afc-6d9cafe354cd`, OPEN / AWAIT_PILOT.
- Luna medium, appliqué UNVERIFIED.
- Un `TimeoutNegativeWarning` est apparu dans le log serveur pendant ce tour. Impact utilisateur non observé. Sujet d’observabilité, plutôt C.

## 8. Tests exécutés

Aucun test modifié. Aucun échec neutralisé.

| Suite | Résultat | Niveau |
|---|---|---|
| `tests/unit/ml5-luna-first-allocation.test.ts` | 8/9. Échec : « resumes the admitted couple without replaying the proposal » — `work.resources` absent du mock, `cognitiveWorkUsageTotal` lit `inputTokens`. Reproduit deux fois. | test déterministe exécuté |
| `tests/unit/cognitive-delegation.test.ts` | 8/8 | test déterministe exécuté |
| `tests/unit/cognitive-delegation-refusal.integration.test.ts` | 1/1 | test déterministe exécuté |
| `tests/unit/cognitive-delegation-cancel.integration.test.ts` | 2/2 | test déterministe exécuté |
| `tests/unit/ml5-c16-cognitive-integration.test.ts` | 16/16, dont « does not open a second intellectual segment when continueWork is set » | test déterministe exécuté |
| `tests/integration/cognitive-path-allocation.pg.test.ts` | FAIL. Tour E2E `tcmd_4ce7e832-b04c-4907-9709-3cc6fb10557a` UNKNOWN, `PROVIDER_SCHEMA_OR_OUTPUT`, aucun travail créé. | test déterministe exécuté, frontière fournisseur substituée |
| `tests/integration/cognitive-path-delegation.pg.test.ts` | PASS | test déterministe exécuté, fournisseur substitué |
| `tests/integration/independent-cognitive-delegation.integration.test.ts` | PASS | test déterministe exécuté |

Le parse local du fixture d’allocation contre `NoraTurnQualificationLiveOutputSchema` réussit et retire `proposedCognitiveModel`. L’échec PG n’est donc pas expliqué par ce seul champ. Cause exacte du rejet de schéma : NOT ESTABLISHED.

Le mapper produit `mapRow` fournit toujours `resources`. L’échec unitaire de reprise n’est pas démontré comme défaut runtime.

Échecs historiques macro-lot A conservés, non rejoués ici : Playwright ATLAS-007 non vert ; six échecs d’intégration et quatre échecs de révocation C4 déjà reproduits sur références antérieures.

Parcours navigateur LIVE DEV : trois tours COMPLETE. Frontière fournisseur REAL : observée sur DEV. RECETTE LIVE de ce cycle : NOT RUN.

## 9. Fake / Real

- Lecture statique : faite sur main détaché.
- Tests déterministes : faits, avec deux échecs nouveaux par rapport à la liste A.
- Fixture / fournisseur substitué : ne prouve pas la pertinence LIVE de Nora.
- LIVE DEV : trois tours réels.
- LIVE RECETTE Atlas : non rejoué.
- `modelApplied=UNVERIFIED` : la ressource demandée n’est pas une ressource appliquée attestée.

## 10. Matrice causale

| Axe | Exigence | Attendu | Observé | Preuve | Mécanisme | Cause | Impact | Confiance | Recommandation | Priorité | Sortie |
|---|---|---|---|---|---|---|---|---|---|---|---|
| B.1 | Proportionnalité | Profondeur selon le besoin | Demande simple LIVE : 0 outil, ~10 s. Consultation : 3 outils, ~17 s, résultat vide fidèle. Atlas historique : lectures parfois nombreuses. | LIVE-1/3 ; tours Atlas 23/12 | Runner + outils ; pas de routeur lexical | Comportement souvent proportionné sur les cas exercés. Disproportion Atlas historique non requalifiée exhaustivement. | Faible à moyen | PARTIALLY ESTABLISHED | Qualifier encore une investigation Atlas réelle avant de corriger la profondeur. | P2 | Un rejeu naturel Atlas, sans mutation, montre arrêt dès suffisance. |
| B.1 | Questions de clarification | Seulement si déterminant | LIVE simple a enregistré deux clarifications déterminantes, sans les poser dans la phrase visible. UI : aucun point ouvert. | LIVE-1/2 ; `run-nora-cognitive-turn.ts` clarifications → DETERMINANT | Clarifications LIVE deviennent questions ouvertes | Écart de restitution et de tenue du travail | Moyen | DEMONSTRATED | Dans B, aligner questions durables, disposition et points visibles. Pas de liste lexicale. | P1 | Après une demande simple, les points encore ouverts sont visibles ou le travail ne reste pas ouvert sans le dire. |
| B.2 | Proposition Nora | Nora peut proposer un couple | Schéma LIVE omet `proposedCognitiveModel` et `proposedCognitiveEffort`. Instructions Nora les demandent encore. Atlas : 0 proposition stockée. LIVE DEV : 0 proposition. | code ; parse Zod ; 93 tours Atlas ; 3 LIVE | `NoraTurnQualificationLiveOutputSchema` strip | La proposition d’allocation n’atteint pas Studio sur le chemin LIVE | Élevé pour l’allocation adaptative ; le maintien de Luna peut rester optimal | DEMONSTRATED | Arbitrage Morris : rétablir ces champs dans la sortie LIVE, ou retirer l’instruction et assumer le maintien. Cursor ne tranche pas. | P1 | Une proposition LIVE émise est soit admise/refusée et tracée, soit le contrat dit explicitement qu’aucune proposition n’est attendue. |
| B.2 | Admission / maintien | Studio admet, refuse, ou maintient | Admissions Luna observées. Aucun refus Atlas. Maintien du couple testé unitairement. | activité Atlas ; tests unitaires 8/9 | `resolveContinuityCognitivePolicy` | Maintien actif. Escalade/désescalade LIVE non observée, faute de proposition reçue. | Moyen | DEMONSTRATED pour le maintien ; NOT ESTABLISHED pour l’escalade LIVE | Ne pas forcer Terra/Sol. | P1 | Preuve d’admission ou de refus sur une proposition réellement reçue. |
| B.2 | Demandé vs appliqué | Distinguer les cinq niveaux | Demandé Luna medium. Appliqué UNVERIFIED. Estimation de coût sur le demandé, couverture partielle. | `provider_usage_observations` Atlas et LIVE | Adaptateur persiste UNVERIFIED | Dette d’attestation fournisseur | Moyen, FinOps | DEMONSTRATED | Plutôt macro-lot C, sauf si Morris l’inclut dans B. | P2 | `model_applied` attesté ou limite d’attestation explicite et stable. |
| B.3 | Délégation | Facultative, pertinente, consolidée par Nora | Une mission Atlas historique, chevauchement observé, récupération faite. Pas de délégation LIVE ce cycle. Tests déterministes de délégation PASS. | `tcmd_4a408612…` ; tests | spécialiste lecture seule | Disponibilité technique démontrée historiquement. Pertinence cognitive de ce cas : partielle. | Faible sur les tours récents | PARTIALLY ESTABLISHED | Ne pas provoquer de délégation. Requalifier seulement si un besoin naturel apparaît. | P3 | Synthèse Nora citant un résultat spécialiste récupéré, sur un besoin réel. |
| B.4 | CONTINUE même couple | Le constat ChatGPT ne doit pas être présumé anomalie | Chemin actif et voulu par le code : CONTINUE nu s’arrête après la boucle Runner. Test c16 PASS. LIVE de ce cycle : aucun `workDisposition=CONTINUE`. | code ; test c16 ; LIVE | `continueWork = workContinues && admittedChange` | Comportement normal au regard du code actuel. Conséquence utilisateur d’un CONTINUE nu non observée LIVE. | À confirmer | DEMONSTRATED comme chemin actif ; NOT ESTABLISHED comme anomalie | Ne pas corriger ce seul constat statique. Qualifier un CONTINUE naturel si Morris le demande. | P2 | Un tour LIVE CONTINUE, même couple, restitue un état cohérent et reprend sans segment injustifié. |
| B.4 | Réutilisation | Réinjecter acquis, éviter relecture inutile | LIVE-2 a repris le même travail sans outil. Acquis formatés si sources/conclusions/révision > 1. | LIVE-2 ; `formatInvestigationContinuationContext` | attachement + bloc d’acquis | Réutilisation courte démontrée sur projet vide. Atlas : relectures parfois utiles, parfois à requalifier. | Moyen | PARTIALLY ESTABLISHED | Inclure la réutilisation Atlas dans la qualification complémentaire, sans interdire une relecture justifiée. | P2 | Une reprise Atlas cite l’acquis et ne relit que ce qui manque. |
| B.4 | Mode d’investigation | Mode sémantique TARGETED/EXHAUSTIVE/OPEN | Champ omis du schéma LIVE. Absent des 39 travaux Atlas et des 3 LIVE. | code ; DB | omit `investigationMode` | Le mode structuré n’alimente pas le runtime LIVE | Moyen | DEMONSTRATED | Même arbitrage que la proposition d’allocation : rétablir ou retirer l’instruction. | P1 | Le mode LIVE est soit persisté, soit explicitement hors contrat. |
| B.5 | ATLAS-005 | Restitution fidèle aux opérations attestées | 16/12 : lecture plage complète + comparaison réussie, puis Nora dit le texte intégral indisponible. 23/12 et LIVE-3 : restitutions plus fidèles. | tour `tcmd_bd1ba33a…` ; bilan 23/12 ; LIVE-3 | lecture D4 + compare + restitution Nora | Écart de restitution historique démontré. Mécanisme exact côté contexte modèle non récupéré. Pas une incapacité Studio. | Moyen | PARTIALLY ESTABLISHED | Corriger la fidélité de restitution, sans règle lexicale. Rejouer d’abord le cas Atlas sur le runtime actuel. | P1 | Nora restitue comparaison et couverture attestées, et ne déclare une limite que si elle est réelle. |
| B.5 | ATLAS-018 | Ne pas présumer une cause commune | Phrase d’interface non retrouvée dans les messages. | recherche RECETTE | inconnu | NOT ESTABLISHED | Réserve portée | NOT ESTABLISHED | Garder hors correctif B tant que non reproduit. | P3 | Reproduction ou clôture explicite par Morris. |
| Preuve | Tests d’allocation | Couverture écrite verte | 1 échec unitaire de fixture ; 1 échec PG `PROVIDER_SCHEMA_OR_OUTPUT`. | exécution de ce cycle | fixture incomplète ; schéma/sortie substituée | Dette de preuve. Défaut produit non démontré par ces deux échecs. | Moyen pour la confiance de non-régression | PARTIALLY ESTABLISHED | Réparer les preuves dans le lot correctif, sans masquer l’échec. | P1 | Les deux tests passent sans modifier le comportement pour les faire passer. |

## 11. Contradictions code / conception

1. Décision 04/12 : Nora propose ses moyens, Studio admet. Code d’admission présent. Schéma LIVE retire la proposition. Instructions Nora la demandent encore. DEMONSTRATED.
2. Contrat d’efficience et instructions : `investigationMode` sémantique. Schéma LIVE le retire. Travaux Atlas sans mode. DEMONSTRATED.
3. Conception : continuation autonome. Code : CONTINUE nu ne segmente pas ; le Runner porte la boucle. Cohérent avec les commentaires actuels, non prouvé comme anomalie.
4. Décision 12/12 : lecture progressive jusqu’à 64 000 caractères. ATLAS-005 historique : document de 16 030 caractères journalisé comme lu en entier, restitution contraire. PARTIALLY ESTABLISHED.
5. Roadmap main : intégration A encore décrite comme non mergée. Décalage documentaire.

Aucun arbitrage d’architecture n’est décidé ici.

## 12. Classement

Défaut réel candidat, sous réserve d’arbitrage :

- Sortie LIVE qui empêche la proposition d’allocation et le mode d’investigation d’atteindre Studio, alors que le prompt les demande.
- Clarifications transformées en questions déterminantes, travail laissé ouvert, interface « aucun point ouvert ».
- ATLAS-005 historique : restitution non fidèle à une consultation et une comparaison attestées. Rejeu actuel Atlas encore requis.

Capacité existante insuffisamment qualifiée :

- Escalade/désescalade LIVE.
- CONTINUE même couple, conséquence utilisateur.
- Délégation récente.
- Réutilisation Atlas sur le runtime actuel.

Comportement normal observé :

- Luna medium maintenu.
- Demande simple LIVE sans outil.
- Reprise courte sans relecture.
- Consultation LIVE-3 fidèle à un résultat vide.

Limite fournisseur / attestation :

- `modelApplied` et `effortApplied` UNVERIFIED.

Dette de preuve :

- Deux tests d’allocation en échec.
- Payload outil brut ATLAS-005 non conservé.
- ATLAS-018 non reproduit.

Plutôt macro-lot C ou D :

- Attestation du modèle appliqué et FinOps.
- Latence déjà réservée en A.
- `TimeoutNegativeWarning` observé en DEV.
- Décalage documentaire roadmap.

## 13. Propositions, sans correctif

Pour chaque piste, résultat utilisateur visé, propriétaire, impacts, alternative, preuve de sortie. Aucun code n’est produit.

1. Contrat de sortie LIVE des moyens cognitifs.
   - Résultat : Nora peut proposer un couple et un mode, ou le produit assume explicitement qu’elle ne le peut pas.
   - Propriétaire : Studio, schéma de qualification ; Nora, émission.
   - Code potentiel : `semantic-qualification.ts`, `nora-adapter.ts`, admission déjà présente dans `run-nora-cognitive-turn.ts`.
   - Impacts : API de qualification, traces d’allocation, tests PG, pas de changement de droits Pilote.
   - Risque : régression de schéma LIVE, déjà sensible historiquement.
   - Alternative plus simple : retirer les instructions de proposition et conserver Luna-first, si Morris le décide.
   - Sortie : proposition LIVE tracée, ou contrat aligné sans champ fantôme.

2. Fidélité ATLAS-005.
   - Résultat : la restitution distingue opération réussie, couverture, et limite réelle.
   - Propriétaire : Nora pour la phrase ; Studio pour les faits d’opération et de couverture déjà journalisés.
   - Code potentiel : restitution / projection, pas une liste de synonymes.
   - Impacts : UX de réponse, tests de restitution, pas d’autorité nouvelle.
   - Alternative : d’abord rejeu Atlas actuel, si le runtime ne reproduit plus l’écart.
   - Sortie : rejeu où lecture et comparaison réussies sont restituées comme telles.

3. Continuité des clarifications.
   - Résultat : une question encore ouverte est visible, ou le travail ne reste pas ouvert en silence.
   - Propriétaire : Studio pour la projection et le statut de travail ; Nora pour les clarifications.
   - Code potentiel : mapping clarifications → questions, terminalité, surface « Points à clarifier ».
   - Impacts : UX, reprise, pas de nouvelle autorité.
   - Alternative : n’ouvrir une question déterminante que si la disposition est AWAIT_PILOT.
   - Sortie : LIVE simple où points visibles et statut de travail concordent.

4. Preuves d’allocation.
   - Résultat : les tests censés prouver Luna-first et la proposition restent exécutables.
   - Propriétaire : tests, sans changer le produit pour obtenir le vert.
   - Sortie : les deux échecs de ce cycle passent pour une raison de fixture ou de contrat corrigée explicitement.

## 14. Périmètre consolidé recommandé pour le macro-lot B

Un seul lot correctif, après arbitrage Morris, couvrant :

- le contrat LIVE de proposition d’allocation et de mode d’investigation, y compris l’alignement prompt/schéma ;
- la fidélité de restitution ATLAS-005, après un rejeu Atlas actuel en lecture seule ;
- la cohérence clarifications / questions ouvertes / points visibles / statut de travail ;
- la remise en état des preuves d’allocation en échec.

Hors de ce lot, sauf décision contraire :

- attestation `modelApplied` et FinOps, plutôt C ;
- ATLAS-018, tant que non reproduit ;
- latence ;
- documentation roadmap post-merge A.

Ne pas ouvrir C dans ce cycle. Ne pas réceptionner B.

## 15. Réserves

- ATLAS-005 non rejoué en LIVE sur Atlas actuel.
- Payload fournisseur brut de la lecture du 16/12 non disponible.
- Cause exacte de l’échec PG d’allocation non isolée.
- Escalade de modèle LIVE non observée.
- CONTINUE naturel non observé.
- RECETTE non reconnectée dans ce cycle.
- DEV a été redémarré pour le LIVE isolé ; le build n’a pas été reconstruit.
- Ressource appliquée non attestée.
- Deux tests d’allocation en échec, distincts des échecs historiques A.

## 16. Décision Morris attendue

1. Retenir ou écarter le diagnostic avec réserves.
2. Arbitrer le contrat LIVE : rétablir proposition et mode, ou les retirer du prompt.
3. Autoriser ou non le rejeu Atlas ATLAS-005 avant construction.
4. Fixer le périmètre correctif B consolidé.
5. Ne pas ouvrir C, ni réceptionner B, avant cette revue.

Prochaine étape : revue indépendante ChatGPT du handoff distant, puis arbitrage Morris. Construction seulement après GO.

## 17. Instruction ChatGPT

Avant de répondre à Morris, consulter directement `sfia/review-handoff` et `sfia-review-handoff/latest-chatgpt-review.md`. Vérifier cycle, profil, mandat, sources, HEAD, preuves historiques et LIVE, tests, causes, réserves, propositions et SHA du handoff. Challenger les recommandations à partir du code. Une hypothèse ou un seul LIVE n’est pas une preuve exhaustive.

Si le handoff est incomplet : `REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING`.
Si la publication est annoncée sans canonique distant à jour : `REVIEW HANDOFF INCOMPLETE — CANONICAL REMOTE NOT UPDATED`.
