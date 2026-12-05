# Review Pack Full — diagnostic résiduel DEV-02

Date : 05/12/2026, 10:30 CET.
Cycle 09 — QA / validation. Profil standard. Lecture seule.
Verdict : DIAGNOSTIC COMPLETE WITH RESERVES.
DEV-02 reste PARTIAL. DEV-03 reste ON HOLD. DEV-04 reste NOT RUN. N03 reste BLOCKED.
Aucune modification produit. Aucune réception. Aucun appel fournisseur.

## 1. Mandat

Morris a observé, après le candidat `c572680c`, deux anomalies sur Equipéo :

- COR-05 : le Journal montre une contradiction ouverte, et le même tour affiche à la fois un échec et un succès d'enregistrement de contradiction.
- COR-06 : « Ouvrir ce message exact » ne place toujours pas le fil sur le message demandé. L'ouverture ordinaire de Travail en fin de fil fonctionne.

Diagnostic conjoint. Pas de construction.

## 2. Git et environnement

Worktree `/Users/morris/Projects/sfia-wt-next-knowledge-semantic-20261205`.
Branche `fix/next-knowledge-semantic-consistency`.
HEAD `c572680cc220ba1a8d8aa16ea720be0650aea51f`.
Parent `ae6709af7ec867ca3501706fc540d346f31f6687`.
Arbre dépôt `312ab2f271d9faeaee938aab3dd086c689dd32a3`.
Arbre web `a878d6f401397690be8c48e4cdc1616e797bab53`.
Arbre web/src `96ae03359ab2aefa6bca69f0e1d31653f0788b76`.
Main distant `8f8001420818415b9e986c55cf96bb98704b57d4`.
Statut : propre, hors le répertoire local non versionné `.next-rollback-ae6709af`. Aucun diff produit.

DEV : http://127.0.0.1:3100, PID 2048, build `8P6Gx1WBTmLxo4F7l71dn`, cwd le web du candidat, PostgreSQL 5433 / `sfia_next_dev`, schéma 031, `0.0.0-dev`. Login 200 au contrôle initial.
RECETTE : http://127.0.0.1:3200, PID 33403, build `XMT3gYy4lti5CIgYu3bWO`, cwd du worktree `131f4eac`. Non utilisée.
Handoff précédent : `c7bf8a6d31687b84b0e2d3c3944fb40384e56881`, blob `332d8f020bc26b94881cb4e9108ee00d027dfd70`.

ENV ROUTING COMPLETE.

## 3. Sources lues

CKC `04-qa-validation.md`, version 0.1.0, statut candidate, section Finalité. Guidage expérimental.
Code au SHA `c572680c` :

- `web/src/domains/conversation/service.ts`, enregistrement des effets vers 2984–3037 et séparation `capitalisation` / `capitalisationAttempted` vers 5482.
- `web/src/domains/conversation/pilotage-effect-aggregate.ts`, `crossCapOutcomeFromCapitalisations` vers 132–168.
- `web/src/domains/conversation/knowledge-effect-restitution.ts`, phrases et faits d'activité.
- `web/src/domains/conversation/activity-labels.ts`, `worstFoldedState` vers 354–362 et groupe « Production et validation ».
- `web/src/domains/knowledge/knowledge-relations.ts`, contrôle de projet vers l'admission, `provenanceMarksNoraAnalysis` vers 261–275, `admitConstitutiveResolutionSource` vers 277.
- `web/src/hooks/useNoraThreadScroll.ts`, effet `forceStickToken` vers 127–133.
- `web/src/app/projects/[projectId]/page.tsx`, état `forceStickToken` et incrément à l'envoi vers 391 et 3125.

PostgreSQL `sfia_next_dev`, transactions `BEGIN READ ONLY` puis `ROLLBACK`.

## 4. Tour LIVE

Distinct du DEV-02 initial de 07:31 UTC.

- Pilote `msg_4a8f120f-e624-4fcf-9851-8cb1f332523e`, 05/12/2026 08:43:18 UTC.
- Nora `msg_82b9f06e-0aeb-4880-82c5-550fa65b332a`, 08:44:07 UTC.
- Tour `tcmd_fcfff246-3ae0-44f3-9470-83ece8c7c909`.
- Opération `op_135d221f-4ff6-4414-8a97-31aea43c905a`.
- Génération `gen_5fed1cf4-f85b-4110-8785-fd06be3f0416`.
- Statut du tour : COMPLETE.
- `workDisposition` persisté : AWAIT_PILOT.
- `humanDecisionCreated` : false. `preparedContract` : null. `documentSave` : null.
- Décisions et contrats créés après 08:43 UTC sur Equipéo : 0 et 0.

Qualification QUALIFIED, quatre intentions `d4.record_knowledge` REQUEST_EFFECT, sans dépendance.

1. `transfer-subject`, SUBJECT `subj_dc464a6d-8acf-4c35-9610-06cefd7036a1`, avec `materialContradiction` OPEN. Gauche `acq_1032a85f-f192-45cc-84f0-9300a8845148`. Droite `acq_539aafad-ea28-4739-ae71-e7593fa869bc`. Portée « Transferts d'équipements entre établissements ». Motif : la validation systématique du responsable du parc est incompatible avec une validation par le référent d'origine sans ce responsable.
2. `transfer-scenario`, ACQUIS sur le même sous-sujet, `supersedesAcquisId` `acq_7db71890-29ca-4905-a91c-667a31e1967a`.
3. `parent-subject`, SUBJECT `subj_7107ee1e-d5fc-4e01-ab9f-d8d30e7f742f`, avec une autre `materialContradiction` OPEN. Gauche `acq_6007c1e2-712a-4b3a-aee6-3478d91e1c5c`. Droite `acq_539aafad`. Motif : l'exclusivité de l'équipe centrale est incompatible avec une validation locale autonome.
4. `parent-transfer-question`, OPEN_POINT sur le sujet parent.

`contradictions[]` décrit la même tension en texte d'investigation. Ce tableau ne crée pas la relation.

## 5. Persistance

Une seule relation a été créée.

Événement `sev_3987bbf3c92acf196644fde4`, `KNOWLEDGE_RELATION_ASSERTED`, 08:44:07 UTC, sujet `subj_dc464a6d`, projet Equipéo, disposition OPEN, relation `krel:acq_1032a85f-f192-45cc-84f0-9300a8845148:acq_539aafad-ea28-4739-ae71-e7593fa869bc`. Aucun `KNOWLEDGE_RELATION_RESOLVED`.

Acquis :

- `acq_1032a85f` et `acq_539aafad` restent CURRENT, sous-sujet, projet Equipéo.
- `acq_a42374bc-cd4a-4c9f-a500-03c50eb382e4` créé CURRENT et supersède `acq_7db71890`, passé SUPERSEDED.
- `acq_6007c1e2` reste CURRENT. Sujet parent. `project_id` nul. Préparation `prep_d58911ab-bd5c-4ee1-87db-07c0d9485d75`. Créé le 03/12/2026. Le sujet parent a aussi un `project_id` nul. Le sous-sujet porte le projet Equipéo.

Synthèses écrites : parent `ksr_15a1717c-9bfe-4f8e-9fb3-18cc30264afa` révision 2 ; sous-sujet `ksr_0a8e2b43-904a-44a5-a829-72657338d667` révision 4.

Points ouverts : `opn_f7ab9003-6be4-477b-a078-f1e65c30ef6b` toujours OPEN sur le sous-sujet. Nouveau point `opn_07025fdb-3081-45cf-8255-11e9cae4e8a6` OPEN sur le parent. Ce n'est pas un rejeu du point existant.

## 6. Cause COR-05 — confirmée

`capitalisationAttempted` contient huit lignes. La ligne manquante de la liste confirmée est :

`parent-subject` / `knowledge_relation` / FAILED / `RELATION_FOREIGN_PROJECT` / sans identifiant.

La relation du sous-sujet est AVAILABLE / `RELATION_OPEN_ADMITTED`.

Le code, `service.ts`, calcule un résultat agrégé par intention avec `crossCapOutcomeFromCapitalisations`. Pour un SUBJECT, les lignes de sujet, de synthèse et de relation comptent ensemble. Une ligne AVAILABLE et une ligne FAILED donnent PARTIAL. Le motif retenu pour la ligne agrégée est celui de la ligne bloquante, ici `RELATION_FOREIGN_PROJECT`. Une seconde ligne enregistre ensuite la relation elle-même.

Les six effets persistés produisent exactement les six phrases observées, parce que les codes `RELATION_*` non prévus dans `pilotFacingReason` sont effacés par le filtre des codes techniques :

| Intention | Sujet | Opération | Résultat propriétaire | Motif | Persistance | Phrase |
|---|---|---|---|---|---|---|
| parent-subject | parent | sujet agrégé | PARTIAL | RELATION_FOREIGN_PROJECT | synthèse révision 2 écrite | Résultat partiel pour la mise à jour du sujet. LIMITED |
| parent-subject | parent | relation | FAILED | RELATION_FOREIGN_PROJECT | aucune relation | L'enregistrement de la contradiction a échoué. FAILED |
| parent-transfer-question | parent | point ouvert | APPLIED | — | opn_07025fdb créé | Question ouverte enregistrée. DONE |
| transfer-scenario | sous-sujet | acquis | APPLIED | SUPERSEDES acq_7db71890 | acq_a42374bc CURRENT | Connaissance enregistrée. DONE |
| transfer-subject | sous-sujet | sujet | APPLIED | — | synthèse révision 4 | Mise à jour du sujet enregistrée. DONE |
| transfer-subject | sous-sujet | relation | AVAILABLE | RELATION_OPEN_ADMITTED | un événement OPEN | La contradiction est enregistrée et reste ouverte. DONE |

FAILED et DONE ne sont pas la même relation. DONE est la paire du sous-sujet, réellement persistée. FAILED est l'autre proposition, sur l'intention du parent, refusée par D4.

Le refus est réel. `admitMaterialContradiction` compare `project_id` des deux acquis au projet du tour avant de comparer les sujets. `acq_6007c1e2` a un `project_id` nul, donc le motif est `RELATION_FOREIGN_PROJECT`. Les deux acquis ne sont pas du même sujet : même avec un projet renseigné, le refus suivant serait `RELATION_SUBJECT_MISMATCH`. Le motif affiché est donc un refus propriétaire, mal nommé, et la phrase n'explique pas quelle paire a échoué.

LIMITED vient de ce PARTIAL agrégé, alors que la synthèse du parent a bien été écrite. COMPLETE est le statut du tour conversationnel, pas la réussite de chaque effet. L'historique « Echec » et « Production et validation / Non abouti » viennent de `worstFoldedState` : une opération FAILED l'emporte. `workDisposition` reste AWAIT_PILOT dans la qualification.

Hypothèse réfutée : une même relation annoncée deux fois, une fois en échec et une fois en succès.
Hypothèse confirmée : deux relations, plus un agrégat qui colle l'échec de la relation du parent sur la mise à jour du sujet parent.
Hypothèse non retenue comme cause unique : un défaut seulement visuel. L'échec D4 existe.

## 7. Cause COR-06 — mécanisme identifié, reproduction de la session Morris non mesurée

`forceStickToken` vit dans la page. Il augmente à l'envoi et survit au changement de surface. Au remontage de Travail, l'effet vers 127–133 de `useNoraThreadScroll.ts` s'exécute dès que le jeton est supérieur à zéro. Il ne consulte pas `focusLock`. Il remet `journalNavSuppressRef` à faux et appelle `scrollToBottom`, qui programme encore des passes `requestAnimationFrame` vers le bas. Le positionnement du message exact, fait dans un `useLayoutEffect`, peut donc être écrasé après peinture.

La preuve navigateur du delivery précédent a été prise dans une session neuve, jeton à zéro. Elle ne couvrait pas un envoi déjà fait. Cela correspond à l'usage de Morris : il a envoyé le message, puis il a ouvert le Journal.

Dans ce cycle :

- Le Journal Equipéo a été vu, sujet Transferts ouvert, contrôles « Ouvrir ce message exact » présents pour deux échanges du 3 décembre.
- Le clic Travail ordinaire a changé l'URL en `?surface=travail`.
- La mesure de `scrollTop` par CDP a été interrompue.
- Au snapshot suivant, la page affichait « Session non autorisée ». Aucune reconnexion n'a été faite. Aucun message n'a été envoyé.

| Scénario | Résultat |
|---|---|
| NAV-01 | URL ordinaire atteinte. Position du dernier message NON OBSERVÉE. |
| NAV-02 à NAV-08 | NOT RUN. |

La cause Morris n'est donc pas rejouée dans le viewport. Elle est la seule rupture du code qui explique qu'une session ayant déjà envoyé un message revienne en bas, alors qu'une session neuve place le message. Elle n'est pas déclarée reproduite.

## 8. Réserve COR-03 — confirmée par lecture

`provenanceMarksNoraAnalysis` retourne faux si la provenance est absente, vide ou illisible. `admitConstitutiveResolutionSource` accepte ensuite une révision AVAILABLE dès que ce marquage est faux. `provenanceFactuallyVerified` contrôle l'existence et le statut, pas le caractère primaire. Une provenance inconnue peut donc aujourd'hui autoriser une résolution factuelle. Aucune résolution n'a été tentée pour le vérifier en base.

## 9. Complément proposé, non exécuté

Un seul complément sur `fix/next-knowledge-semantic-consistency`, sans migration et sans réécriture d'Equipéo.

1. Séparer le résultat du sujet de celui de la relation. Une synthèse écrite reste un succès. Une relation refusée reste un échec distinct, avec le sujet ou la paire en langage métier, sans identifiant brut et sans dire que la contradiction enregistrée a échoué.
2. Ne pas coder un `project_id` nul, sur la même préparation et le même propriétaire, comme un projet étranger. Si les sujets diffèrent, le motif est l'écart de sujet.
3. Ne rejouer `forceStickToken` qu'à l'incrément qui suit un envoi, pas à chaque remontage de Travail. Un lien de message exact reste prioritaire.
4. Refuser une résolution dont la provenance documentaire est absente ou illisible.

Tests à prévoir : agrégat sujet plus relation refusée ; remontage avec jeton déjà positif et focus présent ; révision sans provenance. Non-régression : ouverture ordinaire en bas, envoi volontaire en bas, relation ouverte du sous-sujet, refus FACT, D6 et D7.

## 10. Préservation

Aucun fichier versionné modifié. Aucun message envoyé. Aucune écriture PostgreSQL. Equipéo et Procura non mutés par ce diagnostic. La session navigateur n'a pas été reconnectée.

## 11. Verdict

DIAGNOSTIC COMPLETE WITH RESERVES

COR-05 est démontré sur le tour `tcmd_fcfff246`. COR-06 est le mécanisme du jeton de fin de fil rejoué au remontage ; la mesure viewport après envoi n'a pas été obtenue. La réserve de provenance inconnue est établie par le code. Morris arbitre le complément. Pas de construction dans ce cycle.
