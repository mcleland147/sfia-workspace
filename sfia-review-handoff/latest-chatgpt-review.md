# Review Pack — qualité éditoriale du Journal et de la restitution

Date : 05/12/2026. GO Morris : macro-lot unique des sept observations d'Equipéo.

## 1. Verdict

JOURNAL EDITORIAL AND CONTEXTUAL QUALITY — SEMANTIC DECISION ENRICHMENT IMPLEMENTED — LEXICAL MOTIVATION TRIGGER REMOVED — RESTITUTION AND KNOWLEDGE QUALITY VERIFIED — AUTHORITY GATES PRESERVED — DEV DELIVERED — FULL SOURCE PUBLISHED — READY FOR CHATGPT REVIEW AND MORRIS DEV TEST — WITH RESERVES.

La réception DEV n'est pas prononcée. DEV-01 et DEV-02 restent les verdicts du candidat f85b3391. DEV-03 et DEV-04 restent NOT RUN. Ce n'est pas une preuve LIVE de la compréhension de Nora.

## 2. Qualification SFIA

mcleland147/sfia-workspace, projects/sfia-studio-next. SEF v0.2. SFIA v2.6, cycle 8, CRITICAL, CAPA/EVOL. CKC method-candidate aa574926, sans autorité d'exécution. R5 IN PROGRESS. ML5 OPEN.

## 3. Git Truth Check

Worktree /Users/morris/Projects/sfia-wt-next-structured-output-20261205. Branche fix/next-structured-output-isolation. HEAD local était f85b3391, arbre propre. Fast-forward uniquement vers 36c38192, delta documentaire de 3 fichiers, arbres web et web/src inchangés. Aucun rebase, reset, force push.

Candidat : 84c668803efcda4fe455e7a90dc91da15eb9ed40. Parent 36c38192b5bd88fe0faddc01dccf8b44ec1fa1b9. Remote égal. Arbre dépôt bb0a41e6ff359cd5adec037d883b9f4207a04043. Arbre Next 35e6fe07e62bd03b73ddb6dc887a90287b9a5109. Arbre web edaee2ef0112b32671eb879a8649f0952ce74b08. Arbre web/src 449f05aff2afbd788b7b7ec479b71152ab23028b.

Commit : https://github.com/mcleland147/sfia-workspace/commit/84c668803efcda4fe455e7a90dc91da15eb9ed40
Branche : https://github.com/mcleland147/sfia-workspace/tree/fix/next-structured-output-isolation

Diff depuis 36c38192 : 19 fichiers, +581 / −130. Main reste c767ec60. Aucune PR, aucun merge.

## 4. Sources

journal-editorial.ts, journal.ts, ProjectJournal.tsx, semantic-qualification.ts, pilotage-effect-restitution.ts, SafeMarkdown.tsx, activity-labels.ts, d4-read-tools.ts, knowledge/service.ts. Roadmap candidate 36c38192. Handoff 82accb24.

## 5. Les sept observations

1. Titres. composeDecisionDisplayTitle coupait l'énoncé à huit mots ou reprenait objectRef. Cause établie dans le code.
2. Motivation. extractSourcedMotivationFromMessage ne lisait que le marqueur « Motivation : ». Cause établie. Le marqueur est retiré. Aucun lexique de substitution.
3. Confirmations. Chaque décision APPLIED ajoutait « La décision a bien été enregistrée. » Cause établie dans effectSplit et le composeur.
4. Activité. Plusieurs lignes DONE venaient d'effets et de consultations distincts, plus de libellés identiques pour les décisions. Les consultations restent des événements. Le libellé de décision reprend l'énoncé. LIMITED et PARTIAL ne sont pas recodés en DONE.
5. Markdown. Une ligne vide entre deux items numérotés fermait la liste. Chaque item suivant ouvrait une nouvelle ol, donc recommençait à 1. Cause établie dans SafeMarkdown.
6. Acquis. Un doublon de statement identique était déjà refusé. Une reformulation n'était pas une équivalence. Nora peut maintenant désigner un acquis existant comme EQUIVALENT. Sans cet identifiant, les deux formulations restent. Aucune similarité lexicale n'est une autorité.
7. Consultation partielle. read_project_document_revision marque PARTIAL dès que l'extrait ne couvre pas tout le document, plafond 8 000 caractères, sans nouveau budget. Le libellé disait « Document consulté ». Il dit maintenant « Consultation partielle ». Ce n'est pas un défaut de lecture inventé, et ce n'est pas transformé en consultation complète. La source précise « Gestion du parc informatique Novalis » du tour Equipéo n'a pas été relue en base dans ce mandat.

## 6. Contrat retenu

decisionPresentation sur l'intention : title, summary, expressedMotivation, contextualAnalysis. Facultatif. Même tour, pas d'appel fournisseur supplémentaire. Studio écrit une révision knowledge_decision_explanation_revisions après la décision, avec operationId idempotent. L'échec de cette écriture ne défait pas la décision. L'énoncé, objectRef et l'ancrage ne sont pas réécrits.

Le document d'explication commence par une ligne JSON de format, écrite par Studio. Le Journal n'affiche que la prose qui suit. Trois cas : motivation exprimée, lecture de Nora distincte, motivation non établie.

Sans titre éditorial, le titre est « Arbitrage sans titre éditorial », sauf si objectRef est déjà un libellé court qui n'est pas un identifiant technique. L'énoncé officiel reste entier dans « Le choix ».

## 7. Restitution et activité

Deux effets APPLIED produisent une seule annonce : « J'ai enregistré 2 arbitrages » suivie des énoncés. Un REJECTED du même tour reste une section séparée. Une décision seule dit « C'est enregistré : » suivi de son énoncé, pas deux fois la même phrase générique.

## 8. Markdown

Entrée :

1. Cadrage

2. Construction

3. Vérification

Sortie du moteur réel : une seule balise ol, trois li. Navigateur http://127.0.0.1:3199/sfia-markdown-lists.html : tag OL, trois LI, list-style decimal sur chacun. Un item indenté reste dans le parent. Un paragraphe après une ligne vide sort de la liste. Un lien javascript: n'est pas émis.

## 9. Connaissance

capitalizeAcquis refuse déjà un statement CURRENT identique. Si knowledgeRelation vaut EQUIVALENT et que equivalentAcquisId désigne un acquis CURRENT de la préparation, aucune nouvelle ligne n'est créée et l'ancienne formulation reste. Une contradiction continue d'utiliser materialContradiction. Une révision continue d'utiliser supersedesAcquisId. Rien n'est effacé dans l'historique.

## 10. Preuves

Unitaires : titres, document éditorial, restitution de deux arbitrages plus un refus, liste ordonnée, libellé partiel. 25 tests de ces fichiers, pass.

PostgreSQL sfia_next_e2e : décision « Les transferts intersites sont inclus dès la première version du MVP. », objectRef perimetre-mvp inchangé après l'explication. Titre lu : « Périmètre MVP — Transferts intersites ». Corps : « Motivation exprimée par le Pilote ». Seconde écriture du même operationId : idempotentReplay. Acquis équivalent : une seule ligne, statement d'origine conservé.

tsc : 39 erreurs historiques, aucune dans src. Build Next réussi.

## 11. Autorité

Les gates d'admission, de levée, de rétention de trajectoire, d'isolation documentaire et D7/D9 ne sont pas réécrits. Aucune nouvelle table. Aucune migration.

## 12. Fichiers

19 fichiers. Créations : tests/integration/journal-editorial-quality.pg.test.ts et tests/unit/editorial-restitution-markdown.test.ts. Pas de nouveau moteur.

## 13. Manifeste DEV

URL http://127.0.0.1:3100. PID 13987. Build wC5F_JWFUlM2LN-lNVpHr. SHA 84c668803efcda4fe455e7a90dc91da15eb9ed40. Login HTTP 200. Version technique 0.0.0-dev. Version produit NOT AVAILABLE. Schéma 032, aucune migration de ce lot. PostgreSQL 127.0.0.1:5433 / sfia_next_dev. Documents forcés sur /Users/morris/.config/sfia-studio-next/dev/documents. Classification PATCH.

## 14. Rollback et RECETTE

Rollback : /tmp/sfia-dev-rollback-f85b3391-next, BUILD_ID CASKin0iYlMSsqw5Mmxw9. RECETTE PID 19349, port 3200, login 200. Aucune copie entre lanes.

## 15. Publication

Push 36c38192..84c66880 sur fix/next-structured-output-isolation. Working tree propre. Le build servi est compilé après ce commit.

## 16. Réserves

Nora n'a pas été appelée en LIVE : le schéma permet decisionPresentation, les fixtures prouvent que Studio le range. Une reformulation non désignée par un identifiant d'acquis n'est pas fusionnée. Les décisions historiques ne sont pas réécrites. La consultation partielle d'un long document reste partielle par contrat de lecture, pas par une panne démontrée sur le document Equipéo. E01/E02 inchangés. DEV-03 et DEV-04 non exercés.

## 17. Fake / Real

Fixtures, unitaires, PostgreSQL, rendu navigateur du HTML produit par SafeMarkdown. Aucun appel fournisseur. Aucune exécution Cursor.

## 18. Garde-fous

Pas de marqueur lexical de motivation. Pas de nouveau budget. Pas de migration. Pas de gate D7/D9 retiré. RECETTE intacte. Pas de main, pas de PR.

## 19. Statuts

N01 ACCEPTED WITH MINOR RESERVES. N02 ACCEPTED WITH RESERVES. N03 ACCEPTED WITH RESERVES. DEV-01 PASS WITH MINOR RESERVES sur f85b3391. DEV-02 PASS WITH RESERVES sur f85b3391. DEV-03 NOT RUN. DEV-04 NOT RUN. DEV RECEPTION NOT PRONOUNCED. N04-01 BLOCKED PENDING RECEPTION. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED. STOP avant réception DEV Morris.

## 20. Instruction ChatGPT

Lire le commit 84c66880, le diff depuis 36c38192, et ce handoff en entier. Vérifier le retrait de « Motivation : », que l'énoncé D6 ne change pas, que deux réussites ne masquent pas un refus, et que PARTIAL n'est pas devenu une consultation complète. Proposer la reprise de DEV-03 et DEV-04, ou un blocage motivé. Aucun mandat RECETTE, aucune PR, aucun merge.
