# Review Pack FULL — complément d'intégrité de l'isolation documentaire

Date et heure : 2026-12-05 17:16 CET.

## 1. GO Morris

Complément du macro-lot d'isolation des productions invalides. GO Morris du 05/12/2026. Trois écarts avant réception DEV. STOP avant réception DEV Morris.

## 2. Qualification SFIA

Repository mcleland147/sfia-workspace. Périmètre projects/sfia-studio-next/. SEF v0.2. SFIA v2.6. Cycle 8. Profil CRITICAL. INC / CAPA. CKC de repli aa574926dc6c597675f9fe9257f2820c2a11ed5e, method-candidate, sans autorité d'exécution. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.

## 3. Git Truth Check

Main c767ec60d52e0dedc6943fc278eb8dc25150f9cb. PR #699 mergée. CI 47533254370, 5 jobs SUCCESS.

Branche existante fix/next-structured-output-isolation, worktree /Users/morris/Projects/sfia-wt-next-structured-output-20261205. HEAD de départ 8e116751, parent c767ec60. Aucun rebase, reset, force push ni recréation de branche.

Complément :

- SHA : 004d993ce4e2c379ff8614bd8ed894c378403e80
- parent : 8e11675115156b5dd0da6c2b31cecf67e18924be
- arbre dépôt : b009785afa821b240658bc9dc20957515610a739
- arbre Next : 0746edba2b7fe953a94b1739b57ee4e0d6c3a21d
- arbre web : 9d1ff93e2a54e8f07c61fac7a7559d6790f2d1ef
- arbre web/src : 212e8de3a924e61bfebc0916c8cb129bf787b792
- distant : 004d993ce4e2c379ff8614bd8ed894c378403e80 refs/heads/fix/next-structured-output-isolation

Candidat : https://github.com/mcleland147/sfia-workspace/tree/004d993ce4e2c379ff8614bd8ed894c378403e80/projects/sfia-studio-next

Commit : https://github.com/mcleland147/sfia-workspace/commit/004d993ce4e2c379ff8614bd8ed894c378403e80

Diff depuis 8e116751 : https://github.com/mcleland147/sfia-workspace/compare/8e11675115156b5dd0da6c2b31cecf67e18924be...004d993ce4e2c379ff8614bd8ed894c378403e80

Diff cumulé depuis main : https://github.com/mcleland147/sfia-workspace/compare/c767ec60d52e0dedc6943fc278eb8dc25150f9cb...004d993ce4e2c379ff8614bd8ed894c378403e80

## 4. Sources lues

Handoff du premier delivery 46064807527b8197bc907d22ab5c040930988672. Diagnostic N04-01 1ffbb980. Code de qualification, du garde-fou, du service, du conducteur et de conversation-authority.ts. Règles RG-GOV-002, RG-GOV-004, RG-GOV-005, RG-GOV-009 dans decisions-et-gouvernance-du-pilote.md.

## 5. Trois écarts

A, majeur : le motif documentProposalIsolation était un cast hors schéma. Une revalidation Zod pouvait l'effacer, et validateNoraTurnQualification ne conservait que la valeur détachée.

B, modéré : le tour technique COMPLETE ne montrait pas à lui seul le refus documentaire dans l'activité.

C, majeur sur la preuve : la fixture créait une HumanDecision à partir d'un RECORD_DECISION injecté alors que le message ne contenait pas l'arbitrage.

## 6. Chaîne retenue

Une seule validation, validateNoraTurnQualification.

1. prepareLiveStructuredOutput identifie la production invalide.
2. Le motif Studio DOCUMENT_PROPOSAL_INVALID:chemin:code est écrit sur la qualification.
3. Le schéma canonique valide l'enveloppe restante.
4. Les intentions documentaires concernées sont refusées.
5. expandAdmissionDependencyBlocks propage les dépendances.
6. Le champ typé documentProposalIsolation reste dans l'objet validé, donc dans la sérialisation et la relecture par validateNoraTurnQualification et loadDurableQualificationForUserMessage.

Les schémas NoraTurnQualificationLiveOutputSchema et NoraTurnQualificationAgentSchema omettent ce champ. Nora ne peut pas le rendre opposable par la sortie fournisseur.

## 7. Persistance du motif

Le champ est z.string().min(1).max(160).optional() sur NoraTurnQualificationSchema. Plus de cast. documentProposalIsolationReason lit ce champ.

Si le détachement a lieu dans cet appel, le motif Studio remplace toute valeur fournie. Si une proposition valide est présente, un motif accompagnant est supprimé. Si la proposition est déjà absente et le motif a le préfixe Studio, la revalidation le conserve et réapplique les refus.

## 8. Chemins examinés

Succès SDK : le schéma live retire le champ ; le garde-fou réécrit le JSON ; l'adaptateur réapplique le motif de capture après validation. Rejet SDK et récupération locale : validate pose le motif avant le retour. Validation directe : Q04, le motif et le refus sont présents sans appel séparé. Revalidation et JSON.parse/stringify : Q05 Q06 Q07. Projection : projectStudioEffects et documentaryMaterializeIntents. Conducteur : documentProductionFromReply retourne undefined pour un tour isolé, donc n'adopte pas l'ancien document comme production de ce tour. Checkpoint : la qualification stashée repasse par validate. Préparation, conservation et restitution : acte NONE, pas de pendingDocumentCandidate, fence retirée.

## 9. Consommateurs et replis

La consolidation, la fence et la production cognitive restent bloquées quand le motif est présent. L'ancien document du travail n'est pas réécrit par ce tour. Une révision invalide laisse la révision 1 en place (R05).

## 10. Projection

Tour technique : COMPLETE. documentSave : NOT_EXECUTED / DOCUMENT_PROPOSAL_INVALID. Activité nora.effect.document : LIMITED. Aucune ligne document COMPLETED. La connaissance indépendante peut être COMPLETED sur le même tour. pendingDocumentCandidate nul. Le texte dit que la production n'a pas été retenue. Pas de passage à UNKNOWN.

## 11. Preuve D6 positive

Message : « Je décide que le premier incrément n'intégrera pas de catalogue. Peux-tu maintenant me proposer la trajectoire jusqu'au MVP ? »

Décision créée. Énoncé égal à la phrase d'arbitrage. sourceKind USER_MESSAGE. sourceRef égal au message utilisateur. pilotId et projectId du projet d'essai. state APPLICABLE. scope PROJECT. kind RECORD_DECISION. effect_attempts vide. Aucun document créé. Base sfia_next_e2e.

## 12. Preuve D6 négative

Message : « Propose une trajectoire jusqu'au MVP. » Qualification injectée dont l'énoncé est « Le pilote confirme que le premier incrément exclut le catalogue. »

Une HumanDecision est créée. L'énoncé n'est pas dans le message. sourceKind reste USER_MESSAGE et sourceRef le message. Le propriétaire ne compare pas l'énoncé au texte source.

## 13. Comparaison baseline / candidat

D03 rejoue le cas négatif avec une qualification déjà structurellement valide, sans documentProposal invalide. Le même énoncé non soutenu est persisté. conversation-authority.ts n'a aucun diff entre c767ec60 et 004d993c. Le propriétaire D6 du candidat est celui de main. La comparaison n'oppose pas un rejet de schéma à une qualification récupérée.

## 14. Qualification du risque

Catégorie 2 : défaut d'autorité préexistant. Pas une régression introduite par l'isolation. L'isolation rend seulement ce chemin atteignable lorsqu'une proposition documentaire invalide accompagnait l'intention. RG-GOV-005 demande un acte humain vérifié ; le code rattache la source au message mais enregistre l'énoncé qualifié tel quel. Aucun détecteur lexical n'a été ajouté. Aucune seconde confirmation. Aucune refonte D6.

## 15. Tests

Unitaire : structured-output-isolation, ml5-structured-output-failure, semantic-qualification, human-decision-formalization. 63 PASS, dont Q04 Q05 Q06 Q07 Q09 Q14.

Intégration : 4 tests PostgreSQL PASS (non-mutation et activité LIMITED, D01, D03, R05). Les suites human-decision-formalization.pg, ml5-documentary-autonomy.pg et les unitaires documentaires étaient PASS avant le correctif de typage du test R05. Le fichier d'intégration a été relancé après ce correctif : 4 PASS.

tsc : 39 erreurs, toutes historiques, aucune dans src/ ni dans les tests de ce lot. next lint --quiet : 0 erreur. next build : succès, avertissements préexistants. git diff --check : propre.

## 16. Fichiers

Aucun fichier nouveau. Modifiés : semantic-qualification.ts, service.ts, run-nora-cognitive-turn.ts, les deux tests d'isolation, et les six documents de suivi. 11 fichiers, +403 / −16.

## 17. Créations

Pas de fichier créé. Les tests ajoutés sont dans les fichiers existants publiés.

## 18. Diff utile

Le schéma canonique gagne documentProposalIsolation. Les deux schémas fournisseur l'omettent. validateNoraTurnQualification appelle prepareLiveStructuredOutput et pose le motif avant parse. Le service ajoute une activité LIMITED. documentProductionFromReply ne retourne plus la production antérieure comme production du tour refusé.

## 19. Non-régression

Les suites de qualification, de frontière SDK, de décision humaine et de production documentaire citées passent. Le schéma fournisseur reste un ZodObject.

## 20. Manifeste DEV

Repository mcleland147/sfia-workspace. Branche fix/next-structured-output-isolation. Base du complément 8e116751. Candidat 004d993ce4e2c379ff8614bd8ed894c378403e80. Build mlkijwdqGyL4tO9mr8qPJ. PID 63839. URL http://127.0.0.1:3100. Version technique 0.0.0-dev. Version produit NOT AVAILABLE. Schéma 031. PostgreSQL visé 127.0.0.1:5433 / sfia_next_dev. Aucune socket de ce PID vers 5434 observée. Documents /Users/morris/.config/sfia-studio-next/dev/documents. Login DEV HTTP 200. Rollback du build précédent : /tmp/sfia-dev-rollback-8e116751-next, build pTGE2Kd7fLAfb6s8PkrhO. Rollback antérieur cMsPvf6QUyfPzQ27z1VFz conservé dans le worktree des décisions humaines.

Ce runtime est identifié. Il n'est pas proposé à réception favorable.

## 21. RECETTE

PID 19349, port 3200, build 0okhoVe3MrL9ZDTdYWAYr, login HTTP 200. Aucune écriture.

## 22. Publication Git

Push ordinaire 8e116751..004d993c sur la branche autorisée. HEAD distant égal au local. Parent 8e116751. Le cwd du processus DEV est le worktree de ce commit, git status propre.

## 23. Réserves et sortie

Dette : le modèle d'autorité D6 accepte un énoncé qualifié qui n'est pas le texte du message, pourvu que la source soit USER_MESSAGE et l'énoncé borné. Sortie : arbitrage Morris distinct. Ne pas ajouter de contrôle lexical dans ce lot. Les 39 erreurs tsc historiques, les avertissements de lint, les cookies partagés et les réserves C4/C5, modèle et Git LIVE restent ouverts. N04 n'est pas reçu.

## 24. Fake / Real

Synthétique et PostgreSQL de test. Aucun LIVE. La comparaison D03 isole le contrat D6 d'une qualification déjà valide. Le payload N04-01 n'est pas rejoué.

## 25. Garde-fous

Pas de second moteur, pas de refonte D6, pas de heuristique lexicale, pas de nouvelle confirmation, pas de nouvelle table, pas de migration, pas de changement de budget ou de modèle, pas d'appel LIVE, pas de modification RECETTE, pas de PR, pas de merge, pas de push main.

## 26. Décision Morris requise

Faut-il, dans un mandat distinct, exiger qu'un RECORD_DECISION conversationnel ne soit enregistré que si l'énoncé est établi comme l'expression du Pilote, sans réduire cette exigence à une recherche lexicale dans le message et sans imposer une seconde confirmation systématique ?

## 27. Verdict

D6 AUTHORITY GAP CONFIRMED — CAUSE AND BASELINE COMPARISON PROVIDED — DEV RECEPTION BLOCKED — MORRIS ARBITRATION REQUIRED.

Les écarts A et B sont corrigés et prouvés. Ils ne suffisent pas à lever le blocage de réception. N01 ACCEPTED WITH MINOR RESERVES. N02 ACCEPTED WITH RESERVES. N03 ACCEPTED WITH RESERVES. N04-01 BLOCKED PENDING RECEPTION. N04-02 EXERCÉ — NON QUALIFIÉ. N04-03 NOT RUN. N04-04 NOT RUN. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED. STOP avant réception DEV Morris.
