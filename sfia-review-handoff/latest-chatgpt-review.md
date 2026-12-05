# Review Pack Full — qualification sémantique et navigation Journal

Date du pack : 05/12/2026 09:23 CET.
Cycle : 08 Delivery. Profil standard. Un macro-lot. Branche unique.
Verdict proposé : DEV DELIVERED WITH RESERVES — READY FOR MORRIS TEST.
N03 reste BLOCKED. Aucune réception DEV anticipée. Aucune livraison RECETTE. Aucune PR. Aucun merge. Aucune adoption. NO RELEASE.

## 1. Mandat et décisions Morris

Morris a validé six corrections dans le même lot, sur la branche déjà ouverte `fix/next-knowledge-semantic-consistency`, à partir de `ae6709af` :

- COR-01 : une incompatibilité conservée dans la mémoire est proposée comme relation D4. Le statut épistémique ne décide pas à lui seul.
- COR-02 : `read_subject_knowledge` restitue les relations admises du sujet.
- COR-03 : une résolution factuelle n'accepte ni une contribution de Nora ni un document qu'elle a produit.
- COR-04 : le conducteur réel enchaîne plusieurs vagues dans un même tour et une même génération.
- COR-05 : la restitution conserve la relation à côté de l'acquis, avec son motif et sa référence.
- COR-06 : « Ouvrir ce message exact » place ce message dans le fil. L'ouverture ordinaire reste en fin de fil.

Ce GO n'autorise ni RECETTE, ni PR, ni merge, ni reprise de Procura, ni migration, ni appel LIVE.

DEV-01 reste PASS sur son scénario. DEV-02 reste PARTIAL. Le jugement spontané LIVE de Nora n'est pas une preuve de ce lot.

## 2. Git Truth Check

Repository : `mcleland147/sfia-workspace`.
Worktree candidat : `/Users/morris/Projects/sfia-wt-next-knowledge-semantic-20261205`.
Branche : `fix/next-knowledge-semantic-consistency`.
HEAD avant le lot : `ae6709af7ec867ca3501706fc540d346f31f6687`.
Parent : `a9e335c37e8e6dc4a31bfdb10a89f11bcb43ae52`.
Parent documentaire : `5660c0bcbc8c377289042b990ac393b33833be40`.
Main distant : `8f8001420818415b9e986c55cf96bb98704b57d4`.
Aucun reset, aucun rebase, aucun force push, aucune nouvelle branche.

Candidat publié :

- SHA : `c572680cc220ba1a8d8aa16ea720be0650aea51f`
- Parent : `ae6709af7ec867ca3501706fc540d346f31f6687`
- Message : `fix(next): complete knowledge qualification and journal navigation`
- Arbre dépôt : `312ab2f271d9faeaee938aab3dd086c689dd32a3`
- Arbre web : `a878d6f401397690be8c48e4cdc1616e797bab53`
- Arbre web/src : `96ae03359ab2aefa6bca69f0e1d31653f0788b76`
- Remote `refs/heads/fix/next-knowledge-semantic-consistency` : le même SHA.
- Worktree propre après le commit. Le répertoire local `.next-rollback-ae6709af` n'est pas versionné.

Lien immuable : https://github.com/mcleland147/sfia-workspace/tree/c572680cc220ba1a8d8aa16ea720be0650aea51f/projects/sfia-studio-next

## 3. Sources consultées

SFIA v2.6, déjà appliqué sur les lots précédents de la même branche : cycle 08, template, garde-fous, pas de changement d'autorité. CKC Delivery détaillé absent. Guidage expérimental. Review Pack Full. Handoff publish-in-cycle.

Next, au candidat `ae6709af` puis dans le diff de `c572680c` :

- `governance/SEF.md`, `roadmap.md`, nommage, environnements, versioning : 0.0.0-dev, schéma 031, NO RELEASE.
- Contrats fonctionnels connaissance, Nora, Journal V4, UX-002.
- As-built Journal, suivi de conduite, delivery-history, dossier de qualification, registre ML5, registre UX.

Handoffs immuables relus par leur SHA, non réécrits :

- Diagnostic initial `a6a6c7ce` blob `e394771c`.
- Premier correctif `53d27b56` blob `7d3749b0`.
- Complément `db895b97` blob `578d84d7`.
- Diagnostic DEV-02 `5dfebb2d` blob `5aa4e9a0`.

Figma n'a pas été ouvert dans cette session. Aucune fidélité pixel n'est revendiquée. Le delta de navigation est celui que Morris a approuvé le 05/12/2026 : le lien vers un message exact est prioritaire sur le retour ordinaire en bas.

## 4. Cause DEV-02, conservée

Projet Equipéo `proj_f25869b4-bb22-4e67-aa82-73e3c3de5446`.
Tour `tcmd_54b51c3e-827a-498b-8a82-28e24eb6292b`.
Messages `msg_6b76b7c6-4a2e-4614-92c3-dd37bf69db3b` et `msg_04baed39-791c-4449-9877-19644d2c38c8`.
Génération `gen_62d72f23-2794-4c75-bfeb-1b3def146c92`.
Sujet `subj_dc464a6d-8acf-4c35-9610-06cefd7036a1`.
Acquis courants `acq_1032a85f-f192-45cc-84f0-9300a8845148` et `acq_539aafad-ea28-4739-ae71-e7593fa869bc`.
Point ouvert `opn_f7ab9003-6be4-477b-a078-f1e65c30ef6b`, toujours OPEN.
Synthèse révision 3 conservée.

Nora avait vu l'incompatibilité dans `replyDraft`. `materialContradiction` était absent. Aucun événement de relation n'a été écrit. Ce n'est pas une migration manquante. Les données Equipéo n'ont pas été modifiées : 27 messages, 12 acquis CURRENT, 0 événement de relation, point ouvert toujours OPEN, après la livraison.

## 5. COR-01 — contrat cognitif

Fichier : `web/src/domains/conversation/nora-adapter.ts`, section MÉMOIRE DURABLE.

La phrase qui excluait une hypothèse du champ des contradictions est remplacée. Le contrat transmis dit maintenant :

- le statut hypothesized, limited ou established ne décide pas à lui seul ;
- deux hypothèses peuvent être incompatibles ;
- une information sur une autre entité, une autre date ou un autre périmètre n'est pas une contradiction ;
- si l'incompatibilité est conservée, Nora émet `parameters.materialContradiction` avec `leftRef`, `rightRef`, `reason`, `disposition:"OPEN"` et `scope` si utile ;
- les références sont des `acq_*` lus ou des intent id du même tour ;
- si l'identifiant manque, lire `read_subject_knowledge` ; s'il manque encore, dire la limite et ne pas inventer d'id ;
- ne pas émettre le champ lorsqu'il n'y a pas d'incompatibilité.

Aucun second appel de modèle. Aucun détecteur lexical. `replyDraft` n'est pas converti en effet. Le schéma reste optionnel : un test de présence du texte ne prouve pas que Nora LIVE émettra le champ.

## 6. COR-02 — lecture du sujet

Fichier : `web/src/domains/conversation/d4-read-tools.ts`.
Projection : `loadKnowledgeRelationStates` dans `knowledge-relations.ts`. Pas de seconde projection.

`read_subject_knowledge` ajoute `relations`, `relationTotal` et `nextRelationOffset`. Chaque relation expose l'identité, les deux acquis et leurs énoncés, le motif, la portée, OPEN ou RESOLVED, CURRENT ou HISTORICAL, la preuve de résolution si elle existe, et la provenance disponible. Page de 8. Si `nextRelationOffset` est renseigné, la couverture est PARTIAL. La lecture ne décrémente qu'un budget d'appel et n'écrit pas.

Le cas de plus de huit relations n'a pas été exécuté. Le cas d'une relation unique l'a été : total 1, offset suivant nul, disposition OPEN, currency CURRENT.

## 7. COR-03 — provenance

Fichier : `web/src/domains/knowledge/knowledge-relations.ts`, fonction `admitConstitutiveResolutionSource`.

Une résolution RESOLVED exige toujours une relation ouverte, une qualification FACTUAL, une justification et des sources citées. Le message du tour n'est pas repris par défaut.

Admission retenue, sans nouvelle table :

- message de rôle `user`, dans le projet et la préparation : admissible ;
- message `assistant` ou `system` : `RELATION_RESOLUTION_SOURCE_NOT_INDEPENDENT` ;
- révision accessible dont la provenance n'est pas une analyse Nora : admissible ;
- révision ou document dont la provenance porte `contributionKind=nora_analysis`, `sourceKind=nora`, ou `source.kind` `ASSISTANT_MESSAGE` / `SAME_TURN_SNAPSHOT` : `RELATION_RESOLUTION_SOURCE_DERIVED` ;
- document sans révision primaire disponible : refusé ;
- source absente : `RELATION_RESOLUTION_SOURCE_UNVERIFIED`.

`NOT_RESOLUTIVE` et `AUTHORITY` laissent la relation ouverte. AUTHORITY ne crée ni HumanDecision ni restriction. Le contrôle déterministe ne juge pas la vérité du texte : un message du Pilote cité peut porter l'information, une qualification NOT_RESOLUTIVE la laisse ouverte.

Aucun STOP documentaire : les révisions D4 existantes suffisent. Leur prise en charge n'a pas été retirée.

## 8. COR-04 — conducteur

Le test `web/tests/integration/knowledge-relation-conduction.pg.test.ts` appelle `postUserMessageAndNora` avec un transport substitué. Une seule qualification contient le sujet, deux acquis en hypothèse, puis une relation qui dépend des deux acquis. Les trois vagues observées écrivent 2, puis 2, puis 1 capitalisation. La génération est `gen-wave-same-turn` pour les trois événements d'observation et pour l'événement `KNOWLEDGE_RELATION_ASSERTED`. L'effet de relation est AVAILABLE, motif `RELATION_OPEN_ADMITTED`, référence `krel:`.

Ce n'est pas deux appels directs à `maybeCapitalizeFromExchange` avec deux générations.

Le scénario négatif « création échouée » et le scénario « acquis admis, relation refusée » sont couverts par le planificateur de vagues déjà testé (`unresolvedAcquisRefBlockReason`, issue partielle). Ils n'ont pas été rejoués comme un second `postUserMessageAndNora`. La synthèse dépendante n'est pas dans le scénario du conducteur de ce lot ; le planificateur refuse de la tenir pour satisfaite si la relation échoue.

## 9. COR-05 — restitution

`recordKnowledgeEffect` n'écrase plus une ligne que si l'intent et le `proposalKind` sont les mêmes. Après l'effet primaire, chaque ligne `knowledge_relation` est enregistrée avec sa référence et son motif.

Les phrases destinées au Pilote ne contiennent pas `krel:` ni `acq_`. Les motifs nouveaux ont une phrase française : contribution de Nora insuffisante, document produit par Nora insuffisant, contradiction déjà ouverte, référence inaccessible. Les codes internes qui n'ont pas de phrase sont omis, pas recopiés.

La reconstitution par `generationId` n'est pas changée. Le test de cycle de vie qui la vérifie a été réexécuté.

## 10. COR-06 — navigation

Cause observée dans le code, avant correction :

- `selectSurface("travail")` poussait une URL sans identifiant de message et pouvait effacer le focus ;
- l'effet d'URL, en voyant Travail sans `message`, remettait `focusMessageId` à vide ;
- le premier layout du fil, sans focus, amenait `scrollTop` à `scrollHeight` ;
- le positionnement utilisait `scrollIntoView` après peinture, puis consommait le focus.

Correction :

- l'URL de cette navigation est `?surface=travail&message=<id>` ;
- le focus est posé dans le même appel que la surface, avant la peinture de Travail ;
- `useLayoutEffect` place `scrollTop` du fil sur le message, une fois par identifiant, et ne le refait pas à chaque poll ;
- une navigation ordinaire sans `message` retire le focus ; le composant du fil est remonté et le comportement de fin de fil s'applique ;
- une réponse asynchrone dont la génération de navigation a changé ne réécrit pas le focus ;
- un message introuvable laisse le statut explicite déjà présent.

Le défilement de fin n'a pas été retiré. Le contrôle de retour en bas et l'envoi volontaire, qui incrémentent `forceStickToken`, restent le chemin de reprise. Ils n'ont pas été recliqués dans cette session.

Le dépliage des acquis n'a pas été modifié. Le libellé « Replier » est toujours dans `ProjectJournal.tsx`.

## 11. Preuve navigateur

Figma non consulté.

Le serveur Playwright `next dev` sur le port 3101 n'est pas devenu prêt : webpack a tenté de parser `agent.d.ts.map` de `@cursor/sdk`. Ce n'est pas le runtime DEV. La preuve viewport a été prise sur `next start` du même source, build e2e isolé, base `sfia_next_e2e`, port 3101, puis le serveur a été arrêté. Le DEV publié est un second `next build` du SHA `c572680c`, sans `STUDIO_E2E`.

Projet isolé `proj_a163aba2-e449-4b03-ace3-396fc2566c35`. Message ancien `msg_9b6e8d97-e073-4eb8-8b89-2a67dd9c14b8`, texte « Message ANCIEN seed — ancre Journal E06-04 pour deep-link exact. » Fil de 43 ou 44 messages. Dernier message : « Message RÉCENT seed — fin de fil pour contraste chronologique. »

Après le clic « Ouvrir ce message exact » depuis la vue partagée :

- URL `?surface=travail&message=msg_9b6e8d97-e073-4eb8-8b89-2a67dd9c14b8`
- message `top` 312, cadre du fil 288–938, donc dans la zone lisible
- `scrollTop` 1082
- distance au bas 3236
- attribut `data-journal-focus` présent
- 2,5 s plus tard : mêmes `scrollTop` 1082 et distance 3236

Après retour Journal puis clic Travail sans identifiant :

- URL `?surface=travail`
- dernier message `top` 848, dans le cadre 288–938
- distance au bas 1
- message ancien `top` -2923, hors de la zone

Le même lien, après le contrôle Agrandir, a de nouveau placé le message ancien à `top` 312 et distance 3236.

Captures locales :

- `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/journal-before-exact-message.png`
- `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/travail-exact-message-focused.png`

La seconde montre le message ancien en tête de la zone visible, suivi des messages seed 1 à 5, pas la fin du fil.

Non exercé dans le navigateur : message hors de la fenêtre locale, deux clics rapprochés, retour Journal pendant le chargement, message d'un autre projet, bouton de retour en bas, envoi, dépliage, clavier. Le code de ces cas est en place pour la génération de navigation et le message introuvable. Ils ne sont pas déclarés PASS.

## 12. Fichier créé — contenu

`projects/sfia-studio-next/web/tests/integration/knowledge-relation-conduction.pg.test.ts`

Le fichier appelle `postUserMessageAndNora` avec une qualification à quatre intentions. Les deux acquis sont `epistemic: "hypothesized"`. La relation dépend de `rule-a` et `rule-b` et porte `materialContradiction` OPEN. Le test exige le statut COMPLETE, un effet `knowledge_relation` AVAILABLE de motif `RELATION_OPEN_ADMITTED`, une référence `krel:`, un événement dont `generationId` vaut `gen-wave-same-turn`, puis `readSubjectKnowledge` qui retourne une relation OPEN CURRENT, total 1, `nextRelationOffset` nul.

Résultat exécuté : PASS, 392 ms puis 802 ms au second passage. Observations : trois `d3.turn.knowledge_capitalisation` de la même génération, volumes 2, 2 et 1.

## 13. Fichiers modifiés — sections

Produit :

- `nora-adapter.ts` : deux puces Contradiction matérielle et Résolution.
- `d4-read-tools.ts` : paramètre `relationOffset`, page, payload `relations`.
- `knowledge-relations.ts` : parse des champs de résolution, état enrichi, `admitConstitutiveResolutionSource`.
- `service.ts` : clé de dédoublonnage intent + proposalKind, boucle d'enregistrement des relations.
- `knowledge-effect-restitution.ts` : phrases des nouveaux motifs.
- `page.tsx` : `message` dans l'URL, focus posé avec la surface, garde de génération.
- `NoraConversation.tsx` : `useLayoutEffect` sur `scrollTop` du fil.
- `journal-v4-parcours.spec.ts` : l'oracle d'URL et de viewport est écrit. Le serveur `next dev` de Playwright n'a pas démarré, donc ce spec n'est pas une preuve exécutée.

Documentation, entrées ajoutées sans réécrire les verdicts historiques : roadmap, conducteur, contrat technique du Journal, UX Travail, contrat Journal, as-built Ensemble 06, suivi, delivery-history, dossier de qualification, registre ML5, registre central UX.

## 14. Oracles

Sémantique, base `sfia_next_e2e` sauf mention :

- QA-S01 PASS. Test réexécuté « compatible constraints coexist ». Aucune contradiction lexicale.
- QA-S02 PASS pour le contrat et l'admission. Les deux acquis du conducteur sont des hypothèses et la relation OPEN est admise. L'émission LIVE n'est pas prouvée.
- QA-S03 PASS déterministe. Le conducteur extrait et admet la relation. Ce n'est pas une garantie LIVE.
- QA-S04 PASS. Le test unitaire d'un tour banal produit zéro proposition.
- QA-S05 PASS sur référence invalide. Le test de cycle de vie refuse une source `msg_not_in_this_project`. Le planificateur ne fournit pas l'identifiant d'une intention échouée.
- QA-S06 LIMITE. Aucune ligne n'a été antidatée. L'admission ne filtre pas sur la date de création. Les acquis du test satisfont les mêmes invariants qu'un acquis antérieur au mécanisme. Equipéo n'a pas été muté pour produire cette preuve.
- QA-S07 PASS. Le test « survives silence » a été réexécuté.
- QA-S08 PASS. `readSubjectKnowledge` retourne la relation ouverte et les énoncés.
- QA-S09 PASS pour l'outil. L'appel est fait hors du contexte initial du tour. Nora LIVE n'a pas été observée en train d'appeler l'outil.
- QA-S10 NON EXÉCUTÉ pour une page partielle. Le cas d'une seule relation expose total et offset nul.
- QA-S11 PASS pour l'admission étrangère, test « cannot cross projects » réexécuté. Une lecture d'un sujet d'un autre projet n'a pas été un cas séparé.
- QA-S12 PASS. Paris et Lyon restent distincts ; seule une référence explicite supersède.

Résolution :

- QA-R01 PASS. Message `assistant` : `RELATION_RESOLUTION_SOURCE_NOT_INDEPENDENT`. La relation reste ouverte jusqu'à la source primaire.
- QA-R02 PASS. `NOT_RESOLUTIVE` : `RELATION_RESOLUTION_NOT_QUALIFIED`.
- QA-R03 PASS. Message du Pilote cité, relation résolue, événement RESOLVED présent, décisions inchangées.
- QA-R04 PASS. Révision dont la provenance est `sourceKind: message` et le message du Pilote : AVAILABLE, projection des contradictions ouvertes à 0, état RESOLVED encore lisible.
- QA-R05 PASS. Révision `sourceKind: nora` et `contributionKind: nora_analysis` : `RELATION_RESOLUTION_SOURCE_DERIVED`.
- QA-R06 PASS. Source absente : `RELATION_RESOLUTION_SOURCE_UNVERIFIED`.
- QA-R07 PASS. AUTHORITY : `RELATION_AUTHORITY_REQUIRES_D6`. Aucune HumanDecision ni restriction ajoutée.
- QA-R08 PASS. Le test « established without an independent source stays a hypothesis » a été réexécuté.

Conduction et restitution :

- QA-C01 PASS. Vrai conducteur, trois vagues, une génération, relation persistée.
- QA-C02 PASS au planificateur. Un `postUserMessageAndNora` dont la création échoue n'a pas été ajouté.
- QA-C03 PASS au planificateur unitaire « failed relation is partial ». Pas de second tour conducteur.
- QA-C04 PASS. Référence, motif et état AVAILABLE dans l'effet du conducteur.
- QA-C05 PASS. Les refus de résolution ne passent pas la projection à une contradiction fermée.
- QA-C06 PASS. Le test de reconstitution par génération a été réexécuté.
- QA-C07 LIMITE. Le court-circuit d'idempotence est dans l'admission. Un rejeu conducteur du même tour n'a pas été ajouté dans ce lot.
- QA-C08 PASS. Le test de supersession concurrente a été réexécuté.
- QA-C09 PASS au planificateur. La synthèse n'est pas une quatrième intention du test conducteur.
- QA-C10 PASS. La suite d'admission documentaire et D7 a été réexécutée : document sans contrat, contrat DRAFT sans dispatch.
- QA-C11 PASS. Les compteurs de décisions et la restriction D6 du test Journal restent inchangés.

Navigation :

- QA-U01 PASS. Fin de fil observée, distance au bas 1.
- QA-U02 PASS. Message déjà présent dans le fil chargé, placé dans le viewport.
- QA-U03 NON EXÉCUTÉ. Le fil d'épreuve charge les messages du scénario ; le chemin de récupération d'un message absent n'a pas été isolé.
- QA-U04 PASS. Position stable après 2,5 s.
- QA-U05 NON EXÉCUTÉ.
- QA-U06 NON EXÉCUTÉ. La garde de génération est dans le code.
- QA-U07 NON EXÉCUTÉ dans le navigateur. Le refus inter-projet de l'API n'a pas été recliqué.
- QA-U08 NON EXÉCUTÉ.
- QA-U09 NON EXÉCUTÉ. Aucun appel LIVE.
- QA-U10 PASS sur la vue partagée, et le lien après Agrandir a produit la même position. L'attribut de layout agrandi n'a pas été relu séparément.
- QA-U11 PASS sur le retour observé : le sujet et l'échange de référence étaient encore affichés.
- QA-U12 NON EXÉCUTÉ dans le navigateur. Le markup « Replier » n'a pas été modifié.
- QA-U13 NON EXÉCUTÉ.

## 15. Tests exécutés

PASS :

- `knowledge-relation-conduction.pg.test.ts`
- `knowledge-relation-lifecycle.pg.test.ts`, y compris le nouveau cas Nora / document dérivé / révision primaire
- `knowledge-semantic-consistency.pg.test.ts`
- `journal-d4-revisions.pg.test.ts`
- `capability-effect-admission.pg.test.ts`
- unitaires `knowledge-relation-lifecycle`, `knowledge-effect-restitution`, `journal-cognition`, `journal-editorial-density`, et les cas du fichier de conduction sauf un

ÉCHEC préexistant, non introduit par ce diff : `d4-record-knowledge-conduction.test.ts` attend le texte `vise ≤220` dans `nora-adapter.ts`. Ce texte est déjà absent à `ae6709af`. Il n'a pas été restauré. Les autres cas de ce fichier passent.

`next build` du SHA publié : succès. ESLint et TypeScript passent dans ce build. Des warnings préexistants restent.

Playwright `journal-v4-parcours.spec.ts` : non exécuté jusqu'au vert, serveur `next dev` non prêt. L'assertion de viewport a été ajoutée pour la prochaine exécution du harness.

Les cinq échecs C4/C5 n'ont pas été rejoués. Ils ne sont pas dans le diff.

## 16. Publication et runtime

DEV SOURCE PUBLISHED — REMOTE VERIFIED.

DEV livré depuis ce SHA :

- URL http://127.0.0.1:3100
- PID 2048, remplaçant 77669
- Build `8P6Gx1WBTmLxo4F7l71dn`
- cwd du processus : le web du worktree candidat
- PostgreSQL 5433 / `sfia_next_dev`
- login HTTP 200
- schéma non migré, toujours 031
- version 0.0.0-dev
- rollback local du build précédent : `.next-rollback-ae6709af`, build `AwX5Vyi2Ll3v8ICF01Wuz`

RECETTE inchangée :

- URL http://127.0.0.1:3200
- PID 33403
- Build `XMT3gYy4lti5CIgYu3bWO`
- cwd `/Users/morris/Projects/sfia-wt-next-recette-005ae2a5/projects/sfia-studio-next/web`
- login HTTP 200
- Procura : 2 documents, 8 acquis CURRENT, contrat `tctr_916d77f8-c56c-4881-a074-610afe7e2819` DRAFT version 1

Aucun appel Nora, OpenAI, WEB ou Cursor SDK LIVE pendant le lot.

## 17. Régularisation des preuves des lots précédents

Cette section ne réécrit pas les verdicts. Elle rappelle les preuves qui manquaient aux handoffs Full antérieurs.

`a9e335c3`, parent `5660c0bc`, message `fix(next): keep Journal contradictions qualified and explicit`.

- Le détecteur lexical et `findSupersedeCandidate` ne sont plus l'autorité.
- Les relations sont des événements `KNOWLEDGE_RELATION_ASSERTED` et `KNOWLEDGE_RELATION_RESOLVED` sur `knowledge_subject_events`, payload version 1, identifiant `krel:`.
- Le dépliage d'un acquis long affiche l'aperçu replié et, ouvert, le texte intégral une fois.
- Les tests PostgreSQL de coexistence, de contradiction admise et de supersession explicite existent depuis ce commit et ont été réexécutés sur `c572680c`.

`ae6709af`, parent `a9e335c3`, message `fix(next): complete knowledge relation lifecycle and admission`.

- La résolution exige FACTUAL et `resolutionSourceIds`. Le message ambiant du tour n'est plus une preuve.
- Les vagues se passent `priorConfirmedAcquisByIntent`.
- La reconstitution filtre sur `generationId`.
- La supersession et l'admission reprennent le verrou `FOR UPDATE`.
- Le test de deux supersessions concurrentes a été réexécuté sur `c572680c`.
- La réserve de ce complément était que `read_subject_knowledge` n'avait pas été modifié. Elle est traitée par `c572680c`. La phrase historique du suivi qui disait le contraire est conservée comme historique.

## 18. Réserves

Inhérentes à l'absence de LIVE, distinctes d'un défaut applicatif ouvert :

- Nora LIVE peut encore omettre `materialContradiction`.
- Le choix des références et l'appel de `read_subject_knowledge` en LIVE ne sont pas observés.
- L'appréciation de suffisance des sources reste le jugement de Nora.

Réserves de preuve de ce lot :

- oracles navigateur U03, U05, U06, U07, U08, U09, U12 et U13 non exécutés ;
- page partielle des relations non exécutée ;
- pas de ligne antidatée pour QA-S06 ;
- pas de rejeu conducteur d'idempotence ;
- Playwright `next dev` non prêt à cause du source map `@cursor/sdk` ;
- test unitaire `vise ≤220` toujours rouge, préexistant ;
- Figma non relu ;
- C4/C5, révocation, WEB/PDF, identité des outils, modèle appliqué, délégation LIVE, Git LIVE, FinOps, qualification D7/N05 et ruleset Next non traités.

Aucun défaut applicatif bloquant n'a été laissé ouvert dans les scénarios exécutés. Equipéo et Procura n'ont pas été mutés.

## 19. Verdict

DEV DELIVERED WITH RESERVES — READY FOR MORRIS TEST

Le candidat `c572680c` est publié, construit et servi en DEV. Le conducteur substitué admet une contradiction entre deux hypothèses dans une vague ultérieure du même tour. La lecture du sujet la restitue. Une contribution de Nora ne la clôt pas. Le message exact du Journal a été placé dans le viewport, et l'ouverture ordinaire reste en fin de fil.

N03 reste BLOCKED. DEV-02 n'est pas requalifié. La réception LIVE appartient à Morris.

## 20. Instruction pour ChatGPT

Avant de répondre à Morris, lire ce handoff au SHA et au blob publiés, puis le code `c572680cc220ba1a8d8aa16ea720be0650aea51f` sur `fix/next-knowledge-semantic-consistency`.

Vérifier la filiation `5660c0bc` → `a9e335c3` → `ae6709af` → `c572680c`, les six corrections, l'absence de migration, la correspondance du build `8P6Gx1WBTmLxo4F7l71dn` avec ce SHA, et les oracles non exécutés.

Ne pas requalifier DEV-02. Ne pas reprendre N03-02. Ne pas préparer RECETTE avant la réception DEV. Morris décide.
