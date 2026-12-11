# Review Pack FULL — analyse causale de la continuité contractuelle

Cycle 9. Profil Standard. Typologie INC. Date : 11/12/2026, 17:05 Europe/Paris.

Verdict : ROOT CAUSE ESTABLISHED — REMEDIATION PROPOSAL READY FOR INDEPENDENT REVIEW.

Ce verdict ne valide pas la solution proposée. Aucun fichier projet n'a été modifié. Aucun correctif n'a été implémenté. RECETTE n'a pas été mutée.

## 1. Git Truth et runtime

Branche `fix/next-governed-realization`. HEAD initial et final `3f9ab72fae38fd5912d600f71fb3692f168b58f8`. Base main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Arbre web `0f5b0664be4f66179ab8ed24d609c23b37cef604`. Statut : propre, seul non suivi `.tmp-sfia-review/`.

RECETTE réellement servie pendant le troisième échange : SHA `0292433622c2609fbbbdab8408e0cb5f4de4285d`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, worktree `/Users/morris/Projects/sfia-wt-next-recette-continuity-20261211`, processus 59032, port 3200. DEV 64071 reste sur 3100.

## 2. Sources

Code servi lu à `02924336` : `nora-contract-bridge.ts`, `service.ts`, `realization-continuity.ts`. UI lue à `3f9ab72f` : `NoraConversation.tsx`. Données lues en SELECT sur `sfia_next_recette_ml4`. Suivi §8, §17 et §18. Handoffs `07e58db4` et `2fc62069`.

## 3. Matrice des trois incidents

Conversation `conv_2ab58e41-17cd-41fe-9b87-4e7506239cb4`. Préparation `prep_3b6c1e37-88b1-4e9f-93a0-a3bea82c72b6`. Travail cognitif `cgw_be0e2ccf-645c-42f6-a985-76b1dcebe211`.

Cette préparation porte deux interventions ouvertes :

- `riv_c191552d` — dossier de cadrage initial ;
- `riv_f592bd8e` — composant d'éligibilité. Contrat `tctr_1a22778c`, version 3, empreinte `29ae888a8bc8`, toujours DRAFT en base. Tentative `efx_4b0c0345` terminée.

| | Tour 1 | Tour 2 | Tour 3 |
|---|---|---|---|
| Heure UTC | 11/12 14:50 | 11/12 14:56 | 11/12 15:34 |
| Code servi | antérieur à `6f41a699` | antérieur à `6f41a699` | `02924336` |
| Tour | `tcmd_c00dcf60` | `tcmd_bd526798` | `tcmd_b486503a` |
| Révision du travail | 25 | 49 | 57 |
| Opération | `same_intervention` | `same_intervention` | `same_intervention` |
| interventionId | présent, `riv_f592bd8e` | présent, `riv_f592bd8e` | clé absente |
| contractId | absent | absent | absent |
| contractKey | absent | absent | absent |
| originContractId | présent, `tctr_1a22778c` | présent, `tctr_1a22778c` | absent |
| originAttemptId | présent, `efx_4b0c0345` | absent | absent |
| Persistance | aucune | aucune | aucune |
| Motif stocké | Intervention non établie | Intervention non établie | Intervention non établie |
| Tour | COMPLETE | COMPLETE | COMPLETE |

Aucun contrat créé après 15:30 UTC. Aucune tentative créée. Les deux premiers refus restent dans leur état.

Le troisième résultat stocké a `preparedContract` null, `contractPreparation.recorded` false, `contractPreparation.contractId` null. Le drapeau `restitutionPending` n'est pas présent sur ce résultat. Le bandeau correspondant existe dans l'interface lorsqu'il est vrai ; il n'est pas démontré pour ce tour précis.

Le bouton « Examiner le contrat préparé » est un choix de poursuite du travail cognitif `cgw_be0e2ccf`. Il ne porte aucun identifiant de contrat. Il ne cible ni le nouveau contrat, inexistant, ni la V3.

## 4. Chaîne actuelle

1. Nora appelle `submit_cursor_contract_production`. L'outil capture les arguments et écrit `versionWritten: false`.
2. Le service admet l'appel et construit les arguments du bridge.
3. `continuityRefsForContractBridge` ne transmet `interventionId` pour `same_intervention` que s'il est dans la production. Il met les origines à null pour ne pas créer de filiation corrective.
4. Le bridge relit les origines sur la production canonique pour détecter une contradiction, pas pour choisir le rattachement.
5. `resolvePreparationContractKey` lit les contrats de la préparation. Plusieurs clés et plusieurs interventions donnent `interventionId` null.
6. Sans intervention explicite ni intervention unique résolue, le bridge refuse : « Intervention non établie — aucune nouvelle mission rattachée par déduction ».
7. L'interface affiche ce motif sous « Contrat non enregistré ». Le tour reste COMPLETE, parce que la fin cognitive et l'écriture du contrat sont deux résultats distincts.

## 5. Cause et facteurs

Deux causes successives, pas une seule cause mal réparée.

Tours 1 et 2. Nora fournissait `riv_f592bd8e`. Le service, avant `6f41a699`, ne copiait cette référence que pour une filiation corrective. Le bridge ne la voyait pas. Le refus était alors un défaut de propagation. Ce défaut est corrigé dans le code servi au tour 3. Ces deux tours n'ont pas été rejoués.

Tour 3. Le code servi contient la propagation. Nora n'a pas émis `interventionId`, ni contrat, ni clé, ni origine. La préparation contient deux interventions ouvertes. Studio n'a donc aucun déterminant unique. Le refus est conforme au code livré. Il ne vient pas d'une projection historique : le motif est stocké sur `tcmd_b486503a`.

Facteur contributif. Le troisième appel porte `publicationOps: []`, donc une absence explicite d'opérations, alors que les deux premiers portaient create_branch, commit et push. Même un rattachement réussi aurait produit un mandat Git différent. Ce n'est pas la cause du refus.

## 6. Hypothèse ChatGPT

Le code `02924336`, lignes 720 à 775, confirme une partie de l'hypothèse et en réfute l'application au tour 3.

Confirmé dans le code. Les origines entrent dans l'ensemble des déterminants. Si cet ensemble a une seule intervention, le refus de contradiction ne part pas. Le rattachement effectif reste pourtant `statedIntervention ?? resolved.interventionId`. Une origine seule, sans intervention explicite et sans résolution de préparation, ne devient pas le rattachement. Le code peut ensuite créer une intervention nouvelle, parce que l'identifiant transmis à la persistance est vide. Ce chemin n'a pas été emprunté par le tour 3 : les origines y sont absentes.

Réfuté comme cause du tour 3. Il n'y avait pas d'intervention d'origine connue et ignorée. Il n'y avait aucune référence d'identité.

## 7. Limites des correctifs précédents

`6f41a699` transmet l'intervention explicite. Il ne traite pas son absence. Les tests passaient parce qu'ils fournissaient l'identifiant, ou une préparation à intervention unique.

`02924336` refuse les contradictions, y compris dans un même projet, et conserve le cas cohérent. Il ne choisit pas une intervention quand l'appel n'en nomme aucune et que la préparation en contient deux. Le tour 3 est exactement ce cas. Les tests ne l'ont pas joué : ils ne reprenaient pas un appel sans référence après deux appels qui en avaient une, sur une préparation à deux interventions.

## 8. Comportement attendu

Le Pilote ne fournit pas d'identifiant interne. Nora prépare une réalisation distincte. Studio rattache le nouveau contrat à l'intervention ouverte déjà établie dans ce travail, en version 1 brouillon, sans réviser la V3, sans nouvelle intervention, sans tentative et sans autorisation d'exécution.

Si plusieurs interventions restent réellement possibles et qu'aucune n'a été établie dans le travail en cours, Studio ne choisit pas. Il demande une clarification par le titre des interventions, pas par leur identifiant.

Une origine historique qui contredit l'intervention demandée n'est pas un rattachement. Une origine qui la confirme n'est pas une filiation corrective.

Point à arbitrer, non décidé ici : peut-on réutiliser la dernière intervention explicite déjà admise dans le même travail cognitif lorsque l'appel suivant omet l'identifiant ?

## 9. Proposition — CANDIDATE / PROPOSED, non appliquée

Recommandation. Garder une seule source de vérité : une intervention ouverte, possédée par le projet et le Pilote.

Ordre proposé, sans nouvelle base ni nouveau registre :

1. Identifiant explicite de l'appel, s'il est ouvert et possédé.
2. Sinon, dernière intervention explicite déjà admise pour `same_intervention` dans le même travail cognitif, si elle est encore ouverte et non contredite.
3. Sinon, intervention unique résolue sur la préparation.
4. Sinon, aucun écrit. Le résultat nomme les interventions ouvertes par leur titre.
5. Une origine ou une tentative qui désigne une autre intervention reste un refus, sans filiation corrective.
6. L'interface ne propose « Examiner le contrat préparé » que si `contractPreparation.recorded` est vrai.

Cette règle 2 aurait rattaché le tour 3 à `riv_f592bd8e`, parce que les révisions 25 et 49 du même travail l'avaient déjà nommée. Elle ne choisit pas entre les deux interventions de la préparation par ancienneté.

Alternative écartée comme solution principale. Se contenter d'un message plus clair et attendre que Nora renvoie l'identifiant. Le tour 3 montre qu'elle peut l'omettre après l'avoir déjà fourni. Le Pilote resterait bloqué.

Alternative structurelle non recommandée. Nouveau résolveur ou registre d'interventions. La donnée nécessaire est déjà dans les résultats de tour du travail cognitif.

Pseudocode proposé, non appliqué :

```text
CANDIDATE / PROPOSED
if operation is same_intervention:
  explicit = owned open intervention from the call, or refuse if invalid
  inherited = latest explicit same_intervention intervention in this cognitive work
  prepared = single open intervention of the preparation, else none
  origins = interventions designated by origin contract and origin attempt
  chosen = explicit or inherited or prepared
  if origins disagree with chosen: refuse, write nothing
  if chosen is empty: refuse with the open intervention titles, write nothing
  else: new contract key, version 1 DRAFT, intervention = chosen
        correctsContractId = null
        originAttemptId = null
```

Ce que cela ne résout pas. Le mandat Git du tour 3, dont les opérations prévues sont une liste vide. Le discours libre de Nora. La reprise LIVE elle-même.

Fichiers concernés si Morris retient la proposition : `service.ts` ou le bridge pour la lecture du travail cognitif, `nora-contract-bridge.ts` pour le choix, `NoraConversation.tsx` pour ne pas offrir l'examen d'un contrat absent. Aucune migration.

## 10. Challenge

| Cas | Actuel sur `02924336` | Proposé |
|---|---|---|
| Identifiant explicite valide | rattachement | inchangé |
| Origine seule, cohérente | pas de rattachement, risque de nouvelle intervention | rattachement sans filiation |
| Origines et intervention cohérentes | rattachement si l'identifiant est transmis | inchangé |
| Contradiction dans le même projet | refus | refus |
| Référence d'un autre projet | refus | refus |
| Plusieurs contrats, une intervention | rattachement à cette intervention | inchangé |
| Deux interventions, aucun identifiant, travail déjà explicite | refus | rattachement à la dernière référence du travail |
| Deux interventions, aucune référence antérieure | refus opaque | refus avec titres |
| Rejeu du même appel | idempotent si l'écriture a eu lieu | inchangé |
| Intervention clôturée | refus | refus |
| Révision, correctif, nouvelle mission | hors de ce choix | inchangés |
| Bouton d'examen sans contrat | choix cognitif sans cible | réservé au contrat enregistré |

Risque résiduel. Hériter la dernière référence du travail peut être faux si le Pilote a changé d'intervention dans le même travail sans que Nora nomme la nouvelle. C'est l'arbitrage demandé. Ne pas hériter au-delà du travail cognitif.

## 11. Validation proposée, non écrite

Les 31 puis 10 tests échouent à représenter le tour 3 : ils fournissent l'identifiant, ou une préparation à une seule intervention. Ils ne rejouent pas un appel sans référence après deux appels qui l'ont fournie.

Oracle S1 à implémenter plus tard, pas maintenant :

- un V1 brouillon existe dans `riv_f592bd8e` ;
- la V3 et son empreinte sont intactes ;
- aucune nouvelle intervention ;
- aucune tentative ;
- le résultat stocké et le bouton correspondent à ce contrat ;
- le mandat Git n'est pas une liste vide si Nora a établi les opérations.

Preuve manquante acceptée. Le comportement de Nora au prochain appel LIVE n'est pas démontrable ici.

## 12. CA01–CA12

CA01 n'est pas satisfait sur le scénario réel. CA02 ne peut pas l'être tant que le nouveau contrat n'existe pas. Les autres critères ne sont pas rejugés. S2 reste non autorisé.

## 13. Limites

Le texte libre de Nora n'a pas été recopié. Le drapeau de restitution absente n'est pas posé sur le troisième résultat. La proposition d'héritage dans le travail cognitif attend l'arbitrage Morris.
