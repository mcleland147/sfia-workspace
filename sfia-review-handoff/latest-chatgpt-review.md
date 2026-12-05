# Review Pack Full — diagnostic D5/D6, formalisation des arbitrages

Date : 05/12/2026, 13:25 CET.
GO Morris consommé : diagnostic comparatif read-only N03-03. Aucune correction, aucun tour Nora, aucune mutation.
Cycle 9 — QA / validation. Profil CRITICAL. CKC `04-qa-validation.md` v0.1.0 candidate, blob `9d9970d611dbb6e52297ac215604d3a08e87e738`, autorité d'exécution nulle.
Macro-lot candidat, non validé : mobilisation cognitive des capacités de gouvernance du Pilote.

Verdict : N03-03 GOVERNANCE DIAGNOSTIC COMPLETE — ROOT CAUSE ESTABLISHED — REMEDIATION PROPOSED — READY FOR CHATGPT REVIEW AND MORRIS DECISION.

N03-03 reste BLOCKED. N03-04 ON HOLD. Aucune HumanDecision créée. STOP avant correction.

## 1. Git Truth Check

Worktree lu et servi : `/Users/morris/Projects/sfia-wt-next-knowledge-semantic-20261205`.
Remote : `mcleland147/sfia-workspace`.
Branche : `fix/next-knowledge-semantic-consistency`.
HEAD local et distant : `8d2d1b398bc1a33d06d8be6bee38c498ac368f81`.
`origin/main` : `5806a810d351bcdf097d4679a61509f1b97aa0bd`.
`bcb9365d` est ancêtre de HEAD. Arbre `projects/sfia-studio-next/web` de HEAD = arbre de `bcb9365d` = `cc12b43a5a74d50a9c835ad9039656dffe9ec88e`.
Diff produit de ce cycle : aucun. Non suivis conservés : trois répertoires `.next-rollback-*`.
Checkout `main` local divergent non utilisé et non synchronisé.
Handoff de départ : `d9d086503ec08c9382afe7d739b9796eaac1734c`, blob `489089ef`.

## 2. Environnements

ENV ROUTING COMPLETE — READ ONLY.

Les trois tours sont sur la même lane. DEV `5433` / `sfia_next_dev` ne contient ni ces messages, ni Procura, ni Intervenio.

RECETTE : `http://127.0.0.1:3200`, PID 50055, cwd du worktree candidat, build `yXK9mZxCEnv10DppuYQrI`, source servie `bcb9365d`, PostgreSQL 16.16, base `sfia_next_recette_ml4`, port 5434.
Table `realization_continuity_operations` présente : schéma 031 appliqué. Version produit attendue `0.0.0-dev`. NO RELEASE. NOT ADOPTED.
Lectures en `BEGIN READ ONLY`. Aucun redémarrage.

## 3. Causes, séparées

A — PROUVÉ. Le tour d'arbitrage n'a produit aucune intention `d6.human_decision`. Cinq intentions `d4.record_knowledge` ont été appliquées. Procura n'a aucune HumanDecision. Le Journal Décisions est vide parce qu'aucun acte D6 n'a été demandé au propriétaire, pas parce qu'une décision persistée serait masquée.

B — PROUVÉ. Le tour de formalisation a renvoyé une sortie structurée. La validation locale l'a rejetée entièrement : `PILOTAGE_OPERATION_REQUIRED:decision-validation-dsi`. Le statut durable est UNKNOWN. Aucune commande, aucune décision, aucun acquis nouveau. Le rejet porte sur l'enveloppe complète, pas sur une intention isolée.

WEB du tour B — PROUVÉ, et indépendant de l'échec. Les compteurs du tour sont `TOOL_WEB_SEARCH:0`, `TOOL_WEB_OPEN:0`, `TOOL_INTERNAL_READ:0`. Le texte « Lectures effectuées » reprend les sources déjà présentes dans le travail cognitif, injectées comme `priorSourceObservations`. Ce n'est pas une nouvelle recherche, et ce n'est pas la cause du UNKNOWN.

C — PROUVÉ. Intervenio a qualifié `d5.pilotage_command` / `TRANSITION_CYCLE`. Le propriétaire D5 a créé la HumanDecision en effet de la transition. Ce chemin n'emprunte pas `RECORD_DECISION`. Il ne démontre pas qu'un arbitrage métier autonome est formalisé.

## 4. Cas A — Procura, arbitrage

Projet `proj_5b3c6334-f42a-44cd-b157-17e50ca04256`, conversation `conv_2ab58e41-17cd-41fe-9b87-4e7506239cb4`.
Message Pilote `msg_34792973-f25c-4cd8-a969-64b275be6580`, 2026-12-05 11:43:44Z (12:43 CET).
Réponse `msg_4317297b-783c-4505-be00-60e52c4bafb3`, COMPLETE, 11:44:22Z.
Tour `tcmd_57ea5375-efd6-41f7-93fa-da40d8db85e4`, opération `op_6a42a884-7b92-4706-9de6-995f8b45013c`, génération `gen_b0f15dab-5e28-4b62-ac55-40890c309efd`.
Travail `cgw_d2b8d07a-d2c2-4602-97f6-8cda300acac6`, repris, révision 15, cause `AWAIT_PILOT`.
Qualification QUALIFIED. `humanDecisionCreated=false`. `pilotageEffect=null`.
Tentative `att_6827d4a1f8c7660e`, SUCCESS, `structured_non_stream_finalOutput`.
Modèle demandé `gpt-6.1-terra`, effort `medium`, motif `RESOURCE_CONTINUITY_HOLD`. Modèle appliqué `UNVERIFIED`.

Intentions, toutes `d4.record_knowledge` / `REQUEST_EFFECT`, sujet `subj_bafeeadd` :

- `synthese-regles`, SUBJECT, epistemic demandé `established` ;
- `regle-dsi`, ACQUIS, `established` ;
- `regle-auto-approbation`, ACQUIS, `established` ;
- `catalogue-v1`, ACQUIS, `established` ;
- `conciliation-restante`, OPEN_POINT, `limited`, révision du point existant.

Activité : deux lectures documentaires, puis cinq effets connaissance. Aucune phase décision.

Persisté à 11:44:22Z :

- `acq_5ab935c7` validation DSI, `HYPOTHESIS`, epistemic `hypothesized`, CURRENT ;
- `acq_136cafec` interdiction d'auto-approbation, `HYPOTHESIS`, CURRENT ;
- `acq_4f9ecb5c` catalogue hors V1, `HYPOTHESIS`, CURRENT ;
- synthèse `ksr_4fad62c3`, révision 4 ;
- `opn_a4880065` toujours OPEN, `updated_at` 11:44:22Z ;
- relation `krel:acq_2254a70d:acq_ed05f1af` inchangée, `KNOWLEDGE_RELATION_ASSERTED`, OPEN, depuis 11:39:32Z.

Le motif de capitalisation des trois acquis est `FACT_PROMOTION_REFUSED_NO_INDEPENDENT_SOURCE`. L'écriture a réussi en hypothèse. « Le Pilote décide » dans le texte n'est pas une HumanDecision.

HumanDecision Procura : 0. Business commands depuis 11:43Z : 0. Contrats techniques créés : 0. `tctr_916d77f8` reste DRAFT v1. Documents : 2. Aucun cycle Procura.

Hypothèses A2 à A6 écartées par l'absence d'intention D6, de commande et de ligne `human_decisions`.

## 5. Cas B — Procura, formalisation UNKNOWN

Même projet et conversation. Même travail cognitif, révision 17, cause `TECHNICAL_FAILURE_RESOURCES`.
Message Pilote `msg_1d75bdc1-18cf-4bb8-bd7f-c3f2f14d12a3`, 11:48:54Z (12:48 CET).
Réponse `msg_40c40e98-fbd6-45cc-8a40-b511c4cde0fb`, UNKNOWN, 11:49:14Z.
Tour `tcmd_217af93d-230f-4900-a471-1465effda717`, opération `op_1c7d07d2-c456-4e73-a170-4f6797dda1c7`, génération `gen_1010d13e-f483-493f-b06c-695c45d09ed8`.
Tentative `att_1c1d346b42c76bed`, outcome UNKNOWN, note exacte :

`structured_non_stream_finalOutput|QUALIFICATION_PILOTAGE_OPERATION_REQUIRED:decision-validation-dsi`

`finalOutput` était présent. Le fournisseur a donc renvoyé une enveloppe. Elle a échoué dans `validateNoraTurnQualification`, pas dans le parse JSON, pas par timeout, pas par plafond outillé.

Qualification stockée : `UNAVAILABLE`, intentions vides, `humanDecisionCreated=false`.
Acquis créés après 11:48Z : 0. Décisions : 0. Commandes : 0. Contrats nouveaux : 0.
Activité du tour : orientation, puis « Résultat du tour inconnu ». Aucun événement de source.

La charge utile brute de l'intention `decision-validation-dsi` n'est pas conservée. On sait seulement qu'une intention de capacité D5 ou D6, en `REQUEST_EFFECT`, n'avait pas `pilotageOperation`. L'identifiant rend `d6.human_decision` probable, non stocké comme champ. On ne sait pas s'il y avait plusieurs intentions avant le premier rejet. Cardinalité : NON OBSERVÉ.

Le texte UI cite trois pages WEB PARTIAL (Yale, UMGC), deux documents CONSULTED et un document PARTIAL, puis des URL DISCOVERED. Ces références sont déjà dans le checkpoint révision 15, avant ce tour. `run-nora-cognitive-turn.ts` passe `work.state.sources` en `priorSourceObservations`. Le journal d'outils est amorcé avec ces sources. Le message d'échec les présente comme lectures du tour. Les compteurs FinOps du tour restent à zéro outil. La recherche WEB n'a pas causé le UNKNOWN.

Intention de travail encore portée par le checkpoint : « Intégrer les arbitrages du Pilote… ». Reste à faire : comparer les scénarios, et arbitrer les seuils. Le tour de formalisation a repris ce travail au lieu d'ouvrir une formalisation isolée. Cela explique le contexte, pas le code de rejet.

## 6. Cas C — Intervenio, témoin

Projet `proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0`, conversation `conv_c1b3fe4e-1553-4fd7-afdd-c343a6541155`.
Message `msg_5c989db4-e756-4598-b4c4-98d59c9bc130`, 11:51:25Z (12:51 CET).
Réponse `msg_da1f099f-d6cf-4e6b-9e9d-2da21133f09e`, COMPLETE, 11:52:02Z.
Tour `tcmd_5d6b2859-affe-466d-9052-0f382967df0f`, génération `gen_3d5e1cc9-e7a5-48aa-8310-2a80b3e6708e`.
Travail neuf `cgw_2a8e824a-c2ab-4196-85b4-cded75d7d4f9`, non repris. Modèle demandé `gpt-6-luna`, `RESOURCE_CONTINUITY_DEFAULT`.

Une intention : `transition-vers-conception-fonctionnelle`, `d5.pilotage_command`, `REQUEST_EFFECT`, `pilotageOperation=TRANSITION_CYCLE`, `cycleType=CADRAGE`, `toCycleType=CONCEPTION_FONCTIONNELLE`.

Commande `bcmd_c12258d5-2a28-4f18-8f78-4e09534e2de9`, APPLIED.
Décision `dec_9b52bedf-1f22-4c54-afec-885d46ca9a74`, kind `TRANSITION_CYCLE`, state `APPLICABLE`, scope `PROJECT`, source `USER_MESSAGE` / `msg_5c989db4`.
`object_ref` = `cyc_8b0b91ce-307b-4397-b341-fcf62cd07b6a->CONCEPTION_FONCTIONNELLE`.
Énoncé : « À la demande explicite actuelle du Pilote, faire passer le cycle actif de CADRAGE à CONCEPTION_FONCTIONNELLE. »

Cycles :

- `cyc_8b0b91ce` CADRAGE CLOSED, ouvert par `dec_25acedf7` le 2026-12-03, clos par la décision de transition. Objectif historique : « Finalité métier à préciser — CADRAGE ».
- `cyc_369cbdee` CONCEPTION_FONCTIONNELLE ACTIVE. Son objectif stocké est la phrase de transition, pas une finalité de conception.

Décision d'ouverture `dec_25acedf7`, kind `OPEN_CYCLE`, state toujours `APPLICABLE`, `object_ref=CADRAGE`. Elle n'a pas été révisée. Le cycle, lui, est CLOSED.

Outils WEB de ce tour : 0. Deux effets de pilotage affichés. Aucun D4 écrit par ce tour dans les tables lues pour Procura. Pas d'effet D7.

## 7. Matrice

| | A Procura | B Procura | C Intervenio |
|---|---|---|---|
| Lane | RECETTE 3200 | RECETTE 3200 | RECETTE 3200 |
| Tour | tcmd_57ea5375 | tcmd_217af93d | tcmd_5d6b2859 |
| Message | msg_34792973 | msg_1d75bdc1 | msg_5c989db4 |
| Demande | arbitrage à prendre en compte | enregistrer les arbitrages comme décisions | démarrer la conception |
| Cycle actif | aucun | aucun | CADRAGE, puis transition |
| Travail | cgw_d2b8d07a repris | même travail | cgw_2a8e824a neuf |
| Capacité émise | 5 × d4.record_knowledge | intention D5/D6 sans opération, puis enveloppe vidée | d5.pilotage_command |
| Mode | REQUEST_EFFECT | REQUEST_EFFECT puis UNAVAILABLE | REQUEST_EFFECT |
| Admission | D4 appliqué | rejet validation, aucun dispatch | TRANSITION_CYCLE appliqué |
| D4 | 3 hypothèses, synthèse 4, point ouvert | aucun | non concerné |
| D5 | aucun | aucun | CLOSE + OPEN |
| D6 | 0 | 0 | 1 TRANSITION_CYCLE |
| D7 | contrat historique inchangé | inchangé | non concerné |
| WEB ce tour | 0, deux lectures D4 | 0 outil ; sources anciennes réaffichées | 0 |
| Issue | COMPLETE | UNKNOWN | COMPLETE |

Premier écart A/C : à la qualification. A n'émet pas de capacité de gouvernance. C émet une opération D5 typée, et le propriétaire crée la décision.

Premier écart B/C : à la validation de qualification. B n'atteint ni le dispatch ni le service. C a le champ `pilotageOperation`.

## 8. Chaîne de code

Instruction, `nora-adapter.ts` 252 et 1415. La mémoire D4 est autonome et « n'est pas une HumanDecision ». D6 n'est autorisé qu'en `REQUEST_EFFECT` sur demande explicite. Le seul mode d'emploi nommé est `PROPOSE_TRAJECTORY` (ligne 1417). Aucune phrase n'exige `d6.human_decision` + `pilotageOperation=RECORD_DECISION` + `statement` pour un arbitrage structurant. La consigne « tu ne crées jamais de HumanDecision » (ligne 224) est vraie pour Nora, mais elle ne dit pas que Studio le fait si l'intention typée est complète.

Validation, `semantic-qualification.ts` 528-531 et 645-650. `PILOTAGE_CAPS` = D5 et D6. Si `REQUEST_EFFECT` et `pilotageOperation` absent : `PILOTAGE_OPERATION_REQUIRED:<id>`. Le premier échec rejette toute l'enveloppe (`validateNoraTurnQualification`). `effectIntents` ne renvoie rien si le statut n'est pas QUALIFIED (ligne 739).

`pilotageOperation` est optionnel dans le schéma partagé (ligne 134). Le SDK peut donc accepter l'objet, puis Studio le refuse. Le préfixe `QUALIFICATION_` est ajouté dans `nora-adapter.ts` vers 1725.

Échec affiché, `nora-adapter.ts` 2019-2055. Si la qualification est UNAVAILABLE et que le journal contient des sources, le texte devient « Réponse structurée indisponible — acquis observés uniquement ». Le journal est amorcé ligne 1147 avec `priorSourceObservations`, alimenté ligne 2009 de `run-nora-cognitive-turn.ts` par `work.state.sources`.

Propriétaire D6 documentaire, `pilotage/service.ts` 1373-1389. `RECORD_DECISION` insère une HumanDecision sans exiger de cycle actif. `conversation-authority.ts` 426-434 envoie `statement`, sinon l'objectif, sinon le message. Plusieurs intentions sont prévues par le tableau `intents` et par `qualified-effect-conduction.ts`. Le chemin existe. Il n'a pas été atteint dans A ni B.

Propriétaire du témoin, `pilotage/service.ts` 1050-1064. `TRANSITION_CYCLE` exige un cycle actif, ferme la source, ouvre la cible, et insère une HumanDecision `TRANSITION_CYCLE` dont `objectRef` est `<id du cycle clos>-><type cible>`. Ce n'est pas `RECORD_DECISION`.

Titre Journal, `journal-editorial.ts` 163-175. Un `objectRef` d'au plus 80 caractères, d'au plus 12 mots, qui ne commence pas par `dec_`, `msg_`, `proj_` ou `cmd_`, devient le titre. `cyc_…->CONCEPTION_FONCTIONNELLE` passe ce filtre. D'où l'intitulé technique.

Objectif du nouveau cycle, `cycle-objective-display.ts` 7-31 et `service.ts` 1085. Une phrase opérationnelle d'ouverture est filtrée. « Faire passer le cycle… » ne l'est pas. Elle a été stockée comme finalité de `CONCEPTION_FONCTIONNELLE`.

Statut EN VIGUEUR : `ProjectJournal.tsx` affiche EN VIGUEUR pour `APPLICABLE`. L'ouverture de cadrage reste `APPLICABLE` après clôture du cycle. L'acte n'est pas réécrit. Le cycle CLOSED est une autre ligne. Le libellé ne dit pas que l'effet de cycle est consommé.

Contrat produit lu : `decisions-et-gouvernance-du-pilote.md`. RG-GOV-001 catégories non interchangeables. RG-GOV-002 arbitrage clair recevable sans formulaire. RG-GOV-005 acte rattaché à l'expression du Pilote. RG-GOV-006 le mot décision ne suffit pas. RG-GOV-008 Nora ne décide pas. RG-GOV-009 conservation durable. RG-GOV-010 historique non réécrit. RG-GOV-029 le GO de cycle n'autorise pas Cursor. RG-KNOW-008 et la résolution D4 : FACTUAL seulement, AUTHORITY laisse la relation ouverte. Le tour A est conforme à cette dernière règle. Il n'est pas conforme à RG-GOV-002 et RG-GOV-009, parce que l'arbitrage clair n'a pas de registre D6.

## 9. FinOps observé

Modèle appliqué : UNVERIFIED partout. Coût USD non calculé ici. Couverture PARTIAL ou UNKNOWN selon la ligne. Pas de dépassement de budget global enregistré comme cause.

A — génération de qualification, une ligne non nulle : `gpt-6.1-terra`, entrée 15913, sortie 213, raisonnement 31, total 16126, 1 requête. Lectures internes 2, WEB 0. Durée d'une ligne de corrélation 3494 ms sur une sonde antérieure `gpt-6-luna`.

B — sonde `gpt-6-luna` 1098 / 116 / 65. Puis `gpt-6.1-terra` 15885 / 92 / 14 et 16917 / 939 / 154. Durée de génération observée 16782 ms. Outils 0. Le coût inutile est cet appel fournisseur, pas une campagne WEB.

C — `gpt-6-luna`, lignes non nulles jusqu'à entrée 24036, sortie 2134, raisonnement 1301, total 26170. WEB 0. Durée de génération 29766 ms. Usage estimé : non. Usage inventé : non.

## 10. Couverture existante

Présent, statique : `RECORD_DECISION` dans les tests de conduction quand `pilotageOperation` est déjà fourni (`e1-ensemble-b5-b6.test.ts`, `qualified-effect-conduction.test.ts`). Persistance propriétaire couverte hors conversation LIVE (`ml4c-auth-reconciliation.pg.test.ts`). Aucun test ne cite `PILOTAGE_OPERATION_REQUIRED`. Aucun test de ce dépôt ne verrouille « un arbitrage naturel sans le mot magique produit RECORD_DECISION ». Le témoin Intervenio est une observation LIVE de transition, pas une réception N04.

Aucune suite exécutée dans ce cycle.

## 11. Réserves UX du témoin

A. Titre = `objectRef` technique. Défaut de projection, prouvé. L'énoncé français existe en base et n'est pas choisi.

B. Ouverture de cadrage encore APPLICABLE / EN VIGUEUR alors que le cycle est CLOSED. Le statut D6 est cohérent avec RG-GOV-010 : l'acte n'est pas révoqué. Le libellé ne distingue pas l'acte valide de l'effet de cycle consommé. Ce n'est pas une donnée d'autorité fausse. C'est une restitution ambiguë.

C. Finalité du cycle de conception = phrase de transition. Donnée mal qualifiée à l'écriture, parce que le filtre opérationnel ne reconnaît pas cette phrase. Prouvé.

Ces trois points ne bloquent pas la formalisation D6. Ils ne sont pas levés.

## 12. Remédiation proposée, non exécutée

Capacité manquante : le Pilote exprime un arbitrage structurant, ou demande de l'enregistrer, et le retrouve comme HumanDecision opposable, à côté de la mémoire D4, sans que la contradiction historique soit effacée.

Causes à corriger ensemble, parce que le même conduit les produit, sans les confondre :

1. Recette positive, du même type que `PROPOSE_TRAJECTORY` : arbitrage clair, auteur Pilote, objet et portée établis → intention `d6.human_decision`, `REQUEST_EFFECT`, `pilotageOperation=RECORD_DECISION`, `statement` borné. Plusieurs arbitrages distincts → plusieurs intentions. La capitalisation D4 peut coexister. Ne pas déclencher sur le seul mot « décision ». Ne pas créer la décision depuis une synthèse Nora.
2. Ne plus annuler toute l'enveloppe lorsqu'une intention de pilotage n'a pas d'opération. Rejeter cette intention, conserver les intentions valides, ou rendre une clarification. Ne pas inventer `RECORD_DECISION` à partir de l'identifiant.
3. Le message d'échec ne doit pas présenter `priorSourceObservations` comme des lectures du tour lorsque les compteurs d'outils sont à zéro.

Propriétaire : D3 qualification et instructions, puis le propriétaire D6 déjà en place. Pas de nouvelle table. Pas de nouveau moteur. `RECORD_DECISION` n'exige pas de cycle. Ne pas élargir D7. Ne pas résoudre la relation D4 par AUTHORITY. Ne pas promouvoir les hypothèses en faits.

Fichiers concernés si Morris retient ce lot : `nora-adapter.ts`, `semantic-qualification.ts`, éventuellement la restitution d'échec du même fichier, tests unitaires de validation et de titre. Le service `RECORD_DECISION` et `TRANSITION_CYCLE` restent les oracles. Intervenio ne doit pas régresser.

Réserves non bloquantes, même lot seulement si le diff reste petit : titre qui ignore un `objectRef` `cyc_` ; filtre de finalité qui laisse passer une phrase de transition ; libellé EN VIGUEUR d'un acte d'ouverture dont le cycle est clos. Sinon, réserve explicite.

Preuves discriminantes futures, sans campagne élargie :

- arbitrage naturel qualifié avec `RECORD_DECISION` et `statement`, sans cycle actif, une décision APPLICABLE, source = message Pilote ;
- deux arbitrages, deux décisions ;
- intention D6 sans `pilotageOperation` : zéro décision, et les intentions D4 valides du même tour ne sont pas détruites si la correction le prévoit ;
- échec de qualification : les sources historiques ne sont pas étiquetées comme lectures du tour ;
- transition Intervenio-like toujours APPLIED, une décision `TRANSITION_CYCLE`, cycle source CLOSED.

## 13. Reprise N03, non exécutée

Ne pas recréer Procura. Ne pas rejouer N01, N02, N03-01, N03-02. Ne pas effacer les tours COMPLETE et UNKNOWN. Ne pas fabriquer rétroactivement une HumanDecision à partir des trois hypothèses : leur provenance est une capitalisation, et l'épistémique stocké est `hypothesized`.

Après correction, le Pilote redit l'arbitrage, ou confirme explicitement l'enregistrement en citant le message `msg_34792973` comme acte source, si le propriétaire vérifie que ce message est bien le sien dans la conversation. Le tour UNKNOWN `msg_1d75bdc1` ne contient pas le contenu des règles ; il ne suffit pas comme énoncé. La relation de contradiction reste ouverte. N03-04 révisera le dossier existant sans supprimer v1. N04 reste une transition de cycle dans Procura, sous un GO distinct. Le témoin Intervenio sert de non-régression D5, pas de réception N04.

## 14. Garde-fous et décisions Morris

Aucune modification produit. Aucun commit projet. Runtimes non redémarrés. Données Procura et Intervenio non mutées par ce cycle.
Fake/Real : pas de nouveau LIVE. Preuve = lectures SQL, qualification stockée, code au SHA servi. Claims interdits : DETERMINISTIC PROVEN, READY FOR REAL, CORRECTED, ADOPTED.

Décision demandée : retenir ou ajuster le lot unique « recette RECORD_DECISION + rejet ciblé + restitution honnête des sources », avec les trois réserves UX Intervenio dedans ou dehors. Pas de mandat de correction tant que Morris ne l'a pas tranché.

## 15. Fichiers de ce cycle

Produit créé : aucun. Produit modifié : aucun.
Pack local : `.tmp-sfia-review/chatgpt-review.md`. Handoff : seul fichier Git autorisé, publié à part.
