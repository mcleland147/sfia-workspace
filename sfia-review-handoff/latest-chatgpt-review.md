# SFIA Studio Next — Poursuite de la convergence cognitive

Cycle 08 — Delivery / Critical — EVOL
Date : 2026-12-04 11:03 CET
HEAD produit : be1faaaa39576468d0f937d38c80ebb9b687c902
Main : d0544f44d8d9676dbe04682948f6daf90ec3a6a7
Snapshot précédent : 2805dbe7333612576ea43db8a181fd789531dfa7
Snapshot : 43322b12c787556b8b961947750b9ad412789ffd
Arbre : 1b85f4253609b77fa0a7827871f78345c2536d0f
Arbre web : d9cf56dc79c7fd80af9734cf9b60ff11a9b07071
Build compilé, non démarré : Bcu6-pF-JIRzv6gLdlOv1
SDK : @openai/agents 0.21.0
Version : 0.0.0-dev — NO RELEASE — NOT ADOPTED

Verdict proposé : READY WITH RESERVES

La convergence n'est pas achevée. La qualification intégrée n'est pas faite. Rien n'est adopté.

## Corrections du spécialiste

Le fichier `web/src/domains/conversation/cognitive-delegation.ts` a été repris.

Chaque mission construit un agent neuf. Il n'y a plus de mutation partagée de `model`, `modelSettings` ou `tools`.

L'admission n'est plus le catalogue seul. Elle passe par `admitModelEffort` selon la politique active, puis par `assertSdkInvocationAdmission` dans un scope `runWithProviderEmissionStoreAsync`. Le garde cognitif reste l'objet du parent. Les hints du parent ne sont pas effacés pour laisser passer un autre modèle : le scope enfant porte les siens.

Une liste de références vide ne donne pas toutes les lectures. Sans référence, la mission documentaire ne peut que chercher dans le service déjà borné au projet ; la mission Git ne peut que lister les dépôts rattachés ; l'analyse ne reçoit aucun outil. Les lectures passent par `invoke` du SDK. Un chemin Git hors référence est refusé avant l'exécution. Le web et l'outil de délégation lui-même sont exclus.

Le plafond enfant de 4 tours est retiré. Il n'était pas adopté. Aucun nouveau plafond n'est posé. Les émissions restent sous le garde commun (1M / 2M, 120 segments, réserve).

## Allocation du parent

Le SDK ne change pas le modèle au milieu d'un Runner. La guidance qui parlait d'un « segment suivant » a été alignée : `proposedCognitiveModel` et `proposedCognitiveEffort` sont une proposition pour la prochaine invocation du même travail. Studio l'admet. Si le couple est refusé, le couple déjà admis est conservé. Aucune génération n'est ouverte seulement parce qu'une proposition existe.

Preuve : `resolveContinuityCognitivePolicy`, Luna medium tenu, proposition Terra medium admise avec `RESOURCE_CONTINUITY_MODEL_CHANGE`, proposition Terra high refusée et Luna conservée.

## Preuves exécutées

Commande : vitest sur les fichiers ci-dessous, base isolée `sfia_next_e2e`, transport substitué pour le SDK.

| Critère | Résultat | Preuve |
|---|---|---|
| AC-01 délégation SDK et retour à Nora | PASS | `cognitive-delegation.integration.test.ts` : appel asTool, synthèse parent |
| AC-02 bornage des vrais outils | PASS | `cognitive-delegation.test.ts` : invoke Git refusé, liste vide non illimitée, deux missions sans liste partagée |
| AC-03 ressource distincte et refus avant émission | PASS | Terra medium émis après admission ; Terra high, connu du catalogue, absent des requêtes |
| AC-04 configurations non partagées | PASS | `prepareSpecialistInvocation` deux fois, tableaux d'outils distincts ; émissions sérialisées par le garde existant |
| AC-05 allocation effective | PASS | `resolveContinuityCognitivePolicy`, pas un champ seulement |
| AC-06 garde non remis à zéro | PARTIAL | identité du garde partagée ; pas de nouveau scénario d'annulation HTTP |
| AC-07 WEB | PARTIAL | `ml5-public-web-frontier.test.ts` rejoué, 18 tests passés. Pas de nouveau scénario d'ouverture échouée. Le spécialiste n'a pas le web |
| AC-08 autorités D3–D7 | N/A | aucun consommateur D7 modifié |
| AC-09 simplification | NOT DONE | le conducteur, le bail et l'état terminal ont encore des consommateurs. Rien n'a été retiré |
| AC-10 continuité | N/A | chemin de reprise non modifié |
| AC-11 identité | PASS | build manquant : identité nulle, pas le tampon hérité. Fichier explicite lu. Le build Bcu6 n'a pas été démarré |
| AC-12 documents | PASS | suivi et delivery-history |

## Réserves

L'ouverture des pages web du 04/12 n'a pas de cause nouvelle. La facture reste PARTIAL. La délégation n'a pas été vue en LIVE. Le parent ne change pas de modèle dans le Runner en cours : la frontière est la prochaine invocation. Aucun retrait de mécanisme historique. D7 intégré et FinOps CT-10/11 restent ouverts.

## Instruction ChatGPT

Lire `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`, et `sfia/next-dev-review` au commit `43322b12c787556b8b961947750b9ad412789ffd`. Comparer à `2805dbe7`. Le code du spécialiste est `projects/sfia-studio-next/web/src/domains/conversation/cognitive-delegation.ts`. Ne pas traiter la convergence comme achevée. Ne pas déclarer d'adoption.
