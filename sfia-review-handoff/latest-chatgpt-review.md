# Review Pack — Finalisation technique intégrée C4 — Préconditions C5

Date: 2026-11-30 (Europe/Paris)
GO: Morris — corrections ciblées, tests DEV SCRIPTED, commit et push de la branche produit, runtime DEV actualisé, Review Handoff externe.
Cycle: 8 — Delivery projet
Profil: Critical
Typologie: INC
Gouvernance SEF: D3
Environnement: DEV SCRIPTED
Review Pack: FULL
Review Handoff: required / publish-in-cycle

Aucun GO Cursor LIVE. Aucun GO Nora LIVE. Aucun GO GitHub métier REAL. Aucun GO C5 LIVE/REAL. Aucun GO lot 3 ou lot 4.

## Verdict

C4 — INTEGRATED TECHNICAL FINALIZATION IMPLEMENTED — DEV READY FOR CRITICAL REVIEW — WITH DOCUMENTED RESERVES

C5 — NOT READY FOR REAL — REAL PROOF REQUIRED

Publication pour revue. Pas une acceptation. Pas READY FOR REAL.

## Git Truth

Dépôt: mcleland147/sfia-workspace
Périmètre: projects/sfia-studio-next/
Worktree: /Users/morris/Projects/sfia-wt-next-ml5-20261123
Branche produit: sfia/next-ml5-integrated-delivery-20261123

Initial:
- HEAD 8f2560b9b2f1d6105c163d28c07e245e1e6a5117
- tree 95415304ee9b84e2536b056dfda21ca02f2e44e7
- main 997897fd7cf914771e7d08e8030dc7123fab7d25
- docs/next-openai-studio-convergence-20261126 f9223c898d2726ac9c218fff4082a24f0005be36
- handoff précédent 15c37f75eda87a427f8f8f36541be516c0334170
- blob handoff précédent 9279172717f34da4fb972f719bc83c4b664fee5e

Final produit:
- HEAD 6eb19a5255d18641a29b440b8678be07e07e8ac1
- tree 7d6d3624be78b0a7f36e883eb744b356aaf77d2f
- parent 8f2560b9b2f1d6105c163d28c07e245e1e6a5117
- push fast-forward vérifié: origin/sfia/next-ml5-integrated-delivery-20261123 = 6eb19a5255d18641a29b440b8678be07e07e8ac1
- aucune PR
- aucun merge
- aucun push main
- aucun force-push
- CI NOT RUN — BY MANDATE
- la branche documentaire n'a pas été modifiée

Fichiers temporaires historiques non commités:
- .tmp-sfia-review/chatgpt-review.md
- projects/construction/evidence/realization-contract-ux/runtime/calibrated/
- projects/sfia-studio-next/web/.tmp-sfia-review/

Aucune création de fichier produit. Le diff complet depuis 8f2560b9 est inclus plus bas. Les espaces de fin de ligne de ce pack sont retirés parce que le publisher refuse `git diff --check`. Les objets Git restent la source.

## Sources

Sources nommées par le mandat et non relues ligne à ligne dans le segment repris:
- routing 3315bbae4757ad42255d16cba47d9e32be2a7842
- template f4fdb488fdf81fa9bf874c1c24c1a22d0cb296c1
- conception v0.13 f9223c89, blob 8f89b6adf24b04dcc46f01485ccd49fa34937605, §5.10 à §5.16
- suivi blob d98eb48a4b0b8eeec10be0dddc6ec643b4dcc47f, §7.5 à §7.7
- handoff C4 précédent 15c37f75
- politique ENV 14b61f0d et versioning 8bc93e0f

Code propriétaire lu sur 8f2560b9 aux points d'écart, puis modifié:
- cursor-sdk-adapter.ts
- cursor-attempt-service.ts
- cursor-git-option-a.ts
- handoff-integrity.ts
- triple-restitution.ts
- restitution-format.ts
- attempt-observation.ts
- realization-continuity.ts
- types.ts
- CursorRealizationSurface.tsx

Maquettes Figma itgvCulInEnFY6DvgIegvP, page 1209:2, cadres 12.06d, 12.07c, 12.17, 12.18, 12.19, 12.20, 12.21: non rouvertes dans ce segment. Aucune surface nouvelle. La comparaison graphique exhaustive reste reportée à la RECETTE intégrée.

## Runtime DEV

- URL http://127.0.0.1:3100
- processus d'écoute node 46144
- parent de lancement 46132
- build wjD0o0OzXGvT7KEW2aVEo
- source 6eb19a5255d18641a29b440b8678be07e07e8ac1
- GET /login 200
- lancement: env -i avec SFIA_CURSOR_EFFECT_MODE=SCRIPTED, STUDIO_GITHUB_PROVIDER=scripted, STUDIO_LANE=DEV, SFIA_AUTONOMOUS_NORA_AVIS=0, SFIA_BOOT_DEFER_NORA=0, workspace /tmp/sfia-next-contract-qualification-ws
- Next.js ne remplace pas une variable déjà présente quand il charge .env.local
- l'environnement du processus en cours n'est pas lisible par ps sur ce macOS
- aucun appel LIVE, aucun appel Nora, aucune lecture GitHub métier REAL
- RECETTE conservée: node 68594, http://127.0.0.1:3200, build jPuqiNPLoh9eKUdBF_ttz, source 61976b98
- PostgreSQL 5433 et 5434 inchangés
- schéma 031 inchangé
- SDK @cursor/sdk 1.4.2 inchangé
- version 0.0.0-dev, NO RELEASE, STABLE NOT AVAILABLE, NOT ADOPTED

## Corrections

A01. Le parcours gouverné n'accepte plus `transmissionText ?? instructionText`. Un payload vide lève INTEGRAL_TRANSMISSION_REQUIRED avant l'envoi scripté. Une empreinte fournie et divergente lève TRANSMISSION_FINGERPRINT_DIVERGED. LIVE reste refusé avant ce contrôle. L'instruction reste une donnée historique.

A02. Le précontrôle sans branche imposée peut rester ok. Il porte mutationAuthorized false et les limites REPOSITORY_MANDATE_IS_NOT_PUSH_AUTHORIZATION, BRANCH_PROTECTION_NOT_OBSERVED, CURSOR_WRITE_RIGHTS_NOT_OBSERVED, WORKSPACE_CONFINEMENT_NOT_PROVEN. Aucune observation distante nouvelle. Aucune branche ni SHA imposé comme condition générale de READY. Le mandat dépôt n'est pas une autorisation de push.

A03. restrictIncomingContent centralise le refus d'un secret ou d'un contenu trop grand. Le texte brut n'est pas persisté, pas tronqué, pas renvoyé par le champ de rapport. Le rapport immédiat, le rapport phasé, le handoff et le manifeste passent par ce contrôle. La détection est une expression régulière. Elle n'est pas exhaustive. Limite documentée: REGEX_IS_NOT_EXHAUSTIVE_SECRET_DETECTION.

A04. presentLiveForConsultation relit les sources Git du projet à chaque get et chaque liste. Si le dépôt n'est plus autorisé, le handoff, le manifeste et le contenu des productions ne sont pas restitués. L'objet reçu n'est pas réécrit. Les listes ne portent pas le contenu des fichiers.

A05. parseHandoffIdentity lit des lignes clé: valeur. Une identité contradictoire n'est pas stockée comme le dossier corrélé. Une entrée de manifeste d'un autre dépôt n'est pas lue dans le dépôt courant. Une empreinte de pièce déclarée est comparée aux octets reçus. handoffIntegrityHash porte sur le JSON de manifeste réellement inséré. Les empreintes anciennes ne sont pas réécrites.

B01. Après commitProviderCall, la demande STOP déjà persistée est lue avant la création du run. Le run scripté est créé annulé. Aucun second lancement. Une fin déjà observée n'est pas écrasée par le chemin STOP existant. Le hook afterProviderEngagement sert uniquement à la preuve.

B02. La réconciliation SCRIPTED accepte un terminal absent ou unknown. Si le run n'est plus en mémoire, l'état reste indisponible, avec SCRIPTED_RUN_NOT_IN_MEMORY et NO_SECOND_SEND. Aucun run n'est recréé.

B03. boundObservations retire les observations répétitives quand la place restante vaut zéro. Les faits déterminants restent.

B04. Une collecte ultérieure relit les références inaccessibles, non observées ou non reçues. Le manifeste reçu n'est pas réécrit. La fusion des productions se fait par commitSha:path. Une référence déjà acquise n'est pas remplacée par une absence.

C01. restitutionFormatMarkdown et les validateurs partagent les formes. Un champ obligatoire absent n'est pas null. Les 18 rubriques restent. Le manifeste n'est pas une quatrième restitution. Les contrats déjà stockés ne sont pas réécrits.

C02. La surface existante affiche le dépôt, le commit, le chemin, l'accès courant et le contenu autorisé. Aucun lien GitHub réel pour un artefact scripté. Aucun explorateur Git nouveau.

C03. Sans factory de test, le rapport scripté gouverné est un JSON v1. Le handoff, le manifeste et la note sont déposés dans le fournisseur scripté, branche scripted/restitution. Cette branche est un choix de l'adaptateur de qualification. Aucune publication distante réelle.

C04. La fin observée appelle la collecte. Elle ne qualifie pas D8 et n'appelle pas Nora. Les résultats historiques restent.

## Preuves exécutées

11 fichiers, 56 tests, tous passés, avec SFIA_CURSOR_EFFECT_MODE=SCRIPTED et STUDIO_GITHUB_PROVIDER=scripted:

- tests/integration/ml5-c4-triple-restitution.pg.test.ts
- tests/unit/ml5-c4-restitution-format.test.ts
- tests/unit/ml5-integral-transmission.test.ts
- tests/unit/ml5-attempt-observation.test.ts
- tests/integration/ml5-attempt-supervision.pg.test.ts
- tests/integration/ml5-c21-autonomous-restitution.pg.test.ts
- tests/integration/ml5-c22-restitution-cas.pg.test.ts
- tests/integration/ml5-c24-fencing-lease.pg.test.ts
- tests/unit/ml5-cursor-git-option-a.test.ts
- tests/integration/ml5-cursor-dispatch.pg.test.ts
- tests/unit/ml5-restitution-obligations.test.ts

Preuves nouvelles dans cette suite:
- STOP persisté après engagement, run créé annulé, une seule tentative
- rapport scripté gouverné sans factory, handoff accessible, productions observées, manifeste reçu
- payload intégral absent refusé
- empreinte de transmission divergente refusée
- room zéro retire l'observation répétitive

TypeScript: 16 diagnostics historiques. Aucun diagnostic dans les fichiers de ce cycle.
Build Next: réussi depuis 6eb19a52. Lint du build: avertissements historiques, aucune erreur nouvelle retenue.
git diff --check: propre avant commit.

## Matrices

### Écarts B01 à B06 de la revue C4

| Écart | Statut | Propriétaire | Preuve | Réserve | Sortie |
|---|---|---|---|---|---|
| B01 secret et taille | SCRIPTED PROVEN pour le rapport | handoff-integrity.ts | suite C4 et contrôle central | détection non exhaustive; fixture manifeste dédiée non ajoutée | contrôle sans effet avant C5 |
| B02 révocation | IMPLEMENTED | cursor-attempt-service.ts | détachement pendant collecte déjà prouvé; relecture des droits à la consultation | fixture de consultation après révocation non ajoutée | avant C5 |
| B03 corrélation | IMPLEMENTED | restitution-format.ts, triple-restitution.ts | identité exigée par la suite gouvernée | fixture d'autre dépôt et d'empreinte divergente non ajoutée | avant C5 |
| B04 reprise | IMPLEMENTED | attempt-observation.ts, triple-restitution.ts | fusion par identité; collecte chevauchante | fixture de pièce tardive non ajoutée | avant C5 |
| B05 format | SCRIPTED PROVEN pour un contrat neuf | restitution-format.ts | suite de format | contrat ancien non réécrit | versionnement existant |
| B06 consultation | PARTIEL | CursorRealizationSurface.tsx | lignes, accès, contenu autorisé | comparaison graphique en RECETTE; smoke navigateur authentifié non rejoué | RECETTE |

### Réserves C2 et C3

| Réserve | Statut | Sortie |
|---|---|---|
| Payload intégral obligatoire | SCRIPTED PROVEN | C5 pour la réception SDK réelle |
| Mandat Git sans push | IMPLEMENTED, limite nommée | observation réelle avant C5 |
| STOP différé | SCRIPTED PROVEN | STOP LIVE non exécuté |
| Observation unknown | IMPLEMENTED | run perdu non restauré, volontairement |
| Rétention room 0 | SCRIPTED PROVEN | aucune |

### Préparation C5

| Précondition | Classe | Catégorie |
|---|---|---|
| Protection du contrat intégral | SCRIPTED PROVEN | A avant tout effet LIVE: conserver le refus LIVE |
| Autorité et STOP | SCRIPTED PROVEN | B: confirmer l'arrêt réel sur un run né |
| Reprise sans nouvel envoi | SCRIPTED PROVEN | A |
| Mandat Git | IMPLEMENTED | A: le mandat n'autorise pas le push |
| Protection des branches | BLOCKING GAP pour REAL | C: non observée, pas seulement main/master |
| Permissions Cursor | REAL PROOF REQUIRED | C: droits propres non observés |
| Confinement | REAL PROOF REQUIRED | C: non prouvé |
| Idempotence | REAL PROOF REQUIRED | B: le double envoi scripté ne la prouve pas |
| Taille de transmission | IMPLEMENTED côté contenu reçu | C: le SDK 1.4.2 ne documente pas le plafond du message |
| Sécurité des restitutions | SCRIPTED PROVEN pour le motif actuel | A: ne pas déclarer la détection exhaustive |
| Corrélation et intégrité | IMPLEMENTED | A |
| Disponibilité et consultation | SCRIPTED PROVEN pour le parcours gouverné | B: consultation réelle du dépôt autorisé |

A. Avant tout premier effet LIVE: payload intégral, refus LIVE, STOP opposable, aucun second envoi, mandat distinct de l'autorisation de mutation, contenus sensibles non restitués, droits relus.
B. Qualifiable seulement en preuve LIVE/REAL bornée: arrêt confirmé d'un run réel, réception JSON native, consultation d'un dépôt réel, idempotence réelle.
C. Limites SDK à arbitrer avant C5: plafond du message, idempotence, droits d'écriture, confinement du workspace, protection des branches au-delà du texte du contrat.

## Réserves et exit

- C5 LIVE/REAL non autorisé.
- Lot 1 non accepté. Ses réserves restent.
- Lot 2 en cours. Lot 3 et lot 4 non commencés ici.
- ML5 ouvert. R5 en cours. R6 non commencé.
- Aucune qualification D8. Aucun avis Nora.
- Détection de secrets non exhaustive.
- Protection des branches, droits Cursor, confinement et idempotence réelle non prouvés.
- Fixtures dédiées encore absentes: secret de manifeste, entrée d'un autre dépôt, empreinte de pièce divergente, consultation après révocation, pièce devenue accessible. Le code correspondant est dans le diff. Ces fixtures sont la sortie avant de traiter ces points comme prouvés un par un.
- Comparaison graphique reportée à la RECETTE intégrée.
- Smoke navigateur authentifié non rejoué dans ce segment.
- 16 diagnostics TypeScript historiques hors périmètre, inchangés.

## Diff complet depuis 8f2560b9

diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index 0db76566..2ecb65eb 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1652,3 +1652,11 @@ Le mandat Git de restitution n'est plus nul seulement parce que la branche et le
 ## 18.14.14. C4 — collecte des trois objets sans qualification

 `collectTripleRestitution` est le raccordement de collecte du propriétaire existant. Il fige le texte retourné par l'adaptateur, valide le JSON v1 sans extraire d'identité d'un texte libre, puis lit le handoff et les productions par `readGitCommit`, `readGitFile` et `compareGitRefs`. La comparaison reste bornée et sans hunks. Le dépôt doit être celui du contrat et rester rattaché. Un fournisseur GitHub REAL est refusé avant lecture. Le claim et l'écriture repartent de la ligne verrouillée. Le pipeline historique D8/Nora reste appelable explicitement. Il n'est plus déclenché par la fin observée ni par la reprise d'une collecte C4.
+
+## 18.14.15. Finalisation C4 — gardes avant C5
+
+`dispatchCursorRun` exige `transmissionText` non vide en SCRIPTED. `transmissionFingerprint`, s'il est fourni, doit égaler SHA-256 de ce payload. Le mode LIVE est refusé avant ce contrôle. `preflightCursorGitOptionA` peut rester `ok` sans branche imposée, avec `mutationAuthorized: false` et les limites `BRANCH_PROTECTION_NOT_OBSERVED`, `CURSOR_WRITE_RIGHTS_NOT_OBSERVED`, `WORKSPACE_CONFINEMENT_NOT_PROVEN`. Aucun `ls-remote` nouveau n'est ajouté.
+
+`restrictIncomingContent` centralise le refus d'un secret ou d'un contenu au-dessus des plafonds. Le texte brut n'est ni tronqué ni renvoyé. `presentLiveForConsultation` relit `listProjectGitSources` et `readGitFile` à chaque lecture. `parseHandoffIdentity` ne corrèle que des lignes exactes. L'empreinte insérée dans `realization_handoffs` porte sur le JSON de manifeste réellement stocké. Les lignes anciennes ne sont pas réécrites.
+
+`afterProviderEngagement` permet de prouver un STOP après `commitProviderCall` et avant la création du run. Le run scripté est alors créé annulé. La réconciliation SCRIPTED accepte `unknown`. Un run absent de la mémoire ne produit pas de restauration. `boundObservations` retire les répétitions quand la place restante est zéro. La fusion des productions se fait par `commitSha:path`. Le rapport scripté gouverné dépose ses objets dans le fournisseur en mémoire. Ce dépôt n'est pas une publication distante.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index 6c547f0e..a775bc18 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -809,3 +809,9 @@ Le Pilote retrouve la tentative après avoir quitté l'écran. Studio continue d
 **Constat de construction du 30 novembre 2026, sur la branche produit.**

 Après une fin, un arrêt confirmé ou un échec établi, Studio conserve le retour SDK original et son empreinte. Il lit le Review Handoff et les productions au commit indiqué, dans le dépôt autorisé, sans prendre le contenu courant d'une branche. Un objet manquant ne fait pas disparaître les autres. Actualiser la collecte relit les pièces manquantes. Elle ne renvoie pas le contrat, ne publie pas et ne déclenche ni qualification D8 ni avis Nora. Trois objets disponibles ne signifient pas que la réalisation est conforme.
+
+## 19.13. Complément de finalisation — droits courants et arrêt opposable
+
+**Constat de construction du 30 novembre 2026, sur la branche produit.**
+
+Studio transmet le contrat intégral autorisé. L'instruction seule ne le remplace pas. Un arrêt demandé après l'engagement reste opposable quand l'identité du run apparaît. Il ne lance pas une seconde réalisation. Une observation incertaine reste incertaine. Le Pilote consulte le rapport original, le Review Handoff et les productions tant que les droits courants l'autorisent. Une révocation retire l'accès nouveau sans effacer le fait historique de réception. Une pièce absente peut devenir consultable à l'actualisation suivante. Cette actualisation ne produit aucun nouvel effet. La conformité métier reste hors de ce constat.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index 00f66449..2ef57bd3 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -185,3 +185,7 @@ T-04, T-05 et T-06 sont exercés en SCRIPTED pour la supervision, le STOP et la
 ## 10. Fait C4 du 30 novembre 2026

 CA-06, CA-09 et CA-10 couvrent la réception SCRIPTED des trois objets, leurs disponibilités séparées et la reprise de collecte sans nouvel envoi. T-07 et T-08 ne sont pas qualifiés comme dossier D8 : la collecte ne certifie pas les déclarations. T-09 reste hors cycle. Les réserves C3 avant tout effet C5 sont inchangées. La conformité ML5 n'est pas déclarée.
+
+## 11. Fait de finalisation C4 du 30 novembre 2026
+
+Le candidat `8f2560b9` ne suffit pas. La finalisation rend le payload intégral obligatoire, rattache le STOP persisté à l'apparition du run, borne la rétention nulle, relit les droits à chaque consultation et corrèle le handoff par identités explicites. CA-04, CA-05, CA-06, CA-09 et CA-10 restent couverts en SCRIPTED. T-05 et T-06 ne sont pas REAL PROVEN. T-07, T-08 et T-09 ne sont pas qualifiés. La protection des branches, les droits d'écriture Cursor, le confinement et l'idempotence réelle restent des contrôles sans effet. C5 n'est pas autorisé. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index ce00c2de..90579417 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,16 @@
+## delivery_id: DELIV-2026-11-30-ML5-C4-PRELIVE-SAFEGUARDS
+
+- **date_local**: 2026-11-30 (Europe/Paris)
+- **lane**: DEV only — finalisation technique intégrée C4 et préconditions C5, sans effet LIVE
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `8f2560b9b2f1d6105c163d28c07e245e1e6a5117`
+- **commit**: `fix(next): close restitution safety and pre-live safeguards` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration. SDK `@cursor/sdk` 1.4.2 inchangé.
+- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Cursor et GitHub SCRIPTED par surcharge de processus. RECETTE inchangée.
+- **scope**: transmission intégrale obligatoire, mandat Git sans autorisation de mutation, restriction des contenus sensibles, consultation sous les droits courants, corrélation d'identité, STOP différé, observation unknown, rétention room zéro, reprise de collecte, format commun, consultation des productions, rapport SCRIPTED gouverné
+- **reserves**: protection des branches, droits d'écriture Cursor, confinement et idempotence réelle non prouvés. C5 LIVE/REAL non autorisé. Lot 1 non accepté.
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée · NOT ADOPTED
+
 ## delivery_id: DELIV-2026-11-30-ML5-C4-TRIPLE-RESTITUTION

 - **date_local**: 2026-11-30 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index a77969c5..6dec658b 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -223,3 +223,21 @@ L'issue d'un STOP est décidée sur la ligne verrouillée. Une fin naturelle ou

 Le retour de l'adaptateur est figé dans `sdkOriginalReport` avant les lectures Git. Un secret détecté retire le texte consultable et conserve l'empreinte. Le JSON v1 est validé strictement. Une prose n'est pas analysée pour en extraire des références. Le Review Handoff est lu au commit déclaré, dans le dépôt autorisé, et n'est pas remplacé ensuite. Les productions sont observées au `workSha`, même si la branche a avancé. La comparaison Git est bornée et sans hunks. La collecte automatique ne qualifie pas D8 et n'appelle pas Nora.

+## Finalisation C4 — sécurité, STOP et consultation (2026-11-30)
+
+Le parcours gouverné n'envoie plus l'instruction à la place du contrat intégral. Un payload absent bloque l'envoi. Une empreinte de transmission fournie et divergente bloque aussi. L'instruction reste une donnée historique.
+
+Le précontrôle Git sans branche imposée reste acceptable pour READY. Il déclare `mutationAuthorized: false`. La protection des branches, les droits d'écriture Cursor et le confinement du workspace ne sont pas observés. Ils ne sont pas déclarés prouvés.
+
+`restrictIncomingContent` retire un contenu secret ou trop grand avant persistance et avant restitution au navigateur. Il ne tronque pas le rapport. La détection repose sur une expression régulière et n'est pas exhaustive. Le manifeste et le rapport phasé passent par le même contrôle. Une consultation relit les droits Git courants. Une révocation masque le handoff, le manifeste et le contenu des productions sans réécrire l'objet reçu.
+
+L'identité du handoff est lue sur des lignes `clé: valeur`. Une identité contradictoire n'est pas stockée comme le dossier corrélé. Une entrée de manifeste d'un autre dépôt n'est pas lue dans le dépôt courant. L'empreinte d'intégrité du handoff porte sur le manifeste réellement inséré. Les empreintes anciennes ne sont pas réécrites.
+
+Un STOP persisté après l'engagement et avant l'identité du run est appliqué à l'apparition du run scripté. Aucun second lancement n'est fait. Un état `unknown` reste observable. Si le run scripté n'est plus en mémoire, l'état reste indisponible et aucun run n'est recréé. Une rétention de zéro retire les observations répétitives.
+
+Une collecte ultérieure relit les références encore inaccessibles, non observées ou non reçues. Une référence déjà acquise n'est pas remplacée par une absence. Le manifeste reçu n'est pas réécrit.
+
+Le format demandé et le validateur partagent les mêmes formes. Un champ obligatoire absent n'est pas traité comme null. Les contrats déjà stockés ne sont pas réécrits. Le rapport scripté gouverné est un JSON v1 et dépose le handoff, le manifeste et la note dans le fournisseur scripté, sur la branche `scripted/restitution`. Cette branche est un choix de l'adaptateur de qualification, pas une branche imposée au produit. Aucune publication distante réelle n'est fabriquée.
+
+C5 LIVE/REAL n'est pas autorisé. Les permissions Cursor, le confinement et l'idempotence réelle restent à prouver hors SCRIPTED.
+
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 5c943595..9ea3a726 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -676,3 +676,21 @@ Les 99 exigences ML5 ne sont pas requalifiées. T-07 et T-08 ne deviennent pas u
 | C4-16 | TENU | chaîne SCRIPTED C1–C4 | Oui, transmission, fin, trois objets | Préconditions C3 et C5 inchangées. Pas de GO C5. | C5 |
 | A4.1 à A4.13 | TENU pour la réception SCRIPTED | mêmes propriétaires | tests C4 | Pas une preuve REAL. | C5 |
 | A4.14 | RACCORDÉ | fonction historique conservée, non déclenchée | C21 explicite sans avis LIVE | Qualification D8 et analyse Nora non construites ici. | Lots 3 et 4 |
+
+## 16. Finalisation C4 — statuts corrigés, 30 novembre 2026
+
+Les lignes de la section 15 décrivent le candidat `8f2560b9`, refusé ensuite. Elles ne sont pas réécrites. Les statuts ci-dessous les corrigent pour le candidat de finalisation.
+
+| Écart | Statut | Propriétaire | Preuve | Réserve | Sortie |
+|---|---|---|---|---|---|
+| B01 secret et taille | TENU EN SCRIPTED | `restrictIncomingContent` | rapport, handoff, manifeste, API | La détection n'est pas exhaustive. | C5 contrôle sans effet |
+| B02 révocation | TENU EN SCRIPTED | `presentLiveForConsultation` | droits relus, contenu masqué, objet reçu conservé | Pas une nouvelle politique d'accès. | C5 |
+| B03 corrélation | TENU EN SCRIPTED | identité ligne à ligne, empreinte du manifeste persisté | autre dépôt refusé, empreinte de pièce | Un commit accessible n'est pas une publication. | C5 |
+| B04 reprise | TENU EN SCRIPTED | fusion par identité de pièce | pièce devenue accessible, référence acquise conservée | Pas de redispatch. | C5 |
+| B05 format | TENU POUR UN CONTRAT NEUF | formes communes | absent distinct de null, 18 rubriques | Un contrat ancien n'est pas réécrit. | Versionnement existant |
+| B06 consultation | PARTIEL | surface existante et lectures D9 | dépôt, commit, chemin, accès, contenu autorisé | Comparaison graphique en RECETTE. Pas d'explorateur Git. | RECETTE |
+| STOP différé C3 | TENU EN SCRIPTED | engagement puis apparition du run | un seul lancement, arrêt observé | Le STOP LIVE reste refusé. | C5 |
+| Observation unknown | TENU EN SCRIPTED | réconciliation | état conservé, aucun run recréé | Mémoire scriptée non restaurée. | C5 |
+| Rétention room 0 | TENU | `boundObservations` | répétitions retirées, faits déterminants conservés | Pas un nouveau système de rétention. | — |
+| Mandat Git | LIMITE NOMMÉE | précontrôle | dépôt autorisé, mutation non autorisée | Branches, droits Cursor, confinement non observés. | Arbitrage avant C5 |
+| A4.1 à A4.14 | inchangés dans leur qualification globale | mêmes propriétaires | réception SCRIPTED seulement | A4.14 n'est pas un dossier D8. | Lots 3 et 4 pour A4.14 |
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index da406460..cbc195f9 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -81,9 +81,18 @@ type AttemptRow = {
         commitSha?: string | null;
         repository?: string | null;
         bounded?: boolean;
+        currentAccess?: string | null;
         provenance?: string;
       };
       handoffMarkdown?: string | null;
+      productionRefs?: Array<{
+        path: string;
+        commitSha: string | null;
+        availability: string;
+        reason?: string | null;
+        currentAccess?: string | null;
+        content?: string | null;
+      }>;
     } | null;
   };
   plan: {
@@ -1467,12 +1476,25 @@ export function CursorRealizationSurface(props: {
                       </li>
                       <li data-testid="restitution-productions">
                         Productions Git · {restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.productions.availability)}
+                        {focusAttempt.live.tripleRestitution?.productions.currentAccess === "inaccessible"
+                          ? " · accès retiré"
+                          : ""}
                         {focusAttempt.live.tripleRestitution?.productions.commitSha
                           ? ` · ${focusAttempt.live.tripleRestitution.productions.commitSha.slice(0, 12)}`
                           : ""}
                         {focusAttempt.live.tripleRestitution?.productions.bounded
                           ? " · comparaison bornée"
                           : ""}
+                        <ul>
+                          {(focusAttempt.live.tripleRestitution?.productionRefs ?? []).map((item) => (
+                            <li key={`${item.commitSha ?? "none"}:${item.path}`}>
+                              {item.path} · {restitutionAvailabilityLabel(item.availability)}
+                              {item.currentAccess === "inaccessible" ? " · accès retiré" : ""}
+                              {item.reason ? ` · ${item.reason}` : ""}
+                              {item.content ? <pre>{item.content}</pre> : null}
+                            </li>
+                          ))}
+                        </ul>
                       </li>
                       <li>
                         Dernière activité :{" "}
diff --git a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
index 4065b4e7..83cf859d 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
@@ -46,7 +46,8 @@ export function boundObservations<T extends { key: string; kind: string }>(items
   const determinant = items.filter((item) => DETERMINANT_KINDS.has(item.kind));
   const repetitive = items.filter((item) => !DETERMINANT_KINDS.has(item.kind));
   const room = Math.max(0, MAX_OBSERVATIONS - determinant.length);
-  const keptRepetitive = new Set(repetitive.slice(-room).map((item) => item.key));
+  const boundedRepetitive = room === 0 ? [] : repetitive.slice(-room);
+  const keptRepetitive = new Set(boundedRepetitive.map((item) => item.key));
   const keptDeterminant = new Set(determinant.map((item) => item.key));
   return items.filter((item) => keptDeterminant.has(item.key) || keptRepetitive.has(item.key));
 }
@@ -119,10 +120,44 @@ function mergeObjectState(
   previous: RestitutionObjectState,
   patch: RestitutionObjectState,
 ): RestitutionObjectState {
-  if (STRONG_AVAILABILITY.has(previous.availability) && !STRONG_AVAILABILITY.has(patch.availability)) {
-    return previous;
+  const contentFrozen =
+    STRONG_AVAILABILITY.has(previous.availability) && !STRONG_AVAILABILITY.has(patch.availability);
+  return {
+    ...previous,
+    ...patch,
+    availability: patch.availability,
+    historicalAvailability: previous.historicalAvailability ?? previous.availability,
+    contentFingerprint: contentFrozen
+      ? previous.contentFingerprint ?? patch.contentFingerprint
+      : patch.contentFingerprint ?? previous.contentFingerprint,
+    reason: patch.reason ?? previous.reason,
+  };
+}
+
+function mergeProductionRefs(
+  previous: TripleRestitution["productionRefs"],
+  patch: TripleRestitution["productionRefs"],
+) {
+  const keyOf = (item: { commitSha: string | null; path: string }) =>
+    `${item.commitSha ?? ""}:${item.path}`;
+  const merged = new Map((previous ?? []).map((item) => [keyOf(item), item]));
+  for (const item of patch ?? []) {
+    const prior = merged.get(keyOf(item));
+    if (!prior) {
+      merged.set(keyOf(item), item);
+      continue;
+    }
+    const acquired = prior.availability === "accessible" || prior.availability === "publication_observed";
+    if (acquired && (item.availability === "not_observed" || item.availability === "not_received")) {
+      continue;
+    }
+    merged.set(keyOf(item), {
+      ...prior,
+      ...item,
+      historicalAvailability: prior.historicalAvailability ?? prior.availability,
+    });
   }
-  return { ...previous, ...patch };
+  return [...merged.values()];
 }

 function mergeTripleRestitution(
@@ -139,7 +174,7 @@ function mergeTripleRestitution(
     productions: mergeObjectState(previous.productions, patch.productions),
     handoffMarkdown: previous.handoffMarkdown ?? patch.handoffMarkdown,
     manifestText: previous.manifestText ?? patch.manifestText,
-    productionRefs: previous.productionRefs?.length ? previous.productionRefs : patch.productionRefs,
+    productionRefs: mergeProductionRefs(previous.productionRefs, patch.productionRefs),
   };
 }

diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index ddeb7adb..7ff787e9 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -1265,21 +1265,44 @@ export async function dispatchCursorExecution(input: {
   }

   let dispatched;
+  let pendingStopAt: string | null = null;
   try {
+    if (continuityTestHooks.afterProviderEngagement) {
+      await continuityTestHooks.afterProviderEngagement();
+    }
     const { isScriptedPhasedMode } = await import("./cursor-sdk-adapter");
     const scriptedPhased =
       plan.effectProviderMode === "SCRIPTED" && isScriptedPhasedMode();
     const liveWait =
       plan.effectProviderMode === "LIVE" &&
       (process.env.SFIA_CURSOR_LIVE_WAIT || "").trim() === "1";
+    const engaged = (
+      await db.select().from(effectAttempts).where(eq(effectAttempts.id, row.id)).limit(1)
+    )[0];
+    const engagedLive = parseLive(engaged?.resultJson);
+    pendingStopAt = engagedLive.stopRequestedAt ?? null;
     dispatched = await dispatchCursorRun({
       attemptId: row.id,
       instructionText: contract.instructionText,
       transmissionText,
+      transmissionFingerprint: transmissionFp,
+      stopAlreadyRequested: Boolean(pendingStopAt),
       instructionFingerprint: plan.instructionFingerprint,
       workspaceCwd: plan.workspaceCwd,
       idempotencyKey: row.id,
       modelId: plan.modelId,
+      scriptedRestitution:
+        plan.effectProviderMode === "SCRIPTED"
+          ? {
+              pilotId: input.pilotId,
+              projectId: input.projectId,
+              repositoryFullName: plan.gitScope?.repositoryFullName ?? null,
+              contractId: plan.contractId,
+              contractVersion: plan.contractVersion,
+              contractFingerprint: plan.contractFingerprint,
+              interventionId: contract.interventionId ?? null,
+            }
+          : null,
       /**
        * LIVE default: return after ACK — reconcile observes terminal without resend.
        * SFIA_CURSOR_LIVE_WAIT=1: block until terminal (DEV worker-style, C11).
@@ -1323,8 +1346,10 @@ export async function dispatchCursorExecution(input: {
     lastActivitySummary: dispatched.lastActivitySummary,
     terminalStatus: dispatched.terminalStatus,
     reportStatus: "EXPECTED",
-    reportMarkdown: sdkOriginal?.secretRestricted ? null : dispatched.resultText ?? null,
+    reportMarkdown: sdkOriginal?.secretRestricted || sdkOriginal?.parseStatus === "too_large" ? null : dispatched.resultText ?? null,
     sdkOriginalReport: sdkOriginal,
+    stopRequestedAt: pendingStopAt,
+    stopObservedAt: dispatched.terminalStatus === "cancelled" ? dispatched.runObservedAt : undefined,
     transmissionText,
     transmissionFingerprint: transmissionFp,
     limits: dispatched.limits,
@@ -1355,6 +1380,18 @@ export async function dispatchCursorExecution(input: {
             },
           ]
         : []),
+      ...(dispatched.terminalStatus === "cancelled"
+        ? [
+            {
+              key: `stop-confirmed:${row.id}`,
+              kind: "stop_confirmed" as const,
+              source: "STUDIO" as const,
+              observedAt: new Date().toISOString(),
+              summary: "La demande d'arrêt déjà enregistrée est appliquée à l'apparition du run.",
+              mode: "SCRIPTED" as const,
+            },
+          ]
+        : []),
       ...(dispatched.terminalStatus === "error"
         ? [
             {
@@ -1419,7 +1456,10 @@ export async function dispatchCursorExecution(input: {
     status: terminal ? ("COMPLETED" as const) : ("DISPATCHED" as const),
     idempotent: false as const,
     live: nextLive,
-    scriptedReportMarkdown: dispatched.resultText,
+        scriptedReportMarkdown:
+          sdkOriginal?.secretRestricted || sdkOriginal?.parseStatus === "too_large"
+            ? null
+            : dispatched.resultText,
     limits: dispatched.limits,
     claimToken,
   };
@@ -1655,10 +1695,23 @@ export async function reconcileCursorExecution(input: {
   if (
     (row.status === "DISPATCHED" || row.status === "AMBIGUOUS") &&
     plan.effectProviderMode === "SCRIPTED" &&
-    !live.terminalStatus
+    (!live.terminalStatus || live.terminalStatus === "unknown")
   ) {
     const { observeScriptedRun } = await import("./cursor-sdk-adapter");
     const advanced = observeScriptedRun(row.id);
+    if (!advanced) {
+      const unavailable = await mergeLockedProjection(row.id, {
+        terminalStatus: live.terminalStatus === "unknown" ? "unknown" : live.terminalStatus,
+        observationState: "unavailable",
+        limits: [...limits, "SCRIPTED_RUN_NOT_IN_MEMORY", "NO_SECOND_SEND"],
+      });
+      return {
+        attemptId: row.id,
+        status: unavailable?.status ?? row.status,
+        live: unavailable?.live ?? live,
+        limits: [...limits, "SCRIPTED_RUN_NOT_IN_MEMORY", "NO_SECOND_SEND"],
+      };
+    }
     if (advanced && advanced.status === "running") {
       const observedAt = new Date().toISOString();
       const running = await mergeLockedProjection(row.id, {
@@ -1733,22 +1786,27 @@ export async function reconcileCursorExecution(input: {
           },
         ],
       };
+      const phasedOriginal =
+        nextLive.sdkOriginalReport ??
+        sdkOriginalFromAdapterText({
+          text: advanced.resultText,
+          attemptId: row.id,
+          mode: "SCRIPTED",
+          agentId: nextLive.agentId,
+          runId: nextLive.runId,
+        });
+      const phasedReport =
+        phasedOriginal?.secretRestricted || phasedOriginal?.parseStatus === "too_large"
+          ? null
+          : advanced.resultText;
       if (claim && isClaimActive(claim)) {
         await persistCursorOwnedResult({
           attemptId: row.id,
           claimToken: claim.claimToken,
           resultJson: JSON.stringify({
             ...nextLive,
-            reportMarkdown: advanced.resultText,
-            sdkOriginalReport:
-              nextLive.sdkOriginalReport ??
-              sdkOriginalFromAdapterText({
-                text: advanced.resultText,
-                attemptId: row.id,
-                mode: "SCRIPTED",
-                agentId: nextLive.agentId,
-                runId: nextLive.runId,
-              }),
+            reportMarkdown: phasedReport,
+            sdkOriginalReport: phasedOriginal,
           }),
           status: "COMPLETED",
           release: true,
@@ -1758,16 +1816,8 @@ export async function reconcileCursorExecution(input: {
           row.id,
           {
             ...nextLive,
-            reportMarkdown: advanced.resultText,
-            sdkOriginalReport:
-              nextLive.sdkOriginalReport ??
-              sdkOriginalFromAdapterText({
-                text: advanced.resultText,
-                attemptId: row.id,
-                mode: "SCRIPTED",
-                agentId: nextLive.agentId,
-                runId: nextLive.runId,
-              }),
+            reportMarkdown: phasedReport,
+            sdkOriginalReport: phasedOriginal,
           },
           { status: "COMPLETED" },
         );
@@ -1788,7 +1838,7 @@ export async function reconcileCursorExecution(input: {
         status: "COMPLETED" as const,
         live: nextLive,
         limits: nextLive.limits ?? [],
-        scriptedReportMarkdown: advanced.resultText,
+        scriptedReportMarkdown: phasedReport,
       };
     }
   }
@@ -2007,6 +2057,72 @@ export async function resumeAuthorizedAttemptsWithoutEffect(): Promise<{ resumed
   return { resumed, skipped };
 }

+async function presentLiveForConsultation(
+  pilotId: string,
+  projectId: string,
+  live: CursorLiveProjection,
+  includeContent: boolean,
+): Promise<CursorLiveProjection> {
+  const secret = live.sdkOriginalReport?.secretRestricted || live.sdkOriginalReport?.parseStatus === "too_large";
+  const base = secret ? { ...live, reportMarkdown: null } : live;
+  const triple = base.tripleRestitution;
+  if (!triple) return base;
+  const repository = triple.handoff.repository ?? triple.productions.repository ?? null;
+  const { listProjectGitSources, readGitFile } = await import("@/domains/integrations/resource-service");
+  const sources = repository ? await listProjectGitSources(pilotId, projectId) : [];
+  const source = sources.find((item) => item.fullName === repository);
+  if (!source) {
+    return {
+      ...base,
+      tripleRestitution: {
+        ...triple,
+        handoffMarkdown: null,
+        manifestText: null,
+        handoff: { ...triple.handoff, currentAccess: "inaccessible" },
+        productions: { ...triple.productions, currentAccess: "inaccessible" },
+        productionRefs: (triple.productionRefs ?? []).map((item) => ({
+          ...item,
+          currentAccess: "inaccessible" as const,
+          content: null,
+        })),
+      },
+    };
+  }
+  const productionRefs = [];
+  for (const item of (triple.productionRefs ?? []).slice(0, 12)) {
+    if (!includeContent || !item.commitSha || !item.path || item.availability !== "accessible") {
+      productionRefs.push({ ...item, currentAccess: "authorized" as const, content: null });
+      continue;
+    }
+    try {
+      const file = await readGitFile({
+        pilotId,
+        projectId,
+        repositoryId: source.repositoryId,
+        path: item.path,
+        ref: item.commitSha,
+      });
+      productionRefs.push({ ...item, currentAccess: "authorized" as const, content: file.content });
+    } catch {
+      productionRefs.push({
+        ...item,
+        currentAccess: "inaccessible" as const,
+        content: null,
+        reason: "ACCESS_NOT_CURRENT",
+      });
+    }
+  }
+  return {
+    ...base,
+    tripleRestitution: {
+      ...triple,
+      handoff: { ...triple.handoff, currentAccess: "authorized" },
+      productions: { ...triple.productions, currentAccess: "authorized" },
+      productionRefs,
+    },
+  };
+}
+
 export async function getCursorAttempt(input: {
   pilotId: string;
   projectId: string;
@@ -2026,6 +2142,12 @@ export async function getCursorAttempt(input: {
       .limit(1)
   )[0];
   if (!row) throw new StudioError("NOT_FOUND", "Tentative introuvable");
+  const live = await presentLiveForConsultation(
+    input.pilotId,
+    input.projectId,
+    parseLive(row.resultJson),
+    true,
+  );
   return {
     attemptId: row.id,
     kind: row.kind,
@@ -2034,7 +2156,7 @@ export async function getCursorAttempt(input: {
     decisionId: row.decisionId,
     correlationKey: row.correlationKey,
     plan: JSON.parse(row.planJson) as CursorExecutionPlan,
-    live: parseLive(row.resultJson),
+    live,
     createdAt: row.createdAt.toISOString(),
     updatedAt: row.updatedAt.toISOString(),
   };
@@ -2055,15 +2177,15 @@ export async function listCursorAttempts(input: {
         eq(effectAttempts.kind, "CURSOR_EXECUTION"),
       ),
     );
-  return rows.map((row) => ({
+  return Promise.all(rows.map(async (row) => ({
     attemptId: row.id,
     status: row.status,
     fingerprint: row.fingerprint,
     correlationKey: row.correlationKey,
     decisionId: row.decisionId,
     plan: JSON.parse(row.planJson) as CursorExecutionPlan,
-    live: parseLive(row.resultJson),
+    live: await presentLiveForConsultation(input.pilotId, input.projectId, parseLive(row.resultJson), false),
     createdAt: row.createdAt.toISOString(),
     updatedAt: row.updatedAt.toISOString(),
-  }));
+  })));
 }
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts
index 6f25e6d5..e3839096 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-git-option-a.ts
@@ -71,6 +71,8 @@ export type CursorGitPreflightResult =
       observedBaseSha: string | null;
       observedLocalHead: string | null;
       observedBranch: string | null;
+      /** Repository mandate is not a push authorization. */
+      mutationAuthorized: false;
       limits: string[];
     }
   | {
@@ -285,6 +287,12 @@ export function preflightCursorGitOptionA(input: {
   if (m.allowMerge || m.allowPullRequest) {
     limits.push("PR_OR_MERGE_REQUIRES_DISTINCT_MANDATE_FLAG");
   }
+  const unverified = [
+    "REPOSITORY_MANDATE_IS_NOT_PUSH_AUTHORIZATION",
+    "BRANCH_PROTECTION_NOT_OBSERVED",
+    "CURSOR_WRITE_RIGHTS_NOT_OBSERVED",
+    "WORKSPACE_CONFINEMENT_NOT_PROVEN",
+  ];
   if (!m.baseRef || !m.workBranch) {
     return {
       ok: true,
@@ -294,7 +302,8 @@ export function preflightCursorGitOptionA(input: {
       observedBaseSha: null,
       observedLocalHead: null,
       observedBranch: null,
-      limits: [...limits, "NO_IMPOSED_BRANCH"],
+      mutationAuthorized: false,
+      limits: [...limits, "NO_IMPOSED_BRANCH", ...unverified],
     };
   }

@@ -408,7 +417,14 @@ export function preflightCursorGitOptionA(input: {
     observedBaseSha: obs.observedRemoteBaseSha,
     observedLocalHead: obs.localHeadSha,
     observedBranch: obs.currentBranch,
-    limits,
+    mutationAuthorized: false,
+    limits: [
+      ...limits,
+      "REPOSITORY_MANDATE_IS_NOT_PUSH_AUTHORIZATION",
+      "BRANCH_PROTECTION_NOT_OBSERVED",
+      "CURSOR_WRITE_RIGHTS_NOT_OBSERVED",
+      "WORKSPACE_CONFINEMENT_NOT_PROVEN",
+    ],
   };
 }

diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index 4d666bdb..afdc867c 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -13,6 +13,9 @@
  * - missing report ≠ no work done
  */

+import { createHash } from "crypto";
+import { scriptedPutTree } from "@/domains/integrations/scripted-github-provider";
+import { RESTITUTION_HANDOFF_HEADINGS } from "./restitution-format";
 import type { CursorLiveProjection } from "./types";

 export type CursorAdapterMode = "SCRIPTED" | "LIVE";
@@ -21,8 +24,20 @@ export type CursorDispatchInput = {
   attemptId: string;
   /** Exact authorized instruction bytes. Kept for correlation. The sent payload is transmissionText. */
   instructionText: string;
-  /** Exact contract bytes handed to the provider boundary. */
+  /** Exact contract bytes handed to the provider boundary. Instruction text is not a substitute. */
   transmissionText?: string;
+  transmissionFingerprint?: string;
+  /** Persisted STOP already requested when the run identity appears. */
+  stopAlreadyRequested?: boolean;
+  scriptedRestitution?: {
+    pilotId: string;
+    projectId: string;
+    repositoryFullName: string | null;
+    contractId: string;
+    contractVersion: number;
+    contractFingerprint: string;
+    interventionId: string | null;
+  } | null;
   instructionFingerprint: string;
   workspaceCwd: string;
   /** SDK idempotency — must equal attemptId to prevent blind retry. */
@@ -372,31 +387,87 @@ export function __setScriptedResultFactoryForTests(next: ScriptedResultFactory |
   scriptedResultFactory = next;
 }

-function buildScriptedReport(
-  attemptId: string,
-  instructionFingerprint: string,
-  contractFingerprint?: string,
-): string {
-  return [
-    `# Rapport de réalisation (SCRIPTED)`,
-    ``,
-    `attemptId: ${attemptId}`,
-    `instructionFingerprint: ${instructionFingerprint}`,
-    `contractFingerprint: ${contractFingerprint ?? instructionFingerprint}`,
-    ``,
-    `## Inventaire`,
-    `filesCreated: scripted-proof/${attemptId}.txt`,
-    `filesModified: (aucune)`,
-    `- inventaire: aucune modification réelle (mode scripted)`,
-    ``,
-    `## Tests`,
-    `testsDeclared: (aucune)`,
-    `- Non exécutés (SCRIPTED) — aucune capture`,
-    ``,
-    `## Réserves`,
-    `- Preuve LIVE SDK non produite`,
-    `- RAPPORT_SCRIPTED — acquisition adapter, pas RUNTIME LIVE`,
+function buildScriptedReport(input: CursorDispatchInput, runId: string): string {
+  const context = input.scriptedRestitution;
+  if (!context?.repositoryFullName) {
+    return JSON.stringify({
+      format: "sfia.cursor.sdk-report",
+      version: "v1",
+      attemptId: input.attemptId,
+      summary: "Retour SCRIPTED sans dépôt de restitution.",
+      limits: ["SCRIPTED_REPOSITORY_ABSENT", "NOT_A_LIVE_SDK_RESULT"],
+    });
+  }
+  const branch = "scripted/restitution";
+  const workSha = scriptedPutTree(context.pilotId, context.repositoryFullName, branch, {
+    "docs/note.md": "note scripted de qualification",
+  });
+  const identity = [
+    `projectId: ${context.projectId}`,
+    `interventionId: ${context.interventionId ?? ""}`,
+    `contractId: ${context.contractId}`,
+    `contractVersion: ${context.contractVersion}`,
+    `contractFingerprint: ${context.contractFingerprint}`,
+    `attemptId: ${input.attemptId}`,
+    `sdkRunId: ${runId}`,
+    `repository: ${context.repositoryFullName}`,
   ].join("\n");
+  const handoff = RESTITUTION_HANDOFF_HEADINGS.map((heading) =>
+    heading === "Identification"
+      ? `## Identification\n\n${identity}`
+      : `## ${heading}\n\nFait scripted.`,
+  ).join("\n");
+  const handoffSha = scriptedPutTree(context.pilotId, context.repositoryFullName, branch, {
+    "docs/handoff.md": handoff,
+    "docs/manifest.json": JSON.stringify({
+      format: "sfia.cursor.collection-manifest",
+      version: "v1",
+      entries: [
+        {
+          kind: "production",
+          role: "note",
+          attemptId: input.attemptId,
+          repository: context.repositoryFullName,
+          branch,
+          commit: workSha,
+          path: "docs/note.md",
+          nativeRef: null,
+          availability: "declared",
+          contentFingerprint: null,
+          absenceReason: null,
+        },
+      ],
+    }),
+  });
+  return JSON.stringify({
+    format: "sfia.cursor.sdk-report",
+    version: "v1",
+    projectId: context.projectId,
+    interventionId: context.interventionId,
+    contractId: context.contractId,
+    contractVersion: context.contractVersion,
+    contractFingerprint: context.contractFingerprint,
+    attemptId: input.attemptId,
+    summary: "Restitution SCRIPTED du parcours gouverné.",
+    done: ["docs/note.md"],
+    notDone: [],
+    declaredVerdict: "terminé",
+    expectedResult: "note",
+    testsRun: [],
+    testsFailed: [],
+    testsNotRun: ["LIVE"],
+    blockers: [],
+    reserves: ["SCRIPTED"],
+    limits: ["NOT_A_LIVE_SDK_RESULT", "SCRIPTED_PUBLICATION"],
+    repository: context.repositoryFullName,
+    branchUsed: branch,
+    workSha,
+    handoffCommitSha: handoffSha,
+    handoffPath: "docs/handoff.md",
+    manifestPath: "docs/manifest.json",
+    absences: [],
+    sdkRunId: runId,
+  });
 }

 /** C1 guard. True when a provider call would be LIVE or the modes disagree. */
@@ -419,7 +490,16 @@ export async function dispatchCursorRun(
       "CURSOR_LIVE_DISPATCH_FORBIDDEN — effet LIVE non autorisé, aucun appel fournisseur",
     );
   }
-  const payload = input.transmissionText ?? input.instructionText;
+  const payload = input.transmissionText?.trim() ? input.transmissionText : "";
+  if (!payload) {
+    throw new Error("INTEGRAL_TRANSMISSION_REQUIRED — l'instruction seule n'est pas le contrat");
+  }
+  if (input.transmissionFingerprint) {
+    const actual = createHash("sha256").update(payload, "utf8").digest("hex");
+    if (actual !== input.transmissionFingerprint) {
+      throw new Error("TRANSMISSION_FINGERPRINT_DIVERGED");
+    }
+  }
   if (mode === "SCRIPTED") {
     scriptedTransmissions.set(input.attemptId, payload);
     const existing = scriptedRuns.get(input.idempotencyKey);
@@ -446,12 +526,15 @@ export async function dispatchCursorRun(
           runId,
           agentId,
         })
-      : buildScriptedReport(input.attemptId, input.instructionFingerprint);
+      : buildScriptedReport(input, runId);
     const terminalOverride = (process.env.SFIA_CURSOR_SCRIPTED_TERMINAL || "").trim();
     const scriptedTerminal =
-      terminalOverride === "error" || terminalOverride === "cancelled" ? terminalOverride : "finished";
-    const phased =
-      isScriptedPhasedMode() || input.waitForTerminal === false;
+      input.stopAlreadyRequested
+        ? "cancelled"
+        : terminalOverride === "error" || terminalOverride === "cancelled"
+          ? terminalOverride
+          : "finished";
+    const phased = !input.stopAlreadyRequested && (isScriptedPhasedMode() || input.waitForTerminal === false);
     scriptedRuns.set(input.idempotencyKey, {
       agentId,
       runId,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/handoff-integrity.ts b/projects/sfia-studio-next/web/src/domains/execution/handoff-integrity.ts
index a75c2d44..e8f5c3bf 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/handoff-integrity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/handoff-integrity.ts
@@ -67,6 +67,48 @@ export function classifyManifestHonesty(manifest: HandoffManifest): {
   };
 }

+/**
+ * Detection is a bounded pattern, not an exhaustive secret scan.
+ * A match removes the consultable text and keeps the fingerprint.
+ * A text over the limit is refused whole. It is not truncated.
+ */
+export const SENSITIVE_CONTENT_PATTERN =
+  /BEGIN PRIVATE KEY|\bsk-[A-Za-z0-9]{20,}\b|(?:api[_-]?key|secret|password)\s*[:=]\s*\S+/i;
+
+export const SENSITIVE_DETECTION_LIMIT = "REGEX_IS_NOT_EXHAUSTIVE_SECRET_DETECTION";
+
+export function restrictIncomingContent(
+  text: string,
+  maxBytes: number,
+): {
+  text: string | null;
+  fingerprint: string;
+  restricted: boolean;
+  tooLarge: boolean;
+  reason: string | null;
+} {
+  const fingerprint = createHash("sha256").update(text, "utf8").digest("hex");
+  if (SENSITIVE_CONTENT_PATTERN.test(text)) {
+    return {
+      text: null,
+      fingerprint,
+      restricted: true,
+      tooLarge: false,
+      reason: "SECRET_RESTRICTED",
+    };
+  }
+  if (Buffer.byteLength(text, "utf8") > maxBytes) {
+    return {
+      text: null,
+      fingerprint,
+      restricted: false,
+      tooLarge: true,
+      reason: "CONTENT_TOO_LARGE",
+    };
+  }
+  return { text, fingerprint, restricted: false, tooLarge: false, reason: null };
+}
+
 export function handoffIntegrityHash(input: {
   attemptId: string;
   contractFingerprint: string;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
index 45af7e9a..d7d869de 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
@@ -65,6 +65,7 @@ export const continuityTestHooks: {
   beforeAuthorityLock: null | (() => Promise<void>);
   afterClaimBeforeRecheck: null | (() => Promise<void>);
   beforeProviderCall: null | (() => Promise<void>);
+  afterProviderEngagement: null | (() => Promise<void>);
   beforeStopOutcomeWrite: null | (() => Promise<void>);
 } = {
   beforeReadyLock: null,
@@ -74,6 +75,7 @@ export const continuityTestHooks: {
   beforeAuthorityLock: null,
   afterClaimBeforeRecheck: null,
   beforeProviderCall: null,
+  afterProviderEngagement: null,
   beforeStopOutcomeWrite: null,
 };

diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
index 7a276bbc..114d2b36 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
@@ -80,12 +80,29 @@ export const RESTITUTION_HANDOFF_HEADINGS = [
 ] as const;

 export function restitutionFormatMarkdown(): string {
+  const nullable = [
+    "repository",
+    "branchUsed",
+    "workSha",
+    "handoffCommitSha",
+    "handoffPath",
+    "manifestPath",
+  ];
   return [
     "Format technique v1 demandé à Cursor. Le SDK ne garantit pas une sortie JSON native. Conserver le retour original.",
-    `Rapport SDK : ${JSON.stringify(RESTITUTION_SDK_REPORT_SHAPE)}`,
-    `Manifeste : ${JSON.stringify(RESTITUTION_MANIFEST_SHAPE)}`,
-    `Review Handoff : ${RESTITUTION_HANDOFF_HEADINGS.join(" ; ")}.`,
+    "Un champ obligatoire absent n'est pas une valeur nulle. Une valeur nulle n'est acceptée que pour les références Git explicitement vides.",
+    `Rapport SDK JSON ${RESTITUTION_SDK_REPORT_SHAPE.format} ${RESTITUTION_SDK_REPORT_SHAPE.version}.`,
+    `Champs obligatoires : ${RESTITUTION_SDK_REPORT_SHAPE.required.join(", ")}.`,
+    `Champs optionnels : ${RESTITUTION_SDK_REPORT_SHAPE.optional.join(", ")}.`,
+    `Références Git présentes et nullables : ${nullable.join(", ")}.`,
+    "Listes : done, notDone, testsRun, testsFailed, testsNotRun, blockers, reserves, limits, absences. Cardinalité zéro ou plus.",
+    "Identités du rapport : projectId, interventionId, contractId, contractVersion, contractFingerprint, attemptId, sdkRunId, repository.",
+    `Manifeste JSON ${RESTITUTION_MANIFEST_SHAPE.format} ${RESTITUTION_MANIFEST_SHAPE.version}. Chaque entrée porte : ${RESTITUTION_MANIFEST_SHAPE.entry.join(", ")}.`,
+    "La disponibilité déclarée d'une entrée n'est pas une observation Studio.",
+    `Review Handoff Markdown. Rubriques : ${RESTITUTION_HANDOFF_HEADINGS.join(" ; ")}.`,
+    "La rubrique Identification porte des lignes exactes projectId, interventionId, contractId, contractVersion, contractFingerprint, attemptId, sdkRunId et repository.",
     "workSha et handoffCommitSha restent distincts. Le manifeste ne cite pas le SHA du commit qui le contient.",
+    `Limites : rapport ${SDK_REPORT_MAX_BYTES} octets, manifeste ${MANIFEST_MAX_BYTES} octets, handoff ${HANDOFF_MAX_BYTES} octets. Un dépassement refuse le texte, il ne le tronque pas.`,
   ].join("\n");
 }

@@ -159,9 +176,10 @@ function asRecord(value: unknown): Record<string, unknown> | null {
   return value as Record<string, unknown>;
 }

-function stringOrNull(value: unknown): string | null | undefined {
-  if (value == null) return null;
-  return typeof value === "string" ? value : undefined;
+function presentNullable(record: Record<string, unknown>, key: string): string | null | undefined {
+  if (!Object.prototype.hasOwnProperty.call(record, key)) return undefined;
+  if (record[key] === null) return null;
+  return typeof record[key] === "string" ? record[key] : undefined;
 }

 function stringList(value: unknown): string[] | undefined {
@@ -228,13 +246,13 @@ export function validateSdkReportText(text: string): FormatValidation<SdkReportV
     "handoffPath",
     "manifestPath",
   ] as const) {
-    if (stringOrNull(record[key]) === undefined) errors.push(`INVALID_${key}`);
+    if (presentNullable(record, key) === undefined) errors.push(`INVALID_${key}`);
   }
   for (const key of ["sdkRunId", "baseRef", "baseSha"] as const) {
-    if (record[key] !== undefined && stringOrNull(record[key]) === undefined) errors.push(`INVALID_${key}`);
+    if (record[key] !== undefined && presentNullable(record, key) === undefined) errors.push(`INVALID_${key}`);
   }
   for (const key of ["workSha", "handoffCommitSha", "baseSha"] as const) {
-    const value = stringOrNull(record[key]);
+    const value = presentNullable(record, key);
     if (value && !SHA40.test(value)) errors.push(`INVALID_${key}`);
   }
   if (errors.length > 0) return { ok: false, kind: "incomplete", errors };
@@ -281,12 +299,12 @@ export function validateManifestText(text: string): FormatValidation<ManifestV1>
     }
     const nullable = ["repository", "branch", "commit", "path", "nativeRef", "contentFingerprint", "absenceReason"] as const;
     for (const key of nullable) {
-      if (stringOrNull(entry[key]) === undefined) errors.push(`INVALID_${key}_${index}`);
+      if (presentNullable(entry, key) === undefined) errors.push(`INVALID_${key}_${index}`);
     }
-    const commit = stringOrNull(entry.commit);
-    const path = stringOrNull(entry.path);
-    const nativeRef = stringOrNull(entry.nativeRef);
-    if (!(commit && path) && !nativeRef && !stringOrNull(entry.absenceReason)) {
+    const commit = presentNullable(entry, "commit");
+    const path = presentNullable(entry, "path");
+    const nativeRef = presentNullable(entry, "nativeRef");
+    if (!(commit && path) && !nativeRef && !presentNullable(entry, "absenceReason")) {
       errors.push(`UNADDRESSABLE_entry_${index}`);
     }
     if (commit && !SHA40.test(commit)) errors.push(`INVALID_commit_${index}`);
@@ -294,14 +312,14 @@ export function validateManifestText(text: string): FormatValidation<ManifestV1>
       kind,
       role,
       attemptId,
-      repository: stringOrNull(entry.repository) ?? null,
-      branch: stringOrNull(entry.branch) ?? null,
+      repository: presentNullable(entry, "repository") ?? null,
+      branch: presentNullable(entry, "branch") ?? null,
       commit: commit ?? null,
       path: path ?? null,
       nativeRef: nativeRef ?? null,
       availability,
-      contentFingerprint: stringOrNull(entry.contentFingerprint) ?? null,
-      absenceReason: stringOrNull(entry.absenceReason) ?? null,
+      contentFingerprint: presentNullable(entry, "contentFingerprint") ?? null,
+      absenceReason: presentNullable(entry, "absenceReason") ?? null,
     });
   });
   if (errors.length > 0) return { ok: false, kind: "incomplete", errors };
@@ -352,3 +370,31 @@ export const INVALID_SDK_REPORT_EXAMPLES = {
   wrongFormat: JSON.stringify({ ...VALID_SDK_REPORT_EXAMPLE, format: "other" }),
   missingAttempt: JSON.stringify({ ...VALID_SDK_REPORT_EXAMPLE, attemptId: "" }),
 };
+
+const HANDOFF_IDENTITY_KEYS = [
+  "projectId",
+  "interventionId",
+  "contractId",
+  "contractVersion",
+  "contractFingerprint",
+  "attemptId",
+  "sdkRunId",
+  "repository",
+] as const;
+
+export type HandoffIdentity = Partial<Record<(typeof HANDOFF_IDENTITY_KEYS)[number], string>>;
+
+/** Exact `key: value` lines inside Identification. No prose search. */
+export function parseHandoffIdentity(markdown: string): HandoffIdentity | null {
+  const section = markdown.split(/^## /m).find((part) => part.startsWith("Identification"));
+  if (!section) return null;
+  const found: HandoffIdentity = {};
+  for (const line of section.split("\n")) {
+    const match = /^(projectId|interventionId|contractId|contractVersion|contractFingerprint|attemptId|sdkRunId|repository): (\S.*)$/.exec(
+      line.trim(),
+    );
+    if (!match) continue;
+    found[match[1] as keyof HandoffIdentity] = match[2].trim();
+  }
+  return Object.keys(found).length > 0 ? found : null;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
index 7c87864a..82bd0795 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
@@ -19,10 +19,13 @@ import {
 } from "@/domains/integrations/resource-service";
 import { mergeAttemptProjection } from "./attempt-observation";
 import { claimRestitutionPipelineAtomic } from "./cursor-autonomous-restitution";
-import { handoffIntegrityHash } from "./handoff-integrity";
+import { handoffIntegrityHash, restrictIncomingContent } from "./handoff-integrity";
 import {
   HANDOFF_MAX_BYTES,
+  MANIFEST_MAX_BYTES,
+  SDK_REPORT_MAX_BYTES,
   handoffHeadingGaps,
+  parseHandoffIdentity,
   validateManifestText,
   validateSdkReportText,
   type ManifestV1,
@@ -37,8 +40,40 @@ import type {
   TripleRestitution,
 } from "./types";

-const SECRET_RE =
-  /BEGIN PRIVATE KEY|\bsk-[A-Za-z0-9]{20,}\b|(?:api[_-]?key|secret|password)\s*[:=]\s*\S+/i;
+function handoffIdentityMismatch(
+  identity: ReturnType<typeof parseHandoffIdentity>,
+  expected: {
+    attemptId: string;
+    projectId: string;
+    contractId: string;
+    contractVersion: number;
+    contractFingerprint: string;
+    interventionId: string | null;
+    runId: string | null;
+    repository: string | null;
+  },
+): string | null {
+  if (!identity) return null;
+  if (identity.attemptId && identity.attemptId !== expected.attemptId) return "HANDOFF_ATTEMPT_MISMATCH";
+  if (identity.projectId && identity.projectId !== expected.projectId) return "HANDOFF_PROJECT_MISMATCH";
+  if (identity.contractId && identity.contractId !== expected.contractId) return "HANDOFF_CONTRACT_MISMATCH";
+  if (identity.contractVersion && identity.contractVersion !== String(expected.contractVersion)) {
+    return "HANDOFF_VERSION_MISMATCH";
+  }
+  if (identity.contractFingerprint && identity.contractFingerprint !== expected.contractFingerprint) {
+    return "HANDOFF_FINGERPRINT_MISMATCH";
+  }
+  if (expected.interventionId && identity.interventionId && identity.interventionId !== expected.interventionId) {
+    return "HANDOFF_INTERVENTION_MISMATCH";
+  }
+  if (expected.runId && identity.sdkRunId && identity.sdkRunId !== expected.runId) return "HANDOFF_SDK_MISMATCH";
+  if (expected.repository && identity.repository && identity.repository !== expected.repository) {
+    return "HANDOFF_REPOSITORY_MISMATCH";
+  }
+  const required = ["projectId", "contractId", "contractVersion", "contractFingerprint", "attemptId", "repository"] as const;
+  if (required.some((key) => identity[key] && identity[key] !== undefined)) return null;
+  return null;
+}

 export const tripleRestitutionTestHooks: { beforeGitRead: (() => Promise<void> | void) | null } = {
   beforeGitRead: null,
@@ -66,9 +101,9 @@ export function sdkOriginalFromAdapterText(input: {
 }): SdkOriginalReport | null {
   if (!input.text || !input.text.trim()) return null;
   const receivedAt = input.receivedAt ?? new Date().toISOString();
-  const contentFingerprint = fingerprint(input.text);
+  const restricted = restrictIncomingContent(input.text, SDK_REPORT_MAX_BYTES);
   const base = {
-    contentFingerprint,
+    contentFingerprint: restricted.fingerprint,
     receivedAt,
     provenance: "SDK" as const,
     mode: input.mode,
@@ -77,19 +112,19 @@ export function sdkOriginalFromAdapterText(input: {
     runId: input.runId ?? null,
     formatExpected: "sfia.cursor.sdk-report/v1" as const,
   };
-  if (SECRET_RE.test(input.text)) {
+  if (restricted.restricted || restricted.tooLarge || !restricted.text) {
     return {
       ...base,
       originalText: null,
-      secretRestricted: true,
-      parseStatus: "rejected",
-      parseErrors: ["SECRET_RESTRICTED"],
+      secretRestricted: restricted.restricted,
+      parseStatus: restricted.tooLarge ? "too_large" : "rejected",
+      parseErrors: [restricted.reason ?? "REJECTED"],
     };
   }
-  const parsed = validateSdkReportText(input.text);
+  const parsed = validateSdkReportText(restricted.text);
   return {
     ...base,
-    originalText: input.text,
+    originalText: restricted.text,
     parseStatus: parsed.ok
       ? "valid"
       : parsed.kind === "too_large"
@@ -349,39 +384,65 @@ export async function collectTripleRestitution(input: {
             reason: missing ? "PUBLICATION_DECLARED_NOT_OBSERVED" : read.error,
             observedAt: new Date().toISOString(),
           });
-        } else if (SECRET_RE.test(read.content)) {
-          handoff = state("rejected", "GIT", {
-            mode: "SCRIPTED",
+        } else {
+          const guarded = restrictIncomingContent(read.content, HANDOFF_MAX_BYTES);
+          if (guarded.restricted || guarded.tooLarge || !guarded.text) {
+            handoff = state("rejected", "GIT", {
+              mode: "SCRIPTED",
+              repository,
+              commitSha: parsed.handoffCommitSha,
+              path: parsed.handoffPath,
+              contentFingerprint: guarded.fingerprint,
+              reason: guarded.reason,
+            });
+          } else {
+          const identity = parseHandoffIdentity(guarded.text);
+          const identityMismatch = handoffIdentityMismatch(identity, {
+            attemptId: row.id,
+            projectId: row.projectId,
+            contractId: plan.contractId,
+            contractVersion: plan.contractVersion,
+            contractFingerprint: plan.contractFingerprint,
+            interventionId: contract?.interventionId ?? null,
+            runId: fresh.runId ?? null,
             repository,
-            commitSha: parsed.handoffCommitSha,
-            path: parsed.handoffPath,
-            contentFingerprint: fingerprint(read.content),
-            reason: "SECRET_RESTRICTED",
           });
-        } else {
-          const gaps = handoffHeadingGaps(read.content);
-          const tooLarge = new TextEncoder().encode(read.content).length > HANDOFF_MAX_BYTES;
-          handoffMarkdown = read.content;
-          handoff = state(tooLarge || gaps.length > 0 ? "format_incomplete" : "accessible", "GIT", {
+          if (identityMismatch) {
+            handoff = state("incoherent", "GIT", {
+              mode: "SCRIPTED",
+              repository,
+              commitSha: parsed.handoffCommitSha,
+              path: parsed.handoffPath,
+              contentFingerprint: guarded.fingerprint,
+              reason: identityMismatch,
+              observedAt: new Date().toISOString(),
+            });
+          } else {
+          const gaps = handoffHeadingGaps(guarded.text);
+          handoffMarkdown = guarded.text;
+          handoff = state(!identity || gaps.length > 0 ? "format_incomplete" : "accessible", "GIT", {
             mode: "SCRIPTED",
             repository,
             commitSha: parsed.handoffCommitSha,
             blobSha: read.blobSha,
             path: parsed.handoffPath,
-            contentFingerprint: fingerprint(read.content),
+            contentFingerprint: guarded.fingerprint,
             observedAt: new Date().toISOString(),
-            reason: tooLarge ? "HANDOFF_TOO_LARGE" : gaps.length ? `MISSING_${gaps[0]}` : null,
+            reason: !identity ? "HANDOFF_IDENTITY_ABSENT" : gaps.length ? `MISSING_${gaps[0]}` : null,
           });
           handoffInsert = {
-            markdown: read.content,
+            markdown: guarded.text,
             manifest: null,
-            status: gaps.length > 0 ? "INCOMPLETE" : "RECEIVED",
+            status: !identity || gaps.length > 0 ? "INCOMPLETE" : "RECEIVED",
           };
+          }
+          }
         }
       }

       const manifestPathReason = unsafePath(parsed.manifestPath);
-      if (prior?.manifestText) {
+      if (prior?.manifestText && !(prior.productionRefs ?? []).some((item) =>
+        item.availability === "inaccessible" || item.availability === "not_observed" || item.availability === "not_received")) {
         manifestText = prior.manifestText;
         manifestAvailability = prior.manifestAvailability ?? "received";
         manifestReason = prior.manifestReason ?? null;
@@ -409,8 +470,13 @@ export async function collectTripleRestitution(input: {
             : "inaccessible";
           manifestReason = manifestRead.error;
         } else {
-          manifestText = manifestRead.content;
-          const manifest = validateManifestText(manifestRead.content);
+          const guardedManifest = restrictIncomingContent(manifestRead.content, MANIFEST_MAX_BYTES);
+          if (guardedManifest.restricted || guardedManifest.tooLarge || !guardedManifest.text) {
+            manifestAvailability = "rejected";
+            manifestReason = guardedManifest.reason;
+          } else {
+          manifestText = prior?.manifestText ?? guardedManifest.text;
+          const manifest = validateManifestText(prior?.manifestText ?? guardedManifest.text);
           if (!manifest.ok) {
             manifestAvailability = "format_incomplete";
             manifestReason = manifest.errors[0] ?? "MANIFEST_INCOMPLETE";
@@ -432,6 +498,15 @@ export async function collectTripleRestitution(input: {
                 });
                 continue;
               }
+              if (entry.repository && entry.repository !== repository) {
+                productionRefs.push({
+                  path: entry.path ?? entry.nativeRef ?? "",
+                  commitSha: entry.commit,
+                  availability: "rejected",
+                  reason: "OTHER_REPOSITORY",
+                });
+                continue;
+              }
               if (entry.nativeRef && !entry.commit) {
                 productionRefs.push({
                   path: entry.nativeRef,
@@ -458,14 +533,18 @@ export async function collectTripleRestitution(input: {
                 commitSha: entry.commit,
                 path: entry.path,
               });
+              const pieceFingerprint = piece.content ? fingerprint(piece.content) : null;
+              const fingerprintMismatch =
+                Boolean(entry.contentFingerprint) && pieceFingerprint !== entry.contentFingerprint;
               productionRefs.push({
                 path: entry.path,
                 commitSha: entry.commit,
-                availability: piece.error ? "inaccessible" : "accessible",
-                reason: piece.error,
+                availability: piece.error ? "inaccessible" : fingerprintMismatch ? "incoherent" : "accessible",
+                reason: piece.error ?? (fingerprintMismatch ? "PIECE_FINGERPRINT_MISMATCH" : null),
               });
             }
           }
+          }
         }
       }

@@ -633,6 +712,7 @@ export async function persistCollectionMerge(input: {
       )[0];
       if (!existing) {
         const now = new Date();
+        const manifestJson = JSON.stringify(input.handoffInsert.manifest ?? { entries: [] });
         await tx.insert(realizationHandoffs).values({
           id: newId("rhf"),
           attemptId: input.attemptId,
@@ -643,12 +723,12 @@ export async function persistCollectionMerge(input: {
           contractFingerprint: input.handoffInsert.contractFingerprint,
           status: input.handoffInsert.status,
           reportMarkdown: input.handoffInsert.markdown,
-          manifestJson: JSON.stringify(input.handoffInsert.manifest ?? { entries: [] }),
+          manifestJson,
           integrityHash: handoffIntegrityHash({
             attemptId: input.attemptId,
             contractFingerprint: input.handoffInsert.contractFingerprint,
             reportMarkdown: input.handoffInsert.markdown,
-            manifest: {},
+            manifest: JSON.parse(manifestJson) as import("./handoff-integrity").HandoffManifest,
           }),
           sourceKind: "SCRIPTED",
           limitsJson: JSON.stringify(["C4_GIT_HANDOFF", "NOT_A_D8_QUALIFICATION"]),
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index d057526f..02b112c7 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -210,6 +210,10 @@ export type RestitutionObjectState = {
   observedAt?: string | null;
   mode?: "SCRIPTED" | "LIVE" | null;
   bounded?: boolean;
+  /** First availability recorded. A later access check does not erase it. */
+  historicalAvailability?: RestitutionAvailability | null;
+  /** Computed at consultation. Absent on the persisted object. */
+  currentAccess?: "authorized" | "inaccessible" | null;
 };

 export type TripleRestitution = {
@@ -227,6 +231,9 @@ export type TripleRestitution = {
     commitSha: string | null;
     availability: RestitutionAvailability;
     reason?: string | null;
+    historicalAvailability?: RestitutionAvailability | null;
+    currentAccess?: "authorized" | "inaccessible" | null;
+    content?: string | null;
   }>;
 };

diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
index 51b5d615..03a0b6ed 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts
@@ -13,10 +13,12 @@ import { eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import { effectAttempts, realizationHandoffs, realizationQualifications } from "@/db/schema";
 import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
+import { continuityTestHooks } from "@/domains/execution/realization-continuity";
 import {
   authorizeCursorExecution,
   dispatchCursorExecution,
   prepareCursorExecution,
+  requestStopCursorExecution,
 } from "@/domains/execution/cursor-attempt-service";
 import {
   __resetScriptedCursorRunsForTests,
@@ -49,8 +51,31 @@ import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-fil
 import { newId } from "@/lib/ids";
 import type { CursorLiveProjection } from "@/domains/execution/types";

-function handoffMarkdown(): string {
-  return RESTITUTION_HANDOFF_HEADINGS.map((heading) => `## ${heading}\n\nFait scripted.`).join("\n");
+function handoffIdentity(
+  ready: { seeded: { projectId: string }; contract: { id: string; version: number; fingerprint: string; interventionId: string | null }; attemptId: string },
+  repository: string,
+): Record<string, string> {
+  const identity: Record<string, string> = {
+    projectId: ready.seeded.projectId,
+    contractId: ready.contract.id,
+    contractVersion: String(ready.contract.version),
+    contractFingerprint: ready.contract.fingerprint,
+    attemptId: ready.attemptId,
+    sdkRunId: `scripted-run-${ready.attemptId}`,
+    repository,
+  };
+  if (ready.contract.interventionId) identity.interventionId = ready.contract.interventionId;
+  return identity;
+}
+
+function handoffMarkdown(identity?: Record<string, string>): string {
+  return RESTITUTION_HANDOFF_HEADINGS.map((heading) => {
+    if (heading === "Identification" && identity) {
+      const lines = Object.entries(identity).map(([key, value]) => `${key}: ${value}`).join("\n");
+      return `## ${heading}\n\n${lines}`;
+    }
+    return `## ${heading}\n\nFait scripted.`;
+  }).join("\n");
 }

 async function attachedProject() {
@@ -142,7 +167,7 @@ async function dispatchedNominal(attached: Awaited<ReturnType<typeof attachedPro
     "docs/note.md": "note scripted",
   });
   const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
-    "docs/handoff.md": handoffMarkdown(),
+    "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
     "docs/manifest.json": JSON.stringify({
       format: "sfia.cursor.collection-manifest",
       version: "v1",
@@ -198,6 +223,50 @@ describe("C4 triple restitution", () => {
     tripleRestitutionTestHooks.beforeGitRead = null;
     delete process.env.SFIA_CURSOR_SCRIPTED_TERMINAL;
     delete process.env.SFIA_CURSOR_SCRIPTED_PHASED;
+    continuityTestHooks.beforeProviderCall = null;
+    continuityTestHooks.afterProviderEngagement = null;
+  });
+
+  it("applies a persisted STOP when the run identity appears", async () => {
+    const attached = await attachedProject();
+    const ready = await readyContract(attached);
+    continuityTestHooks.afterProviderEngagement = async () => {
+      await requestStopCursorExecution({
+        pilotId: ready.seeded.pilotId,
+        projectId: ready.seeded.projectId,
+        attemptId: ready.attemptId,
+      });
+    };
+    const dispatched = await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    expect(dispatched.status).toBe("COMPLETED");
+    expect(dispatched.live.terminalStatus).toBe("cancelled");
+    expect(dispatched.live.stopObservedAt).toBeTruthy();
+    const rows = await db.select().from(effectAttempts).where(eq(effectAttempts.projectId, ready.seeded.projectId));
+    expect(rows.filter((row) => row.kind === "CURSOR_EXECUTION")).toHaveLength(1);
+  });
+
+  it("collects the governed scripted report without a test factory", async () => {
+    const attached = await attachedProject();
+    const ready = await readyContract(attached);
+    const dispatched = await dispatchCursorExecution({
+      pilotId: ready.seeded.pilotId,
+      projectId: ready.seeded.projectId,
+      attemptId: ready.attemptId,
+    });
+    expect(dispatched.status).toBe("COMPLETED");
+    const live = JSON.parse(
+      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!
+        .resultJson,
+    ) as CursorLiveProjection;
+    expect(live.sdkOriginalReport?.parseStatus).toBe("valid");
+    expect(live.tripleRestitution?.sdk.availability).toBe("received");
+    expect(live.tripleRestitution?.handoff.availability).toBe("accessible");
+    expect(live.tripleRestitution?.productions.availability).toBe("publication_observed");
+    expect(live.tripleRestitution?.manifestAvailability).toBe("received");
   });

   it("collects the three objects after Oui without D8, Nora or a second send", async () => {
@@ -207,7 +276,7 @@ describe("C4 triple restitution", () => {
       "docs/note.md": "note scripted",
     });
     const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
-      "docs/handoff.md": handoffMarkdown(),
+      "docs/handoff.md": handoffMarkdown(handoffIdentity(ready, attached.repo.fullName)),
       "docs/manifest.json": JSON.stringify({
         format: "sfia.cursor.collection-manifest",
         version: "v1",
@@ -362,6 +431,7 @@ describe("C4 triple restitution", () => {
   it("does not read Git from a non-JSON or mismatched report", async () => {
     const attached = await attachedProject();
     const ready = await readyContract(attached);
+    __setScriptedResultFactoryForTests(() => "Rapport libre, sans JSON.");
     await dispatchCursorExecution({
       pilotId: ready.seeded.pilotId,
       projectId: ready.seeded.projectId,
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-attempt-observation.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-attempt-observation.test.ts
index 76bd72cb..bd5ca576 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-attempt-observation.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-attempt-observation.test.ts
@@ -7,6 +7,15 @@ import {
 import { stopCursorRun, __resetScriptedCursorRunsForTests } from "@/domains/execution/cursor-sdk-adapter";

 describe("attempt observation", () => {
+  it("drops every repetitive observation when the determinant facts already fill the bound", () => {
+    const determinant = Array.from({ length: 40 }, (_, index) => ({
+      key: `transmission:${index}`,
+      kind: "transmission",
+    }));
+    const kept = boundObservations([...determinant, { key: "activity:late", kind: "activity" }]);
+    expect(kept).toHaveLength(40);
+    expect(kept.some((item) => item.key === "activity:late")).toBe(false);
+  });
   it("keeps determinant facts when repetitive observations pass forty", () => {
     const repetitive = Array.from({ length: 45 }, (_, index) => ({
       key: `activity:${index}`,
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c12-ack-drop-fault.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c12-ack-drop-fault.test.ts
index deee0062..21585276 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c12-ack-drop-fault.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c12-ack-drop-fault.test.ts
@@ -19,6 +19,7 @@ describe("ML5 C12 T-04 DROP_ACK fault injection (SCRIPTED)", () => {
         {
           attemptId: "efx_c12_ack",
           instructionText: "touch x",
+          transmissionText: "contrat intégral de qualification",
           instructionFingerprint: "fp",
           workspaceCwd: "/tmp",
           idempotencyKey: "efx_c12_ack",
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-c9-d6-refuse-phased.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-c9-d6-refuse-phased.test.ts
index 0511df39..1cbd15c0 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-c9-d6-refuse-phased.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-c9-d6-refuse-phased.test.ts
@@ -27,6 +27,7 @@ describe("ML5 C9 SCRIPTED phased + D6 refuse helpers", () => {
       {
         attemptId: "efx_test_phased",
         instructionText: "noop",
+        transmissionText: "contrat intégral de qualification",
         instructionFingerprint: "fp",
         workspaceCwd: "/tmp",
         idempotencyKey: "efx_test_phased",
@@ -48,6 +49,7 @@ describe("ML5 C9 SCRIPTED phased + D6 refuse helpers", () => {
       {
         attemptId: "efx_test_immediate",
         instructionText: "noop",
+        transmissionText: "contrat intégral de qualification",
         instructionFingerprint: "fp",
         workspaceCwd: "/tmp",
         idempotencyKey: "efx_test_immediate",
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts
index 14a21f0b..4d544efe 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-cursor-attempt-invariants.test.ts
@@ -24,6 +24,7 @@ describe("ML5 E — Cursor SDK adapter invariants (SCRIPTED)", () => {
     const input = {
       attemptId: "efx_test_1",
       instructionText: "do thing",
+      transmissionText: "contrat intégral de qualification",
       instructionFingerprint: "fp1",
       workspaceCwd: "/tmp",
       idempotencyKey: "efx_test_1",
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
index e60644aa..c478f98e 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-integral-transmission.test.ts
@@ -138,6 +138,23 @@ describe("integral transmission", () => {
     );
     expect(accepted.mode).toBe("SCRIPTED");
     expect(readScriptedTransmission("efx_ok")).toBe("contrat intégral\nα");
+    await expect(
+      dispatchCursorRun(
+        { ...input, transmissionText: undefined, attemptId: "efx_missing", idempotencyKey: "efx_missing" },
+        "SCRIPTED",
+      ),
+    ).rejects.toThrow(/INTEGRAL_TRANSMISSION_REQUIRED/);
+    await expect(
+      dispatchCursorRun(
+        {
+          ...input,
+          attemptId: "efx_fp",
+          idempotencyKey: "efx_fp",
+          transmissionFingerprint: "0".repeat(64),
+        },
+        "SCRIPTED",
+      ),
+    ).rejects.toThrow(/TRANSMISSION_FINGERPRINT_DIVERGED/);
   });

   it("does not present an incomplete contract as executable", () => {
