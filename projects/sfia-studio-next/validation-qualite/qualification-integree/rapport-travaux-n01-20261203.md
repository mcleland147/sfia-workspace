# SFIA Studio Next — Rapport de travaux N01 : création de projet et continuité cognitive

## Addendum — clôture historique et nouvelle campagne (05/12/2026)

Le présent rapport conserve intégralement les observations et la réception historique au périmètre de son candidat. Morris clôt la séquence ancienne N01/N02 et ne reconduit pas cette réception comme preuve de la cible refondue. Le parcours correspondant est NOT RUN pour la nouvelle campagne. Candidat code `a981d4bf6e309ba46ddde9bfd8d9847baa31c736` (base `main@28b4c93c`), DEV `NNu9ZYGtysgWqqdjQd2XP` et RECETTE `IDaNdVguUqQuRuQIiLmOF`, schéma 031. DEV reçu avec réserves après l'essai « Prototype situations fictives ». RECETTE mise à disposition le 04/12/2026 à 23:55 selon Cursor ; Morris prononce la réception du correctif avec les réserves existantes **sans nouvel essai authentifié ou LIVE en RECETTE**, sur la réception DEV et les preuves de livraison. [Handoff livraison](https://github.com/mcleland147/sfia-workspace/blob/6ce864762bbdcc195f8d4723f582d1b1b2657bf6/sfia-review-handoff/latest-chatgpt-review.md). Aucun nouveau test fournisseur lors du déploiement ; AUTHENTICATED SMOKE NOT RUN.

[Arbitrage Morris §6](../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md#6-arbitrage-morris--réception-du-correctif-et-reprise-de-la-campagne) · [Dossier opérationnel](dossier-qualification-integree.md#reprise-de-la-campagne--nouveau-contexte-de-qualification). Les mentions antérieures de reprise d'Intervenio, d'attente de RECETTE ou de réception N01/N02 sont historiques.

| Champ | Valeur |
|---|---|
| Date | 3 décembre 2026 (Europe/Paris) |
| Version | v1.0 — capitalisation factuelle après PR #694 |
| Statut | DOCUMENTED — N01 ACCEPTED WITH RESERVES / CORRECTIVE MACRO-LOT INTEGRATED / POST-MERGE COMPLETE WITH RESERVES |
| Périmètre | R5, qualification intégrée ML1–ML5 ; N01 Intervenio en RECETTE, complément Equipéo en DEV et scénarios techniques isolés |
| Mandat | GO Morris du 03/12 pour capitalisation D1 sur docs/next-integrated-qualification ; pas de nouveau delivery, nouvelle PR, promotion, release ou adoption |
| Référence produit | main@d0544f44d8d9676dbe04682948f6daf90ec3a6a7 ; candidat 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b ; arbre web bc75374facbe1538386b27f1564b414238e2d02b |
| Autorités | Morris décide ; ChatGPT analyse et revoit ; Cursor exécute sous SFIA v2.6 ; Pilote décide dans Studio |
| Sources | [Dossier de qualification](dossier-qualification-integree.md), [préparation](dossier-preparation-qualification-integree.md), [historique delivery](../../construction/delivery-history.md), [SEF](../../governance/SEF.md), [ENV-01](../../governance/environnements-recette-et-promotions.md), [décision sémantique du 12/11](../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md), références immuables §10 |

## 1. Synthèse exécutive

N01 vérifiait la création d'un projet utilisable à partir d'une conversation avec Nora : compréhension, clarification, aperçu, autorisation humaine, transfert et continuité dans le projet. La réception Intervenio a été favorable avec réserves. L'absence de consolidation durable suffisante du Journal et quatre écarts UX ont déclenché une pause N02. Le diagnostic a montré que l'étape 2 annonçait un contexte chargé sans travail cognitif post-création ni synthèses/points ouverts durables suffisants.

Le macro-lot a dépassé la simple correction des cinq anomalies : consolidation cognitive réelle, lecture complète du sas, exploitation dynamique du Journal, provenance, hiérarchie, rationalisation, révisions et protection des effets, cohérence des interfaces et restitution des résultats partiels. Trois deliveries DEV, une réception exploratoire Equipéo à six observations, une finalisation technique, PR readiness, RECETTE puis PR #694 et CI post-merge ont été menés. Les trois deliveries correspondent aux cinq commits intégrés, pas à cinq campagnes indépendantes.

Morris a accepté les réserves résiduelles et décidé de ne pas répéter une campagne DEV complète sur le dernier build. Le candidat a été reçu en RECETTE, mergé sur main et contrôlé post-merge. N01 reste accepté avec réserves ; le chantier correctif est intégré, pas toutes les anomalies individuellement CLOSED. N02 est le prochain parcours, NOT RUN à la date du présent rapport. R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED, 0.0.0-dev, NO RELEASE, STABLE NOT AVAILABLE, NOT ADOPTED.

## 2. Réception initiale Intervenio — 02–03/12

Entreprise fictive Atelier Nord : trois sites Aurore, Rivage, Belvédère, 12 techniciens, environ 200 demandes mensuelles, courriel/téléphone et informations dispersées. Centraliser demandes, affectation, priorités, suivi, clôture, historique et indicateurs. Urgence/impact à préciser ; pas de formule ni SLA décidés. Trois échanges progressifs, projet créé par clic Pilote vers 01:17. Nora reformule, challenge, demande des précisions utiles et propose Cadrage puis Conception fonctionnelle, sans cycle ouvert.

RECETTE initiale a7942d3f / build 9Hkl2KTHJt0bSyDsjtCx3 ; projet proj_5144a000-c54d-4d8d-bca0-0ee80178c1b0 ; préparation prep_a6c8a7b2-fa91-4a62-9ebc-faffbe10f41b ATTACHED ; fil conv_c1b3fe4e-1553-4fd7-afdd-c343a6541155. Diagnostic read-only : 9 messages (4 Pilote, 5 Nora), 2 sujets, 3 acquis, 0 synthèse disponible, 0 point ouvert durable, 0 cycle, 0 décision humaine ; qualification iqop_b11ad210-5309-4d46-9412-f4d57862ced3 PROPOSED. Les identifiants/compteurs serveur proviennent des lectures Cursor, les écrans/captures de Morris. Les captures conversationnelles et Archive(6).zip ne sont pas publiées dans Git.

| ID | Observation initiale | Diagnostic / traitement |
|---|---|---|
| N01-OBS-01 | Étape contexte terminée sans synthèses ni points ouverts ; quatre axes de clarification dans le sas mais aucun point ouvert en Travail | D2 créait/rattachait sans consolidation ; D4 n'écrivait les synthèses qu'avec projectId ; questions de projection non équivalentes à des points ouverts. Verdict de preload fondé sur objets disponibles, pas sur analyse. Trajectoire privée des effets D4. Remplacement par consolidation Nora après création et trajectoire alimentée par le résultat. |
| N01-OBS-02 | Animation statique signalée | Disque SVG symétrique tournant sans mouvement perceptible ; arc asymétrique puis simplification des ornements. Vidéo Equipéo confirme mouvement sur candidat intermédiaire. |
| N01-OBS-03 | « Une question utile à la fois » mais plusieurs questions pertinentes | Libellé de clarification adapté à la conduite naturelle, pas de limitation du nombre de questions. |
| N01-OBS-04 | « À préciser » sous intention renseignée | Clarifier proposition/non-confirmation vs questions restantes ; affichage DEV vérifié. |
| N01-OBS-05 | « Proposition non retenue » pour une trajectoire en attente | Distinguer proposition PROPOSED et refus ; attente de décision Pilote explicitée, aucun cycle ouvert. |

Le diagnostic Cycle 9 Standard est read-only. Aucun changement de données, de runtime ou de code. Une simple reconstruction déterministe des connaissances n'est pas le résultat souhaité ; Morris exige une analyse cognitive réelle.

## 3. Arbitrages et invariants

- Étape 2 : analyse globale réelle par Nora après création durable, lecture intégrale des échanges, organisation sémantique, synthèses, acquis et points ouverts utiles ; D4 propriétaire des effets, Studio contrôle et persiste. D5 consomme les résultats. D6 ne dérive aucune HumanDecision d'une proposition Nora.
- SAS non bloquant : accès au projet disponible même si consolidation limitée. Pas de quota, seuil minimal, nouveau gate ou réécriture imposée. Distinguer traitement complet/partiel et résultat réel.
- Le Journal est la carte cognitive partagée Nora/Pilote, non une mémoire exhaustive exclusive. Les sources liées orientent les lectures, sans limiter les recherches aux messages rattachés. L'analyse doit pouvoir parcourir tout le contenu utile, avec budgets techniques honnêtes et pagination ; pas de troncature fonctionnelle arbitraire.
- Capitalisation sélective et collaborative : une simple restitution peut ne produire aucune écriture ; pas d'obligation de consulter le Journal après chaque message. Nora enrichit, actualise, réorganise et rationalise quand utile. La documentation projet reste distincte.
- Hiérarchisation au jugement de Nora : sujet unique pour matière simple, plusieurs sujets ou parent/enfants pour matière riche, sans arborescence imposée. Préserver source et historique ; pas d'actualisation automatique de tous les parents ni fermeture artificielle des questions partiellement ouvertes.
- Pas de reconsolidation rétroactive d'Intervenio, ni réparation des données Equipéo pour fabriquer une preuve. Retest sur nouveaux projets isolés en DEV. Pas de moteur parallèle, migration structurante ou hardening général.
- Décision de campagne : à la fin de chaque parcours, qualifier les écarts concrets, regrouper les correctifs utiles puis reprendre ; ne pas multiplier des micro-cycles, ni reporter une correction retenue. Les réserves acceptées à la réception finale restent ouvertes pour la suite et la backlog review ; elles ne sont pas des PASS.
- Allocation Luna-first maintenue ; observation d'escalade à titre informatif, pas de nouveau chantier de politique cognitive/FinOps.

## 4. Chronologie technique et preuves

| Étape | Référence | Résultat et limites |
|---|---|---|
| Diagnostic C9 Standard | f3010b98 | Flux réel D2/D3/D4/D5 et cinq anomalies ; aucun code/donnée écrit. |
| Delivery 1 C8 Critical | 92544383 (commits 02229066 et 92544383) | Service de consolidation après création, appel Nora obligatoire sur nominal, effets D4 gouvernés, progression raccordée à la persistance, trajectoire alimentée, arc animé, trois formulations corrigées. LIVE synthétique ~16,6 s, 2 sujets, 2 synthèses, 3 points ouverts, pas de nouvel acquis ni décision ; tests déterministes/PG rapportés. Pas de navigateur authentifié. Handoff initial incomplet en diffs, régularisé ensuite ; revue directe du code. |
| Delivery 2 C8 Critical | bf4c95a5 | Suppression plafonds 4 000 caractères/message et 24 000/fil ; découpage technique 48 000 par messages entiers, lecture D4 autorisée, read_subject_knowledge, recherche historique autour du match, lecture de messages complets/fragmentation et provenance sourceMessageIds. Check de propriété avant capitalisation. 9 unitaires et 2 PG rapportés. LIVE isolé 40 647 ms, 3 acquis HYPOTHESIS, 1 synthèse, 3 points ouverts, trajectoire PROPOSED, 0 décision, rejeu 2 ms. Fait en fin de message non capitalisé puis retrouvé par relecture explicite après correction du localisateur. Consigne finale de lecture complète non rejouée sur ce LIVE. Limites : inventaire figé entre segments, absence de réconciliation finale, contrôle ownership avant lot non transactionnel. |
| Réception exploratoire | Equipéo, six observations | Voir §5. Nouveau projet DEV, pas de mutation RECETTE. |
| Delivery 3 C8 Critical | 50c4bce3 (commits aeedec37 et 50c4bce3) | Contrat de hiérarchie commun, réconciliation multisegment, fence transactionnel, expectedRevision, révisions cognitives, révision de point ouvert, faux positif épistémique et corrections UX. Voir §6–7. Revue Git delta 25 fichiers, 2 commits ; cumul 37 fichiers, +2804/−230. |
| C13 Standard | 2efca50d (handoff) | Readiness, CI locale 36/36 sur 21 suites, 2/2 navigateur, TypeScript/lint/scan/schéma/build PASS, intégration prospective sans conflit ; snapshot CI local incomplet ; mise à disposition RECETTE et conservation Intervenio. Morris valide readiness et réception rapide, avec réserves. |
| Ouverture PR/CI | cb7563c4 (handoff) | PR #694 ouverte sur 50c4bce3 ; deux runs favorables ; ruleset et gates vérifiés. |
| C14 Standard | 71fb75c2 (handoff) | GO merge distinct consommé, commit de merge d0544f44, arbre identique, CI post-merge SUCCESS, smoke et continuité rapportés ; branche conservée. |

Les tests ciblés et synthétiques ont des portées différentes. Ne pas additionner des nombres de tests de cycles différents pour prétendre à une couverture exhaustive. Les sources Git et diffs ont été examinés par ChatGPT ; tests locaux, processus, DB et traces fournisseur rapportés par Cursor, non réexécutés par ChatGPT.

## 5. Equipéo — six observations utilisateur

Projet fictif Novalis, 4 sites Paris/Lyon/Nantes/Lille, 850 collaborateurs, 6 IT centraux, un référent par site. 1 200 équipements corrigés à 1 450 ; portables, fixes, écrans, téléphones ; Excel local, achats/renouvellements centraux, RH fichier initialement hebdomadaire, transferts validés uniquement au central, historique des mouvements ; Intune et ServiceNow à étudier, pas prérequis. Durée PC quatre ans hypothétique.

| Observation | Résultat |
|---|---|
| EQ-O1 | Reformulation fidèle et questions pertinentes ; libellé de clarification/non-confirmation cohérent ; création non prématurée. |
| EQ-O2 | Contexte riche, responsabilités et enjeux correctement restitués ; questions partiellement redondantes. |
| EQ-O3 | Correction 1450, périmètre, rôles, RH et hypothèses conservés ; base jugée suffisante en prose, mais commentaire de maturité périmé ; activité de consultation de sujet présentée comme source. |
| EQ-O4 | Vidéo de transition : étape 2 active et arc animé, quatre coches à fin ; accès proposé non bloquant, durée jugée acceptable ; 1 sujet, 1 synthèse, 10 acquis, 4 points ouverts, 6 contributions liées, 0 décision visible. Trajectoire proposée pertinente. Un sujet trop dense, deux acquis matériel quasi identiques. |
| EQ-O5 | Restitution spontanée correcte des 4 sites, 850 collaborateurs, 1450 équipements, 6 IT, responsabilités, fichier RH et outils ; distingue actuel/futur et proposition de confirmation de réception. Une consultation de sujet visible, chemin exact de lecture non attesté. Journal inchangé, non anomalie pour une restitution. |
| EQ-O6 | Nouvelle règle de transfert (initiation origine, validation centrale, réception destination, transit), RH lundi/jeudi, suivi non-restitutions et anticipation budget à 6 mois ; 3 sous-sujets créés spontanément, 4 sujets/synthèses au total, 4 nouveaux acquis visibles dans les fiches enfants, 7 points ouverts, aucune décision visible. Ancienne fréquence dans parent ; questions superposées ; 10 DONE + 1 LIMITED. Hiérarchie en mode projet démontrée ; réconciliation partielle. |

Preuves : captures utilisateur, Archive(7).zip (captures et vidéo) et archive de l'évolution métier, non publiées sur Git ; horodatages de captures et rapport non réconciliés. Equipéo est identifié ensuite par Cursor en lecture seule : proj_f25869b4-bb22-4e67-aa82-73e3c3de5446, prep_d58911ab-bd5c-4ee1-87db-07c0d9485d75, conv_fa0a135d-1bc5-4870-8c70-32c4bf4eb957. Aucune réécriture de ses données.

Observation allocation : affichage 91 888 tokens, 0,05 USD estimé, 7 requêtes, 5 segments, 3 Luna puis 2 Terra demandés medium. Signal favorable d'escalade ; motif, modèle servi et désescalade/Sol non démontrés. Ne ferme pas la réserve allocation adaptative LIVE historique.

## 6. Diagnostic final et corrections Equipéo

Le refus LIMITED n'était pas une absence de compréhension de Nora : l'intention synthese-parc proposait déjà lundi et jeudi. Le contrôle assertHonestSynthesisInput interprétait « confirme la réception » comme certitude épistémique alors que les sources étaient hypothesized. Le sujet est resté AVAILABLE sans révision 2 de synthèse. L'acquis RH hebdomadaire était déjà SUPERSEDED. Correction du faux positif, conservation des refus de certitude injustifiée et meilleure restitution du motif. Le problème parent/enfant ne doit pas être imputé uniquement au modèle.

| ID | Observation et intervention | Qualification finale (avant réception générale avec réserves) |
|---|---|---|
| EQ-01 | Anneau intérieur statique supprimé, arc actif et coches conservés | IMPLEMENTED ; navigateur final non observé |
| EQ-02 | Ornement haut gauche supprimé | IMPLEMENTED ; navigateur final non observé |
| EQ-03 | Lien « Voir la trajectoire » tronqué ; ligne dédiée sans compression | IMPLEMENTED ; navigateur final non observé |
| EQ-04 | Sujet initial global trop dense ; contrat hiérarchique commun, parents co-proposés autorisés | LIVE observé Valclaire ; aucun quota |
| EQ-05 | Doublon matériel et incohérence parent/enfant ; révisions cognitives et point ouvert révisable, supersession, suppression juxtaposition automatique d'acquis | PARTIAL ; révision enfant LIVE, contradiction parent/enfant et doublon non rejoués |
| EQ-06 | Carte de trajectoire cliquable non identifiable ; « Voir le détail du cycle » dans bouton existant | IMPLEMENTED |
| EQ-07 | Casse incohérente du catalogue ; cycleTypeSentenceLabel sur CYCLE_TYPE_LABELS, IDs inchangés | IMPLEMENTED |
| EQ-08 | Questions redondantes ; fusion doublons exacts, retrait plafonds 6 et affichage 4 | PARTIAL ; équivalence sémantique non démontrée |
| EQ-09 | Appréciation structurée absente après prose suffisante ; explication ancienne remplacée par renvoi aux questions courantes | IMPLEMENTED pour commentaire, ancien niveau peut subsister ; pas de gate inventé |
| EQ-10 | Markdown brut ; extraits lisibles sans HTML, lien message exact conservé | IMPLEMENTED |
| EQ-11 | Coupure des acquis à 160 caractères ; texte durable complet en base, détail dépliable | IMPLEMENTED |
| EQ-12 | Badge autonome sur enfant ; libellés selon filiation, y compris enfant-parent | IMPLEMENTED |
| EQ-13 | « La sujet », « La point » ; accords et libellés d'activité corrigés | IMPLEMENTED |
| EQ-14 | LIMITED sans cause utile ; diagnostic ci-dessus, correction du faux positif et restitution lisible | Cause confirmée et corrigée ; Equipéo non rejoué |
| EQ-15 | Éléments récents vides malgré consultation Nora ; panneau des ouvertures Pilote, libellé clarifié | Contrat qualifié ; pas d'activité Nora artificielle |

Les corrections visuelles du dernier candidat ont été revues dans Git et reçues globalement avec réserves par Morris, mais les écrans authentifiés n'ont pas fait l'objet d'un nouveau retest exhaustif. La réception rapide RECETTE de continuité ne démontre pas individuellement chaque correction visuelle.

## 7. Reliquats COR et qualification du dernier delivery

| ID | État au terme du lot |
|---|---|
| COR-01 | RETIRÉ : aucun nouveau seuil ou gate de complétude, états honnêtes maintenus. |
| COR-02 | Capitalisation renforcée, acquis et synthèses observés ; rationalisation sémantique résiduelle. |
| COR-03 | Lecture intégrale/segmentation, inventaire relu entre segments, réconciliation finale conditionnée à plusieurs segments ; preuve PG de lecture et déclenchement, pas de correction finale effective démontrée ni LIVE long. Contrôle de terminaison et attribution consommation de l'appel final moins complets. |
| COR-04 | Provenance par identifiants de messages contrôlés ; tests PG et preuve LIVE synthétique, liens exacts non exhaustivement exercés. |
| COR-05 | RETIRÉ : aucune reconsolidation rétroactive d'Intervenio. |
| COR-06 | Réutilisation TurnOwnershipFence dans transactions D4, expectedRevision conserve une synthèse plus récente ; test PG ciblé perte de propriété dans transaction. Pas de qualification exhaustive concurrence. |
| COR-07 | Libellés de progression corrigés ; conserver, pas de nouveau test exhaustif du dernier build. |
| COR-08 | Handoff 1 incomplet régularisé par FULL suivants ; diffs delta/cumul du dernier delivery vérifiés. |

Dernière preuve LIVE isolée Valclaire : proj_393e474f-7977-4d67-a589-3264c4fa92c5 / prep_9422f3f1-5c68-4795-916c-790448782227, gpt-6-luna medium observé, openai-agents-sdk-live, 48 428 ms et reprise 1 ms, 0 décision, PROPOSED. Parent « Réseau de bibliothèques de Valclaire », deux enfants « Catalogue, prêts et réservations », « Achats et fonctionnement des sites ». Aucun acquis/point ouvert initial ; au tour suivant, livraison jeudi remplacée par mardi/vendredi dans révision enfant 2 ; révision 1 conservée ; deux acquis courants (livraison, budget mars), point de signature > 2 000 euros ouvert. Le parent ne contenait pas l'ancienne fréquence, donc pas de preuve de réconciliation parent/enfant contradictoire. Consommation totale non relevée de manière fiable.

Tests rapportés : 8/8 honnêteté synthèse, 9/9 couverture fil, 4/4 PostgreSQL sfia_next_e2e (persistance/reprise, perte de propriété avant et pendant transaction, acquis segment 1 visible par segment 2 et appel de réconciliation). La dernière revue distingue appel de réconciliation et preuve d'une correction effective. D4 enregistre la provenance de la révision du point ouvert dans un événement historique ; titre et provenance du point courant restent à vérifier.

## 8. Intégration, réception et état des environnements

Candidat final 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b, 5 commits, 37 fichiers, +2804/−230, tous Next ; aucune migration, schéma 031. Morris accepte le lot DEV avec réserves, renonce à une troisième campagne DEV complète, donne GO mise à disposition RECETTE, valide la continuité RECETTE et donne GO ouverture PR/CI puis GO merge distinct sur SHA exact. La CI locale canonique est rapportée favorable (36/36 et 2/2 browser), aucun nouveau test LIVE demandé.

[PR #694](https://github.com/mcleland147/sfia-workspace/pull/694) : merge 03/12/2026 10:43:36 Europe/Paris, main d0544f44d8d9676dbe04682948f6daf90ec3a6a7, parents a7942d3ffb3374069dc6a2c6b813c68cf29c601b et 50c4bce322f8bdd7879dd504a0dc7873ce88ec4b. Arbre dépôt ab924249861c57005dfa9ac07cc1366d3a1a15fb, Next 004cd8bdeb9fcce618811cb57632c47f2860825c et web bc75374facbe1538386b27f1564b414238e2d02b identiques au candidat. Preuves vérifiées directement sur GitHub.

CI pré-merge : [Next 47077234130](https://github.com/mcleland147/sfia-workspace/actions/runs/47077234130) SUCCESS, [historique 47077234218](https://github.com/mcleland147/sfia-workspace/actions/runs/47077234218) SUCCESS, validation lourde historique SKIPPED, gate requis PASS. CI post-merge [47078884937](https://github.com/mcleland147/sfia-workspace/actions/runs/47078884937) SUCCESS sur SHA de merge, 5 jobs PASS (détection, intégrité technique, fonctionnelle/données, navigateur, Required Gate) ; historique NOT TRIGGERED. Avertissement Node.js non bloquant. CI synthétique ≠ jugement cognitif LIVE ni preuve REAL métier.

| Lane | Source réellement servie (rapport Cursor) | Build / données |
|---|---|---|
| DEV :3100 | 50c4bce3, PID 85423 | QdA8TtkSPo4b5L2_cuWe3, sfia_next_dev:5433 |
| RECETTE :3200 | 50c4bce3, PID 96312 | AuNZFsWq4nk3_01OOf6mV, sfia_next_recette_ml4:5434, schéma 031 |
| STABLE | NOT AVAILABLE | NO RELEASE |

Les deux logins répondent 200 selon Cursor ; aucun redémarrage/reconstruction post-merge, code équivalent à main, SHA servi distinct. Ancien build RECETTE 9Hkl2KTHJt0bSyDsjtCx3 et sauvegarde hors Git conservés (existence rapportée, restauration non éprouvée ici). Intervenio préservé en lecture seule : préparation ATTACHED, 9 messages, 2 sujets actifs, 3 acquis. Les sockets DB étaient inactifs au contrôle post-merge ; pas de nouvelle preuve exhaustive d'isolation. Branche candidate conservée car worktree DEV actif (BRANCH CLEANUP — SKIPPED). Checkout historique main non déplacé ; main distant vérifié. Pas de migration, réparation ou reconsolidation historique.

## 9. Réserves résiduelles acceptées et continuité

| Réserve | Limite et exit attendu si besoin constaté |
|---|---|
| R-N01-1 Sélection cognitive | Valclaire sans acquis/points ouverts au premier passage ; apprécier leur pertinence en usage réel, sans quota. |
| R-N01-2 Parent/enfant | Faux positif corrigé, révision enfant prouvée ; réconciliation d'une contradiction entre deux synthèses courantes non démontrée en LIVE. |
| R-N01-3 Multisegment | Mécanisme et relecture PG prouvés, correction finale effective non démontrée ; terminaison COMPLETE et consommation finale incomplètement contrôlées ; LIVE long non démontré. |
| R-N01-4 Points ouverts | Vérifier le titre et la provenance courants d'une question révisée, et distinction historique/courant. |
| R-N01-5 Acquis | Supersession présente ; doublon matériel Equipéo non rejoué. |
| R-N01-6 Aperçu sas | Doublons sémantiques et niveau maturité quand assessment absent non entièrement résolus. |
| R-N01-7 UX | Dernières corrections implémentées et revues, pas de retest authentifié exhaustif du dernier build. |

Ces références sont un index local de rapport, pas un nouveau registre concurrent. Les sept réserves restent OPEN / ACCEPTED FOR CONTINUATION, à porter au backlog de fin de recette ou à traiter si impact concret, sans réouvrir automatiquement N01. Conserver les réserves historiques (C4-R01/R04, MP06/MP07, allocation adaptative, WEB/FinOps/confidentialité, cookies ENV-01, suites non exécutées) dans les sources propriétaires. Aucun changement de sécurité, droits ou politique d'autorité.

Suite : reprendre Intervenio en RECETTE existante, N02 investigation et dossier de cadrage ; N02–N08 NOT RUN. Révéler les informations de scénario progressivement conformément au cahier de campagne, ne pas fournir l'oracle complet à Nora. N03 contradiction et décision métier ; N04 pilotage et reprise de session ; N05 préparation contrat technique sans dispatch ; N06 uniquement sous GO REAL et préconditions vérifiées ; N07 triple restitution ; N08 reprise et prochaine activité. Ne pas fabriquer de preuves ni créer de dépôt/effet réel à N02. R5/ML5 restent ouverts et R6 non démarré.

## 10. Index des preuves immuables et limites

| Objet | Référence |
|---|---|
| Dossier historique v0.4 | [999bf319](https://github.com/mcleland147/sfia-workspace/blob/999bf319abbd8b1e4729c8ea101e10569e9b122c/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md) |
| Diagnostic | [f3010b98](https://github.com/mcleland147/sfia-workspace/blob/f3010b98bc3c9685f72db1bfc0fba53198c354fd/sfia-review-handoff/latest-chatgpt-review.md) |
| Delivery 1 | [92544383](https://github.com/mcleland147/sfia-workspace/commit/92544383b0fb8ce94082b91628a1337344e3ed49) ; [handoff 7e9c2ded](https://github.com/mcleland147/sfia-workspace/blob/7e9c2ded63d034b9989027e481e86f857f205173/sfia-review-handoff/latest-chatgpt-review.md), incomplet en diffs |
| Delivery 2 | [bf4c95a5](https://github.com/mcleland147/sfia-workspace/commit/bf4c95a5def1d674cba45a31c0b0de121fb202ff) ; [handoff 860be9ca](https://github.com/mcleland147/sfia-workspace/blob/860be9cac3ba59c8a096c27d25484bf6fb6968a8/sfia-review-handoff/latest-chatgpt-review.md) |
| Delivery 3 | [50c4bce3](https://github.com/mcleland147/sfia-workspace/commit/50c4bce322f8bdd7879dd504a0dc7873ce88ec4b) ; [handoff bdd22bdf](https://github.com/mcleland147/sfia-workspace/blob/bdd22bdf6b963b2810e29b61ef6709688194a242/sfia-review-handoff/latest-chatgpt-review.md) |
| Readiness / cutover | [2efca50d](https://github.com/mcleland147/sfia-workspace/blob/2efca50d77734c0d14d5494b745071115f16ec7a/sfia-review-handoff/latest-chatgpt-review.md) |
| PR/CI | [cb7563c4](https://github.com/mcleland147/sfia-workspace/blob/cb7563c48da028f13e3fcba47c4ddd7540633654/sfia-review-handoff/latest-chatgpt-review.md) |
| Post-merge | [71fb75c2](https://github.com/mcleland147/sfia-workspace/blob/71fb75c259f8159b06a7d591602b00a09599ec5b/sfia-review-handoff/latest-chatgpt-review.md), blob 6bbd11fbcc33c062cb7f3304085fecfde6cdb6e5 ; [diff cumulé](https://github.com/mcleland147/sfia-workspace/compare/a7942d3ffb3374069dc6a2c6b813c68cf29c601b...50c4bce322f8bdd7879dd504a0dc7873ce88ec4b) |

Ce rapport est une synthèse D1 vérifiable par ces sources et la réception conversationnelle ; il ne remplace ni les Review Packs, ni les oracles, ni les contrats propriétaires. Les captures/vidéos utilisateur ne sont pas intégrées dans Git, leur réexamen dépend de leur disponibilité conversationnelle. Les identités locales et traces de fournisseur sont rapportées, non observées directement par ChatGPT durant cette publication. Les trois PNG de vision fondatrice ne sont pas mobilisés pour un verdict visuel ici. Aucun secret, dump, log sensible, nouveau test, appel fournisseur ou mutation runtime dans cette capitalisation. La branche documentaire reste candidate, non mergée.

**Verdict de fin de chantier :** macro-lot correctif N01 intégré avec réserves, N01 ACCEPTED WITH RESERVES ; reprise N02 préparée, non exécutée. Aucun ADOPTED anticipé.
