# Review Pack FULL — admission ancrée des actes humains

Date et heure : 2026-12-05 17:55 CET.

## 1. GO Morris

Construction du mécanisme validé. Nora qualifie. Le Pilote décide. Studio admet et ancre avant l'enregistrement. Pas de détecteur lexical. Pas de second modèle. Pas de confirmation systématique. Résidu sémantique accepté pour les arbitrages ordinaires. Gates D7/D9 maintenus. STOP avant réception DEV.

## 2. Qualification SFIA

mcleland147/sfia-workspace. projects/sfia-studio-next/. SEF v0.2. SFIA v2.6. Cycle 8. CRITICAL. INC / CAPA. CKC de repli aa574926, method-candidate, sans autorité d'exécution. R5 IN PROGRESS. ML5 OPEN.

## 3. Git Truth Check

Main c767ec60d52e0dedc6943fc278eb8dc25150f9cb. PR #699. CI 47533254370, 5 jobs SUCCESS.

Départ 004d993ce4e2c379ff8614bd8ed894c378403e80. Parent 8e116751.

Candidat 1e103cc37ba633ead5ca98de21b3be4dbf56e8bd. Parent 004d993c. Arbres : dépôt b48fc3ef47d62017fa0bc5c1ee06f3940e14d312, Next acec88f072245b0078ab311df0aa634f0f22f73e, web c029296afdfe72d1501bef305b098d2d3d3c0898, web/src f6f573123fbfe69cc3a30395ce9aeb90cee37c84. Distant identique.

Candidat : https://github.com/mcleland147/sfia-workspace/tree/1e103cc37ba633ead5ca98de21b3be4dbf56e8bd/projects/sfia-studio-next

Commit : https://github.com/mcleland147/sfia-workspace/commit/1e103cc37ba633ead5ca98de21b3be4dbf56e8bd

Diff depuis 004d993c : https://github.com/mcleland147/sfia-workspace/compare/004d993ce4e2c379ff8614bd8ed894c378403e80...1e103cc37ba633ead5ca98de21b3be4dbf56e8bd

Diff cumulé : https://github.com/mcleland147/sfia-workspace/compare/c767ec60d52e0dedc6943fc278eb8dc25150f9cb...1e103cc37ba633ead5ca98de21b3be4dbf56e8bd

Handoff d'architecture de départ : 5a224bfd, blob 1a9b1cab. Aucun rebase. Checkout principal non touché.

## 4. Sources

Handoffs 1ffbb980, 46064807, bd35ce47, 5a224bfd. Règles RG-GOV-001 à 014, 037, RG-TRJ-041 et 042. Code propriétaire conversation-authority.ts, classifyCommand, insertHumanDecision, garde-fou SDK.

## 5. Contrat implémenté

`humanAct` est une proposition sur les paramètres de l'intention : posture, fragments, choix, portée, conditions, référent et version. Ce n'est pas une autorisation.

Postures : ESTABLISHED, CONDITIONAL, HYPOTHESIS, QUESTION, REPORTED, REJECTION, AMBIGUOUS.

Un acte affirmatif (RECORD, REVISE, OPEN, CLOSE, TRANSITION, RETAIN, CHOOSE, REPLACE, APPLY_RESTRICTION) exige ESTABLISHED. Un retrait (REVOKE, LIFT, WITHDRAW) accepte ESTABLISHED ou REJECTION. Un REJECTION sur un acte affirmatif n'inverse pas la proposition. CONDITIONNEL, hypothèse, question, propos rapporté et ambiguïté n'écrivent pas d'acte applicable.

Chaque fragment non vide doit être une sous-chaîne exacte du message USER chargé en base, d'au moins 12 caractères. Ce plancher n'est pas un lexique. PROPOSE_TRAJECTORY n'est pas un acte humain.

## 6. Responsabilités

Nora propose. `refuseUnanchoredHumanActs` refuse l'intention avant les vagues d'effets et bloque les dépendants. `classifyCommand` recharge le message et refait le même contrôle, donc une commande directe USER_MESSAGE ne contourne pas le pont. EXPLICIT_INTERACTION reste le chemin du panneau, sans fragment de conversation. Si son sourceRef est un message USER autorisant, le réétiquetage est refusé. COGNITIVE_PROPOSAL ne peut toujours pas porter autre chose que PROPOSE_TRAJECTORY.

## 7. Blast radius

RECORD_DECISION sans fragment : bloqué, preuve PostgreSQL. OPEN_CYCLE et RETAIN exigent aussi l'ancrage sur le chemin conversationnel. Les tests E2 qui ouvraient un cycle ont reçu des fragments présents dans leur message. Les décisions de panneau EXPLICIT_INTERACTION des tests historiques passent encore, sans ancrage conversationnel. Publication et merge n'ont pas été réécrits.

## 8. Admission propriétaire

Le message est relu par `loadUserMessage` : rôle USER, statut COMPLETE, même projet, même pilote. L'énoncé de RECORD ou REVISE de plus de 500 caractères est refusé, plus tronqué. Le repli lexical « finalement / désormais / dorénavant » de REVISE_DECISION est retiré. La cible de révision, de révocation et de levée reste résolue par les propriétaires existants.

## 9. Contournements

Sans humanAct : refus. Fragment absent du message : refus. Fragment d'un autre texte : refus. sourceKind EXPLICIT_INTERACTION pointant un message USER : refus. COGNITIVE_PROPOSAL vers un acte humain : refus déjà en place. Rejeu de la même clé : ALREADY_APPLIED avant une nouvelle admission.

## 10. Modèle

Colonne nullable `human_decisions.human_expression_anchor`. JSON version 1 : messageId, fragments vérifiés, intentId, referentId, referentVersion. Écrit dans la même transaction que la décision. `effectConditions` n'est pas réutilisé. Pas de nouvelle table.

## 11. Migration

`032_human_expression_anchor.sql` : ALTER TABLE ADD COLUMN IF NOT EXISTS. Aucune réécriture.

sfia_next_e2e : colonne ajoutée, 50 décisions préexistantes, 0 ancrage. sfia_next_dev : sauvegarde puis colonne ajoutée, 125 décisions avant et après, 0 ancrage. RECETTE : 0 colonne de ce nom. Le code précédent peut lire les lignes, la colonne est nullable.

Sauvegarde DEV : /tmp/sfia-dev-pre-032.dump, 3448389 octets, sha256 e26e4739cf717233cbdc3855e4b7c0682d2d1b9dafd6d27042133feb095961fd, mode 600. Rollback applicatif : /tmp/sfia-dev-rollback-004d993c-next, build mlkijwdqGyL4tO9mr8qPJ. Restauration de la base : pg_restore de cette sauvegarde, non déclenchée.

## 12. Avant / après

Avant : l'énoncé « Le pilote confirme que le premier incrément exclut le catalogue » était enregistré sur « Propose une trajectoire jusqu'au MVP ». Après : 0 HumanDecision sur ce tour, connaissance indépendante toujours écrite, document toujours absent.

Après, message contenant « Je décide que le premier incrément n'intégrera pas de catalogue » : une décision APPLICABLE, source USER_MESSAGE, sourceRef le message, ancrage contenant cette phrase, aucun effect_attempt.

## 13. Actes sensibles

LIFT, REVOKE et WITHDRAW exigent le même ancrage, plus leur cible propriétaire. Une qualification sans fragment ne lève pas une restriction. Une citation authentique mal étiquetée peut encore viser une cible réelle : même résidu que pour une décision ordinaire, pas une autorisation D7/D9. Les gates de cible restent.

## 14. D7/D9

Aucun fichier de publication, de merge ou de dispatch modifié, hors le numéro de schéma attendu par deux tests (031 vers 032). Une décision métier ancrée ne crée pas d'effect_attempt. Préparation, autorisation et dispatch restent distincts.

## 15. Refus et dépendances

Le refus HUMAN_ACT_* est posé sur l'intention avant les vagues. `expandAdmissionDependencyBlocks` bloque les dépendants. Une connaissance qui ne dépend pas de l'acte refusé s'exécute. L'activité de l'acte non ancré est NOT_EXECUTED / HUMAN_ACT_UNANCHORED, restituée comme un refus, pas comme une gouvernance manquante ni comme UNKNOWN.

## 16. Restitution

Le tour peut rester COMPLETE. Le texte dit que l'acte n'est pas étayé par le message. Pas de formulaire. L'ancrage est dans la colonne, pas dans la réponse conversationnelle sous forme de JSON.

## 17. Réserve SDK

Avant validation de récupération, le garde-fou retire `documentProposalIsolation` et `intentAdmissionRefusals` du JSON fournisseur. Un préfixe forgé sans détachement réel ne survit pas. Un vrai détachement réécrit le motif Studio via `applyDocumentProposalIsolation`. La revalidation d'un objet canonique qui porte déjà le motif n'emprunte pas ce retrait. Test ajouté : récupération SDK avec motif et refus forgés, l'intention de connaissance reste admissible.

## 18. Tests

Unitaires human-act-admission : A01, A02, A03, A04, A05, A07, A08, A10, A11, A13, A14, A16, proposition hors acte, E01 et E02 en caractérisation. 12 PASS.

Isolation structurée, qualification, décisions unitaires, frontière SDK : PASS, dont le nouveau cas de motif forgé.

PostgreSQL : isolation 4 PASS (défaut bloqué, décision ancrée, qualification valide sans appui bloquée, révision documentaire non créée). Décisions humaines 3 PASS, dont deux actes d'un même message et le rejeu. Conduction E2 4 PASS.

tsc : 39 erreurs historiques, aucune dans src/. next build : succès, avertissements de lint préexistants.

## 19. Preuves PostgreSQL

e2e : 50 décisions historiques, ancrage null avant les nouveaux essais. Le tour de trajectoire sans appui : 0 décision. Le tour explicite : 1 décision dont l'ancrage contient la phrase. DEV : 125 décisions avant et après migration, ancrage null sur l'historique. RECETTE : colonne absente.

## 20. Risque résiduel

E01 : la question « Est-ce qu'on devrait exclure le catalogue ? » citée exactement avec posture ESTABLISHED est structurellement admise. E02 : le message « Propose une trajectoire jusqu'au MVP. » cité en entier avec posture ESTABLISHED est structurellement admis, même si l'énoncé parle d'autre chose. Ces tests attendent l'admission. Ils ne sont pas des protections. Aucune heuristique lexicale n'a été ajoutée pour les faire échouer.

## 21. Fichiers

Créés : human-act-admission.ts, 032_human_expression_anchor.sql, human-act-admission.test.ts.

Modifiés : semantic-qualification, nora-adapter, service, pilotage-effect-restitution, conversation-authority, pilotage/service, types, decisions/service, schema, tests d'isolation, de décision, de conduction, et les deux attentes de numéro de schéma. Documentation des six suivis. 24 fichiers, +621 / −29.

## 22. Créations

La migration est :

ALTER TABLE human_decisions ADD COLUMN IF NOT EXISTS human_expression_anchor text;

Le module `assessHumanAct` est la fonction canonique. Son source publié est le fichier du commit.

## 23. Diff utile

Le contrôle est appelé deux fois : avant les vagues, et dans classify sur le message rechargé. L'ancrage JSON n'est écrit que par l'admission réussie.

## 24. Documentation

Roadmap, historique de livraison, conducteur, contrat du Journal, registre ML5 et dossier de qualification portent le mécanisme, la migration, le résidu et l'absence de réception.

## 25. Manifeste DEV

URL http://127.0.0.1:3100. PID 78233. Build Nl7K_tfz5KOYiLE8LgWou. SHA 1e103cc37ba633ead5ca98de21b3be4dbf56e8bd. Version technique 0.0.0-dev. Version produit NOT AVAILABLE. Release N/A. Schéma 032 sur sfia_next_dev, port 5433. Documents /Users/morris/.config/sfia-studio-next/dev/documents. Login DEV HTTP 200. Login RECETTE HTTP 200.

IMPLEMENTED. COVERAGE VERIFIED. DETERMINISTIC PROVEN pour l'ancrage et le refus sans fragment. BEHAVIOR PROVEN non déclaré.

## 26. Backup et rollback

Sauvegarde citée en section 11. Build précédent conservé. Aucun restore exécuté. Aucun reset.

## 27. RECETTE

PID 19349. Build 0okhoVe3MrL9ZDTdYWAYr. SHA 2fcf4c71. Schéma sans la colonne. Aucune écriture. Procura et N04-01 non rejoués.

## 28. Publication

Push 004d993c..1e103cc3 sur fix/next-structured-output-isolation. HEAD distant égal. Parent 004d993c. Working tree propre. Le processus DEV a le cwd de ce worktree.

## 29. Réserves

Résidu E01/E02 accepté. Actes sensibles : ancrage plus cible existante, pas une garantie sémantique supplémentaire. 39 erreurs tsc historiques. Avertissements de lint préexistants. Cookies partagés 3100/3200. Pas de LIVE. N04 non qualifié. N03 non réécrit.

## 30. Fake / Real

Fixtures et PostgreSQL de test. Aucun appel fournisseur. Le payload injecté n'est pas une sortie Nora observée.

## 31. Garde-fous

Pas de nouveau moteur, pas de seconde IA, pas de lexique d'autorité, pas de confirmation systématique, pas de nouvelle table, pas de backfill, pas de migration RECETTE, pas de modification des gates D7/D9, pas de changement de budget ou de modèle, pas de LIVE, pas de PR, pas de merge, pas de push main.

## 32. Décisions Morris

Aucune nouvelle. Les trois arbitrages du GO sont appliqués. La réception DEV reste à Morris.

## 33. Verdict

CONVERSATIONAL AUTHORITY — ANCHORED ADMISSION IMPLEMENTED — TARGETED AUTHORITY COVERAGE VERIFIED — ADDITIVE MIGRATION VERIFIED — D7/D9 GATES PRESERVED — DOCUMENTARY ISOLATION PRESERVED — DEV DELIVERED — FULL SOURCE PUBLISHED — READY FOR CHATGPT REVIEW AND MORRIS DEV TEST — WITH RESERVES.

Réserves : risque sémantique accepté (E01, E02), pas de garantie générale, pas de preuve LIVE, N04 non qualifié.

N01 ACCEPTED WITH MINOR RESERVES. N02 ACCEPTED WITH RESERVES. N03 ACCEPTED WITH RESERVES. N04-01 BLOCKED PENDING RECEPTION. N04-02 EXERCÉ — NON QUALIFIÉ. N04-03 NOT RUN. N04-04 NOT RUN. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED. STOP avant réception DEV Morris.
