# Review Pack FULL — Simplification de la continuité contractuelle

Cycle 6 — Architecture technique. Profil Standard. Typologie EVOL.
Branche projet : `fix/next-governed-realization`
HEAD projet : `3f9ab72fae38fd5912d600f71fb3692f168b58f8`
Base `origin/main` : `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`
Candidat servi en RECETTE : `0292433622c2609fbbbdab8408e0cb5f4de4285d`
Arbre web : `0f5b0664be4f66179ab8ed24d609c23b37cef604` (identique entre HEAD et candidat servi)
Diagnostic recevable, non réouvert : handoff `bc465c658126087e488eb490fbaf596f660ebf6f`, blob `cc827518994c4c22a354816850bf2a22198691ed`

Statut de cette proposition : CANDIDATE / PROPOSED / NOT APPLIED.
Ce pack ne valide pas une architecture. Aucun fichier produit n'est créé ni modifié.

Verdict :
CONTRACT CONTINUITY SIMPLIFICATION — PROPOSAL WITH RESERVES

Les réserves sont deux arbitrages Morris, pas un diagnostic incomplet. Elles sont nommées à la fin.

## 1. Git Truth

| Contrôle | Résultat |
|---|---|
| Dépôt | `mcleland147/sfia-workspace`, remote `origin` GitHub |
| Worktree de travail | `/Users/morris/Projects/sfia-wt-next-governed-realization` |
| Branche | `fix/next-governed-realization`, suit `origin` |
| HEAD | `3f9ab72fae38fd5912d600f71fb3692f168b58f8` |
| `origin/main` et merge-base | `c2fd6f0551ae396d07a6e1d108a7b906b1702a43` |
| Avance sur cette base | 10 commits |
| Arbre `projects/sfia-studio-next/web` | `0f5b0664`, identique au SHA servi |
| Statut | aucun staged, aucun unstaged ; seul untracked : `.tmp-sfia-review/` |
| Worktree RECETTE | `/Users/morris/Projects/sfia-wt-next-recette-continuity-20261211` détaché sur `02924336` |
| Handoff précédent | worktree `sfia-review-handoff` à `bc465c65` |

Observation hors branche : le checkout local `/Users/morris/Projects/sfia-workspace` est sur `main` à `4b1a0580`. Ce n'est pas `origin/main`, et ce n'est pas la base de cette branche. Il n'a pas été lu comme vérité du lot, ni modifié.

ENV-01 : non applicable. Aucune lecture runtime nouvelle. RECETTE et DEV non démarrés, non mutés.

## 2. Sources consultées

Méthode : template v2.6, CKC architecture `03-architecture-technique.md` blob `1c35b8065c311c43422c7b0684128db89e0f4593` (candidate 0.1.0, guidance seule).

Gouvernance : `SEF.md` SEF-06 et SEF-07 ; ADR R4 du 2026-11-04 (R4-01 une autorité, R4-03 D6/D7/D8/D9) ; décision RECETTE du 2026-12-06 ; M5 du contrat Travail avec Nora (pas de nouvelle table par défaut).

Fonctionnel : `realisation-operationnelle-gouvernee.md`, notamment RG-REAL-003 et RG-REAL-035. Suivi §8 CA01–CA12, §17 et §18.

Code au HEAD, arbre web identique au candidat servi :

- `web/src/domains/conversation/service.ts`
- `web/src/domains/conversation/cursor-contract-production-tool.ts`
- `web/src/domains/conversation/nora-contract-bridge.ts`
- `web/src/domains/conversation/mission-continuity.ts`
- `web/src/domains/conversation/turn-projection.ts`
- `web/src/domains/execution/realization-continuity.ts`
- `web/src/domains/execution/nora-contract-prepare.ts`
- `web/src/domains/execution/git-mandate.ts`
- `web/src/components/figma/NoraConversation.tsx`
- `web/src/db/schema.ts` (`realization_interventions`, `technical_contracts`, `cognitive_works`)

Diagnostic précédent relu comme entrée, pas comme conclusion à recopier.

## 3. Besoin, en une phrase

Le Pilote parle. Nora comprend. Studio range le brouillon au bon endroit. Le Pilote l'examine. Rien ne part en exécution tant qu'il ne l'a pas décidé.

Dans Procura, le contrat historique V3 de l'éligibilité reste en place. Le besoin est un second contrat, version 1, brouillon, dans la même intervention. Les identifiants internes ne sont pas un langage du Pilote.

## 4. Fonctionnement actuel

```text
Pilote
  → Nora (outil submit_cursor_contract_production)
  → service : recopie une partie des références
  → bridge : recalcule un rattachement, puis peut refuser
  → persistance : peut encore créer une intervention si l'identifiant est vide
  → fait applicatif → second appel Nora pour la prose
  → choix UI pris dans la réponse de Nora, pas dans le résultat d'écriture
```

Un seul écrit doit répondre à quatre questions, aujourd'hui posées à quatre endroits.

| Question | Endroit actuel | Ce qu'il décide vraiment |
|---|---|---|
| Quelles références transmettre ? | `continuityRefsForContractBridge` | Pour `same_intervention`, garde `interventionId` et efface origine et tentative. Sinon, ne transmet un rattachement que si la filiation corrective est déjà autorisée. |
| Quelle intervention la préparation suggère-t-elle ? | `resolvePreparationContractKey` | Plusieurs contrats et une seule intervention : retient cette intervention et marque l'ambiguïté. Plusieurs interventions : intervention nulle et ambiguïté. |
| Les références se contredisent-elles ? | Bloc `same_intervention` du bridge | Réunit identifiant dit, intervention résolue, intervention du contrat d'origine, intervention de la tentative. Plus d'une valeur : refus. Puis le refus « intervention non établie » ne regarde que l'identifiant dit et l'intervention résolue. |
| Où écrire si l'identifiant manque encore ? | `writeVersion` | Si aucune intervention n'est fournie après la branche corrective, insère une intervention nouvelle. |

Extraits du code servi.

Le filtre du service, lignes 42–47 et 2217–2224 :

```42:47:projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
  if (input.operation === "same_intervention") {
    return {
      interventionId: input.productionInterventionId ?? null,
      originContractId: null,
      originAttemptId: null,
    };
```

La réunion des déterminants puis le refus qui n'en utilise qu'une partie, lignes 720–774 :

```720:774:projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
  const statedIntervention = input.interventionId ?? canonical.interventionId ?? null;
  if (operation === "same_intervention") {
    const determinants = new Set<string>();
    // ... stated, resolved, origin contract, origin attempt ...
    if (determinants.size > 1) {
      return { /* Références incompatibles — aucune création */ };
    }
  }
  if (operation === "same_intervention" && !statedIntervention && !resolved.interventionId) {
    return { /* Intervention non établie — aucune nouvelle mission rattachée par déduction */ };
  }
```

L'intervention créée parce que l'identifiant est vide, lignes 1040–1056 :

```1040:1056:projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
    if (!interventionId) {
      interventionId = newId("riv");
      await tx.insert(realizationInterventions).values({
        id: interventionId,
        title: (input.interventionTitle || input.body.title || "Réalisation").slice(0, 200),
        status: "OPEN",
        // ...
      });
    }
```

La résolution par les contrats de la préparation, lignes 688–695 :

```688:695:projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
  if (keys.length > 1) {
    const interventions = [...new Set(rows.map((row) => row.interventionId).filter(Boolean))];
    return {
      contractKey: null,
      interventionId: interventions.length === 1 ? interventions[0]! : null,
      ambiguous: true,
    };
  }
```

## 5. Ce que chaque concept apporte encore

| Concept | Besoin | Propriétaire | Indispensable pour préparer un brouillon |
|---|---|---|---|
| Conversation | Fil du Pilote | D3 | Oui. Ce n'est pas le lieu du rattachement. |
| Travail cognitif | Poursuivre un même sujet d'étude, avec révision | D3 | Oui pour la continuité de l'étude. Non comme synonyme d'intervention. |
| Préparation | Contexte projet avant et après création | D2/D3 | Oui. Elle porte plusieurs interventions. Elle ne choisit pas laquelle. |
| Intervention | Sujet de réalisation, avec titre, propriétaire, état ouvert ou clos | D7 | Oui. C'est le lieu du contrat. |
| Contrat et version | Mission inspectable, historique, empreinte | D7 | Oui. |
| Tentative | Exécution observée | D7 | Non pour un brouillon. Aucune tentative ne doit naître ici. |
| Opération de continuité | Idempotence d'une écriture déjà admise | D7 | Oui. Une opération, un résultat. |
| Fait applicatif puis poursuite cognitive | Dire à Nora ce que Studio a réellement écrit | D3, déjà là | Oui pour la prose. Le mécanisme existe : `applicativeFactsForNora` puis `cognitiveContinueFromFacts`. |
| Choix de poursuite | Proposer la suite du dialogue | D3 | Oui, mais un choix qui promet un contrat doit suivre l'écriture. |

Aucun de ces objets n'est à supprimer. La complexité évitable est ailleurs : les mêmes décisions sont reprises, et Nora doit rapporter des identifiants que Studio possède déjà.

`cognitive_works` a `state_json`, `resources_json` et `production_json`. Il n'a pas de colonne de rattachement. `realization_interventions` a un titre, un projet, un propriétaire et un statut. Elle n'a pas de préparation. Le lien préparation → intervention passe aujourd'hui par les contrats.

L'outil de production n'a pas de titre d'intervention. Il a `title` pour le contrat, et `interventionId` pour le rattachement. Le texte d'outil parle pourtant d'un titre de sujet. Le modèle n'a aucun champ pour le dire.

## 6. Complexité nécessaire, complexité évitable

Nécessaire, à conserver :

- l'outil typé comme seule admission d'écriture ; la prose n'écrit pas ;
- la clôture de propriété du tour, l'empreinte admise, l'idempotence ;
- brouillon distinct de l'autorisation d'exécution ;
- refus d'une intervention close, d'un autre projet, d'une contradiction réelle ;
- une origine historique n'est pas une filiation corrective ;
- champ d'opérations Git absent distinct d'une liste explicitement vide (`git-mandate.ts`, lignes 105–107).

Évitable, démontrée dans le code :

1. Quatre décideurs pour un rattachement. Le service filtre, la préparation suggère, le bridge vérifie sans toujours retenir, la persistance crée si vide.
2. Nora doit répéter `interventionId` à chaque appel. Les tours 1 et 2 l'ont donné. Le tour 3 ne l'a plus. Le produit a perdu, puis exigé à nouveau, une information qu'il avait déjà admise dans le même travail.
3. Le jeu de déterminants connaît l'intervention d'une origine et ne s'en sert pas comme rattachement. C'est juste pour une origine : elle ne doit pas devenir le lieu d'écriture. C'est inutile comme second calcul : une fois le lieu choisi, l'origine sert uniquement de contrôle de contradiction.
4. Créer une intervention parce que l'identifiant est vide. Une intervention nouvelle doit être un acte nommé (`new_mission` ou premier contrat), pas le reste d'une donnée manquante.
5. Le bouton « Examiner le contrat préparé » vient des `continueChoices` de Nora (`service.ts` ligne 5877), émis avant de connaître l'écriture. Le résultat d'écriture est un frère du résultat (`contractPreparation`), affiché à part (`NoraConversation.tsx` lignes 342–347). Les deux peuvent se contredire. Le document a déjà le bon précédent : `continueChoicesOverride` remplace les choix quand un fait Studio est connu (conservation documentaire, ligne 4545).
6. La poursuite cognitive ne remplace que la prose (`assistantBody = continued.content`). Elle ne retire pas un choix devenu faux. Le drapeau `restitutionPending` ne s'allume que si cette seconde passe échoue. Une passe réussie peut encore raconter autre chose que le fait. Le fait, lui, est déjà structuré.

A15, création depuis une origine seule. Démontré et borné.

- Pour `same_intervention`, si l'identifiant dit et l'intervention résolue manquent, le bridge retourne avant la persistance (lignes 766–774). Ce chemin ne crée pas d'intervention. L'hypothèse « une origine seule crée une intervention » est fausse sur le chemin du tour 3.
- La persistance crée une intervention dès que `interventionId` est encore nul après la branche corrective (lignes 1040–1056). Le bridge force ce nul pour `new_mission` (lignes 857–859). C'est voulu pour une mission indépendante. Le même insert sert aussi tout autre écrit admis sans intervention. C'est un second décideur, pas la cause de S1.

Les trois anomalies sont un seul écart de vérité, pas trois correctifs :

- rattachement : Studio redemande une référence qu'il a déjà vue, puis refuse de choisir parmi deux interventions ouvertes ;
- contenu : chaque appel reconstruit tout le mandat ; une liste vide est une liste vide, pas un oubli ;
- restitution : la prose et les boutons ne sont pas liés au résultat d'écriture, alors que le résultat est déjà le fait.

## 7. Options

### Option A — Ajouter un rappel dans le bridge actuel

Le bridge, si l'appel `same_intervention` n'a pas d'identifiant, relit le dernier `interventionId` explicite du même travail cognitif.

Conservé : les quatre étapes, le filtre du service, l'insert si vide.
Ajouté : une règle de plus.
Coût : petit diff. Maintenance : la règle s'ajoute aux chemins déjà divergents.
Réversibilité : bonne.
Limite : le tour 3 pourrait s'attacher, et le bouton d'examen, le mandat vide et l'insert implicite resteraient. Ce n'est pas une simplification. C'est le correctif déjà proposé au cycle précédent, non validé, reposant sur la même dispersion.

### Option B — Une décision, puis une écriture. Recommandée.

Un seul résolveur, appelé par le bridge, produit une décision. La persistance exécute cette décision. Le service admet l'outil et transmet la production canonique. Il ne choisit plus quelles références garder.

La décision a trois formes :

- rattacher à une intervention ouverte, possédée, de ce projet ;
- créer une intervention, seulement si l'opération est `first` sans mission existante ou `new_mission` ;
- refuser, sans écriture.

Aucun nouvel objet, aucune nouvelle table, aucun second moteur. La mémoire de rattachement est une lecture des productions déjà admises dans le travail cognitif courant, plus les interventions et contrats déjà persistés.

### Option non retenue

Une table ou un registre de contexte. M5 et RG-REAL-035 s'y opposent tant qu'une donnée existante suffit. Ici elle suffit.

Allonger le prompt ou rendre `interventionId` obligatoire. C'est la dépendance qui a déjà échoué au tour 3. SEF-07 ne justifie pas un champ de plus pour un brouillon.

## 8. Fonctionnement cible

```text
Pilote
  → Nora énonce l'opération et le contenu : discuter, réviser, même intervention,
    nouvelle intervention, premier contrat, correctif
  → Studio admet l'appel
  → un résolveur décide le lieu, une fois
  → la persistance écrit ce lieu, ou refuse
  → le fait d'écriture est la vérité
  → la prose de Nora est poursuivie avec ce fait
  → un bouton « examiner » n'existe que si un contrat a été écrit
```

Parcours nominal du contrat 2 de Procura, si l'arbitrage 1 est accepté :

1. Le Pilote demande un nouveau contrat dans l'intervention déjà en cours.
2. Nora appelle l'outil avec `same_intervention` et le contenu. Elle peut omettre l'identifiant.
3. Le résolveur trouve, dans le même travail cognitif, un identifiant explicite déjà admis, encore ouvert, non contredit.
4. Studio écrit une version 1 brouillon, nouvelle clé, sans filiation corrective.
5. La version 3 historique reste intacte. Aucune tentative. Aucune autorisation.
6. L'interface dit que le brouillon est enregistré et propose de l'examiner.

Si aucun identifiant n'a jamais été admis dans ce travail, et que deux interventions sont ouvertes, Studio n'écrit pas. Il nomme les sujets par leur titre et demande lequel. Il ne choisit pas le plus récent.

### Modèle de continuité

| État | Sens | Effet |
|---|---|---|
| Proposé | Nora a nommé une intervention dans cet appel, ou l'a déjà nommée dans ce travail | Utilisable seulement si elle est ouverte, possédée, de ce projet, et non contredite par l'appel courant |
| Établi | Un contrat de ce travail a été écrit dans cette intervention | La révision suivante de ce contrat lit l'intervention du contrat, pas la mémoire du travail |
| Ambigu | Plusieurs interventions restent possibles et aucune n'a été nommée dans ce travail | Pas d'écriture. Clarification par titre. |
| Changement de sujet | L'appel dit `new_mission`, nomme une autre intervention, ou le travail cognitif est indépendant | La mémoire du travail précédent ne s'applique pas |

La mémoire ne dépasse pas le travail cognitif. Un même travail n'est pas une même intervention : le changement de sujet l'emporte sur le dernier identifiant.

Règle de réutilisation, recommandée et non décidée :

- reprendre le dernier `interventionId` explicite d'une production `same_intervention` déjà admise dans ce travail ;
- seulement si l'appel courant omet l'identifiant et ne contredit pas le lieu ;
- ne pas reprendre l'identifiant d'un autre travail, ni le dernier contrat du projet, ni l'intervention d'une origine.

### Contrat d'un nouveau brouillon

Entrée : opération, contenu, références optionnelles, identité du travail.
Sortie : contrat écrit, ou refus avec un motif stable.

Pour `same_intervention` : nouvelle clé `rctr_` liée au tour, version 1, `correctsContractId` nul, `originAttemptId` nul. L'origine, si elle est présente, ne sert qu'au contrôle : si son intervention n'est pas celle retenue, refus « références incompatibles », sans écriture.

### Reprise après un refus

Le refus n'écrit rien. L'appel suivant, dans le même travail, peut omettre l'identifiant si un appel précédent de ce travail l'avait donné explicitement. C'est le cas des tours 1 et 2 pour le tour 3. Sans cette règle, le tour 3 reste un refus légitime : deux interventions ouvertes, aucune référence dans l'appel.

### Contenu et mandat Git

Sur un brouillon pas encore écrit, dans le même travail :

- champ absent dans le nouvel appel : reprendre la valeur du dernier appel admis de ce travail ;
- champ présent : il remplace ;
- `publicationOps: []` : aucune opération prévue, explicitement ; ne pas restaurer `create_branch`, `commit`, `push` ;
- ne pas copier le mandat du contrat historique ;
- ne pas lire la prose pour deviner une permission.

Conséquence assumée : le tour 3 a envoyé une liste vide. La cible l'enregistre comme liste vide et la montre. Elle ne répare pas l'oubli du modèle en réécrivant le mandat. L'examen du Pilote a lieu avant toute exécution. Un brouillon n'est pas refus pour un mandat incomplet : ce gate appartient au déclenchement, pas à la préparation (SEF-07).

### Restitution

Garder `applicativeFactsForNora` et `cognitiveContinueFromFacts`. Ne pas créer un second canal.

Le résultat `contractPreparation.recorded` devient aussi la condition du choix :

- écrit : le choix d'examen pointe le contrat persisté ;
- refusé pour ambiguïté : pas de choix d'examen ; les titres ouverts sont le motif ;
- refusé pour contradiction, projet étranger ou intervention close : pas de choix d'examen ; le motif d'écriture est affiché.

La ligne déjà rendue « Contrat non enregistré » reste le fait visible. Le bouton ne doit plus promettre le contraire.

### Invariants d'autorité préservés

Propriété projet et Pilote. Historique et version. Pas d'écriture arbitraire. Idempotence. Autorisation D6 sur la version exacte, plus tard. Droits effectifs distincts des besoins déclarés. Pas de dispatch. Un brouillon n'autorise rien.

## 9. Conserver, supprimer, fusionner, simplifier, ajouter

| | Mécanisme |
|---|---|
| CONSERVER | Outil typé, opérations, empreinte, clôture, idempotence, brouillon, faits applicatifs, poursuite cognitive, intervention, contrat, version, tentative au moment de l'exécution seulement |
| SUPPRIMER | Filtre de références dans le service comme décision ; jeu de déterminants qui ne rattache pas ; insert d'intervention quand l'identifiant est vide sans acte de création ; bouton d'examen sans contrat écrit |
| FUSIONNER | Les quatre calculs de lieu en un résolveur dont la persistance est l'exécutant |
| SIMPLIFIER | Nora énonce l'opération et le contenu. L'identifiant interne n'est redemandé que pour désigner un autre objet, ou après un changement de sujet |
| AJOUTER SI INDISPENSABLE | La lecture du dernier identifiant explicite du même travail. Pas de table. Pas de champ obligatoire nouveau |

## 10. Responsabilités cibles

| Responsabilité | Propriétaire |
|---|---|
| Comprendre le besoin, choisir l'opération, rédiger la mission | Nora, D3 |
| Admettre l'appel et finaliser le tour | Service de conversation, D3 |
| Décider le rattachement, une fois | Résolveur appelé par le bridge, D7 |
| Écrire la version ou appliquer le refus | Persistance D7, sans seconde décision |
| Autoriser l'exécution | D6, inchangé, hors de ce flux |
| Montrer le fait et les choix cohérents | Projection D3, à partir du résultat d'écriture |

D9 n'intervient pas à la préparation. Une opération Git prévue n'est pas un droit.

## 11. Traitement A14–A18

A14. Intégré dans l'option B, borné au travail cognitif, effacé par un changement de sujet. Ce n'est pas « le dernier identifiant vu quelque part ». Non validé tant que Morris n'a pas arbitré.

A15. Une résolution. L'origine est un contrôle, pas un lieu. L'insert implicite disparaît. Démontré : le chemin `same_intervention` sans identifiant ne crée pas d'intervention aujourd'hui ; il refuse. L'insert existe pour les autres chemins sans identifiant.

A16. Absent et vide restent distincts. La reprise ne recolle le mandat historique. La liste vide du tour 3 reste vide et visible. Arbitrage si Morris veut, au contraire, qu'une reprise ignore une liste vide. Recommandation : ne pas l'ignorer.

A17. Le mécanisme de faits existe. L'écart est que les choix ne le lisent pas. On réutilise `continueChoicesOverride`. Pas de second mécanisme.

A18. Le contrat de qualification traverse le service, la persistance et la projection. Un test de bridge isolé ne suffit plus. Voir §14.

## 12. Pseudocode proposé, non appliqué

```text
CANDIDATE / PROPOSED / NOT APPLIED

décider(appel, travail, préparation):
  si opération dans discuter, consulter, investiguer:
    retour sans écriture
  si opération = ambiguë:
    retour refus, titres des interventions ouvertes

  si opération = réviser:
    lieu = intervention du contrat nommé
    sinon refus

  si opération = correctif:
    lieu = intervention de l'origine vérifiée, avec la tentative
    sinon refus
    ne pas traiter ce chemin comme same_intervention

  si opération = new_mission ou premier contrat sans mission:
    retour créer une intervention à partir du sujet énoncé
    ne pas réutiliser une intervention existante

  si opération = same_intervention:
    candidat = identifiant de l'appel s'il est présent
    sinon dernier identifiant explicite admis dans ce travail
    si candidat ouvert, possédé, de ce projet, et non contredit
       par une origine ou une tentative d'un autre lieu:
      retour rattacher ce candidat, nouvelle clé, version 1, sans filiation
    si la préparation n'a qu'une intervention ouverte et rien ne contredit:
      retour rattacher celle-là
    retour refus, sans écriture, en nommant les titres

écrire(décision):
  si refuser: ne pas insérer
  si créer: insérer l'intervention demandée, puis le contrat
  si rattacher: le contrat dans cette intervention
  ne jamais insérer une intervention seulement parce que l'identifiant est vide

mandat(appel, dernier appel admis du même brouillon non écrit):
  pour chaque champ:
    présent, y compris liste vide → valeur de l'appel
    absent → valeur du dernier appel admis de ce travail
  ne pas lire un autre contrat

choix:
  si recorded: proposer l'examen de ce contractId
  sinon: ne pas proposer l'examen
```

Fichiers d'un cycle d'implémentation ultérieur, non ouverts maintenant :

- `nora-contract-bridge.ts` : appeler le résolveur ; retirer le double calcul ;
- `realization-continuity.ts` : la persistance reçoit la décision ; l'insert implicite cesse ;
- `service.ts` : transmettre la production canonique ; poser `continueChoicesOverride` depuis `recorded` ;
- `NoraConversation.tsx` : aucun comportement nouveau si le serveur a déjà filtré le choix ;
- `cursor-contract-production-tool.ts` : plus tard, alléger la consigne qui exige l'identifiant. Pas dans le même geste que le résolveur, et pas dans ce cycle.

Pas de migration. Les contrats historiques se lisent comme aujourd'hui. Un travail ancien sans identifiant explicite ne gagne pas de rattachement rétroactif.

## 13. Challenge

| Cas | Attendu | Cible proposée | Risque | Preuve plus tard |
|---|---|---|---|---|
| 1. Premier contrat | Une intervention, une version 1 | `first` crée, seulement s'il n'existe pas déjà une mission | Réutiliser à tort une intervention vide | Préparation sans contrat |
| 2. Enrichissement | Nouvelle version du même contrat | `revise` plus la clé ou l'identifiant du contrat ; lieu lu sur le contrat | Confondre avec `same_intervention` et ouvrir une seconde clé | Contrat existant non réalisé |
| 3. Nouveau contrat, même intervention | Version 1 distincte, historique intact | `same_intervention`, lieu résolu, sans filiation | Hériter d'un mauvais lieu | Forme du tour 3, avec un antécédent explicite |
| 4. Nouvelle intervention | Sujet neuf, pas l'intervention précédente | `new_mission` crée ; la mémoire ne s'applique pas | Oublier l'opération et réutiliser le lieu | Deux sujets dans un même travail |
| 5. Correctif | Nouveau contrat filié, même intervention que l'origine, tentative requise | Chemin correctif inchangé dans son exigence | Le résolveur unique mélange correctif et `same_intervention` | Origine et tentative réelles |
| 6. Reprise après refus | Nouvel essai sans doublon | Le refus n'a rien écrit ; l'essai suivant peut résoudre par la mémoire du travail | Croire qu'un refus a laissé un brouillon | Tour refusé puis tour suivant |
| 7. Identifiant omis après un énoncé explicite | Rattachement au lieu déjà nommé | Règle de réutilisation, si arbitrée | Morris la refuse : le cas redevient une clarification par titre | Production du tour 3 et productions 1–2 |
| 8. Changement de sujet, même conversation | Pas d'héritage | `new_mission`, autre identifiant, ou autre travail | Un `CONTINUE` cognitif masque un autre sujet | Relation de travail indépendante |
| 9. Plusieurs contrats, une intervention | Révision nommée ; nouveau contrat si l'opération le dit | La clé du contrat tranche la révision ; l'opération tranche la création | `resolvePreparationContractKey` choisit encore tout seul | Deux clés, une intervention |
| 10. Plusieurs interventions ouvertes | Pas de choix silencieux | Clarification par titre, sauf mémoire explicite non contredite | La mémoire explicite vise un sujet que le Pilote a quitté sans le dire | Deux interventions, aucun antécédent |
| 11. Contradiction | Refus, rien écrit | Origine d'un autre lieu contre le candidat retenu | Un contrôle oublié dans le résolveur unique | Contrat A contre intervention B, même projet |
| 12. Étranger ou clos | Refus | Possession, projet, statut ouvert, avant écriture | L'insert implicite recréait au lieu de refuser ; il disparaît | Identifiant hors projet ; statut clos |
| 13. Mandat modifié | La valeur envoyée remplace | Champ présent, liste vide comprise | Reprendre quand même l'ancien | Liste vide après une liste pleine |
| 14. Reprise sans toucher au mandat | Champ absent repris sur le brouillon non écrit du même travail | Ne pas reprendre le contrat V3 | Reprendre la V3 | Appel sans `publicationOps` après un appel qui les avait |
| 15. Écriture refusée | Pas de bouton d'examen ; motif affiché | `continueChoicesOverride` retire le choix | La prose de la seconde passe contredit encore le fait | Projection du tour refusé |
| 16. Rejeu | Même contrat, pas un second | Opération de continuité déjà en place | Changer la clé casse l'idempotence | Même tour rejoué |

Les capacités déjà livrées ne sont pas rouvertes : continuité sas vers projet, investigation, délégation cognitive, consultation des sources, droits, reprise conversationnelle. Le résolveur lit le travail déjà passé au bridge. Il n'écrit pas dans ces flux. Un impact n'est pas démontré. Il ne faut pas les modifier « au passage ».

Cas non couverts par la cible :

- Nora envoie `same_intervention`, le travail n'a jamais nommé d'intervention, la préparation en a deux. Refus et titres. C'est voulu.
- Nora envoie `publicationOps: []` alors que le Pilote n'a pas demandé de retirer la publication. La cible montre la liste vide. Elle ne la réécrit pas.
- La seconde passe de prose peut encore mal reformuler un fait correct. Le fait affiché et le bouton, eux, suivent l'écriture. On ne promet pas que la prose du modèle soit exacte.

## 14. Contrat de qualification, non écrit ici

Les tests du premier correctif et les dix tests PostgreSQL suivants ont fourni l'identifiant, ou une préparation à une seule intervention, ou un appel direct au bridge. Ils n'ont pas fait traverser le service avec la forme du tour 3 : opération `same_intervention`, aucun identifiant, deux interventions ouvertes, un antécédent explicite dans le même travail, des choix de poursuite, une liste d'opérations vide.

Réutiliser : les tests d'autorité et de contradiction déjà verts sur le candidat, comme filet des cas 11, 12 et 5. Les tests de mandat qui distinguent absent et vide.

Devenus insuffisants seuls : un test qui n'entre pas par `service.ts`, et un test qui injecte toujours `interventionId`.

À ajouter au cycle d'implémentation, pas maintenant :

1. Service réel, fournisseur scripté, arguments de la forme du tour 3, deux interventions ouvertes, antécédent explicite dans le travail. Oracle : une version 1 dans l'intervention nommée, V3 intacte, aucune tentative, aucun droit d'exécution.
2. Le même sans antécédent. Oracle : rien écrit, motif, pas de choix d'examen, titres présents.
3. PostgreSQL : `same_intervention` sans décision de création n'insère pas d'intervention.
4. Liste absente reprise ; liste vide conservée vide ; mandat d'un autre contrat non repris.
5. Projection : choix d'examen si et seulement si `recorded`.
6. Rejeu du même tour : une seule version.
7. Changement de sujet dans le même fil : pas d'héritage.
8. Navigateur sur le fil : la ligne de résultat et le bouton racontent la même chose.
9. Nora LIVE, plus tard, par Morris en RECETTE. Hors du cycle d'implémentation déterministe.

Oracle S1, pour le cycle qui implémentera, si l'arbitrage 1 est oui :

Le Pilote poursuit. Un contrat version 1 brouillon existe dans l'intervention d'éligibilité, avec sa propre identité. Le contrat V3 est intact. Le mandat affiché est celui admis, liste vide comprise, sans permission effective. Nora reçoit le fait. L'interface ne propose l'examen que du contrat écrit. Aucune intervention nouvelle. Aucune tentative. Aucune autorisation. Aucun dispatch.

Ce cycle-ci ne produit aucune de ces preuves. DETERMINISTIC PROVEN n'est pas READY FOR REAL. La reprise LIVE de S1 reste un gate Morris, après implémentation et revue.

## 15. Trajectoire

Un seul cycle d'implémentation ultérieur, après arbitrage. Pas de migration. Pas de bascule RECETTE dans le cycle de conception. Les tests ci-dessus sont le gate de ce cycle futur. Les prompts runtime ne changent pas dans le même commit que le résolveur : d'abord le produit tient sans l'identifiant répété, ensuite la consigne d'outil peut être raccourcie.

Effort relatif : option B est plus large que l'option A sur le diff, et plus petite sur la suite, parce qu'elle retire des chemins. Réversible : le résolveur est un module appelé à un seul endroit ; revenir à l'exigence d'identifiant est un retour de la règle de réutilisation, pas une restauration de schéma.

Blast radius : toute préparation de contrat passe par le bridge. Les parcours révision, premier contrat, nouvelle mission et correctif doivent garder leurs oracles actuels. C'est le risque principal du résolveur unique. Le filet est la suite d'autorité existante, plus les cas 1 à 5 du tableau.

Hors effet : D6, dispatch, Git réel, documents, investigation, délégation.

## 16. Arbitrages Morris

1. Autoriser la réutilisation, dans le seul travail cognitif courant, du dernier `interventionId` explicite de `same_intervention`, quand l'appel suivant l'omet et ne le contredit pas. Recommandation : oui. Sans ce oui, l'option B reste juste, et le tour 3 reste une clarification par titre, pas un enregistrement.

2. Une liste `publicationOps` explicitement vide, sur une reprise, efface les opérations précédemment proposées dans le brouillon non écrit. Recommandation : oui, l'effacer et le montrer. L'autre choix, restaurer les opérations malgré la liste vide, contredit le contrat déjà écrit de l'outil.

Ces deux points ne sont pas décidés par ce cycle.

## 17. Limites

Aucune preuve comportementale nouvelle. Le code lu est celui du HEAD, arbre web égal au SHA servi. Les faits des trois tours viennent du diagnostic `bc465c65`, recevable, non rejoué. La prose exacte de Nora au tour 3 n'est pas réouverte. La seconde passe cognitive peut réussir et rester inexacte : la cible aligne le fait et le bouton, pas la fidélité du modèle. Aucune mesure de coût d'appel n'a été refaite ; le gain visé est de ne pas ajouter d'appel, et de ne pas exiger un champ de plus.

## 18. Verdict

CONTRACT CONTINUITY SIMPLIFICATION — PROPOSAL WITH RESERVES

La réserve n'est pas une cause inconnue. La cause du tour 3 est déjà établie. La réserve est que la simplification recommandée dépend de l'arbitrage 1, et que le mandat vide du tour 3 dépend de l'arbitrage 2.

La proposition n'est pas adoptée. Aucune implémentation n'a eu lieu.

Prochaine action : revue contradictoire ChatGPT, puis arbitrage Morris, puis un contrat d'implémentation distinct.
