# Review Pack FULL — C5 restitution collection

Date: 2026-11-30, Europe/Paris.
Cycle: 8 — Delivery projet, continuation C5.
Profil: Critical. Typologie: INC. SEF: D3.
Environnement: DEV. Version: 0.0.0-dev. Classe: NO RELEASE.
Lane: DEV. Cursor: LIVE sans armement SDK. GitHub: REAL, lecture seule. Nora: SCRIPTED.

## Mandat Morris

Permettre à Studio d'interpréter, collecter et présenter les trois restitutions déjà produites sur la réalisation Chantiers360 terminée. Capitaliser les résultats existants. Aucune nouvelle réalisation, aucun `Agent.create`, aucun `Agent.send`, aucun nouveau contrat, aucune nouvelle HumanDecision, aucune modification des fichiers métier.

## Git Truth

Initial, vérifié avant correction:

- dépôt `mcleland147/sfia-workspace`
- worktree `/Users/morris/Projects/sfia-wt-next-ml5-20261123`
- branche `sfia/next-ml5-integrated-delivery-20261123`
- HEAD `5860d622a68cfac142a57fb80a5bc4d7727c8c30`
- tree `5b4150e9739f448af6f2ae552676db71f07a3c18`
- main `997897fd7cf914771e7d08e8030dc7123fab7d25`
- branche documentaire `docs/next-openai-studio-convergence-20261126` à `9c93abc916c8db191d3127c8279bc0575ca99711`, tree `cdea8b4cf917280ee53a923141254455f07e105a`
- Review Handoff SFIA précédent `1747b372576779b8c805943b3707308ca544cfc2`, blob `43ef0a9cc9a040096e4f5088c24df8ca9cdc6ef6`
- aucune PR produit ouverte
- temporaires historiques conservés et non commités

Final, après push fast-forward:

- HEAD `5c7b48f864bf5ed63322d507278b360e10f55321`
- tree `8bdfe8254d834d4a42f047198ec6062ca6dea7e2`
- parent `5860d622a68cfac142a57fb80a5bc4d7727c8c30`
- message `fix(next): collect an already published realization`
- distant `origin/sfia/next-ml5-integrated-delivery-20261123` au même SHA
- main inchangé
- branche documentaire non modifiée
- CI NOT RUN — BY MANDATE
- aucune PR, aucun merge, aucun push de main, aucun force-push

## Sources lues

Depuis main: routing `3315bbae4757ad42255d16cba47d9e32be2a7842`, template `f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1`, guardrails `675de2df07602d8f88d51ee03ddddd4ca4ebd2ea`, operating model `673545f945e0ba1e9e57647c0c316bbc46c1a402`, politique ENV `14b61f0d1265cf85fcca09b028dd09bd8c71597f`, versioning `8bc93e0fafac0f981c446e978a37f5f93d183875`.

Conception v0.16, blob `0ef923dd918631513807ba25453caeda6b1685f2`, notamment §5.18. Suivi, blob `59a47605ec4d2394a4eff852678f41e5eb53aeef`, notamment §7.10. Review Handoff SFIA `1747b372`, qui précède le clic réel et ne contient pas cette collecte.

Code réellement utilisé: `restitution-format.ts`, `triple-restitution.ts`, `cursor-attempt-service.ts`, `cursor-handoff.ts` par le collecteur existant, `types.ts`, `CursorRealizationSurface.tsx`, la route POST de restitution, les tests C4 et C5.

## Réalisation existante conservée

Une seule tentative pour le projet:

- projet `proj_31db2993-dbff-47fb-9f8e-0dc02ac64035`
- intervention `riv_d2655efd-2aec-487b-9afe-649fb96355b9`
- contrat `tctr_a2196875-7488-49d6-afb3-479224197300`, version 1
- empreinte de contrat `ec8eb2dc5ad7966dfae66dce4537d482d80289028b879ccd576a70309d389ec0`
- tentative `efx_33074063-69f2-4a12-bbbe-f31074948a46`, statut `COMPLETED`
- décision `dec_62ec7328-94c9-4122-adc4-4f54a603b99d`
- empreinte de transmission `6fa354f098f68f815daa211cf9ec34256e46823f3b29bbf111539c4efc3a5cac`
- agent `agent-ba38d316-135b-4c09-b940-8e32dea0dec0`
- run `run-f3ff27a8-d344-41c8-b1a3-30979e682638`, modèle `composer-2.5`, statut terminal `finished`
- prise en charge `2026-11-30T17:45:21.899Z`
- observations conservées: transmission `16:57:03.527Z` en mode `STUDIO`, réconciliation historique `17:36:43.397Z`, reprise explicite de claim génération 2 `17:45:17.954Z`, prise en charge SDK `17:45:21.899Z`

Après la collecte, l'API des tentatives retourne encore exactement cette tentative. `dispatchCalls` vaut 0. Nora n'a pas été appelée. Le journal du runtime actualisé ne contient aucun `Agent.create` ni `Agent.send`.

Le rapport original reste `parseStatus: not_json`, erreur `SDK_REPORT_NOT_JSON`, mode `LIVE`, empreinte `261571ec9439590f22d4e35558ef660033cae5dcc099ffa99d435063aa0f508c`, 4697 octets. Il n'a pas été remplacé par sa forme normalisée.

## Publications métier déjà présentes

Dépôt `mcleland147/chantiers360`, base `8c398c494dd918272aab5b2653777c6c21d2e76e`.
Branche `sfia/c5-qualification-realisiation-gouvernee-efx_33074063`.
Handoff commit `7b1f2281352bad34eb195054d9a6fd5c88e7d929`.
Travail et HEAD de branche `3580257288630c6a29378753efd4d0f1dc1f8388`.
Deux commits descendants, conservés comme écart mineur. Aucun de ces fichiers n'a été modifié.

## Analyse et correctif R01–R08

R01. Le texte entier n'est plus parsé comme JSON. Un JSON brut reste accepté. Un Markdown n'est accepté que s'il contient un seul objet de rapport, ou plusieurs copies identiques. Deux objets différents sont refusés. Un JSON malformé reste refusé. L'original et son empreinte sont conservés.

R02. `format` ou `schema` égal à `sfia.cursor.sdk-report`, avec `version` `v1`, `1` ou `"1"`, est reconnu. `format` et `version` textuelle `v1` restent la conformité native. `schema` et la version numérique sont une variante normalisée. Des discriminants différents ou une version non supportée sont rejetés. La même règle s'applique au manifeste `sfia.cursor.collection-manifest`.

R03. Les listes reconnues d'objets `testsRun`, `testsNotRun`, `blockers` et `absences` conservent leurs champs dans le texte normalisé. Les chaînes restent des chaînes. Les clés inconnues restent invalides.

R04. `owner/repo`, l'URL HTTPS GitHub avec ou sans `.git`, et la forme SSH GitHub sont ramenées à `owner/repo`. Une autre forme est refusée. Aucune résolution d'URL arbitraire.

R05. La rubrique Identification accepte les lignes `clé: valeur` et un tableau Markdown borné. Une cellule qui déclare l'absence de `sdkRunId` n'est pas un identifiant contradictoire. Un identifiant différent du run observé reste contradictoire. Le run observé n'est pas écrit dans l'original. Il sert de corrélation distincte.

R06. Le manifeste est lu au `workSha`. S'il est absent de ce commit immuable, il est cherché au `handoffCommitSha`. Le HEAD de branche n'est pas utilisé. Le fixture C4, qui place le manifeste sur le commit du handoff, continue de passer par ce repli d'absence.

R07. L'entrée du manifeste sans commit, motivée par l'absence de référence circulaire, est reçue et n'est pas une production manquante. Une référence native SDK sans chemin n'est pas un fichier Git manquant. Une entrée qui cite le commit où le manifeste vient d'être lu reste incohérente. Les empreintes sont calculées sur les octets lus.

R08. Sans dépôt identifié, la consultation dit que la collecte n'est pas effectuée. Une identité refusée est un dépôt non identifié. Un dépôt reconnu absent des sources courantes reste inaccessible. Le test de révocation continue d'exiger `inaccessible`. L'écran réel ne dit plus « accès retiré » pour cette tentative.

La collecte réinterprète un `not_json` historique sans réécrire `sdkOriginalReport`. Un secret, une taille excessive ou un contenu rejeté ne sont pas réouverts. Une identité contradictoire ou un dépôt refusé arrête la lecture Git. Une référence concordante et autorisée permet une collecte même si la forme n'est pas native.

Aucun fichier nouveau. Aucune migration, dépendance, modification de `method/`, `prompts/`, `.sfia/`, SEF, roadmap, décisions, CI, Figma, RECETTE ou STABLE.

## Validations

- `ml5-c4-restitution-format.test.ts`, y compris JSON brut, Markdown à un objet, rapports contradictoires, JSON malformé, variantes, listes structurées, URL GitHub, dépôt refusé, tableau et lignes d'identification, manifeste sans SHA circulaire et référence SDK native
- `ml5-c4-triple-restitution.pg.test.ts` et `ml5-c21-autonomous-restitution.pg.test.ts`
- `ml5-restitution-obligations.test.ts`
- gate C5 unitaire et PostgreSQL, claim, reprise pré-effet, dispatch, supervision, présentation
- TypeScript: les 16 diagnostics historiques restent, aucun diagnostic nouveau
- ESLint des fichiers touchés: aucun nouvel échec. Deux avertissements `react-hooks` déjà présents dans la surface.
- `next build` depuis le commit publié, `BUILD_ID` `7ppxD0pEidz8ow3IDgUJY`
- `git diff --check` propre

Les tests déterministes ne sont pas la preuve de collecte Git. La preuve ci-dessous vient du parcours Studio.

## Collecte réelle par Studio

Runtime actualisé: `http://127.0.0.1:3100`, node `49686`, build `7ppxD0pEidz8ow3IDgUJY`, source `5c7b48f8`. Journal: `SFIA_EFFECTIVE_MODE cursor=LIVE github=REAL lane=DEV`. `SFIA_C5_QUALIFICATION_SDK` est absent. RECETTE reste `http://127.0.0.1:3200`, node `68594`, non redéployée.

Deux POST successifs sur `/api/projects/proj_31db2993-dbff-47fb-9f8e-0dc02ac64035/realization/attempts/efx_33074063-69f2-4a12-bbbe-f31074948a46/restitution` répondent `ran: true`, `reason: COLLECTED`, `dispatchCalls: 0`, `noraCalled: false`.

Lecture Studio ensuite:

- rapport interprété: `received`, conformité `normalized`, champs `format`, `testsRun`, `testsNotRun`, `blockers`, `absences`, `repository`
- `previousParseStatus` reste `not_json`, empreinte source inchangée
- Review Handoff: `accessible`, dépôt `mcleland147/chantiers360`, commit `7b1f2281352bad34eb195054d9a6fd5c88e7d929`, 5217 caractères, accès courant autorisé, motif `SDK_RUN_DECLARED_ABSENT`
- productions: `publication_observed` au `3580257288630c6a29378753efd4d0f1dc1f8388`, comparaison bornée sans hunks
- note lue au commit `7b1f228`, 3720 caractères, empreinte observée égale à l'empreinte déclarée `f78478fbc8f023e57d967fd3ce21491525ecfad96d22f37f818825db3d7b08aa`
- handoff lu au même commit, empreinte observée égale à `048146f10f2bc026823bc061622d8be26f2d1426722c2c22b902490556f4c8e9`
- manifeste reçu, 2443 caractères, entrée propre sans SHA
- référence native SDK reçue, sans lecture d'un fichier Git inexistant
- pipeline `PARTIAL`

Le navigateur, sur la surface Exécution de cette tentative, affiche ces trois lignes et les pièces. Le bouton « Reprendre la réalisation » est absent. La surface Résultats indique qu'aucun dossier D8 n'est disponible et qu'aucune qualification n'est postée à l'ouverture. « Reprendre avec Nora » est visible et n'a pas été utilisé.

## Écarts conservés

- la forme originale n'est pas nativement conforme
- `sdkRunId` est déclaré absent et corrélé par le run observé, pas inventé
- la comparaison Git est bornée, sans hunks
- le manifeste ne porte pas le SHA du commit qui le contient
- la publication comporte deux commits
- l'interface distingue l'original, l'interprétation et les pièces, sans refonte du parcours
- `commitProviderCall` sur la reprise pré-effet retourne encore `call` avant le contrôle transactionnel de STOP et sans nouvelle génération de claim. Cette dette reste à solder avant l'acceptation du lot 2. Le dispatch n'a pas été rouvert.

## Statut

C1–C4 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
LOT 1 NOT ACCEPTED.
LOT 2 IN PROGRESS.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
NOT ADOPTED.
STOP avant le lot 3.

La prochaine capacité, sous un cadrage distinct, est la convergence UX/UI. Elle n'est pas engagée ici.

## Verdict

C5 — REAL RESTITUTION COLLECTED — DOCUMENTED FORMAT OR INTEGRITY RESERVES.

## Rapport SDK original

Le texte suivant est celui persisté, non modifié.
~~~~text
## Synthèse

Mission réalisée sur **`mcleland147/chantiers360`**.

| Livrable | Emplacement |
|----------|-------------|
| **Note** | [`docs/sfia/c5-note-qualification-realisiation-gouvernee.md`](https://github.com/mcleland147/chantiers360/blob/sfia/c5-qualification-realisiation-gouvernee-efx_33074063/docs/sfia/c5-note-qualification-realisiation-gouvernee.md) |
| **Review Handoff** | [`docs/sfia/handoffs/review-handoff-efx_33074063-69f2-4a12-bbbe-f31074948a46.md`](https://github.com/mcleland147/chantiers360/blob/sfia/c5-qualification-realisiation-gouvernee-efx_33074063/docs/sfia/handoffs/review-handoff-efx_33074063-69f2-4a12-bbbe-f31074948a46.md) |
| **Manifeste** | [`docs/sfia/manifests/collection-manifest-efx_33074063-69f2-4a12-bbbe-f31074948a46.json`](https://github.com/mcleland147/chantiers360/blob/sfia/c5-qualification-realisiation-gouvernee-efx_33074063/docs/sfia/manifests/collection-manifest-efx_33074063-69f2-4a12-bbbe-f31074948a46.json) |

**Branche :** `sfia/c5-qualification-realisiation-gouvernee-efx_33074063`
**Base contrat :** `8c398c494dd918272aab5b2653777c6c21d2e76e`
**workSha :** `3580257288630c6a29378753efd4d0f1dc1f8388` · **handoffCommitSha :** `7b1f2281352bad34eb195054d9a6fd5c88e7d929`

La note qualifie le socle **documentation + processus RUN + CI K3** ; déploiement prod continu reste partiel (volontaire K3). Aucune suite de tests applicatifs n’a été rejouée.

---

## Restitution — Rapport SDK (`sfia.cursor.sdk-report` v1)

```json
{
  "schema": "sfia.cursor.sdk-report",
  "version": 1,
  "projectId": "proj_31db2993-dbff-47fb-9f8e-0dc02ac64035",
  "interventionId": "riv_d2655efd-2aec-487b-9afe-649fb96355b9",
  "contractId": "tctr_a2196875-7488-49d6-afb3-479224197300",
  "contractVersion": 1,
  "contractFingerprint": "ec8eb2dc5ad7966dfae66dce4537d482d80289028b879ccd576a70309d389ec0",
  "attemptId": "efx_33074063-69f2-4a12-bbbe-f31074948a46",
  "summary": "Note de qualification réalisation gouvernée publiée sur branche dédiée ; Review Handoff et manifeste des productions Git livrés ; push distant confirmé.",
  "done": [
    "Rédaction et commit de la note docs/sfia/c5-note-qualification-realisiation-gouvernee.md",
    "Rédaction et commit du Review Handoff v1",
    "Rédaction et commit du manifeste sfia.cursor.collection-manifest v1",
    "Branche sfia/c5-qualification-realisiation-gouvernee-efx_33074063 créée et poussée vers origin",
    "Investigation des sources à GIT:mcleland147/chantiers360@8c398c494dd918272aab5b2653777c6c21d2e76e"
  ],
  "notDone": [
    "Exécution des tests Vitest, Jest, Playwright",
    "Création de pull request ou merge",
    "Modification du code applicatif"
  ],
  "declaredVerdict": "conforme",
  "expectedResult": "atteint",
  "testsRun": [
    {
      "name": "git_rev-parse_base",
      "result": "pass",
      "detail": "HEAD initial 8c398c494dd918272aab5b2653777c6c21d2e76e"
    },
    {
      "name": "git_ls-remote_push",
      "result": "pass",
      "detail": "origin/sfia/c5-qualification-realisiation-gouvernee-efx_33074063 → 3580257288630c6a29378753efd4d0f1dc1f8388"
    }
  ],
  "testsFailed": [],
  "testsNotRun": [
    {
      "name": "github_actions_ci",
      "reason": "Branche SFIA hors triggers main/develop ; non requis par le contrat"
    },
    {
      "name": "npm_test_frontend_backend",
      "reason": "Mission documentaire ; non exigé pour la note de qualification"
    },
    {
      "name": "playwright_e2e",
      "reason": "Hors périmètre de l'intervention"
    }
  ],
  "blockers": [
    {
      "issue": "git push HTTPS sans credential helper",
      "resolution": "Push réussi via git -c credential.helper='!gh auth git-credential'"
    }
  ],
  "reserves": [
    "La note s'appuie sur la documentation versionnée sans rejeu des tests déclarés dans l'audit K0"
  ],
  "limits": [
    "Qualification descriptive, non certificative ; pas d'audit sécurité",
    "sdkRunId non fourni au lancement"
  ],
  "repository": "https://github.com/mcleland147/chantiers360.git",
  "branchUsed": "sfia/c5-qualification-realisiation-gouvernee-efx_33074063",
  "baseRef": "8c398c494dd918272aab5b2653777c6c21d2e76e",
  "baseSha": "8c398c494dd918272aab5b2653777c6c21d2e76e",
  "workSha": "3580257288630c6a29378753efd4d0f1dc1f8388",
  "handoffCommitSha": "7b1f2281352bad34eb195054d9a6fd5c88e7d929",
  "handoffPath": "docs/sfia/handoffs/review-handoff-efx_33074063-69f2-4a12-bbbe-f31074948a46.md",
  "manifestPath": "docs/sfia/manifests/collection-manifest-efx_33074063-69f2-4a12-bbbe-f31074948a46.json",
  "absences": [
    {
      "item": "sdkRunId",
      "reason": "Identifiant non transmis dans les métadonnées de lancement"
    }
  ]
}
```
~~~~

## Diff complet depuis 5860d622

~~~~diff
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 58160e07..93c05811 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1684,3 +1684,11 @@ Le chemin armé qualifie la phase atteinte. `AuthenticationError` ou `Configurat
 `/reconcile` qualifie la tentative historique seulement par le magasin local existant et vide, corrélé aux deux limites déjà persistées. Aucune phase SDK n'est inventée. La lecture du magasin est en lecture seule. Un échec de lecture n'est pas une preuve de non-effet.

 L'arbitrage Morris du 30 novembre 2026 maintient le risque de périmètre des credentials GitHub comme réserve acceptée pour cette qualification bornée. Les critères historiques qui exigeaient un confinement général avant tout effet ne sont plus un STOP de ce cycle. Ils ne deviennent pas une preuve de confinement.
+
+## 18.14.21. Collecte tardive sans nouvel engagement
+
+`validateSdkReportText` sépare l'original, l'extraction d'un seul objet et la normalisation. `collectTripleRestitution` réinterprète un `parseStatus` historique `not_json` sans réécrire `sdkOriginalReport`. Il ne suit une référence partielle que si l'identité et le dépôt concordent. Une identité contradictoire ou un dépôt refusé arrête la collecte.
+
+La lecture du manifeste commence au `workSha`. Le repli vers `handoffCommitSha` ne s'applique qu'à une absence sur ce commit. Les empreintes portent sur les octets lus. La collecte n'appelle ni `Agent.create` ni `Agent.send`.
+
+Réserve distincte, non soldée : sur le chemin de reprise pré-effet, `commitProviderCall` retourne `call` avant le contrôle transactionnel de STOP et sans barrière de génération de claim. Elle doit être traitée avant l'acceptation du lot 2. Ce correctif de collecte ne rouvre pas le dispatch.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 8a53709b..02968e7b 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -845,3 +845,11 @@ Lorsque Studio établit qu'un refus d'authentification ou de configuration est s
 Un agent créé, un envoi engagé, un accusé perdu ou une erreur non qualifiée restent incertains. Studio observe alors la même tentative et n'envoie rien de nouveau. Un run déjà identifié est suivi, pas recommencé. Un arrêt, une révocation, un contrat obsolète ou une empreinte divergente ferment tout nouvel engagement.

 Le fait interne « le contrat intégral est persisté avant l'appel » est un fait Studio. Il ne prouve ni une substitution de test ni une prise en charge Cursor. Les événements déjà enregistrés ne sont pas réécrits.
+
+## 19.18. Consultation d'une réalisation déjà publiée
+
+**Constat de construction du 30 novembre 2026, sur la branche produit.**
+
+Le rapport reçu de Cursor reste consultable tel quel. Studio peut l'interpréter ensuite sans le remplacer. Une variante de format, une liste structurée ou une URL du dépôt autorisé sont des écarts de représentation, pas une conformité native et pas une preuve métier.
+
+Le Review Handoff, la note et le manifeste sont lus aux commits annoncés. Une pièce lisible et autorisée reste consultable même si une autre pièce est incomplète. Trois objets présents ne sont pas présentés comme trois restitutions conformes. Aucune nouvelle réalisation n'est ouverte pour obtenir ces pièces. La revue visuelle du parcours reste un cycle distinct.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index 0980b0dc..eaafdda5 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -205,3 +205,7 @@ Une tentative déjà préparée peut recevoir le Oui ou le Non du Pilote sans se
 ## 15. Fait de reprise pré-effet du 30 novembre 2026

 CA-04, CA-05, CA-09 et CA-10 couvrent, sur données isolées, le refus avant effet, la reprise explicite unique, le refus d'un 401 pendant l'envoi, la perte d'ACK, l'erreur non qualifiée, le run déjà identifié et l'autorité invalide. Le critère historique qui bloquait toute transition AMBIGUOUS vers DISPATCHED est conservé pour un effet possible. Il ne s'applique plus à un refus de démarrage qualifié par le serveur. Le confinement général n'est pas prouvé : Morris en a accepté la réserve pour cette qualification bornée. La conformité ML5 n'est pas déclarée.
+
+## 16. Fait de collecte des restitutions du 30 novembre 2026
+
+Le rapport original d'une tentative terminée peut être réinterprété. Cette réinterprétation ne modifie ni le texte, ni l'empreinte, ni le statut historique. Elle ne crée pas d'agent et n'envoie rien. Une référence Git concordante et autorisée peut être lue même si la forme du rapport n'est pas native. Une identité contradictoire ou un autre dépôt ne sont pas suivis. La présence de trois objets ne vaut pas leur conformité ni une qualification métier. La dette de `commitProviderCall` sur la reprise pré-effet reste ouverte avant l'acceptation du lot 2. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index ee77d2d2..ae23a974 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-11-30-ML5-C5-RESTITUTION-RECOVERY
+
+- **date_local**: 2026-11-30 (Europe/Paris)
+- **lane**: DEV only — interprétation et collecte des restitutions déjà publiées
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `5860d622a68cfac142a57fb80a5bc4d7727c8c30`
+- **commit**: `fix(next): collect an already published realization` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
+- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. GitHub REAL en lecture. Aucun nouvel engagement SDK. RECETTE inchangée.
+- **scope**: le rapport original reste immuable. Une interprétation accepte le JSON v1 natif, le Markdown à un seul bloc, les variantes `schema`/`version`, les listes structurées et l'URL GitHub du dépôt autorisé. Le manifeste est lu au SHA de travail, puis au commit du handoff seulement s'il y est absent. La collecte ne crée ni agent ni envoi.
+- **reserves**: `commitProviderCall` sur la reprise pré-effet n'a pas retrouvé sa barrière transactionnelle. Cette dette reste à solder avant l'acceptation du lot 2. La convergence UX/UI est un cycle distinct. Le lot 2 n'est pas clos.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-11-30-ML5-C5-PRE-EFFECT-RECOVERY

 - **date_local**: 2026-11-30 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index b7c5d4f5..548459ed 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -283,3 +283,13 @@ La persistance du contrat avant l'appel est désormais un fait `STUDIO`, quel qu

 Morris a déjà accepté le périmètre GitHub du compte machine pour cette qualification bornée. Ce constat ne le requalifie pas et n'ajoute pas de confinement.

+## Restitution d'une réalisation déjà terminée — 30 novembre 2026
+
+Le texte SDK original, son empreinte et son `parseStatus` historique restent. Une nouvelle collecte relit ce texte sans appeler le SDK. Elle accepte un JSON `sfia.cursor.sdk-report` v1, ou un Markdown qui contient un seul objet de ce rapport. `schema` avec la version numérique `1` est une variante normalisée, pas une conformité native. Deux objets différents sont refusés. Les listes reconnues `testsRun`, `testsNotRun`, `blockers` et `absences` conservent leurs champs. Une URL GitHub du dépôt autorisé devient `owner/repo`.
+
+Le manifeste v1 est cherché au `workSha`. S'il est absent de ce commit immuable, il est cherché au `handoffCommitSha`, jamais sur le HEAD de branche. L'entrée du manifeste sans commit n'est pas une production manquante. Une référence native SDK sans chemin n'est pas un fichier Git. L'absence déclarée de `sdkRunId` reste un écart visible ; un identifiant différent reste contradictoire. Le run observé par le SDK sert de corrélation distincte.
+
+Sans dépôt identifié, la consultation dit que la collecte n'est pas faite. Un dépôt reconnu absent des sources courantes reste inaccessible. Un accès retiré n'est annoncé que dans ce dernier cas.
+
+`commitProviderCall` peut encore retourner `call` sur une reprise pré-effet déjà consommée, avant le contrôle transactionnel de STOP et sans nouvelle génération de claim. Cette dette n'est pas rouverte ici. Elle doit être soldée avant l'acceptation du lot 2.
+
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index bade4ecf..a60174a5 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -753,3 +753,6 @@ Morris a accepté, pour la qualification bornée de Chantiers360, que le compte
 | Cas historique | MÉCANISME BORNÉ | magasin existant et vide, deux limites exigées, événement SUBSTITUTE conservé | La réconciliation du runtime reste à observer |
 | Provenance interne | DETERMINISTIC PROVEN | persistance avant appel en mode `STUDIO` | Les événements déjà persistés ne sont pas réécrits |
 | Confinement général | RÉSERVE ACCEPTÉE | arbitrage Morris v0.15 | Non requalifié, non démontré |
+| Interprétation du rapport réel | DETERMINISTIC PROVEN | JSON natif, Markdown à un objet, variantes, listes, URL, contradictions | La collecte Git réelle est une preuve distincte |
+| Manifeste à deux commits | DETERMINISTIC PROVEN | lecture au `workSha`, repli d'absence seulement | Le HEAD de branche n'est pas une référence |
+| Consultation sans faux retrait | DETERMINISTIC PROVEN | collecte absente distincte d'un accès retiré | La convergence UX reste hors cycle |
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index f1c9db27..760481ce 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -96,6 +96,7 @@ type AttemptRow = {
         provenance?: string;
       };
       handoffMarkdown?: string | null;
+      interpretation?: { conformance?: string | null } | null;
       productionRefs?: Array<{
         path: string;
         commitSha: string | null;
@@ -144,6 +145,13 @@ type ContractRow = {
   createdAt?: string;
 };

+function restitutionAccessLabel(value: string | null | undefined): string {
+  if (value === "inaccessible") return "accès retiré";
+  if (value === "unidentified") return "dépôt non identifié";
+  if (value === "not_collected") return "collecte non effectuée";
+  return "";
+}
+
 function restitutionAvailabilityLabel(value: string | undefined): string {
   const labels: Record<string, string> = {
     expected: "attendu",
@@ -1600,6 +1608,9 @@ export function CursorRealizationSurface(props: {
                       ))}
                       <li data-testid="restitution-sdk">
                         Rapport SDK · {restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.sdk.availability)}
+                        {focusAttempt.live.tripleRestitution?.interpretation?.conformance === "normalized"
+                          ? " · interprété"
+                          : ""}
                         {focusAttempt.live.tripleRestitution?.sdk.reason
                           ? ` · ${focusAttempt.live.tripleRestitution.sdk.reason}`
                           : ""}
@@ -1615,8 +1626,8 @@ export function CursorRealizationSurface(props: {
                       </li>
                       <li data-testid="restitution-productions">
                         Productions Git · {restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.productions.availability)}
-                        {focusAttempt.live.tripleRestitution?.productions.currentAccess === "inaccessible"
-                          ? " · accès retiré"
+                        {restitutionAccessLabel(focusAttempt.live.tripleRestitution?.productions.currentAccess)
+                          ? ` · ${restitutionAccessLabel(focusAttempt.live.tripleRestitution?.productions.currentAccess)}`
                           : ""}
                         {focusAttempt.live.tripleRestitution?.productions.commitSha
                           ? ` · ${focusAttempt.live.tripleRestitution.productions.commitSha.slice(0, 12)}`
@@ -1628,7 +1639,9 @@ export function CursorRealizationSurface(props: {
                           {(focusAttempt.live.tripleRestitution?.productionRefs ?? []).map((item) => (
                             <li key={`${item.commitSha ?? "none"}:${item.path}`}>
                               {item.path} · {restitutionAvailabilityLabel(item.availability)}
-                              {item.currentAccess === "inaccessible" ? " · accès retiré" : ""}
+                              {restitutionAccessLabel(item.currentAccess)
+                                ? ` · ${restitutionAccessLabel(item.currentAccess)}`
+                                : ""}
                               {item.reason ? ` · ${item.reason}` : ""}
                               {item.content ? <pre>{item.content}</pre> : null}
                             </li>
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index 492b546d..3b2bc38d 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -19,7 +19,7 @@ import { isClaimActive, readClaim } from "./claim-lease";
 import { continuityTestHooks } from "./realization-continuity";
 import { mergeAttemptProjection, type AttemptObservation } from "./attempt-observation";
 import { restrictIncomingContent } from "./handoff-integrity";
-import { HANDOFF_MAX_BYTES, MANIFEST_MAX_BYTES, PRODUCTION_MAX_BYTES, SDK_REPORT_MAX_BYTES } from "./restitution-format";
+import { HANDOFF_MAX_BYTES, MANIFEST_MAX_BYTES, PRODUCTION_MAX_BYTES, SDK_REPORT_MAX_BYTES, canonicalGitHubRepository } from "./restitution-format";
 import { sdkOriginalFromAdapterText } from "./triple-restitution";
 import { instructionFingerprint, transmissionFingerprint } from "./technical-contract-fingerprint";
 import { projectCursorTransmission, projectIntegralContract, technicalContractFromRow } from "./technical-contract";
@@ -2429,22 +2429,25 @@ async function presentLiveForConsultation(
     manifestText:
       guardedManifest && !guardedManifest.restricted && !guardedManifest.tooLarge ? guardedManifest.text : null,
   };
-  const repository = visibleTriple.handoff.repository ?? visibleTriple.productions.repository ?? null;
+  const declared = visibleTriple.handoff.repository ?? visibleTriple.productions.repository ?? null;
+  const canonical = canonicalGitHubRepository(declared);
+  const repository = canonical.canonical;
   const { listProjectGitSources, readGitFile } = await import("@/domains/integrations/resource-service");
   const sources = repository ? await listProjectGitSources(pilotId, projectId) : [];
   const source = sources.find((item) => item.fullName === repository);
   if (!source) {
+    const currentAccess = !declared ? "not_collected" as const : !repository ? "unidentified" as const : "inaccessible" as const;
     return {
       ...base,
       tripleRestitution: {
         ...visibleTriple,
         handoffMarkdown: null,
         manifestText: null,
-        handoff: { ...triple.handoff, currentAccess: "inaccessible" },
-        productions: { ...triple.productions, currentAccess: "inaccessible" },
+        handoff: { ...triple.handoff, currentAccess },
+        productions: { ...triple.productions, currentAccess },
         productionRefs: (visibleTriple.productionRefs ?? []).map((item) => ({
           ...item,
-          currentAccess: "inaccessible" as const,
+          currentAccess,
           content: null,
         })),
       },
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
index 5c3894cf..fa636dbb 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
@@ -175,9 +175,11 @@ export type ManifestV1 = {
   entries: ManifestEntryV1[];
 };

+export type FormatConformance = "native" | "normalized";
+
 export type FormatValidation<T> =
-  | { ok: true; value: T }
-  | { ok: false; kind: FormatIssueKind; errors: string[] };
+  | { ok: true; value: T; conformance: FormatConformance; normalizedFields: string[] }
+  | { ok: false; kind: FormatIssueKind; errors: string[]; partial: T | null };

 const SHA40 = /^[0-9a-f]{40}$/i;

@@ -192,9 +194,137 @@ function presentNullable(record: Record<string, unknown>, key: string): string |
   return typeof record[key] === "string" ? record[key] : undefined;
 }

-function stringList(value: unknown): string[] | undefined {
-  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) return undefined;
-  return value;
+const STRUCTURED_LIST_FIELDS: Record<string, string[]> = {
+  testsRun: ["name", "result", "detail"],
+  testsNotRun: ["name", "reason"],
+  blockers: ["issue", "resolution"],
+  absences: ["item", "reason"],
+};
+
+function scalarText(value: unknown): string | null {
+  if (typeof value === "string") return value;
+  if (typeof value === "number" || typeof value === "boolean") return String(value);
+  return null;
+}
+
+function structuredItem(value: unknown, fields: string[]): string | undefined {
+  if (typeof value === "string") return value;
+  const record = asRecord(value);
+  if (!record) return undefined;
+  const parts: string[] = [];
+  for (const field of fields) {
+    if (!Object.prototype.hasOwnProperty.call(record, field)) continue;
+    const text = scalarText(record[field]);
+    if (text === null) return undefined;
+    parts.push(`${field}=${text}`);
+  }
+  const extras = Object.keys(record).filter((key) => !fields.includes(key));
+  if (extras.length > 0 || parts.length === 0) return undefined;
+  return parts.join("; ");
+}
+
+function stringList(value: unknown, key: string): { values: string[]; normalized: boolean } | undefined {
+  if (!Array.isArray(value)) return undefined;
+  const fields = STRUCTURED_LIST_FIELDS[key];
+  const values: string[] = [];
+  let normalized = false;
+  for (const item of value) {
+    if (typeof item === "string") {
+      values.push(item);
+      continue;
+    }
+    if (!fields) return undefined;
+    const text = structuredItem(item, fields);
+    if (!text) return undefined;
+    normalized = true;
+    values.push(text);
+  }
+  return { values, normalized };
+}
+
+const GITHUB_REPO = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
+
+/** Recognized GitHub identities only. Another host or an extra path is refused. */
+export function canonicalGitHubRepository(value: string | null | undefined): {
+  canonical: string | null;
+  normalized: boolean;
+  refused: boolean;
+} {
+  if (value == null || value.trim() === "") return { canonical: null, normalized: false, refused: false };
+  const trimmed = value.trim().replace(/^`+|`+$/g, "");
+  if (GITHUB_REPO.test(trimmed)) return { canonical: trimmed, normalized: false, refused: false };
+  const https = /^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?\/?$/.exec(trimmed);
+  if (https) return { canonical: `${https[1]}/${https[2]}`, normalized: true, refused: false };
+  const ssh = /^git@github\.com:([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?$/.exec(trimmed);
+  if (ssh) return { canonical: `${ssh[1]}/${ssh[2]}`, normalized: true, refused: false };
+  return { canonical: null, normalized: false, refused: true };
+}
+
+function reportDiscriminant(record: Record<string, unknown>, accepted: string): {
+  ok: boolean;
+  native: boolean;
+  errors: string[];
+} {
+  const format = record.format;
+  const schema = record.schema;
+  const formatOk = format === undefined || format === accepted;
+  const schemaOk = schema === undefined || schema === accepted;
+  if (typeof format === "string" && typeof schema === "string" && format !== schema) {
+    return { ok: false, native: false, errors: ["CONTRADICTORY_DISCRIMINANT"] };
+  }
+  if (!formatOk || !schemaOk || (format === undefined && schema === undefined)) {
+    return { ok: false, native: false, errors: ["SDK_REPORT_FORMAT_REJECTED"] };
+  }
+  const version = record.version;
+  if (version !== "v1" && version !== 1 && version !== "1") {
+    return { ok: false, native: false, errors: ["SDK_REPORT_VERSION_REJECTED"] };
+  }
+  return { ok: true, native: format === accepted && schema === undefined && version === "v1", errors: [] };
+}
+
+function fencedJsonObjects(text: string): { objects: unknown[]; malformed: number } {
+  const objects: unknown[] = [];
+  let malformed = 0;
+  const pattern = /```(?:json)?\s*\n([\s\S]*?)```/g;
+  for (const match of text.matchAll(pattern)) {
+    try {
+      objects.push(JSON.parse(match[1] ?? ""));
+    } catch {
+      malformed += 1;
+    }
+  }
+  return { objects, malformed };
+}
+
+function isReportRecord(value: unknown): value is Record<string, unknown> {
+  const record = asRecord(value);
+  if (!record) return false;
+  return record.format === "sfia.cursor.sdk-report" || record.schema === "sfia.cursor.sdk-report";
+}
+
+function extractReportRecord(text: string): { record: Record<string, unknown> | null; kind: FormatIssueKind; errors: string[] } {
+  const trimmed = text.trim();
+  if (trimmed.startsWith("{")) {
+    try {
+      const parsed = JSON.parse(trimmed);
+      const record = asRecord(parsed);
+      if (!record) return { record: null, kind: "not_object", errors: ["SDK_REPORT_NOT_OBJECT"] };
+      return { record, kind: "incomplete", errors: [] };
+    } catch {
+      return { record: null, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"] };
+    }
+  }
+  const fenced = fencedJsonObjects(text);
+  const reports = fenced.objects.filter(isReportRecord);
+  if (reports.length > 1) {
+    const serialized = reports.map((item) => JSON.stringify(item));
+    if (new Set(serialized).size > 1) {
+      return { record: null, kind: "rejected", errors: ["AMBIGUOUS_SDK_REPORT"] };
+    }
+  }
+  if (reports.length === 1) return { record: reports[0] ?? null, kind: "incomplete", errors: [] };
+  if (fenced.malformed > 0) return { record: null, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"] };
+  return { record: null, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"] };
 }

 function utf8Size(text: string): number {
@@ -203,19 +333,17 @@ function utf8Size(text: string): number {

 export function validateSdkReportText(text: string): FormatValidation<SdkReportV1> {
   if (utf8Size(text) > SDK_REPORT_MAX_BYTES) {
-    return { ok: false, kind: "too_large", errors: ["SDK_REPORT_TOO_LARGE"] };
+    return { ok: false, kind: "too_large", errors: ["SDK_REPORT_TOO_LARGE"], partial: null };
   }
-  let parsed: unknown;
-  try {
-    parsed = JSON.parse(text);
-  } catch {
-    return { ok: false, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"] };
-  }
-  const record = asRecord(parsed);
-  if (!record) return { ok: false, kind: "not_object", errors: ["SDK_REPORT_NOT_OBJECT"] };
-  if (record.format !== "sfia.cursor.sdk-report" || record.version !== "v1") {
-    return { ok: false, kind: "rejected", errors: ["SDK_REPORT_FORMAT_REJECTED"] };
+  const extracted = extractReportRecord(text);
+  if (!extracted.record) return { ok: false, kind: extracted.kind, errors: extracted.errors, partial: null };
+  const record = extracted.record;
+  const discriminant = reportDiscriminant(record, "sfia.cursor.sdk-report");
+  if (!discriminant.ok) {
+    return { ok: false, kind: "rejected", errors: discriminant.errors, partial: null };
   }
+  const normalizedFields: string[] = [];
+  if (!discriminant.native) normalizedFields.push("format");
   const errors: string[] = [];
   const requiredStrings = [
     "projectId",
@@ -235,6 +363,7 @@ export function validateSdkReportText(text: string): FormatValidation<SdkReportV
   if (record.interventionId != null && typeof record.interventionId !== "string") {
     errors.push("INVALID_interventionId");
   }
+  const lists: Record<string, string[]> = {};
   for (const key of [
     "done",
     "notDone",
@@ -246,7 +375,12 @@ export function validateSdkReportText(text: string): FormatValidation<SdkReportV
     "limits",
     "absences",
   ] as const) {
-    if (!stringList(record[key])) errors.push(`INVALID_${key}`);
+    const list = stringList(record[key], key);
+    if (!list) errors.push(`INVALID_${key}`);
+    else {
+      lists[key] = list.values;
+      if (list.normalized) normalizedFields.push(key);
+    }
   }
   for (const key of [
     "repository",
@@ -265,27 +399,67 @@ export function validateSdkReportText(text: string): FormatValidation<SdkReportV
     const value = presentNullable(record, key);
     if (value && !SHA40.test(value)) errors.push(`INVALID_${key}`);
   }
-  if (errors.length > 0) return { ok: false, kind: "incomplete", errors };
-  return { ok: true, value: record as unknown as SdkReportV1 };
+  const repository = canonicalGitHubRepository(presentNullable(record, "repository"));
+  if (repository.refused) errors.push("INVALID_repository");
+  if (repository.normalized) normalizedFields.push("repository");
+  const value: SdkReportV1 = {
+    format: "sfia.cursor.sdk-report",
+    version: "v1",
+    projectId: String(record.projectId ?? ""),
+    interventionId: typeof record.interventionId === "string" ? record.interventionId : null,
+    contractId: String(record.contractId ?? ""),
+    contractVersion: typeof record.contractVersion === "number" ? record.contractVersion : 0,
+    contractFingerprint: String(record.contractFingerprint ?? ""),
+    attemptId: String(record.attemptId ?? ""),
+    summary: String(record.summary ?? ""),
+    done: lists.done ?? [],
+    notDone: lists.notDone ?? [],
+    declaredVerdict: String(record.declaredVerdict ?? ""),
+    expectedResult: String(record.expectedResult ?? ""),
+    testsRun: lists.testsRun ?? [],
+    testsFailed: lists.testsFailed ?? [],
+    testsNotRun: lists.testsNotRun ?? [],
+    blockers: lists.blockers ?? [],
+    reserves: lists.reserves ?? [],
+    limits: lists.limits ?? [],
+    repository: repository.canonical,
+    branchUsed: presentNullable(record, "branchUsed") ?? null,
+    workSha: presentNullable(record, "workSha") ?? null,
+    handoffCommitSha: presentNullable(record, "handoffCommitSha") ?? null,
+    handoffPath: presentNullable(record, "handoffPath") ?? null,
+    manifestPath: presentNullable(record, "manifestPath") ?? null,
+    absences: lists.absences ?? [],
+    sdkRunId: presentNullable(record, "sdkRunId") ?? null,
+    baseRef: presentNullable(record, "baseRef") ?? null,
+    baseSha: presentNullable(record, "baseSha") ?? null,
+  };
+  if (errors.length > 0) return { ok: false, kind: "incomplete", errors, partial: value };
+  return {
+    ok: true,
+    value,
+    conformance: normalizedFields.length > 0 ? "normalized" : "native",
+    normalizedFields,
+  };
 }

 export function validateManifestText(text: string): FormatValidation<ManifestV1> {
   if (utf8Size(text) > MANIFEST_MAX_BYTES) {
-    return { ok: false, kind: "too_large", errors: ["MANIFEST_TOO_LARGE"] };
+    return { ok: false, kind: "too_large", errors: ["MANIFEST_TOO_LARGE"], partial: null };
   }
   let parsed: unknown;
   try {
     parsed = JSON.parse(text);
   } catch {
-    return { ok: false, kind: "not_json", errors: ["MANIFEST_NOT_JSON"] };
+    return { ok: false, kind: "not_json", errors: ["MANIFEST_NOT_JSON"], partial: null };
   }
   const record = asRecord(parsed);
-  if (!record) return { ok: false, kind: "not_object", errors: ["MANIFEST_NOT_OBJECT"] };
-  if (record.format !== "sfia.cursor.collection-manifest" || record.version !== "v1") {
-    return { ok: false, kind: "rejected", errors: ["MANIFEST_FORMAT_REJECTED"] };
+  if (!record) return { ok: false, kind: "not_object", errors: ["MANIFEST_NOT_OBJECT"], partial: null };
+  const discriminant = reportDiscriminant(record, "sfia.cursor.collection-manifest");
+  if (!discriminant.ok) {
+    return { ok: false, kind: "rejected", errors: ["MANIFEST_FORMAT_REJECTED"], partial: null };
   }
   if (!Array.isArray(record.entries)) {
-    return { ok: false, kind: "incomplete", errors: ["MISSING_entries"] };
+    return { ok: false, kind: "incomplete", errors: ["MISSING_entries"], partial: null };
   }
   const entries: ManifestEntryV1[] = [];
   const errors: string[] = [];
@@ -311,6 +485,8 @@ export function validateManifestText(text: string): FormatValidation<ManifestV1>
     for (const key of nullable) {
       if (presentNullable(entry, key) === undefined) errors.push(`INVALID_${key}_${index}`);
     }
+    const repository = canonicalGitHubRepository(presentNullable(entry, "repository"));
+    if (repository.refused) errors.push(`INVALID_repository_${index}`);
     const commit = presentNullable(entry, "commit");
     const path = presentNullable(entry, "path");
     const nativeRef = presentNullable(entry, "nativeRef");
@@ -322,7 +498,7 @@ export function validateManifestText(text: string): FormatValidation<ManifestV1>
       kind,
       role,
       attemptId,
-      repository: presentNullable(entry, "repository") ?? null,
+      repository: repository.canonical,
       branch: presentNullable(entry, "branch") ?? null,
       commit: commit ?? null,
       path: path ?? null,
@@ -332,10 +508,12 @@ export function validateManifestText(text: string): FormatValidation<ManifestV1>
       absenceReason: presentNullable(entry, "absenceReason") ?? null,
     });
   });
-  if (errors.length > 0) return { ok: false, kind: "incomplete", errors };
+  if (errors.length > 0) return { ok: false, kind: "incomplete", errors, partial: null };
   return {
     ok: true,
     value: { format: "sfia.cursor.collection-manifest", version: "v1", entries },
+    conformance: discriminant.native ? "native" : "normalized",
+    normalizedFields: discriminant.native ? [] : ["format"],
   };
 }

@@ -399,19 +577,42 @@ export type HandoffIdentityRead = {
   duplicateKeys: string[];
 };

-/** Exact `key: value` lines inside Identification. A repeated key with another value is a duplicate. */
+function declaredAbsence(value: string): boolean {
+  const text = value.replace(/^[`*_\s]+|[`*_\s]+$/g, "").trim();
+  if (!text) return true;
+  return /absent|non fourni|non transmis|non renseign/i.test(text);
+}
+
+function rememberIdentity(
+  found: HandoffIdentity,
+  duplicateKeys: string[],
+  key: keyof HandoffIdentity,
+  raw: string,
+): void {
+  const value = raw.trim().replace(/^`+|`+$/g, "");
+  if (declaredAbsence(value)) return;
+  if (found[key] !== undefined && found[key] !== value) duplicateKeys.push(key);
+  else if (found[key] === undefined) found[key] = value;
+}
+
+/** Exact `key: value` lines or one Identification table. A repeated key with another value is a duplicate. */
 export function readHandoffIdentity(markdown: string): HandoffIdentityRead | null {
   const section = markdown.split(/^## /m).find((part) => part.startsWith("Identification"));
   if (!section) return null;
   const found: HandoffIdentity = {};
   const duplicateKeys: string[] = [];
+  const keys = HANDOFF_IDENTITY_KEYS.join("|");
   for (const line of section.split("\n")) {
-    const match = new RegExp(`^(${HANDOFF_IDENTITY_KEYS.join("|")}): (\\S.*)$`).exec(line.trim());
-    if (!match) continue;
-    const key = match[1] as keyof HandoffIdentity;
-    const value = match[2].trim();
-    if (found[key] !== undefined && found[key] !== value) duplicateKeys.push(key);
-    else if (found[key] === undefined) found[key] = value;
+    const match = new RegExp(`^(${keys}): (\\S.*)$`).exec(line.trim());
+    if (match) {
+      rememberIdentity(found, duplicateKeys, match[1] as keyof HandoffIdentity, match[2] ?? "");
+      continue;
+    }
+    if (!line.trim().startsWith("|")) continue;
+    const cells = line.split("|").map((cell) => cell.trim()).filter((cell) => cell.length > 0);
+    if (cells.length < 2 || /^[-: ]+$/.test(cells[0] ?? "")) continue;
+    if (!new RegExp(`^(${keys})$`).test(cells[0] ?? "")) continue;
+    rememberIdentity(found, duplicateKeys, cells[0] as keyof HandoffIdentity, cells[1] ?? "");
   }
   if (Object.keys(found).length === 0) return null;
   return { identity: found, duplicateKeys };
diff --git a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
index 8ba6d98b..3e5eba70 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
@@ -24,6 +24,7 @@ import {
   HANDOFF_MAX_BYTES,
   MANIFEST_MAX_BYTES,
   SDK_REPORT_MAX_BYTES,
+  canonicalGitHubRepository,
   handoffHeadingGaps,
   readHandoffIdentity,
   validateManifestText,
@@ -78,15 +79,21 @@ function assessHandoffIdentity(
   if (identity.sdkRunId && expected.runId && identity.sdkRunId !== expected.runId) {
     return { kind: "contradictory", reason: "HANDOFF_SDK_MISMATCH" };
   }
-  if (identity.repository && expected.repository && identity.repository !== expected.repository) {
-    return { kind: "contradictory", reason: "HANDOFF_REPOSITORY_MISMATCH" };
+  if (identity.repository && expected.repository) {
+    const declared = canonicalGitHubRepository(identity.repository);
+    const authorized = canonicalGitHubRepository(expected.repository);
+    if (declared.refused || !declared.canonical || declared.canonical !== authorized.canonical) {
+      return { kind: "contradictory", reason: "HANDOFF_REPOSITORY_MISMATCH" };
+    }
   }
   const missing = ["projectId", "contractId", "contractVersion", "contractFingerprint", "attemptId", "repository"].filter(
     (key) => !identity[key as keyof typeof identity],
   );
   if (expected.interventionId && !identity.interventionId) missing.push("interventionId");
-  if (expected.runId && !identity.sdkRunId) missing.push("sdkRunId");
   if (missing.length > 0) return { kind: "incomplete", reason: "HANDOFF_IDENTITY_INCOMPLETE" };
+  if (expected.runId && !identity.sdkRunId) {
+    return { kind: "coherent", reason: "SDK_RUN_DECLARED_ABSENT" };
+  }
   return { kind: "coherent", reason: null };
 }

@@ -187,8 +194,10 @@ function correlate(report: SdkReportV1, expected: {
   if (expected.runId && report.sdkRunId && report.sdkRunId !== expected.runId) {
     return "SDK_IDENTITY_MISMATCH";
   }
-  if (expected.repository && report.repository && report.repository !== expected.repository) {
-    return "REPOSITORY_MISMATCH";
+  if (expected.repository && report.repository) {
+    const declared = canonicalGitHubRepository(report.repository);
+    const authorized = canonicalGitHubRepository(expected.repository);
+    if (declared.refused || declared.canonical !== authorized.canonical) return "REPOSITORY_MISMATCH";
   }
   return null;
 }
@@ -331,21 +340,26 @@ export async function collectTripleRestitution(input: {
     reason: original ? null : "SDK_RESULT_ABSENT",
   });
   let parsed: SdkReportV1 | null = null;
+  let interpretation: TripleRestitution["interpretation"] = null;
   if (!original) sdk = { ...sdk, availability: "not_received" };
-  else if (original.secretRestricted || original.parseStatus === "rejected") {
-    sdk = { ...sdk, availability: "rejected", reason: original.parseErrors[0] ?? "REJECTED" };
-  } else if (original.parseStatus !== "valid" || !original.originalText) {
-    sdk = {
-      ...sdk,
-      availability: "format_incomplete",
-      reason: original.parseErrors[0] ?? original.parseStatus,
-    };
+  else if (original.secretRestricted || original.parseStatus === "too_large" || !original.originalText) {
+    sdk = { ...sdk, availability: "rejected", reason: original.parseErrors[0] ?? original.parseStatus };
   } else {
     const validation = validateSdkReportText(original.originalText);
-    if (!validation.ok) {
-      sdk = { ...sdk, availability: "format_incomplete", reason: validation.errors[0] ?? "INCOMPLETE" };
+    const candidate = validation.ok ? validation.value : validation.partial;
+    const refsUsable = Boolean(
+      candidate?.attemptId &&
+        candidate.repository &&
+        (candidate.handoffCommitSha || candidate.workSha),
+    );
+    if (!candidate || (!validation.ok && (validation.kind !== "incomplete" || !refsUsable))) {
+      sdk = {
+        ...sdk,
+        availability: "format_incomplete",
+        reason: (validation.ok ? null : validation.errors[0]) ?? original.parseStatus,
+      };
     } else {
-      const mismatch = correlate(validation.value, {
+      const mismatch = correlate(candidate, {
         attemptId: row.id,
         projectId: row.projectId,
         contractId: plan.contractId,
@@ -356,7 +370,21 @@ export async function collectTripleRestitution(input: {
         repository: plan.gitScope?.repositoryFullName ?? null,
       });
       if (mismatch) sdk = { ...sdk, availability: "incoherent", reason: mismatch };
-      else parsed = validation.value;
+      else {
+        parsed = candidate;
+        interpretation = {
+          sourceFingerprint: original.contentFingerprint,
+          previousParseStatus: original.parseStatus,
+          conformance: validation.ok ? validation.conformance : "normalized",
+          normalizedFields: validation.ok ? validation.normalizedFields : validation.errors,
+          interpretedAt: new Date().toISOString(),
+        };
+        if (!validation.ok) {
+          sdk = { ...sdk, availability: "format_incomplete", reason: validation.errors[0] ?? "INCOMPLETE" };
+        } else if (validation.conformance === "normalized") {
+          sdk = { ...sdk, availability: "received", reason: `NORMALIZED:${validation.normalizedFields.join(",")}` };
+        }
+      }
     }
   }

@@ -483,7 +511,7 @@ export async function collectTripleRestitution(input: {
         manifestAvailability = prior.manifestAvailability ?? "received";
         manifestReason = prior.manifestReason ?? null;
         productionRefs = prior.productionRefs ?? [];
-      } else if (!parsed.manifestPath || !parsed.handoffCommitSha) {
+      } else if (!parsed.manifestPath || (!parsed.workSha && !parsed.handoffCommitSha)) {
         manifestAvailability = "not_received";
         manifestReason = "MANIFEST_REF_ABSENT";
       } else if (manifestPathReason) {
@@ -493,13 +521,29 @@ export async function collectTripleRestitution(input: {
         manifestAvailability = "incoherent";
         manifestReason = "MANIFEST_CIRCULAR_REFERENCE";
       } else {
-        const manifestRead = await readExact({
+        let manifestCommit = parsed.workSha ?? parsed.handoffCommitSha;
+        let manifestRead = await readExact({
           pilotId: input.pilotId,
           projectId: input.projectId,
           repositoryId: source.repositoryId,
-          commitSha: parsed.handoffCommitSha,
+          commitSha: manifestCommit ?? "",
           path: parsed.manifestPath,
         });
+        if (
+          manifestRead.error &&
+          /NOT_FOUND|COMMIT_NOT_FOUND/i.test(manifestRead.error) &&
+          parsed.handoffCommitSha &&
+          parsed.handoffCommitSha !== manifestCommit
+        ) {
+          manifestCommit = parsed.handoffCommitSha;
+          manifestRead = await readExact({
+            pilotId: input.pilotId,
+            projectId: input.projectId,
+            repositoryId: source.repositoryId,
+            commitSha: parsed.handoffCommitSha,
+            path: parsed.manifestPath,
+          });
+        }
         if (manifestRead.error) {
           manifestAvailability = /NOT_FOUND|COMMIT_NOT_FOUND/i.test(manifestRead.error)
             ? "not_observed"
@@ -525,7 +569,16 @@ export async function collectTripleRestitution(input: {
             if (handoffInsert) handoffInsert.manifest = manifest.value;
             productionRefs = [];
             for (const entry of manifest.value.entries) {
-              if (entry.path === parsed.manifestPath && entry.commit === parsed.handoffCommitSha) {
+              if (entry.path === parsed.manifestPath && !entry.commit) {
+                productionRefs.push({
+                  path: entry.path,
+                  commitSha: null,
+                  availability: "received",
+                  reason: "MANIFEST_SELF_REFERENCE_WITHOUT_SHA",
+                });
+                continue;
+              }
+              if (entry.path === parsed.manifestPath && entry.commit === manifestCommit) {
                 productionRefs.push({
                   path: entry.path ?? "",
                   commitSha: entry.commit,
@@ -534,6 +587,15 @@ export async function collectTripleRestitution(input: {
                 });
                 continue;
               }
+              if (entry.nativeRef && !entry.commit && !entry.path) {
+                productionRefs.push({
+                  path: entry.nativeRef,
+                  commitSha: null,
+                  availability: "received",
+                  reason: "SDK_NATIVE_REFERENCE",
+                });
+                continue;
+              }
               if (entry.repository && entry.repository !== repository) {
                 productionRefs.push({
                   path: entry.path ?? entry.nativeRef ?? "",
@@ -543,15 +605,6 @@ export async function collectTripleRestitution(input: {
                 });
                 continue;
               }
-              if (entry.nativeRef && !entry.commit) {
-                productionRefs.push({
-                  path: entry.nativeRef,
-                  commitSha: null,
-                  availability: "not_observed",
-                  reason: "EXTERNAL_ARTEFACT_NOT_CONSULTED",
-                });
-                continue;
-              }
               const entryPathReason = unsafePath(entry.path);
               if (!entry.commit || !entry.path || entryPathReason) {
                 productionRefs.push({
@@ -659,6 +712,7 @@ export async function collectTripleRestitution(input: {
     manifestReason,
     handoffMarkdown,
     manifestText,
+    interpretation,
     productionRefs,
   };
   const stored = await persistCollectionMerge({
@@ -666,7 +720,6 @@ export async function collectTripleRestitution(input: {
     ownerToken: claim.ownerToken,
     expectedVersion: claim.version,
     patch: {
-      sdkOriginalReport: original,
       restitutionCollectionMode:
         plan.effectProviderMode !== "LIVE"
           ? "C4"
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index b9643f36..867cc512 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -243,7 +243,7 @@ export type RestitutionObjectState = {
   /** First availability recorded. A later access check does not erase it. */
   historicalAvailability?: RestitutionAvailability | null;
   /** Computed at consultation. Absent on the persisted object. */
-  currentAccess?: "authorized" | "inaccessible" | null;
+  currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
 };

 export type TripleRestitution = {
@@ -256,13 +256,20 @@ export type TripleRestitution = {
   /** First Git markdown actually read. Not replaced on a later refresh. */
   handoffMarkdown?: string | null;
   manifestText?: string | null;
+  interpretation?: {
+    sourceFingerprint: string;
+    previousParseStatus: string;
+    conformance: "native" | "normalized";
+    normalizedFields: string[];
+    interpretedAt: string;
+  } | null;
   productionRefs?: Array<{
     path: string;
     commitSha: string | null;
     availability: RestitutionAvailability;
     reason?: string | null;
     historicalAvailability?: RestitutionAvailability | null;
-    currentAccess?: "authorized" | "inaccessible" | null;
+    currentAccess?: "authorized" | "inaccessible" | "unidentified" | "not_collected" | null;
     content?: string | null;
   }>;
 };
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c4-restitution-format.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c4-restitution-format.test.ts
index 6a6866c1..074f76ac 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c4-restitution-format.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c4-restitution-format.test.ts
@@ -2,7 +2,9 @@ import { describe, expect, it } from "vitest";
 import {
   INVALID_SDK_REPORT_EXAMPLES,
   VALID_SDK_REPORT_EXAMPLE,
+  canonicalGitHubRepository,
   handoffHeadingGaps,
+  readHandoffIdentity,
   validateManifestText,
   validateSdkReportText,
 } from "@/domains/execution/restitution-format";
@@ -70,4 +72,111 @@ describe("restitution format v1", () => {
   it("reports a missing handoff heading without inventing it", () => {
     expect(handoffHeadingGaps("## Identification\n")).toContain("Objectif et périmètre autorisé");
   });
+
+  it("reads one JSON report inside Markdown and refuses two contradictory reports", () => {
+    const body = JSON.stringify({ ...VALID_SDK_REPORT_EXAMPLE, schema: undefined });
+    const wrapped = validateSdkReportText(`Synthèse\n\n\`\`\`json\n${JSON.stringify(VALID_SDK_REPORT_EXAMPLE)}\n\`\`\``);
+    expect(wrapped.ok).toBe(true);
+    if (wrapped.ok) expect(wrapped.conformance).toBe("native");
+    const other = JSON.stringify({ ...VALID_SDK_REPORT_EXAMPLE, summary: "autre" });
+    const ambiguous = validateSdkReportText(`\`\`\`json\n${body}\n\`\`\`\n\`\`\`json\n${other}\n\`\`\``);
+    expect(ambiguous.ok).toBe(false);
+    if (!ambiguous.ok) expect(ambiguous.errors).toContain("AMBIGUOUS_SDK_REPORT");
+    const malformed = validateSdkReportText("```json\n{not json}\n```");
+    expect(malformed.ok).toBe(false);
+    if (!malformed.ok) expect(malformed.kind).toBe("not_json");
+  });
+
+  it("normalizes schema, numeric version, structured lists and a GitHub URL", () => {
+    const report = validateSdkReportText(JSON.stringify({
+      ...VALID_SDK_REPORT_EXAMPLE,
+      format: undefined,
+      schema: "sfia.cursor.sdk-report",
+      version: 1,
+      repository: "https://github.com/acme/docs.git",
+      testsRun: [{ name: "git", result: "pass", detail: "ok" }],
+      testsNotRun: [{ name: "ci", reason: "hors périmètre" }],
+      blockers: [{ issue: "push", resolution: "gh" }],
+      absences: [{ item: "sdkRunId", reason: "non transmis" }],
+    }));
+    expect(report.ok).toBe(true);
+    if (report.ok) {
+      expect(report.conformance).toBe("normalized");
+      expect(report.value.repository).toBe("acme/docs");
+      expect(report.value.testsRun[0]).toContain("name=git");
+      expect(report.value.absences[0]).toContain("item=sdkRunId");
+    }
+    const conflict = validateSdkReportText(JSON.stringify({
+      ...VALID_SDK_REPORT_EXAMPLE,
+      schema: "other.schema",
+    }));
+    expect(conflict.ok).toBe(false);
+    const foreign = canonicalGitHubRepository("https://gitlab.com/acme/docs.git");
+    expect(foreign.refused).toBe(true);
+  });
+
+  it("reads an identification table and treats a declared missing sdkRunId as absent", () => {
+    const markdown = [
+      "## Identification",
+      "",
+      "| Champ | Valeur |",
+      "|-------|--------|",
+      "| projectId | `prj_example` |",
+      "| attemptId | `att_example` |",
+      "| sdkRunId | *(non fourni — absent)* |",
+      "| repository | `https://github.com/acme/docs.git` |",
+      "",
+      "## Autre",
+    ].join("\n");
+    const read = readHandoffIdentity(markdown);
+    expect(read?.identity.projectId).toBe("prj_example");
+    expect(read?.identity.sdkRunId).toBeUndefined();
+    expect(read?.identity.repository).toContain("github.com");
+    const lines = readHandoffIdentity("## Identification\n\nprojectId: prj_example\nattemptId: att_example\n");
+    expect(lines?.identity.attemptId).toBe("att_example");
+    const duplicated = readHandoffIdentity("## Identification\n\nprojectId: a\nprojectId: b\n");
+    expect(duplicated?.duplicateKeys).toContain("projectId");
+  });
+
+  it("accepts a manifest variant and a self entry without its own commit", () => {
+    const manifest = validateManifestText(JSON.stringify({
+      schema: "sfia.cursor.collection-manifest",
+      version: 1,
+      entries: [
+        {
+          kind: "json",
+          role: "collection_manifest",
+          attemptId: "att_example",
+          repository: "https://github.com/acme/docs.git",
+          branch: "qualif",
+          commit: null,
+          path: "docs/manifest.json",
+          nativeRef: null,
+          availability: "published",
+          contentFingerprint: null,
+          absenceReason: "pas de référence circulaire",
+        },
+        {
+          kind: "json",
+          role: "sdk_report",
+          attemptId: "att_example",
+          repository: null,
+          branch: null,
+          commit: null,
+          path: null,
+          nativeRef: "sfia.cursor.sdk-report:v1:response",
+          availability: "available",
+          contentFingerprint: null,
+          absenceReason: null,
+        },
+      ],
+    }));
+    expect(manifest.ok).toBe(true);
+    if (manifest.ok) {
+      expect(manifest.conformance).toBe("normalized");
+      expect(manifest.value.entries[0]?.repository).toBe("acme/docs");
+      expect(manifest.value.entries[0]?.commit).toBeNull();
+      expect(manifest.value.entries[1]?.nativeRef).toContain("sdk-report");
+    }
+  });
 });
~~~~
