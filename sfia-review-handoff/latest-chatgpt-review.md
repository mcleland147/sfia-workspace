# Review Pack — TRA-01 ensemble 3, diagnostic FinOps et allocation

Cycle 12. Observabilité / RUN readiness. Profil Standard. Typologie RUN. SEF v0.2. SFIA v2.6. FULL. Mono-cycle. Lecture seule.

Date du rapport : 15/12/2026, 08:15 Europe/Paris.
Extraction : 2026-12-15T07:09:41Z.

Verdict :

FINOPS DIAGNOSTIC PARTIAL — EVIDENCE GAPS IDENTIFIED.

Les totaux de consommation et la chaîne d'allocation sont établis. Le fichier ne contient pas les 1 765 observations ligne à ligne : chaque ligne est dans une seule cellule des partitions, ce qui permet de recalculer les sommes, pas de ré-auditer une observation isolée. Les segments et les missions ne sont pas des tables. Aucun GO de construction. B2 n'est pas résolu.

## Git et runtimes

Local `feat/next-observability-finops` : `51c45be5afd4dfda502d8ca39c0b08968e6748e9`.
Distant : `5cdf5c0d7857485fd8df24bb905c8f5d23be4760`, un commit documentaire au-dessus du worktree (`docs(next): consolidate TRA-01 reception and dictation restoration`, 6 fichiers, aucun code web). Non tiré. Arbre web servi inchangé : `29386db30a50f94b6b655f1a815a0ba1cc955ed1`.
Main : `e5fe0de5fde9f35de073f3f4116cbdc318b0f26d`.
Blobs méthode : routing `3315bbae`, template `f4fdb488`.

DEV : source servie `8c04f9b9cfab7d80ebb3f0902e96fa159750e6bb`, build `LAgowTj62v4Q-czFB5ZGl`, schéma 033, base `sfia_next_dev` port 5433, rôle `sfia_next_dev`. Le port 3100 ne répond pas. Le processus 55699 est absent. Base disponible. Aucun redémarrage.

RECETTE : source `31c982319230c38560a4b65e46d7a6f1978c0ec6`, build `3gfTFBfm5MbMCKmnkIlks`, schéma 032, port 3200, écoute pid 52675, base `sfia_next_recette_ml4` port 5434, rôle `sfia_next_recette_ml4`. Pas de colonnes `accounting_role`, `observed_at`, `observation_context`.

Politique lue dans les fichiers d'environnement, sans autre valeur : DEV `SFIA_COG_PROVISIONAL_POLICY=v0.2` et admission `operational`. RECETTE `v0.2` et `SFIA_COG_PROVISIONAL_RECETTE_ADMIT=qualified-v0.2`. Le code n'active v0.2 en RECETTE que si cet admit est versionné. Il l'est.

Versions : `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE.

Périmètre : un pilote produit par lane, hors pilotes de test. Identifiants réels non publiés. Transactions `BEGIN READ ONLY`, `statement_timeout` 25 s, `lock_timeout` 3 s.

## Bornes

Fuseau Europe/Paris, UTC+1.
Période A, semi-ouverte : 1/12 00:00 Paris → 9/12 00:00 Paris, soit `2026-11-30 23:00Z` inclus à `2026-12-08 23:00Z` exclu.
Période B : `2026-12-08 23:00Z` inclus jusqu'à l'extraction `2026-12-15T07:09:41Z`.
Date d'occurrence : `COALESCE(observed_at, created_at)` sur DEV. Sur 470 lignes DEV du pilote, 3 seulement ont `observed_at`. RECETTE n'a pas `observed_at` : `created_at` uniquement.
Fenêtre interface 30 jours : `periodStartDate` recule de 30 jours UTC puis minuit UTC. Ici depuis le 15/11/2026 UTC. Filtre SQL de contrôle : `created_at >= date_trunc('day', now() AT TIME ZONE 'UTC') - interval '30 days'`.

Les deux lanes ne sont pas additionnées.

## Règle de lecture

Une ligne est additive si le schéma a un rôle et que ce rôle n'est pas `DETAIL`, et si `limits_json` ne contient pas `HTTP_ATTEMPT_CORRELATION_ONLY`. Un rôle nul reste additif : c'est le cas historique. RECETTE n'a pas de rôle : toutes les lignes sont traitées comme additives. Ce n'est pas une preuve qu'elles le seraient sous le schéma 033.

## FIN-01 Tarification — IMPORTANT

Catalogue `ml5-tariff-catalog-v1-2026-11-26`, provenance interne `CF-allocation.md` §3.2, palier Standard, contexte court, USD par million de tokens, au 26/11/2026.

| Identifiant Studio | entrée | cache lu | sortie | écriture cache 30 min |
| --- | ---: | ---: | ---: | ---: |
| gpt-6-luna | 0,10 | 0,01 | 0,50 | 0,125 |
| gpt-6.1-terra | 1,00 | 0,05 | 5,00 | 1,25 |
| gpt-6.2-sol | 2,00 | 0,10 | 10,00 | 2,50 |

Seuil de contexte long : 272 000 tokens d'entrée. Multiplicateurs : entrée et cache ×2, sortie ×1,5.
Le calcul `estimateCostUsd` prixe entrée non cachée, entrée cachée et sortie. Il ne prixe pas séparément le raisonnement ni l'écriture de cache. Si les tokens cachés sont absents, la couverture passe à `PARTIAL` et toute l'entrée est tarifée au prix non caché. Si le modèle appliqué n'est pas un identifiant du catalogue, le coût est `UNKNOWN`.
Ces identifiants sont des noms de produit Studio. Ils n'ont pas été rapprochés d'une page tarifaire publique OpenAI dans ce cycle : aucun slug public homonyme n'a été vérifié. Écart officiel : NON MESURABLE. Aucune correction de chiffre n'est recommandée sans une source datée pour ces identifiants.
Dictée : 0,017 USD/min sur le PCM dont `send()` a retourné vrai, plafond de cadrage, pas le catalogue cognitif. Couverture partielle, non facturé.

## FIN-02 / FIN-03 Mesures et agrégation — IMPORTANT

Population du pilote, périodes A+B.

DEV : 470 observations. A : 305, toutes `nora.generate_reply`. B : 162 réponses + 3 dictées.
RECETTE : 1295. A : 558. B : 737.

Part du modèle demandé, réponses uniquement (`nora.generate_reply`) :

| Lane | Période | Luna | Terra | Part Terra |
| --- | --- | ---: | ---: | ---: |
| DEV | A | 248 | 57 | 19 % |
| DEV | B | 162 | 0 | 0 % |
| RECETTE | A | 400 | 121 | 23 % |
| RECETTE | B | 681 | 51 | 7 % |

Sol n'apparaît pas. Le modèle appliqué des réponses est `UNVERIFIED` partout dans ces agrégats. Le coût additif est donc partiel, jamais `KNOWN`.
DEV, coût additif des réponses : A 0,2122054500 USD, B 0,0900677000 USD.
RECETTE, coût additif des réponses : A 0,5989265600 USD, B 0,4529743000 USD.
RECETTE période A a aussi 31 recherches web isolées, modèle demandé Terra, modèle appliqué nul, coût additif 0,5068825000 USD. Ce n'est pas une allocation de réponse. Période B : aucune ligne de recherche web.
Rôles DEV période B : 23 contributions partielles, 1 contribution inconnue, 59 `DETAIL`, 82 rôle nul. Les `DETAIL` ne sont pas dans le coût additif. Les rôle nul le sont. C'est la règle actuelle, pas un oubli de ce diagnostic.

Contrôle 30 jours, filtre `created_at`, lignes additives :
DEV : 181 lignes, somme des `provider_requests` renseignés 137, dont 137 en couverture `PARTIAL` ou `KNOWN`, dont 0 en `KNOWN`. 50 lignes additives sans nombre de requêtes. Coût additif 0,3107591500 USD, entièrement partiel. 49 lignes additives `UNKNOWN`.
RECETTE : 1808 lignes (la fenêtre 30 jours déborde avant le 1/12), requêtes renseignées 652, toutes partielles ou connues, 0 connues. 1169 sans nombre de requêtes. Coût 5,5798718100 USD, entièrement partiel.

La projection `computeMeasureCoveragePercent` met au numérateur les requêtes `KNOWN` ou `PARTIAL`, au dénominateur les requêtes renseignées des lignes additives. Ici le ratio vaut 100. Le libellé d'écran est « Couverture mesure ». Un 100 % signifie que les requêtes comptées ont un coût estimé, pas que le coût est complet. La fonction distincte de complétude, qui ne compte que `KNOWN`, vaudrait 0. L'écran n'affiche pas cette seconde mesure. Écart BLOQUANT de lecture, pas de stockage.

Dictée DEV `aabe0e7c-414d-4c59-b272-8d3bf992aa70`, 15/12 00:08:20Z : contact confirmé, configuration acceptée, modèle demandé et appliqué `gpt-live-transcribe`, PCM accepté = PCM dont l'envoi a retourné vrai = 1 437 696 octets, `audioBasis` `PCM_SENT`, durée audio 29 952 ms, durée de session 31 933 ms, statut terminal `cancelled`, coût 0,008486 USD, couverture `PARTIAL`, `PROVIDER_USAGE_UNREPORTED`. `send()` n'atteste pas la réception fournisseur. Les deux volumes PCM coïncident. La limite `MODEL_APPLIED_UNVERIFIED` reste posée par le tarificateur cognitif, alors que le modèle de dictée est renseigné : le catalogue cognitif ne le connaît pas.

Dictée RECETTE identifiable le 15/12 à 00:25:31Z : modèle demandé et appliqué `gpt-live-transcribe`, `PCM_BYTES_253952`, durée de session portée par la limite `DURATION_MS_8122`, coût 0,001499 USD, couverture partielle, statut `cancelled`. Le schéma 032 n'a pas `PCM_ACCEPTED` / `PCM_SENT` ni `audioBasis`. Aucune transcription n'est stockée. Ce n'est pas une preuve de clôture réussie.

## FIN-04 Couverture — BLOQUANT pour le libellé

Numérateur actuel : requêtes additives dont la couverture n'est pas `UNKNOWN`.
Dénominateur : requêtes additives dont le nombre est renseigné.
Exclus : rôle `DETAIL`, compagnons `HTTP_ATTEMPT_CORRELATION_ONLY`, lignes sans `provider_requests` (elles rendent le résultat `partial` si d'autres requêtes existent, mais le pourcentage peut rester 100).
Dans les deux lanes, aucune ligne additive de la fenêtre 30 jours n'est `KNOWN`. Afficher 100 % est compatible avec le code et incompatible avec une lecture de complétude financière.

Correctif minimal proposé, non réalisé : afficher deux chiffres, « requêtes estimées » et « estimations complètes », et ne pas intituler le premier « couverture » sans la note déjà prévue dans le code (`kind: partial`).

## FIN-05 / FIN-07 Restitution — IMPORTANT

L'opération dominante est `nora.generate_reply`. Le libellé technique est celui que Morris trouve répétitif. Les événements d'activité portent une finalité seulement quand elle a été enregistrée ; ce diagnostic n'a pas exporté les textes. Les 6 admissions DEV de la période B n'ont pas de `proposedModel`. On ne peut pas fabriquer une chronologie métier à partir du seul nom d'opération.
Les dictées n'ont pas de `cognitiveWorkId` utile dans l'agrégat : elles restent des observations `audio.composer_dictation`. L'écran de travaux ne doit pas les transformer en travaux Nora. Le correctif minimal est un bloc de sessions à côté des travaux, alimenté par cette opération, sans nouveau ledger.
Le modèle demandé est souvent le seul modèle chiffré, le modèle appliqué restant `UNVERIFIED`. L'écran ne doit pas les confondre. Les champs proposé, admis, demandé et appliqué existent déjà sur l'admission et sur `resources_json`.

## FIN-06 Figma — IMPORTANT, non revu à l'écran

`.finops-1306-page` a `max-width: 1180px` dans `finops-consumption.css`, utilisé par la synthèse et le détail. La maquette 1680 px décrit un rail de 246 px et un contenu d'environ 1358 px. L'écart de largeur est dans le CSS. Le serveur DEV étant arrêté, le rendu navigateur n'a pas été repris. Aucun changement CSS.

## FIN-08 Allocation B2 — NON CONFIRMÉ comme régression

Politique v0.2 active sur les deux lanes : Luna d'abord, couples admis Luna low/medium, Terra medium, Sol low/medium/high. Ce n'est pas Luna seule dans le code.

B2-A. Les 6 événements `allocation.admission` DEV, tous en période B, admettent `gpt-6-luna` / `medium`. `proposedModel` est vide. Les codes répétables sont `MODEL_HINT_gpt-6-luna`, `EFFORT_HINT_medium`, `RESOURCE_CONTINUITY_DEFAULT` (4) et `RESOURCE_CONTINUITY_HOLD` (2). Aucune proposition Terra ou Sol dans ces événements. RECETTE : aucun événement `allocation.admission` pour ce pilote dans la fenêtre. On ne peut pas dire que Nora a cessé de proposer Terra ; on peut dire que les admissions enregistrées ne le montrent pas.

B2-B. Ces 6 admissions sont des admissions Luna, pas des refus Terra.

B2-C. Les travaux de la période B, des deux lanes, portent `modelRequested=gpt-6-luna`, `effortRequested=medium`, `modelApplied=UNVERIFIED`. Aucun travail de période B n'a Terra. La période A en a : DEV 2 travaux, RECETTE 5 travaux ouverts.

B2-D. Des travaux se terminent en `COMPLETE` sous Luna medium (DEV B : 2, RECETTE B : 10). D'autres restent `OPEN`. On ne peut pas conclure qu'ils s'arrêtent avant qu'une autre allocation soit nécessaire.

B2-E. Pas de changement d'effort observé : l'effort demandé des travaux est `medium`, l'effort appliqué `UNVERIFIED`.

B2-F. Le modèle appliqué des réponses est `UNVERIFIED`, pas un autre modèle attesté.

B2-G. Aucune table de mission et aucune phase de mission dans le décompte d'activité DEV de la fenêtre. Missions : NON MESURABLE.

B2-H. La projection retire les `DETAIL` et les compagnons HTTP. Elle ne retire pas les Luna. Elle n'explique pas la disparition de Terra sur DEV.

B2-I. Le 9 décembre n'est pas, dans ces données, un basculement de politique : v0.2 est le réglage actuel des deux lanes, et Terra est encore présent en RECETTE après cette date (51 réponses, 7 %). Sur DEV, les réponses de la période B sont toutes Luna. L'admission enregistrée invoque la continuité par défaut vers Luna. Cause précise d'une baisse de propositions Terra : NON CONFIRMÉE. Preuve manquante : une trace de proposition distincte de l'admission, pour chaque génération, pas seulement 6 événements contre 162 réponses DEV.

Ce n'est pas une preuve que l'escalade fonctionne, ni qu'elle est cassée.

## Exports

E08, E04, E02 et E06 sont les partitions exhaustives ci-dessous. Chaque observation de la population est dans exactement une cellule de `by_period_model` et une cellule de `by_operation`. Les comptes se reconcilient : DEV 305+165=470 ; RECETTE 558+737=1295.

E01 ligne à ligne, E03 segments et E05 missions ne sont pas des tables. Les segments sont un compte dans `resources_json.segmentCalls`, pas des lignes. Les missions ne sont pas persistées dans la fenêtre. E07 est le décompte d'admission ci-dessus, pas le texte des événements.

```json
{
  "extractedAt": "2026-12-15T07:09:41Z",
  "bounds": {"A": ["2026-11-30T23:00:00Z", "2026-12-08T23:00:00Z"], "B": ["2026-12-08T23:00:00Z", "2026-12-15T07:09:41Z"]},
  "DEV": {
    "answers": {"A": {"luna": 248, "terra": 57}, "B": {"luna": 162, "terra": 0}},
    "billableReplyUsd": {"A": "0.2122054500", "B": "0.0900677000"},
    "coverage30d": {"billable": 181, "requests": 137, "requestsKnownOrPartial": 137, "requestsKnown": 0, "missingRequestCounts": 50, "usd": "0.3107591500", "unknownRows": 49}
  },
  "RECETTE": {
    "answers": {"A": {"luna": 400, "terra": 121}, "B": {"luna": 681, "terra": 51}},
    "webSearchTerraUsdA": "0.5068825000",
    "billableReplyUsd": {"A": "0.5989265600", "B": "0.4529743000"},
    "coverage30d": {"billable": 1808, "requests": 652, "requestsKnownOrPartial": 652, "requestsKnown": 0, "missingRequestCounts": 1169, "usd": "5.5798718100"}
  }
}
```

## D01–D14

D01 isolé : oui, deux bases, deux rôles, deux ports. D02 exports de partitions : oui. D03 comptes réconciliés : oui. D04 jointures travail/admission : partielles, peu d'événements. D05 totaux recalculables depuis les cellules. D06 écart tarifaire public : non mesurable. D07 couverture qualifiée : 100 % de requêtes estimées, 0 % d'estimations complètes. D08 projection comparée à la règle additive : cohérente avec le code, trompeuse à l'écran. D09 écart CSS 1180 px constaté, écran non revu. D10 chaîne B2 bornée par les traces. D11 aucune mutation. D12 aucune émission. D13 Git projet non modifié, non poussé. D14 pas de message, prompt, audio, secret ni identité publiée.

## Macro-lot proposé, non commencé

1. Libellé de couverture : séparer estimation et complétude.
2. Ne pas présenter le modèle demandé comme modèle appliqué quand la valeur est `UNVERIFIED`.
3. Rendre `nora.generate_reply` lisible seulement lorsqu'une finalité attestée existe déjà.
4. Lister les dictées à part des travaux Nora.
5. Élargir la trace d'admission pour que chaque génération ait une proposition et une décision, avant de conclure sur Luna.
6. Revoir la largeur 1180 px contre la maquette, sans nouvelle DA.

Aucun de ces points n'est autorisé par ce mandat.

## Instruction

Avant de répondre à Morris, lire ce handoff, les sources DEV `8c04f9b9` et RECETTE `31c98231`, et refaire les parts Luna/Terra à partir des comptes ci-dessus. Ne pas traiter 100 % de couverture comme une complétude financière. Ne pas déclarer B2 résolu. Ne pas prononcer de GO de construction.
