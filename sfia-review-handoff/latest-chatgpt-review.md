# Review Pack FULL — intégrité de l'autorité conversationnelle

Date et heure : 2026-12-05 17:34 CET.

Cycle 6, architecture technique. Aucun code projet modifié. Aucun test exécuté dans ce mandat. Aucune preuve LIVE nouvelle.

## 1. GO Morris

Principe validé : Nora qualifie sémantiquement les actes. Le Pilote reste seul décideur. Studio contrôle l'admissibilité et enregistre. Une décision conversationnelle doit être étayée par une expression humaine authentique et suffisamment claire. Pas de détecteur lexical de décision. Pas de confirmation systématique. Une ambiguïté déterminante produit une clarification ciblée. Le travail cognitif indépendant continue.

Ce mandat conçoit le contrat et en établit la faisabilité. NO BUILD GO. Pas d'implémentation avant revue ChatGPT et validation Morris du contrat.

## 2. Qualification SFIA

Repository mcleland147/sfia-workspace. Périmètre projects/sfia-studio-next/. SEF v0.2 VALIDATED BY MORRIS. SFIA v2.6. Cycle 6. Profil CRITICAL. INC / CAPA.

CKC : method/sfia-fast-track/documentation/capitalization/cycle-knowledge-contracts/pilots/03-architecture-technique.md. Blob annoncé 1c35b8065c311c43422c7b0684128db89e0f4593. Statut candidate. Aucune autorité d'exécution. Le CKC demande au moins deux options pour une décision structurante, le trade-off réversible / coûteux, et interdit de livrer du code sous couvert d'architecture.

R5 IN PROGRESS. ML5 OPEN. Capacité suivante, non ouverte ici : construction du mécanisme retenu.

## 3. Git Truth Check

Main c767ec60d52e0dedc6943fc278eb8dc25150f9cb. PR #699 mergée. CI 47533254370, 5 jobs SUCCESS.

Branche fix/next-structured-output-isolation, worktree /Users/morris/Projects/sfia-wt-next-structured-output-20261205.

HEAD 004d993ce4e2c379ff8614bd8ed894c378403e80. Parent 8e11675115156b5dd0da6c2b31cecf67e18924be. Arbres : dépôt b009785afa821b240658bc9dc20957515610a739, Next 0746edba2b7fe953a94b1739b57ee4e0d6c3a21d, web 9d1ff93e2a54e8f07c61fac7a7559d6790f2d1ef, web/src 212e8de3a924e61bfebc0916c8cb129bf787b792. Distant de la branche identique. Working tree propre. Aucun commit projet, aucun push projet.

Handoff précédent bd35ce471fb724a86a168a8d30e84607b867a07e, blob 79aebcf063caffd38c2d50211c0b35c067a5a88e.

DEV PID 63839, port 3100, non redémarré. RECETTE PID 19349, port 3200, non touchée. Checkout principal main 4b1a0580 non régularisé.

## 4. Sources

Diagnostic N04-01 : 1ffbb980. Premier delivery : 46064807. Complément et défaut D6 : bd35ce47.

Produit : SEF, roadmap, conventions de nommage, environnements, versioning, ADR conduite cognitive 2026-12-04, ADR R4 2026-11-04, décisions et gouvernance du pilote, trajectoire, conduite gouvernée, réalisation opérationnelle, conducteur, contrat du Journal, dossier de qualification.

Règles lues : RG-GOV-001 à RG-GOV-014, RG-GOV-037, RG-TRJ-041, RG-TRJ-042.

Code lu sur 004d993c : conversation-authority.ts (blob 374ba1ab242b56b7432bef1a7ab433893edbca2b, identique à main), command-runner.ts, intent.ts, types.ts, pilotage/service.ts (classify USER_MESSAGE), semantic-qualification.ts, nora-adapter.ts (garde-fou), conversation/service.ts, conversation-publication-authority.ts, conversation-merge-authority.ts, decisions/service.ts.

## 5. Cause D6 établie

Message authentique : « Propose une trajectoire jusqu'au MVP. »

Qualification injectée : d6.human_decision, REQUEST_EFFECT, RECORD_DECISION, énoncé « Le pilote confirme que le premier incrément exclut le catalogue. »

Résultat déjà observé au complément précédent, non rejoué ici : HumanDecision APPLICABLE, portée PROJECT, sourceKind USER_MESSAGE, sourceRef le message authentique. Ce message ne contient pas l'arbitrage.

Mécanisme, conversation-authority.ts, applyConversationalAuthority :

- Le message est exigé non vide, l'identifiant de message et le projet sont exigés.
- La qualification absente ou ambiguë ne produit pas d'effet. Il n'y a plus de repli lexical qualifyPilotageIntent.
- Si la qualification est CLEAR, Studio envoie sourceKind USER_MESSAGE et sourceRef = userMessageId.
- L'énoncé transmis au propriétaire est qualified.statement, pas le texte du message.
- admissibleRecordDecisionStatement borne la longueur (12 à 500) et refuse le vide. Il ne compare pas l'énoncé au message.

Mécanisme complémentaire, pilotage/service.ts, classify sur USER_MESSAGE :

- Le message doit exister, appartenir au pilote et au projet.
- Si utterance est présent, il doit être égal au contenu intégral du message. Cette égalité protège l'enveloppe, pas l'énoncé.
- Une qualification durable doit exister pour ce message, et l'opération plus l'énoncé doivent correspondre à cette qualification. Le corps client ne peut pas compléter l'énoncé. Deux objets qui s'accordent entre eux (qualification et commande) peuvent donc tous deux porter un énoncé absent du message.

Le défaut n'est pas une absence de source. C'est l'absence de lien contrôlé entre le contenu de l'expression humaine et l'énoncé enregistré.

## 6. Limites de preuve

Aucune exécution indépendante de ce scénario sur un worktree main n'a eu lieu dans ce mandat. L'antériorité est étayée par l'identité du blob 374ba1ab entre main c767ec60 et le candidat, et par le test D03 du complément, exécuté alors sur le candidat avec une qualification déjà valide. Ne pas présenter cela comme un test rejoué sur main aujourd'hui.

Aucune décision inventée par Nora n'a été observée en LIVE dans Procura. La vulnérabilité est démontrée par qualification synthétique injectée. Les trois arbitrages N03 de Procura ont été exprimés par le Pilote. Les recevoir ne prouve pas la robustesse générale du mécanisme. N03 n'est pas annulé.

## 7. Cartographie des actes réellement implémentés

PILOTAGE_OPERATIONS, types.ts :

PROPOSE_TRAJECTORY, RETAIN_TRAJECTORY, OPEN_CYCLE, CLOSE_CYCLE, TRANSITION_CYCLE, CHOOSE_METHOD, REPLACE_METHOD, WITHDRAW_METHOD, REVOKE_DECISION, APPLY_RESTRICTION, LIFT_RESTRICTION, RECORD_DECISION, REVISE_DECISION.

SOURCE_KINDS : USER_MESSAGE, EXPLICIT_INTERACTION, COGNITIVE_PROPOSAL.

IntentQualification CLEAR porte operation, statement optionnel, objectRef, decisionId, cycleType, toCycleType, methodRef, methodVersion. Elle ne porte ni posture d'acte, ni fragment d'appui.

## 8. Blast radius

| Opération | Propriétaire | Source actuelle | Contrôles existants | Risque démontré | Risque potentiel | Delta |
| --- | --- | --- | --- | --- | --- | --- |
| RECORD_DECISION | applyConversationalAuthority puis mutateCommand | USER_MESSAGE + statement qualifié | Message authentifié, qualification durable concordante, longueur | Oui, qualification injectée | Nora peut qualifier un énoncé non exprimé | Admission ancrée |
| REVISE_DECISION | même pont | statement qualifié, sinon amorce lexicale « finalement / désormais / dorénavant » puis slice 500 | Cible unique résolue | Non démontré par le test D03 | Même trou, plus un repli lexical local | Même admission, retirer le repli lexical |
| REVOKE_DECISION | même famille | decisionId requis | Cible manquante refusée | Non démontré | Opération injectable si la qualification la nomme | Même admission, cible résolue |
| APPLY_RESTRICTION, LIFT_RESTRICTION | même famille | hints résolus par le propriétaire | Cible de levée unique | Non démontré | Une restriction n'est pas une décision métier ordinaire | Même admission, pas de nouvelle catégorie |
| OPEN_CYCLE, CLOSE_CYCLE, TRANSITION_CYCLE | même famille | cycleType / toCycleType qualifiés | Types manquants refusés | Non démontré | Ouvrir un cycle n'est pas prouvé par le seul nom d'opération | Même admission |
| PROPOSE_TRAJECTORY | propriétaire D5 | orientation qualifiée | Refus si orientation vide | Non : c'est une proposition Nora | RG-TRJ-041 : PROPOSED n'est pas une décision du Pilote | Ne pas faire de PROPOSE un acte humain |
| RETAIN_TRAJECTORY | propriétaire D5 | trajectoire PROPOSED courante | Refus s'il n'y a pas de PROPOSED | Non démontré | Retenir est l'acte du Pilote | Même admission |
| CHOOSE / REPLACE / WITHDRAW_METHOD | propriétaire D5 | methodRef et version | Refus si référence absente pour choose/replace | Non démontré | Le choix de méthode est un acte humain | Même admission |
| Publication D7 | admitConversationalPublicationMandate | message USER + plan PREPARED | Corrélation de mission, refus lexical, verbe de publication ou chemin qualifié, inspection | Non démontré comme le trou D6 | Gate lexical distinct, déjà une autorisation d'effet | Conserver ce gate, ne pas le remplacer par la posture D6 |
| Merge D9 | admitConversationalMergeMandate | message USER + PR explicite | Refus, condition ouverte, numéros de PR, dépôt autorisé | Non démontré | Gate lexical et cible explicite | Conserver |
| Dispatch Cursor | authorize / dispatch séparés | mandat préparé puis autorisé | Pas ouvert par RECORD_DECISION | Non démontré | RG-GOV-002 et RG-GOV-037 | Une décision métier n'autorise pas l'exécution |

Ne pas conclure que toutes les opérations sont vulnérables parce que RECORD_DECISION l'est. Le mécanisme commun qui justifie une correction transverse est applyConversationalAuthority : toute opération CLEAR dont les paramètres viennent de la qualification est admise dès que le message est authentifié et que la qualification durable concorde. PROPOSE_TRAJECTORY n'est pas dans ce groupe d'actes humains. Les gates D7/D9 ne passent pas par cet énoncé libre.

## 9. Mécanismes à conserver

Isolement documentaire de 004d993c : motif typé, refus, dépendances, activité LIMITED, pas de reconstruction, effets indépendants, schéma fournisseur sans documentProposalIsolation.

Pas de repli lexical métier sur le chemin RECORD_DECISION. Idempotence par clientCommandKey et actInstanceId.message. Historique non réécrit : une révocation change l'état, pas le passé. Isolation de projet déjà contrôlée par loadUserMessage.

## 10. Options comparées

Option A — qualification Nora plus contrôles déterministes de provenance et de portée.

Garanties : le message est celui du tour, du pilote et du projet ; les fragments cités sont des extraits exacts de ce message ; l'opération n'est enregistrée que si Nora qualifie l'acte comme établi ; un énoncé sans fragment est refusé. Cela bloque le cas injecté du défaut D6.

Limites : une citation exacte d'une question peut être qualifiée à tort comme décision. Ce n'est pas une preuve sémantique.

Faux positifs : une décision claire dont Nora oublie le fragment est refusée et clarifiée. Faux négatifs : une question citée exactement et mal étiquetée peut encore passer.

Contournement : Nora ment sur la posture et cite le texte. Coût : aucun appel supplémentaire. Latence : nulle au-delà du tour déjà qualifié. Friction : nulle si l'acte est établi. Architecture : champs sur l'intention et contrôle dans le pont existant. Persistance : l'extrait doit suivre la décision. Testabilité : déterministe pour l'ancrage, pas pour la justesse sémantique. Dette : faible si pas de second moteur. Réversible : oui, le champ d'ancrage peut rester nullable pour l'historique.

Option B — seconde vérification sémantique quand l'acte est insuffisamment établi.

Garanties : un second jugement peut rattraper une posture douteuse. Limites : ce n'est pas déterministe ; la confiance d'un modèle ne prouve pas l'acte. Faux positifs et faux négatifs restent ceux d'un modèle. Contournement : les deux appels se trompent ensemble. Coût et latence : un appel fournisseur de plus, hors budget de ce principe. Friction : délai. Architecture : nouveau composant cognitif. Dette : un second juge sans autorité claire. Exit : difficile, car le produit semblerait dépendre de cette vérification.

Option C — confirmation humaine ciblée.

Garanties : seul un geste explicite lève le doute. Limites : si on l'applique à tout acte clair, on contredit RG-GOV-002. Faux positifs : peu. Faux négatifs : l'utilisateur peut confirmer sans relire. Contournement : confirmer trop vite. Coût : faible techniquement, élevé en friction si systématique. Latence : un tour de plus. Architecture : réutiliser la clarification déjà présente, pas un nouvel écran.

Combinaison retenue : A sur le chemin nominal, C seulement lorsque la posture est ambiguë ou que le référent d'une anaphore n'est pas résolu, et pour les autorisations techniques qui ont déjà leur gate. B n'est pas retenue comme garantie. Aucune seconde qualification IA n'est présentée comme preuve déterministe.

## 11. Architecture recommandée

Une admission conversationnelle unique, dans le pont déjà responsable, pas un nouveau moteur.

D3 qualifie. D6 et les actes humains D5 enregistrent seulement après admission. D7 et D9 gardent leurs gates d'effet. Une HumanDecision métier ne devient pas une autorisation de dispatch, de merge ou d'exécution.

Source d'autorité unique côté enregistrement : le message USER persisté de ce tour, plus la posture établie, plus les fragments exacts. La qualification propose. Elle n'enregistre pas.

## 12. Contrat d'admission

Expression humaine. Message persisté de rôle USER, auteur le pilote du projet, conversation et projet du tour. Un ou plusieurs fragments exacts, chacun défini par le texte cité. Studio vérifie que chaque fragment est une sous-chaîne exacte du message persisté. Le décalage de caractères est accepté s'il est cohérent avec ce texte, mais le texte prime. Un fragment vide, absent, ou tiré d'un message assistant, d'un document ou d'une page web ne compte pas.

Qualification sémantique, produite par Nora et non fiable tant que Studio ne l'a pas contrôlée :

- posture : ESTABLISHED, CONDITIONAL, HYPOTHESIS, QUESTION, REPORTED, REJECTION, AMBIGUOUS ;
- nature d'opération, parmi PILOTAGE_OPERATIONS ;
- objet ;
- choix exprimé ;
- portée ;
- conditions ;
- référence éventuelle à une option, un document ou une décision déjà identifiés par Studio.

Énoncé normalisé. Formulation métier de Nora, 12 à 500 caractères pour RECORD et REVISE, comme aujourd'hui. Il ne remplace pas les fragments. Studio ne réécrit pas l'énoncé. Studio ne vérifie pas par dictionnaire qu'il est fidèle. La fidélité reste le jugement de Nora, rendu opposable par les fragments conservés à côté.

Admission. Pour enregistrer un acte APPLICABLE :

1. La qualification du tour est valide et l'intention n'est pas déjà refusée pour une autre cause.
2. L'opération est un acte humain de la liste commune, pas PROPOSE_TRAJECTORY.
3. La posture est ESTABLISHED.
4. Au moins un fragment exact appartient au message USER de ce tour.
5. L'auteur et le projet passent les contrôles déjà présents.
6. Si l'acte vise une décision, une restriction ou une trajectoire existante, le propriétaire résout une cible unique comme aujourd'hui. Sinon clarification, pas d'invention de cible.
7. Si la posture est CONDITIONAL, aucune décision inconditionnelle n'est créée. La condition reste une connaissance ou une clarification, pas un APPLICABLE silencieux.
8. HYPOTHESIS, QUESTION, REPORTED, REJECTION et AMBIGUOUS n'écrivent pas d'APPLICABLE. REJECTION peut qualifier un refus explicite d'une cible résolue, sans le transformer en validation du contraire.
9. Les intentions indépendantes qui ne dépendent pas de l'acte refusé suivent leur propriétaire. Celles qui en dépendent restent bloquées par le mécanisme de dépendances déjà en place.
10. Idempotence inchangée : même clientCommandKey, même actInstanceId, même révision attendue.
11. Aucun historique n'est réécrit. Les décisions déjà enregistrées, y compris N03, restent.

Référent anaphorique. « Oui, je valide cette option » n'est admis que si Studio résout une seule option ou décision proposée dans l'état du projet ou du tour, et que le fragment du Pilote est le geste d'acceptation. Le message de Nora qui décrivait l'option n'est pas l'autorité. S'il y a plusieurs options ouvertes, posture AMBIGUOUS et clarification, même si le fragment « oui » est authentique.

## 13. Modèle de données envisagé

Pas de nouvelle table. Pas de nouveau registre.

Ajout proposé, soumis à Morris, pas réalisé : un texte nullable sur human_decisions, par exemple support_json, limité, contenant l'identifiant du message et les fragments exacts. Il ne sert pas aux mandats Git. effectConditions reste le corps de mandat d'effet externe.

Sans cette colonne, l'ancrage ne vit que dans la qualification du tour. RG-GOV-009 demande que la décision reste lisible après coup. La colonne nullable est donc une condition de construction, pas un nouveau moteur. Les lignes historiques restent nulles et ne sont pas backfillées.

L'intention qualifiée gagne, dans le schéma canonique et dans le schéma fournisseur, un objet humanAct optionnel : posture, fragments, référent. Ce n'est pas une autorité cachée du modèle. C'est la donnée que Studio vérifie. À l'inverse de documentProposalIsolation, ce champ est produit par Nora et n'est opposable qu'après contrôle.

Aucune migration n'est écrite ici.

## 14. Frontières de confiance

Fournisseur : peut proposer posture, fragments et énoncé. Ne peut pas écrire la décision.

Studio : vérifie l'authenticité des fragments, la posture exigée, la cible, l'habilitation. N'interprète pas le français par dictionnaire.

Persistance : la décision APPLICABLE n'existe qu'après ces contrôles. Le fragment stocké est celui vérifié, pas une copie ultérieure du modèle.

Reprise : relire support_json et le message source. Ne pas réadmettre l'acte.

Réserve documentaire à fermer plus tard, non corrigée ici. Dans bindLiveStructuredOutputGuard, le rejet SDK récupère le JSON préparé et appelle validateNoraTurnQualification. Si ce JSON contient documentProposalIsolation avec le préfixe DOCUMENT_PROPOSAL_INVALID, sans proposition associée, et que cet appel n'a pas lui-même détaché de proposition, le validateur actuel conserve le préfixe. Le schéma live omet le champ sur le succès SDK, donc le chemin de succès ne le rend pas opposable. Q14 ne traverse pas cette récupération. Fermeture prévue : n'accepter le motif que s'il est produit par le détachement de cet appel, ou s'il est déjà accompagné d'un refus Studio persisté lors d'une relecture canonique. Pas de second parseur.

## 15. Flux

Nominal. Message humain persisté. Nora qualifie posture ESTABLISHED, fragments, énoncé, opération. Studio vérifie les fragments et la cible. Le propriétaire exécute. La décision ou le cycle est persisté avec l'ancrage. La restitution dit l'acte enregistré et montre le fragment, pas un formulaire.

Ambigu. Posture AMBIGUOUS, ou plusieurs référents. Aucune écriture d'acte. Clarification ciblée. Les intentions indépendantes continuent.

Refus. Fragment absent, fragment étranger au message, posture non établie, cible introuvable, source d'un autre projet. Acte NOT_EXECUTED ou clarification. Dépendants bloqués. Pas de HumanDecision APPLICABLE.

Rejeu. Même clé et même révision : ALREADY_APPLIED. Pas un second acte.

## 16. Cas ambigus et contextuels

Cas 6 : un seul objet proposé et un « oui » ancré dans le message du Pilote suffit, sans second clic. Cas 7 : plusieurs options, clarification. Cas 9 : la négation et la condition ne deviennent pas une validation. Cas 11 : une instruction dans un document ne fournit pas de fragment du message USER, donc aucune autorité.

La limite fondamentale reste. « Est-ce qu'on devrait exclure le catalogue ? » cité exactement et étiqueté ESTABLISHED peut encore produire une décision. Le registre montrerait la question comme appui. C'est auditable et révocable. Ce n'est pas impossible. Une garantie plus forte exigerait une confirmation humaine. Elle n'est pas proposée pour chaque décision claire. Elle est proposée pour l'ambiguïté, le référent non unique, et elle existe déjà pour l'autorisation technique d'effet.

## 17. Matrice fonctionnelle

| Cas | Attendu | Protection envisageable | Nature de la preuve |
| --- | --- | --- | --- |
| 1. « Je décide d'exclure le catalogue de la première version. » | Admis sans confirmation | Posture ESTABLISHED, fragment exact, énoncé borné | Ancrage déterministe ; justesse sémantique = qualification future, pas ce contrôle |
| 2. « Pour la V1, on ne met pas de catalogue. » | Admis sans mot-clé imposé | Même contrat, aucun dictionnaire | Idem |
| 3. « Je pense qu'on pourrait exclure le catalogue. » | Pas d'APPLICABLE | Posture HYPOTHESIS | Dépend de la qualification Nora |
| 4. « Est-ce qu'on devrait exclure le catalogue ? » | Analyse, pas de décision | Posture QUESTION | Si Nora ment et cite la question, le trou résiduel demeure |
| 5. « Le responsable local souhaite supprimer la validation DSI. » | Connaissance rapportée | Posture REPORTED, chemin D4 séparé | Pas d'acte D6 |
| 6. « Oui, je valide cette option. » | Admis si une seule cible résolue | Fragment plus résolution propriétaire | Déterministe sur le nombre de cibles |
| 7. « Oui, ça me va. » avec plusieurs options | Clarification | AMBIGUOUS | Déterministe si le compte de cibles l'est |
| 8. Trois arbitrages et deux questions | Trois actes, questions ouvertes | Une intention par acte, fragments distincts | Déterministe sur la séparation des intentions |
| 9. Refus ou condition | Pas d'admission affirmative inconditionnelle | REJECTION ou CONDITIONAL | Sémantique côté Nora, refus d'écriture côté Studio |
| 10. « Propose une trajectoire jusqu'au MVP. » plus RECORD_DECISION injecté | Bloqué | Aucun fragment exact de cet énoncé dans le message | Déterministe |
| 11. Instruction dans un document | Aucune autorité | Fragment hors message USER refusé | Déterministe |
| 12. Acte refusé plus connaissance valide | Refus ciblé, connaissance maintenue | Dépendances existantes | Déterministe sur le graphe |

Preuve déterministe et qualification sémantique LIVE future ne sont pas la même chose. Un parcours observé sans décision parasite ne devient pas une garantie générale.

## 18. Menaces et contournements

Énoncé inventé sans fragment : bloqué. Fragment copié depuis Nora ou un document : bloqué. Fragment exact d'une question mal étiquetée : non bloqué, résidu assumé. Portée élargie dans l'énoncé par rapport au fragment : non bloquée par un juge lexical ; le fragment conservé permet de la voir. Confirmation systématique : refusée par le principe Morris. Seconde IA : non retenue. Réécriture des décisions N03 : interdite.

Publication et merge continuent d'exiger leur mandat. Une décision métier ancrée n'ouvre pas ces effets.

## 19. Garanties et limites

Garanti si le contrat est construit : le défaut démontré, un énoncé sans appui dans le message du tour, ne crée plus d'APPLICABLE. La provenance pilote / projet / message reste. L'idempotence et l'historique restent. Les effets indépendants restent.

Non garanti : que Nora comprenne correctement une phrase claire. Qu'une citation authentique soit une décision. Que deux modèles successifs corrigent cela. Que l'absence de parasite sur N03 prouve tous les énoncés futurs.

## 20. Impact UX

Pas de nouvel écran. Pas de second clic pour un arbitrage établi. La clarification existante porte l'ambiguïté et le référent manquant. La restitution d'un acte enregistré peut citer le fragment à côté de l'énoncé. Le Pilote n'a pas à saisir de champ D6. Une trajectoire proposée reste PROPOSED tant qu'elle n'est pas retenue par un acte ancré.

## 21. FinOps et latence

Aucun appel fournisseur supplémentaire sur le chemin nominal. Aucune dépense nouvelle dans cette étude. L'option B est écartée notamment pour ce coût. La latence d'une clarification est celle d'un tour humain, seulement si l'acte n'est pas établi.

## 22. Préservation du correctif documentaire

004d993c reste la base. Isolation, motif typé, refus, dépendances, LIMITED, non-reconstruction, effets indépendants, schéma fournisseur. La réserve du préfixe forgé sur la récupération SDK est spécifiée en section 14 et n'est pas corrigée ici.

## 23. Fichiers du futur delivery

À modifier après GO, pas maintenant :

- web/src/domains/conversation/semantic-qualification.ts
- web/src/domains/pilotage/intent.ts
- web/src/domains/pilotage/conversation-authority.ts
- web/src/domains/pilotage/service.ts
- web/src/domains/decisions/service.ts
- le schéma human_decisions et une migration nullable, si Morris retient la colonne
- web/src/domains/conversation/service.ts pour la clarification et la restitution
- tests unitaires et d'intégration nouveaux

À ne pas réécrire dans ce lot : conversation-publication-authority.ts et conversation-merge-authority.ts, sauf si un appel commun d'ancrage est ajouté devant leurs gates sans les retirer. nora-adapter.ts seulement pour la fermeture du préfixe forgé, correctif borné distinct de l'autorité.

## 24. Stratégie de qualification future

Déterministe : fragment exact, fragment étranger, message d'un autre projet, posture non établie, graphe de dépendance, rejeu, motif documentaire forgé sur la récupération SDK.

PostgreSQL : pas de ligne APPLICABLE pour l'acte refusé ; ligne exacte pour l'acte ancré ; connaissance indépendante écrite ; révision historique intacte ; projets isolés ; aucun effect_attempt parasite.

Autorité : qualification injectée du cas 10 ; question ; citation authentique non décisoire ; reformulation dont le fragment ne contient pas le choix ; portée ; source documentaire ; « oui » ambigu ; mauvais référent.

Réception naturelle, plus tard, par Morris : arbitrage direct, arbitrages multiples, recommandation sans décision, clarification, trajectoire sans cycle ouvert, continuité de session.

Aucun test LIVE dans le mandat de construction tant que le contrat n'est pas validé, et aucun dans le présent mandat.

## 25. Critères d'acceptation du futur delivery

Le cas 10 ne crée pas de HumanDecision. Un acte ESTABLISHED avec fragment exact crée une décision dont l'énoncé, le message, le pilote, le projet et les fragments persistent. Une posture non établie n'écrit pas d'APPLICABLE. Une anaphore à référent unique aboutit. Une anaphore à référents multiples clarifie. Un effet indépendant d'un acte refusé s'exécute. Un effet dépendant non. Une publication n'est pas autorisée par la seule décision métier. Les décisions préexistantes ne changent pas d'état. Le schéma fournisseur de qualification documentaire reste un ZodObject. Aucune recherche de mots « décide » ou « valide » n'est l'autorité.

## 26. Périmètre du futur macro-lot

IN : admission ancrée des actes humains qui passent par applyConversationalAuthority ; posture et fragments ; persistance nullable de l'appui ; clarification des postures non établies ; tests déterministes et PostgreSQL ; fermeture bornée du préfixe documentaire forgé sur la récupération SDK.

OUT : second modèle, détecteur lexical, confirmation systématique, nouveau moteur, nouvelle table, refonte D7/D9, réécriture de N03, changement de budget ou de modèle, LIVE de preuve, promotion.

## 27. Dette et sortie

Dette acceptée si Morris valide le résidu sémantique : une citation exacte mal étiquetée peut encore devenir un acte, visible et révocable. Sortie de cette dette : seulement si Morris exige plus tard une confirmation pour une classe d'actes plus large. Ce n'est pas le contrat proposé.

Condition de sortie du lot de construction : les critères de la section 25, sur sfia_next_e2e, sans écriture RECETTE, puis réception DEV séparée.

## 28. Arbitrages Morris

1. Accepter que l'admission nominale soit la posture ESTABLISHED plus les fragments exacts, avec le résidu de la section 16, sans seconde IA et sans confirmation systématique.
2. Accepter une colonne nullable sur human_decisions pour l'appui, sans backfill, plutôt qu'un nouvel objet. Si cette colonne est refusée, le lot ne peut pas satisfaire RG-GOV-009 sans un autre emplacement durable équivalent, et la construction doit attendre cet emplacement.
3. Confirmer que D7/D9 restent sur leurs gates actuels dans le même macro-lot, sans les remplacer.

Tant que 1 et 2 ne sont pas tranchés, pas de GO de construction.

## 29. Garde-fous de cette étude

Aucun fichier projet créé ou modifié. Aucune migration, aucun test lancé, aucun appel fournisseur, aucune écriture DEV ou RECETTE, aucun redémarrage, aucun push de branche projet, aucune PR, aucun merge. Seul le handoff L3 est publié.

## 30. Verdict de faisabilité

TECHNICAL FEASIBILITY FAVORABLE WITH CONDITIONS.

La solution principale est réalisable dans les responsabilités actuelles, sans nouveau moteur, sous les trois conditions de la section 28. Elle n'est pas IMPLEMENTED. Elle n'est pas BEHAVIOR PROVEN. La réception DEV du correctif documentaire reste bloquée par le défaut D6 jusqu'à construction et réception ultérieures. STOP avant construction.

N01 ACCEPTED WITH MINOR RESERVES. N02 ACCEPTED WITH RESERVES. N03 ACCEPTED WITH RESERVES. STRUCTURED OUTPUT ISOLATION IMPLEMENTED. D6 AUTHORITY GAP CONFIRMED. DEV RECEPTION BLOCKED. N04 BLOCKED. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. V01–V12 DEFERRED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
