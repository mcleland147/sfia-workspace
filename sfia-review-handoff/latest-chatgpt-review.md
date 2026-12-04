# SFIA Studio Next — Finalisation du socle cognitif natif — Review Pack Full

- Date : 2026-12-04T03:22:03Z
- Cycle : 8 — Delivery / implémentation
- Profil : Critical
- Typologie : EVOL
- Méthode : SFIA v2.6
- Review pack : full
- Review Handoff Git : required
- Mode : publish-in-cycle
- Verdict : STOP — MORRIS RESOURCE CALIBRATION REQUIRED

Avant de répondre à Morris, ChatGPT consulte les deux sources Git de ce cycle.

SOURCE 1 — REVIEW HANDOFF. Branche `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`.

SOURCE 2 — DEV REVIEW SNAPSHOT. Branche `sfia/next-dev-review`, commit `f504a8a10a736f5ff93910cc53019aeda61a5023`. URL : https://github.com/mcleland147/sfia-workspace/tree/f504a8a10a736f5ff93910cc53019aeda61a5023

Le code complet du candidat est cet arbre. Le SHA du snapshot n'est pas un SHA de branche produit.

## Résultat

La reconduction intellectuelle du premier chantier est conservée. Une protection cumulative est maintenant appliquée à chaque émission HTTP du parcours opérationnel, avec les seuils historiques : 1 000 000 pour la réévaluation, 2 000 000 pour le plafond, 120 segments, réserve de 12 000. `maxTurns` n'a pas été modifié. Il reste 2 pour le profil simple et 8 pour analyse et investigation.

Ces valeurs ont été prévues pour une conduite en plusieurs segments. Un Runner réel sous transport substitué, `maxTurns: 2`, s'arrête par l'erreur du SDK quand l'outil continue d'être demandé. Avec 8 tours, une investigation du type Equipéo ne tient plus dans un seul passage. Relever ce nombre serait une calibration nouvelle. Elle n'est pas activée.

La délégation n'est pas commencée. Le serveur DEV n'a pas été reconstruit ni redémarré. Le gate mono-agent n'est pas franchi.

## Git

| Élément | Valeur |
| --- | --- |
| Branche produit | `fix/next-cognitive-investigation-efficiency` |
| HEAD produit, avant et après | `72509f5a51315a04254708654a8a5f799d8459c3` |
| origin/main | `d0544f44d8d9676dbe04682948f6daf90ec3a6a7` |
| Code précédemment servi | `7391b90a`, arbre web `35d997da9a083c39a8d2fe50eff27a2abb09a1d8` |
| Commit produit | aucun |
| Index produit | vide |
| SDK | `@openai/agents` 0.21.0 |

État d'entrée : le diff local de la première construction, dix fichiers, non commité. Il a été conservé. Ce cycle y ajoute le garde d'émission, le rattachement des ressources du travail, deux tests nouveaux, et les notes documentaires.

Diff cumulé de `72509f5a` vers le snapshot : 15 fichiers, +513 / −197. Blobs du worktree produit et du snapshot comparés : aucun écart.

## DEV REVIEW SNAPSHOT

| Champ | Valeur |
| --- | --- |
| Branche | `sfia/next-dev-review` |
| Commit | `f504a8a10a736f5ff93910cc53019aeda61a5023` |
| Parent de revue | `6233aa32c00978e39e0b50696eccaf9bf18bc852`, puis ce commit |
| Base projet | `72509f5a51315a04254708654a8a5f799d8459c3` |
| Arbre | `c582885eb9cfa6f760edaf3a9113b5fea75eb97f` |
| Arbre web | `02a1dea5fb7ada00d5ac244e015b94a2ccd22d33` |
| Push | fast-forward, branche créée |
| Confidentialité | pas de `postgres://`, `ghp_`, `sk-proj-`, clé privée |
| Verdict | DEV REVIEW SNAPSHOT PUBLISHED — REMOTE VERIFIED |
| Runtime | SOURCE SNAPSHOT VERIFIED — DEV BUILD NOT QUALIFIED |

Le build servi reste `WbRA397NzCIeK0Hi_0fLt`, PID 6952, port 3100. RECETTE PID 96312, port 3200. `next build` n'a pas été lancé : le répertoire `.next` est celui du processus en service. Le reconstruire aurait remplacé l'artefact servi sans GO de bascule.

## Protection des ressources

`bindCognitiveResourceGuard` attache au store ALS les jetons déjà comptés sur le travail. Les invocations enfants partagent le même objet. Sans garde, le chemin opérationnel reste celui d'avant.

Avant une émission de génération, hors comptage `input_tokens` :

- usage inconnu non réconcilié : refus `COGNITIVE_USAGE_UNKNOWN` ;
- émission déjà en vol : refus `COGNITIVE_EMISSION_IN_FLIGHT` ;
- `segmentCalls >= 120` : refus `GLOBAL_SEGMENT_BUDGET_EXHAUSTED` ;
- cumul `>= 2 000 000` : refus `GLOBAL_TOKEN_BUDGET_EXHAUSTED` ;
- cumul `>= 1 000 000` : marque `reevalNoted`, l'émission reste possible sous le plafond ;
- reste inférieur ou égal à 12 000 après une consommation déjà connue : une seule émission, puis refus.

Un commit sans mesure ne compte pas zéro. Il bloque l'émission suivante. Le conducteur, après le segment, enregistre `REEVAL_THRESHOLD_1M` si le cumul franchit le seuil. Il n'ouvre pas une nouvelle investigation pour cela.

Ce n'est pas une seconde comptabilité. Les seuils viennent de `cognitiveEnvelopeLimits`.

## Calibration, non activée

| Profil | maxProviderCalls | maxTurns actuel |
| --- | --- | --- |
| simple | 2 | 2 |
| analyse | 8 | 8 |
| investigation | 8 | 8 |

Preuve SDK : `native-runner-maxturns.integration.test.ts`. Transport substitué, l'outil est redemandé, `maxTurns: 2`. Le Runner lève une erreur de maximum de tours et ne dépasse pas deux réponses. Les budgets produit ne sont pas changés.

Recommandation, à arbitrer : ne pas faire de `maxTurns` un découpage métier. Pour une investigation native en un seul Runner, 8 tours sont la taille d'un ancien segment, pas celle de l'investigation Equipéo. Options :

1. Conserver 2 / 8 / 8. Le nominal s'arrête tôt. Pas de sous-investigation cachée : l'arrêt est celui du SDK.
2. Autoriser une valeur d'investigation plus haute, par exemple assez de tours pour plusieurs consultations et une restitution, sans reprendre la boucle sur le travail restant. La valeur exacte n'est pas proposée comme décision.

Sans ce GO, la configuration opérationnelle reste inchangée.

## Terminaison

COMPLETE et SUFFICIENT ferment le travail malgré un travail restant résiduel. Un COMPLETE contredit par une suffisance insuffisante, une question déterminante ouverte ou un périmètre exhaustif incomplet reste ouvert, sans relance. La readiness D7 n'est pas déduite de la suffisance.

## Fichiers du cumul

Modifiés : conducteur, terminaison, tour Nora, adaptateur, frontière d'émission, quatre tests existants, trois documents.

Créés : `cognitive-resource-guard.test.ts`, `native-runner-maxturns.integration.test.ts`. Leur contenu complet est l'arbre du snapshot, blobs identiques au worktree.

Le diff utile de la première construction reste : `continueWork = false`, suppression de la boucle `SEGMENT_INVOCATION_LIMIT`, arrêt du conducteur hors restitution d'enveloppe, clôture si suffisant.

## Validations

Vertes :

- `cognitive-resource-guard.test.ts` : plafond 2M, réserve unique, plafond 120, usage inconnu.
- `native-runner-maxturns.integration.test.ts` : Runner réel, transport substitué.
- `ml5-provider-sdk-agents-tool-loop.integration.test.ts`
- `ml5-c16-cognitive-integration`, `ml5-c2-c4-restitution-conductor`, `cognitive-conduct-boundaries`, `ml5-cognitive-envelope-and-continuity`

`tsc --noEmit` au cycle précédent : 18 erreurs historiques, aucune dans ces fichiers. Non rejoué intégralement après le garde.

Non exécutés : `next build`, PostgreSQL, navigateur, LIVE. `reattaches the same counters` échoue dans ce shell avec `OPENAI_EXPECTED_FP_MISSING` parce que la lane DEV du processus n'a pas l'empreinte attendue. Ce n'est pas une assertion du garde. Le test ne reçoit pas l'empreinte lui-même.

## Fake / Real

DETERMINISTIC PROVEN : arrêt de reconduction, clôture suffisante, refus d'émission aux plafonds historiques, arrêt SDK à `maxTurns`.

Non prouvé : qualité cognitive, efficience, comportement du serveur servi, récupération navigateur du nouveau code.

Interdits : READY FOR REAL, BEHAVIOR PROVEN, EFFICIENCY VALIDATED, ADOPTED, gate mono-agent franchi.

## Décision demandée

STOP — MORRIS RESOURCE CALIBRATION REQUIRED

Choisir de conserver 2 / 8 / 8, ou d'autoriser une valeur d'investigation pour un seul Runner. Ensuite seulement : build DEV, réception du socle, LIVE, délégation, commit produit. Aucune de ces actions n'est faite ici.

## Git Review Index

- base : main `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
- HEAD produit : `72509f5a51315a04254708654a8a5f799d8459c3`, inchangé
- snapshot : `f504a8a10a736f5ff93910cc53019aeda61a5023`
- fichiers créés : les deux tests nommés
- commits produit : aucun
- review pack : full
- réserves : calibration non arbitrée, runtime non reconstruit, délégation non ouverte

## Couverture

- réinitialisé : oui
- niveau : full
- stub : absent
- fichiers créés : contenu complet sur le snapshot, blobs vérifiés
- sections modifiées : diff cumulé `72509f5a...f504a8a1`, 15 chemins
- synthesis only : no
- review pack verdict : complete

## Verdict

STOP — MORRIS RESOURCE CALIBRATION REQUIRED

Le snapshot de revue est publié et vérifié. Le socle n'est pas qualifié.
