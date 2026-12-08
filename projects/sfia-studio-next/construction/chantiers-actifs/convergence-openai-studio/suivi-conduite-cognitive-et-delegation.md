# SFIA Studio Next — Suivi de la conduite cognitive autonome et de la délégation adaptative de Nora

## État courant — 08/12/2026 — prochaine capacité

Morris confirme le 08/12 les trois tests naturels de réception du candidat [7d4e83af](https://github.com/mcleland147/sfia-workspace/commit/7d4e83afb91c42eef13a8162c72d16ac29a07ce1) (investigation Git, documents internes dont une révision longue, Exécuter puis Non). Réception fonctionnelle ciblée avec réserves. [Handoff 92372e8a](https://github.com/mcleland147/sfia-workspace/blob/92372e8aeb906173850fbf1145356de9f97532e8/sfia-review-handoff/latest-chatgpt-review.md), blob 03888ee59fdde6dac0f5a8b8e74b3c7d6253d593, et diff distant vérifiés. Les résultats techniques restent rapportés par Cursor, pas réexécutés par ChatGPT ; aucune preuve de dispatch ni clôture globale N05.

Morris valide la solution C bornée : Nora + un seul spécialiste actif simultanément, missions successives possibles, Runners natifs Agents SDK indépendants dans le même tour, registre volatile, lecture seule et droits existants, consolidation par Nora seule, protection et persistance principale communes. Perte du résultat intermédiaire non consolidé au crash acceptée si acquis durables et consommations certaines/incertaines protégés. Pas de nouvelle DB, worker, orchestration générale, UI, mémoire, refonte D7/FinOps ni reprise autonome enfant. Approche A de confirmation inchangée ; pas de nouveau gate humain. STOP si complexité structurante non couverte.

Un macro-lot Critical, quatre ensembles intégrés : E1 socle concurrent, E2 délégation indépendante et lecture Git, E3 intégration Nora, E4 qualification intégrée (code distant, runtime DEV exact, Review Pack FULL et Handoff publié, revue indépendante et réception Morris). Avant code : revue critique des deux dossiers dans un nouveau chat, contrôle des dépendances inverses locales par Cursor dans le cycle, qualification SFIA v2.6 depuis Git, branche/HEAD/base et mandat explicite. Aucun prompt Cursor ni GO technique consommé ici ; construction NOT STARTED. Après réception C, arbitrage Morris de poursuite N06 sous réserve des autres préalables.

[Décision Morris](../../../governance/decisions/2026-12-08-delegation-cognitive-parallele.md) · [Dossier architecture](../../../construction/chantiers-actifs/delegation-cognitive-parallele/dossier-architecture.md) · [Suivi macro-lot](../../../construction/chantiers-actifs/delegation-cognitive-parallele/suivi-macro-lot.md). Le suivi C est tenu dans le dossier dédié, pas dans une matrice concurrente. Checkpoints précédents historiques.

## Réception RECETTE Morris — 05/12/2026 — Journal

**RECETTE ACCEPTED WITH RESERVES — JOURNAL SEMANTIC CONSISTENCY** sur `bcb9365d`, build `yXK9mZxCEnv10DppuYQrI`. Le conducteur et les frontières D6/D7 ne changent pas. N03 n'est pas repris dans ce cycle.

## Réception DEV Morris — 05/12/2026 — Journal

**DEV ACCEPTED WITH RESERVES — JOURNAL SEMANTIC CONSISTENCY**, réception bornée prononcée par Morris le 05/12/2026 sur `8381029883d8db4973434b32eb27ca1a71ff5426`, build DEV `lES-9GAY23NbNuye9uBQm`. [Handoff livraison DEV](https://github.com/mcleland147/sfia-workspace/blob/be59c0a80fdc2c3427b21f39a75a1a70bb544d0c/sfia-review-handoff/latest-chatgpt-review.md).

Equipéo : coexistence des acquis (DEV-01), création LIVE (DEV-02 après échec initial conservé), continuité sur consultation (DEV-03), résolution sur confirmation rapportée du Pilote (DEV-04), puis consolidation explicite parent/sous-sujet. COR-06 navigation exacte après envoi confirmée par Morris. Dernier tour de consolidation : COMPLETE, 4 DONE et 1 FAILED, production LIMITÉE ; restitution mixte favorable sur ce cas, motif exact du refus et historique DB à confirmer. Pas de propagation automatique. Réserve de provenance documentaire par ID de document à traiter avant RECETTE, sans nouveau moteur. Réception bornée, pas de qualification LIVE globale ni D7 intégré. Voir Roadmap et dossier de qualification pour la reprise Procura. N03 BLOCKED, ML5 OPEN, R5 IN PROGRESS, NO RELEASE, NOT ADOPTED.

## Complément 05/12/2026 — restitution, rattachement, provenance, navigation

Parent `c572680c`. L'agrégat d'intention reste utilisé pour les dépendances : une relation refusée laisse l'intention partielle. La phrase montrée au Pilote suit chaque effet propriétaire. Un `project_id` nul n'est rattaché que si la préparation est déjà liée au projet. Les sujets distincts restent refusés. Une révision n'est une source de résolution que si sa provenance est positivement un apport du Pilote ou un message du Pilote. Le jeton de fin de fil ne se rejoue pas au remontage. DEV-02 n'est pas reçu. N03 BLOCKED.

## Complément 05/12/2026 — six corrections du même lot

Parent `ae6709af`. La phrase du complément précédent qui disait que `read_subject_knowledge` n'était pas modifié est historique : ce lot l'étend. Le contrat cognitif distingue le statut d'une affirmation et la relation entre deux affirmations. La lecture d'un sujet retourne les contradictions admises. La provenance de résolution refuse le message de Nora et le document qu'elle a produit. Le conducteur réel enchaîne les vagues. La restitution ne cache pas la relation derrière l'acquis. Le Journal ouvre le message référencé. DEV-02 reste PARTIAL jusqu'à un nouvel échange LIVE. N03 BLOCKED.

## Complément 05/12/2026 — cycle de vie des relations

Le conducteur transmet aux vagues suivantes les acquis confirmés du tour. Une relation dont la référence n'est pas confirmée n'est pas exécutée. Une résolution FACTUAL cite ses sources. Une qualification non résolutive ou d'autorité laisse la contradiction ouverte. Le contexte initial de Nora reçoit les contradictions ouvertes qui touchent les acquis sélectionnés. L'outil `read_subject_knowledge` n'a pas été modifié : il reste hors du périmètre autorisé de ce complément. N03 BLOCKED.


## Checkpoint 05/12/2026 — cohérence de la mémoire, N03 bloqué

N03-01 a montré un raisonnement favorable et une capitalisation non conforme : deux fausses contradictions lexicales, synthèse restée en révision 1. Le correctif de la branche `fix/next-knowledge-semantic-consistency` rend à Nora le jugement d'incompatibilité et retire à Studio le veto lexical et le remplacement automatique par écart de nombre. D6 et D7 ne sont pas rouverts. N03-02 ne reprend pas avant réception. RECETTE Procura n'est pas modifiée.


## Checkpoint courant — 05/12/2026 : post-merge, N02 reçu et GO N03

PR #697 mergée le 05/12/2026 à 05:47:59 UTC ; `main@8f8001420818415b9e986c55cf96bb98704b57d4`, parents `44130ac2` et `1434b5f5`, arbre dépôt `8afb0ccba433f6380a8aeaf70fc0a77e68d13790`. CI Next post-merge SUCCESS (5 jobs), CI historique SUCCESS sur PR et non déclenchée sur le merge hors périmètre. Git, filiation, arbres et CI vérifiés par ChatGPT. POST-MERGE COMPLETE WITH RESERVES.

Source des runtimes reçus `131f4eac1fac490b6ecf21d712bbcea7ab475ad5`, arbre web `4826bf91dc18bde15de791fa0e175c213a7820c6` et web/src `1d262263d52eb9b813be06cc328e93f83a59f776`, identiques à main intégré. DEV `PXCKhpdrWxkWlx10a-oTs` (3100), RECETTE `XMT3gYy4lti5CIgYu3bWO` (3200), schéma 031, version 0.0.0-dev ; santé et isolation rapportées par Cursor, aucune reconstruction ni migration. Cleanup SKIPPED — ACTIVE RUNTIME / ROLLBACK PRESERVATION ; checkout historique divergent non aligné.

N02-01 investigation métier WEB et challenge favorables avec limites de couverture/provenance ; N02-02 incident D4/D7 corrigé, reçu et intégré, preuve historique conservée ; N02-03 dernier échange de consolidation cognitive favorable (captures 05/12 à 07:00:42–54). Nora reprend les 450 collaborateurs, quatre établissements, 300 demandes/mois, périmètre V1, acteurs et risques potentiels ; seuils 1 000/5 000 € non adoptés. Trois sources affichées CONSULTED : dossier de cadrage initial v1, risques métier et arbitrages v1, règles de validation et variations locales. Références aux sections et liens documentaires ; tour COMPLETE, aucune nouvelle recherche externe affichée, aucun cycle ouvert selon panneau Projet. Recommande de poursuivre la conception sans figer les règles. Cinq familles de questions à arbitrer ; un point « Règles d’approbation » visible dans le panneau. Granularité/persistance détaillée dans le Journal et la vue complète des points ouverts non vérifiées ; profondeur des lectures, consommation, traces et compteurs d’exécution après N02-03 NON OBSERVÉS. Le dernier comptage attesté au post-merge reste 2 documents (`doc_8918b034`, `doc_25890667`), 2 révisions, 1 intervention historique, 1 contrat DRAFT v1 (`tctr_916d77f8`), 0 tentative. Aucun effacement ni assimilation du contrat parasite à un mandat.

Réserves actualisées : dix tests d’admission rapportés PASS ; cinq échecs C4/C5 reproduits selon Cursor sur baseline et candidat, assertions identifiées (D8 autonome, timeout collectes concurrentes, qualification après détachement, pièce inaccessible, HTTP 500 après révocation). Préexistence rapportée, pas de régression démontrée ; vigilance révocation, aucune conclusion de non-fuite. Comparaison documentaire EquipLoans longue accessible selon test navigateur rapporté ; risque de masquage levé sur ce scénario seulement. Figma non relu, ancien handoff Full partiellement régularisé, ruleset 19798462 n’exige pas le gate Next malgré CI Next verte ; réserves WEB/PDF, modèle appliqué, observabilité, délégation/Git LIVE, FinOps CT-10/11 et qualification D7/N05 maintenues. Pas de nouveau hardening avant N03 sans impact réel.

Le 05/12/2026, Morris reçoit N02 avec réserves (« ok validé, on peut passer a N03 ») et autorise la poursuite N03 ainsi que la consolidation documentaire Git. N01 ACCEPTED WITH MINOR RESERVES, N02 ACCEPTED WITH RESERVES BY MORRIS, N03 GO — à exercer, N04–N08 NOT RUN, V01–V12 DEFERRED. R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

[Handoff intégration](https://github.com/mcleland147/sfia-workspace/blob/ae9126630057e4605c9d7ca2a8a5eb5d5c4b0663/sfia-review-handoff/latest-chatgpt-review.md) · [Handoff post-merge](https://github.com/mcleland147/sfia-workspace/blob/342e20a22ea95492da2a2c3a20360f732e057bd5/sfia-review-handoff/latest-chatgpt-review.md) · [PR #697](https://github.com/mcleland147/sfia-workspace/pull/697) · [CI post-merge 47485657183](https://github.com/mcleland147/sfia-workspace/actions/runs/47485657183).


## Checkpoint historique — 05/12/2026 : admission corrigée, UX reçue, intégration

La cause démontrée de N02-02 est l'admission serveur par données structurées seules, non une indisponibilité D4. Intention persistée D4 unique ; nom d'un appel d'outil non conservé. Le correctif exige une intention D7 applicable, les champs/outils alimentent la mission sans l'autoriser. Préservation des intentions multiples légitimes et des contrôles READY/dispatch ; aucune refonte cognitive supplémentaire. Code et consommateurs relus, couverture transverse partielle.

Branche `fix/next-capability-effect-admission`, base `main@44130ac2`. Correctif admission `005ae2a59e3ebe0b74122105efca5a9a5e5ac5b9` ; candidat code cumulé `131f4eac1fac490b6ecf21d712bbcea7ab475ad5`, arbre web `4826bf91dc18bde15de791fa0e175c213a7820c6`, web/src `1d262263d52eb9b813be06cc328e93f83a59f776`. DEV `PXCKhpdrWxkWlx10a-oTs` (3100), RECETTE `XMT3gYy4lti5CIgYu3bWO` (3200), schéma 031, version `0.0.0-dev`, sans migration. Identités Git vérifiées par ChatGPT ; processus, sauvegardes et mesures locales rapportés par Cursor.

Morris reçoit le correctif d'admission en DEV et RECETTE avec réserves, puis valide visuellement le correctif UX le 05/12 (« c'est ok »). Essai documentaire RECETTE Procura au candidat admission : 1→2 documents (`doc_8918b034`, `doc_25890667`), 1 intervention, 1 contrat DRAFT v1 (`tctr_916d77f8`), 1 version contractuelle, 0 tentative, compteurs contractuels inchangés ; données préservées lors de la livraison UX selon Cursor. Aucun nouveau test contractuel RECETTE demandé. Réception bornée, pas de qualification LIVE globale ni de preuve de tous les modes D7.

Réserves maintenues : cinq échecs C4/C5 rapportés identiques sur baseline, sorties comparatives à établir ; handoffs DEV admission et UX incomplets au regard du Full (code distant accessible, preuve/captures à régulariser) ; couverture D1–D9 non exhaustive, révision/indisponibilité D4 et reprises D7 à compléter selon risque ; Figma indisponible, Playwright Documents non relancé, smoke authentifié de livraison non exécuté par Cursor ; risque potentiel de contenu masqué en comparaison de versions longues (overflow hidden), à contrôler en N03 ou par test ciblé ; réserves historiques WEB/PDF, identité des outils et modèle appliqué, délégation/Git LIVE et FinOps CT-10/11 maintenues.

Prochaine étape décidée par Morris : consolidation documentaire directe sur la branche candidate, puis mandat Cursor unique d'intégration (contrôles prospectifs, régularisation des preuves, commit si modifications autorisées, push, PR et CI). Merge soumis à GO distinct, suivi du contrôle post-merge. N02 reste suspendu jusqu'à intégration et décision de reprise ; reprendre Procura sans recommencer N01. N03 ON HOLD ; N04–N08 NOT RUN ; V01–V12 DEFERRED ; R5 IN PROGRESS / ML5 OPEN / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

Preuves : [Diagnostic](https://github.com/mcleland147/sfia-workspace/blob/64d351d69aef4dc55696f19a46f511ce76941a39/sfia-review-handoff/latest-chatgpt-review.md), [DEV admission](https://github.com/mcleland147/sfia-workspace/blob/6d392a0b221a512503d780dd0b9e17de8ba18b04/sfia-review-handoff/latest-chatgpt-review.md), [livraison RECETTE admission](https://github.com/mcleland147/sfia-workspace/blob/8a0568344d0a9c852cec1f88d7a75b452974c143/sfia-review-handoff/latest-chatgpt-review.md), [delivery UX](https://github.com/mcleland147/sfia-workspace/blob/cf13e298e25a2e49098542d340f316bcf83b1941/sfia-review-handoff/latest-chatgpt-review.md).


## Checkpoint historique — 05/12/2026 : admission des effets, Procura suspendu

La campagne Procura est suspendue à N02-02. Une demande de dossier interne a créé le document et, par les champs structurés seuls, une intervention et un contrat DRAFT. Le correctif DEV exige une intention D7 applicable. Il est publié sur `fix/next-capability-effect-admission`, base `44130ac2`, sans RECETTE, sans PR et sans reprise. Diagnostic `64d351d6`. N02 BLOCKED. N03 ON HOLD. NOT ADOPTED.

## Checkpoint — 05/12/2026 : correctif reçu, intégration et redémarrage de la qualification

Candidat code `a981d4bf6e309ba46ddde9bfd8d9847baa31c736` (base `main@28b4c93c`), DEV `NNu9ZYGtysgWqqdjQd2XP` et RECETTE `IDaNdVguUqQuRuQIiLmOF`, schéma 031. DEV reçu avec réserves après l'essai « Prototype situations fictives ». RECETTE mise à disposition le 04/12/2026 à 23:55 selon Cursor ; Morris prononce la réception du correctif avec les réserves existantes **sans nouvel essai authentifié ou LIVE en RECETTE**, sur la réception DEV et les preuves de livraison. [Handoff livraison](https://github.com/mcleland147/sfia-workspace/blob/6ce864762bbdcc195f8d4723f582d1b1b2657bf6/sfia-review-handoff/latest-chatgpt-review.md). Aucun nouveau test fournisseur lors du déploiement ; AUTHENTICATED SMOKE NOT RUN.

Sur DEV, réponse COMPLETE en un seul segment, sept requêtes fournisseur affichées, 136 s de durée de générations, 179 434 tokens cumulés affichés (171 542 entrée, 7 892 sortie), 0,06 USD estimés avec couverture partielle, frais WEB non déterminés, Luna medium demandé (modèle appliqué UNVERIFIED). Trois observations Terra visibles, sans preuve de succès de chacune. Ce n'est ni une mesure exhaustive du temps de bout en bout, ni une validation comparative d'efficience. Le résultat métier a été accepté par Morris. Dans Assistant de conduite, rattachement indépendant du travail de maintenance puis reprise du même travail pour la note : LIVE observé sur le périmètre de cet essai, travail USB-C préservé. Le premier tour avait atteint max_turns=8 ; le deuxième a produit une note de 15 711 caractères. [Diagnostic](https://github.com/mcleland147/sfia-workspace/blob/bbaec8495cdeec8b9ae5f0b385a6c7a93298a463/sfia-review-handoff/latest-chatgpt-review.md).

WEB as-built : fenêtre de contenu cognitif HTML jusqu'à 8 000 caractères, distincte de la citation limitée à 500 ; réduction ciblée du bruit initial sans suppression des avertissements d'obsolescence ; même représentation de texte pour empreinte, plages et curseur. L'ouverture PDF cible le fragment `#page=N` valide, avec page désignée prioritaire ; fallback explicite si page hors document ; fenêtre initiale bornée à 4 000 caractères, PDF 8 000 000 octets, parseur commun borné à 80 pages inchangé. `PDF_EMPTY` et `PDF_TOO_LARGE` distingués. Normalisation des clés de session (fragment et paramètres de suivi reconnus) ; lectures progressives et recherche interne, sans affaiblissement du scope ni des protections egress ; `READ_FAILED` et motif sans transformer une consultation réussie antérieure en refus définitif. Les plages indiquent le contenu transmis, pas sa compréhension ; un risque de surestimation des pages PDF extraites avant troncature reste ouvert. [Handoff correction](https://github.com/mcleland147/sfia-workspace/blob/83fe06c3331f8a247f48435bf3c7f8789615350e/sfia-review-handoff/latest-chatgpt-review.md).

Réserves non levées : lectures complémentaires LIVE et profondeur réelle des sources, couverture PDF avant troncature (KNOWN GAP), activité de consultation parfois « Non abouti » malgré résultat COMPLETE (opérations ≠ lectures réussies), échecs Terra historiques, limite de huit tours analyse maintenue, CT-10/11 FinOps différés et modèle appliqué UNVERIFIED ; Git LIVE, délégation LIVE, comparaison mono/multi et qualification intégrée D7 restent à instruire proportionnellement. Les tests de lecture et restitution (41), rattachement/non-régression (33), garde de ressources (14) sont rapportés verts ; pas de nouveau test navigateur du libellé WEB. Maintien de l'admission et des limites 2M/1M/120, maxTurns 2/8/8, egress et parseur ; pas de nouvelle politique de retry ni relèvement de plafond. Condition de sortie : preuves observées au parcours pertinent de la nouvelle campagne, correction uniquement si impact réel ; exactitude de provenance et sécurité/autorité restent des invariants.

Clôture administrative des anciennes séquences N01/N02 : conserver réceptions, projets (dont Intervenio), données, anomalies, rapports et preuves à leur SHA ; ne pas réutiliser leurs verdicts comme preuve de la cible cognitive refondue. Nouvelle campagne sur **un nouveau projet**, depuis N01, après intégration du correctif et contrôle post-merge. N0 est ici le contrôle d'entrée de la campagne, pas un neuvième parcours ni un nouveau gate normatif : identifier main/CI, SHA/arbre/build de RECETTE effectivement servi, lane/base/sessions/droits, préconditions et scénario fictif neuf, preuves à capturer et autorisations nécessaires. Aucun projet créé, aucune preuve LIVE nouvelle ni données réinitialisées par cette décision documentaire. Les parcours N01–N08 existants et leurs oracles restent le référentiel ; adapter le support métier sans préinjecter les conclusions, A au moment utile, B à N03 seulement, aucune réalisation externe avant le GO spécifique de N06. N01 et N02 sont NOT RUN pour la nouvelle campagne ; N03 est ON HOLD jusqu'à leur réception. N04–N08 NOT RUN, variantes différées. La préparation du scénario et son lancement restent à faire après l'intégration.

[Arbitrage Morris §6](../../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md#6-arbitrage-morris--réception-du-correctif-et-reprise-de-la-campagne) · [Dossier opérationnel](../../../validation-qualite/qualification-integree/dossier-qualification-integree.md#reprise-de-la-campagne--nouveau-contexte-de-qualification). R5 IN PROGRESS / ML5 OPEN / ancienne séquence N01–N02 CLOSED BY MORRIS (preuves historiques conservées) / nouvelle campagne N01–N08 NOT RUN, N01 après contrôle d'entrée / N03 ON HOLD / V01–V12 DEFERRED / R6 NOT STARTED / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED.

Le tableau v0.3 et les jalons ci-dessous décrivent des états historiques ; ne pas en déduire une réception de la cible ni un prochain gate concurrent.

**04/12/2026 — v0.3 — DOCUMENTED / suivi vivant, non normatif ; décision de pilotage §5.**

| Champ | Valeur |
|---|---|
| Périmètre | R5 / ML5 — macro-lot unique de transformation cognitive ; socle puis convergence de la cible |
| État | Refonte cognitive ACCEPTED WITH RESERVES — COGNITIVE REFACTORING sur `d6a5fa36` ; intégration produit et RECETTE non engagées |
| Mandat Morris | 04/12 : actualisation directe de la logique de pilotage et de la trajectoire ; décision §5 ; aucune mutation runtime |
| Branche | `fix/next-cognitive-investigation-efficiency` ; base avant consolidation `72509f5a51315a04254708654a8a5f799d8459c3` |
| Main | `d0544f44d8d9676dbe04682948f6daf90ec3a6a7` ; candidat non mergé |
| Limites | État local, DB et runtime NON OBSERVÉS directement ; résultats d'exécution rapportés par Cursor |
| Gouvernance globale | R5 IN PROGRESS / ML5 OPEN / N01–N02 ACCEPTED WITH RESERVES / N03 ON HOLD / N04–N08 NOT RUN / R6 NOT STARTED / V01–V12 DEFERRED / NO RELEASE / NOT ADOPTED |

## 1. Objet et sources

Point d'entrée de reprise dans un nouveau chat : conserver les acquis, décisions, preuves, écarts, dépendances, travaux à faire et gates. Ce document ne remplace ni la Roadmap, ni la conception, ni les contrats, ni les as-built, ni les preuves. Aucun nouveau macro-lot ni processus parallèle.

- [SEF](../../../governance/SEF.md), [Roadmap](../../../governance/roadmap.md), [nommage](../../../governance/product-naming-conventions.md), [ENV-01](../../../governance/environnements-recette-et-promotions.md), [versioning](../../../governance/product-versioning.md).
- [Décision Morris du 04/12](../../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md), [conception v0.6 et cartographies](../../../architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md), [conducteur](../../../architecture-technique/conducteur-cognitif-et-production-nora.md), [efficience v2.0](../../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md), [SEM](../../../governance/decisions/2026-11-12-qualification-semantique-nora-mobilisation-capacites.md).
- [Suivi ML5](../suivi-realisation-gouvernee-et-resultats-ml5.md), [allocation/FinOps](../allocation-cognitive-adaptative-et-finops.md), [delivery-history](../../delivery-history.md), [dossier de qualification](../../../validation-qualite/qualification-integree/dossier-qualification-integree.md), [registre de couverture](../../../validation-qualite/couverture/ml5-registre-couverture-et-revue-developpement.md).

Git et preuves > décisions > documents > mémoire > hypothèses. Les références immuables des publications permettent une reprise sans l'ancien chat.

## 2. Vision et dispositions acquises

Simplifier les responsabilités pour préserver la qualité cognitive et améliorer l'efficience, non multiplier les agents. Nora comprend, qualifie, organise, raisonne, choisit ses moyens et outils, apprécie la suffisance et restitue. Studio fournit, protège, admet, persiste et garantit les effets propriétaires ; le Pilote décide via HumanDecision.

| Orientation validée le 04/12 | Disposition |
|---|---|
| Conduite native | Runner Agents SDK principal, retrait des reconductions intellectuelles redondantes après preuve |
| Qualification sémantique | SEM-01–08, proportionnalité, pas de routeur lexical ni seconde autorité cognitive |
| Allocation | Nora propose, Studio admet ; Luna Medium au départ ; découplage de la segmentation |
| Délégation | Agents as Tools facultatif, Nora interlocutrice et responsable de consolidation, initialement read-only interne/Git, pas de récursion par défaut |
| Autorités propriétaires | D1–D9 préservés ; compatibilité D3–D7, readiness distincte de suffisance, filiation, mandat, fingerprint, idempotence |
| Continuité | PostgreSQL unique ; primitives natives supplémentaires selon besoin et preuve, sans pivot de stockage |
| Restitution | Résultat durable indépendant du transport ; récupération sans nouvelle génération |
| Ressources | 1M tokens réévaluation / 2M plafond administratif ; 120 segments historique jusqu'à protection équivalente qualifiée ; pas de conversion arbitraire en appels |
| Calibration | 32 tours validés sous substitution ; 32 LIVE provisoires préparés mais non autorisés pour exécution ; 2/8/8 hors expérimentation/campagne admise ; pas d'adoption opérationnelle |
| Limites locales | D4/Git/durée/caractères inchangés ; réexaminer selon preuve, pas de hausse arbitraire |
| Revue | Deux publications obligatoires : DEV Review Snapshot complet et Review Handoff FULL |

Arbitrage Morris du 04/12 : « tant que le snapshot de dev suffit a combler la lacune du review handoff incomplet on continue ». Une lacune de contenu peut être compensée pour la revue technique si le snapshot vérifié donne accès à toutes les modifications manquantes. La non-conformité FULL reste signalée ; aucune dispense de produire le FULL, aucun remplacement des preuves d'exécution, aucun amendement du template SFIA v2.6. Pas de cycle documentaire séparé pour une lacune ainsi compensable.

## 3. Origine et capitalisation

Equipéo, 03/12 : échec utilisateur malgré réponse serveur COMPLETE de 14 685 caractères ; 14 min 20 s, 6 segments, 664 865 tokens cumulés d'enveloppe, travail OPEN/CONTINUE malgré SUFFICIENT ; 77 sources découvertes, 14 partielles, aucune consultée. Cause réseau précise et qualité de la réponse non établies ; compteurs FinOps UI antérieurs à la fin, non assimilables aux totaux serveur. [Diagnostic immuable](https://github.com/mcleland147/sfia-workspace/blob/7e4cdd3c742b1ec4f0e18a347f95dc22408498a6/sfia-review-handoff/latest-chatgpt-review.md) ; [rapport LIVE historique](../../../validation-qualite/qualification-integree/rapport-essai-live-web-equipeo-20261203.md).

A/B reçus avec réserves de construction, acquis C préservés, CT-10/11 différés. Ne pas réintroduire l'agent WEB imbriqué : service WEB direct conservé. Pas de reprise Equipéo/N03 ni de clôture historique par ce suivi.

## 4. Historique des travaux et preuves

Tous les passages appartiennent au même macro-lot. Aucun snapshot de revue n'est une livraison produit intégrée. Le code historique servi reste distinct des candidats locaux.

| Passage | Acquis et réserve | Source | Handoff |
|---|---|---|---|
| Conception / D2 | Cartographies, sept orientations, cinq dispositions validées ; faisabilité statique favorable avec conditions | [72509f5a](https://github.com/mcleland147/sfia-workspace/commit/72509f5a51315a04254708654a8a5f799d8459c3) | [Diagnostic](https://github.com/mcleland147/sfia-workspace/blob/7e4cdd3c742b1ec4f0e18a347f95dc22408498a6/sfia-review-handoff/latest-chatgpt-review.md) |
| Premier socle | Suppression des reconductions intellectuelles ; tests unitaires rapportés ; pas de build/DB/navigateur/LIVE | Local | [725148b7](https://github.com/mcleland147/sfia-workspace/blob/725148b7341d3dfd723fe93e490f47d8fcda7ecc/sfia-review-handoff/latest-chatgpt-review.md) |
| Protection et diagnostic SDK | Garde partiel ; limites 2/8/8 trop courtes ; STOP calibration | [f504a8a1](https://github.com/mcleland147/sfia-workspace/tree/f504a8a10a736f5ff93910cc53019aeda61a5023/projects/sfia-studio-next) | [4d329136](https://github.com/mcleland147/sfia-workspace/blob/4d329136f4122d8c439618a2ad5a10287f9d1484/sfia-review-handoff/latest-chatgpt-review.md) |
| Calibration | 32 expérimentaux ; preuve SDK à 9 et 32, garde séparé ; réserve et comptage à régulariser | [d5b38561](https://github.com/mcleland147/sfia-workspace/tree/d5b38561df1361f97c1eac04523d6d0b4e254b35/projects/sfia-studio-next) | [80533909](https://github.com/mcleland147/sfia-workspace/blob/80533909e1aa34e39914d26b63b79c53188213a1/sfia-review-handoff/latest-chatgpt-review.md) |
| Intégration SDK | Adaptateur Nora + SDK + garde en campagne ; build isolé, smoke /login ; écart hors campagne, état de campagne disparu | [722ae755](https://github.com/mcleland147/sfia-workspace/tree/722ae75516721af712f4add1f82469f616c4dbd9/projects/sfia-studio-next) | [293d43aa](https://github.com/mcleland147/sfia-workspace/blob/293d43aa2c785995d73fa50f3698dfdd229844ad/sfia-review-handoff/latest-chatgpt-review.md) |
| Qualification applicative | Nominal hors campagne, isolation, service + PostgreSQL et rejeu même clé rapportés ; revue de réception ouverte | [74900acf](https://github.com/mcleland147/sfia-workspace/tree/74900acf59118eeb43c745a68e38325882cd6e57/projects/sfia-studio-next) | [1007a0ab](https://github.com/mcleland147/sfia-workspace/blob/1007a0ab53e684a1b61f55b823dd2eb01ea13fbe/sfia-review-handoff/latest-chatgpt-review.md) |
| Borne catalogue / nominal prolongé | 128k natifs, garde, 9 générations hors campagne ; QA navigateur/D7 encore attendue | [fe4c7e76](https://github.com/mcleland147/sfia-workspace/tree/fe4c7e7683e7495ec7a66cc0bad82490d6b19102/projects/sfia-studio-next) | [795820e2](https://github.com/mcleland147/sfia-workspace/blob/795820e29c2f4ae6bd7ea43c79877141101df9dd/sfia-review-handoff/latest-chatgpt-review.md) |
| QA de sortie et réception technique | PostgreSQL, D7 de composant, perte d'ACK navigateur réelle après persistance sous transport substitué ; Morris accepte avec réserves | [9f3dceaa](https://github.com/mcleland147/sfia-workspace/tree/9f3dceaa0b177fab551811392761c212389d3270/projects/sfia-studio-next) | [3473e6a2](https://github.com/mcleland147/sfia-workspace/blob/3473e6a2cae81d466168f82d33429746bc31e44a/sfia-review-handoff/latest-chatgpt-review.md) |
| Préparation LIVE (non reçue) | 32 tours provisoires conditionnés à une campagne ; build isolé ; STOP budget, aucun appel | [81306257](https://github.com/mcleland147/sfia-workspace/tree/813062574b0490db4ae92b4e5ee60f3fad2542ce/projects/sfia-studio-next) | [c897456b](https://github.com/mcleland147/sfia-workspace/blob/c897456b88c81e968da6a06010927337761e031f/sfia-review-handoff/latest-chatgpt-review.md) |

Les passages antérieurs restent historiques. Le candidat de préparation est soumis à revue ; ses résultats d'exécution sont rapportés par Cursor.

## 5. Identité technique du dernier candidat

| Élément | Valeur / niveau |
|---|---|
| Candidat techniquement reçu | `9f3dceaa0b177fab551811392761c212389d3270` ; arbre web c2c48b78667ad5b5ad6a2a6858f8cc6f586616d5 ; Handoff `3473e6a2cae81d466168f82d33429746bc31e44a`, blob 1f7ecbc34521160bda7c977d8b0ed9bd13c23970 |
| Candidat de préparation LIVE (à revoir) | `813062574b0490db4ae92b4e5ee60f3fad2542ce` ; parent `9f3dceaa0b177fab551811392761c212389d3270` ; arbre c2fc3a5a6ebdf8e5f00552d38303e14921f15515 ; web 4fd0619b22a51ef49970f2764328567d16d62b3d |
| Handoff préparation | `c897456b88c81e968da6a06010927337761e031f`, blob 6cfb76641f80aa3d72a3a8cd5320e72ae1990739 ; delta 12 fichiers +220/-15 rapporté |
| Base produit avant consolidation D1 | `9a183b56dc9dd229bc51275d9a9611c012fd345d` ; arbre web produit 35d997da9a083c39a8d2fe50eff27a2abb09a1d8 |
| SDK | @openai/agents 0.21.0 rapporté |
| Build QA | qc93WWKaftHacxsbF9Jbg ; :3198 ; PostgreSQL sfia_next_e2e :5433 schéma 031 ; transport substitué, processus arrêté |
| Build préparation LIVE | 4lIup-GXI-RfHoa3kFY_M ; .next-live ; non démarré selon Handoff |
| DEV servi (rapporté) | :3100 PID 6952, WbRA397NzCIeK0Hi_0fLt, ancien code 7391b90a, PG :5433 sfia_next_dev schéma 031 |
| RECETTE (rapportée) | :3200 PID 96312, inchangée |
| Campagne LIVE | native-mono-agent-live-20261204-01 proposée ; non créée ; aucun appel ; GO financier/REAL absent |
| Version | 0.0.0-dev / NO RELEASE / STABLE NOT AVAILABLE / NOT ADOPTED |

Le commit D1 de consolidation documentaire ne modifie pas l'arbre web produit. Les documents du snapshot sont capitalisés sans intégrer son code. Plusieurs chemins se chevauchent avec le worktree Cursor : prochain Local Git Truth Check obligatoire, comparaison à trois états (base locale, snapshot immuable, nouveau HEAD distant), préservation et réconciliation non destructive des documents et de tout delta local avant fast-forward. Aucun reset/clean/stash imposé ni merge de branche de revue. STOP si écart non expliqué.

## 6. Capacité 1 — Socle cognitif natif mono-agent

| Composante | État au checkpoint | Reste à faire / exit |
|---|---|---|
| Conduite native | Implémentée dans le candidat reçu ; SDK et garde intégrés | Qualité/autonomie LIVE ; pas de second conducteur |
| Qualification / terminaison | QUALIFIED sur scénarios déterministes ; reste libre non bloquant, nécessité structurée conservée | Suffisance et couverture réelles, état durable cohérent |
| Calibration | 9 et 32 sous substitution ; 9 hors campagne ; préparation 32 LIVE conditionnelle rapportée | Revue ciblée si delta utilisé ; aucun GO ni adoption 32 |
| Admission cumulative | Comptage natif, borne effective catalogue, reliquat et contexte ; garde testé | Coût et parité réelle des émissions, minimum natif non confirmé, budget de campagne à qualifier |
| Réserve | Restitution technique honnête sous contrainte | Synthèse cognitive sous contrainte non démontrée |
| Allocation | Luna Medium initiale ; proposition/admission existantes | Adaptation effective au-delà du modèle initial non démontrée |
| Outils | D4, Git, WEB direct ; preuves déterministes partielles | Qualité de mobilisation réelle ; droits, provenance, query-only |
| Campagnes | Isolation renforcée et testée ; g-live-env-test non réutilisable | Nouvelle identité seulement après GO ; aucun reset ni restauration fictive |
| Continuité / DB et D7 | Tour durable, même clé, lease, acquis préservés, non-régressions D7 de composant | Couverture D7 intégrée exhaustive et autres interruptions non établies |
| Build / navigateur | QA isolée : perte d'ACK après persistance, récupération sans régénération, brouillon conservé | LIVE de bout en bout ; ne pas assimiler fixture UNKNOWN à perte provoquée |
| Qualité / efficience | NOT VALIDATED, aucun nouvel appel facturable | Vérifications ponctuelles de viabilité ; oracles et comparaison représentative en qualification intégrée ; Q06 non couvert par WEB ciblé |

Nouveaux tests lus ciblément : [nominal hors campagne](https://github.com/mcleland147/sfia-workspace/blob/74900acf59118eeb43c745a68e38325882cd6e57/projects/sfia-studio-next/web/tests/unit/native-nora-nominal.integration.test.ts), [isolation des campagnes](https://github.com/mcleland147/sfia-workspace/blob/74900acf59118eeb43c745a68e38325882cd6e57/projects/sfia-studio-next/web/tests/unit/campaign-state-isolation.test.ts), [service PostgreSQL](https://github.com/mcleland147/sfia-workspace/blob/74900acf59118eeb43c745a68e38325882cd6e57/projects/sfia-studio-next/web/tests/integration/native-application-turn.pg.test.ts). Leur existence et leurs assertions ne constituent pas une réexécution par ChatGPT.

### Vérification intermédiaire proportionnée (décision Morris §5)

1. Réception technique 9f3dceaa maintenue avec réserves. Ne pas refaire une construction générale ni réception cognitive exhaustive.
2. Préparer au minimum nécessaire 2–3 demandes LIVE DEV : conversation simple, analyse de notes internes, éventuellement Git ou WEB ciblé. Vérifier candidat réellement servi, isolation, droits et protections, ressources nécessaires et STOP/rollback existants. Revue ciblée du delta 81306257 seulement s'il est utilisé ; candidat non reçu. Pas de nouvelle mécanique de campagne, reconstitution MaintiPlan ou finalisation FinOps.
3. GO Morris distinct avant émission ; aucun montant, seuil, identité ou paramètre de campagne adopté par défaut. Exécuter uniquement les demandes autorisées, observer réponses intégrales, cohérence, outils, sources, terminaison, restitution, durée et consommation ; tracer limites et réserves, sans benchmark exhaustif ni gain comparatif revendiqué.
4. Revue de viabilité : corriger les écarts réellement bloquants (sécurité, autorité, admission, persistance ou capacité nécessaire à la suite) ; tracer les autres avec propriétaire/exit. Si LIVE bloqué, NOT RUN/BLOCKED et arbitrage Morris sur la poursuite. Poursuivre la construction de la cible sous mandat distinct, sans exiger une référence mono-agent cognitivement qualifiée.

## 7. Capacité 2 — Délégation cognitive adaptative (NOT STARTED)

| Ensemble de développement | Résultat attendu / preuve |
|---|---|
| Agents as Tools | Nora choisit facultativement une mission déléguée ; parent responsable de la synthèse, pas de transfert d'autorité |
| Mission / contexte | Contexte minimal, objectif, résultat attendu, sources et limites ; isolation et droits hérités/admis |
| Spécialisation utile | Premier périmètre interne/Git read-only ; investigation, analyse ou challenge selon valeur réelle, catalogue non imposé |
| Ressources parent/enfants | Admission et comptabilité cumulatives, modèle/effort admis, protection de restitution, concurrence maîtrisée |
| Parallélisme | Investigations indépendantes lorsque profitable, pas de délégation systématique ni récursive par défaut ; consolidation par Nora |
| Échec et continuité | Sources, acquis et incertitudes ; spécialiste indisponible/annulé/incomplet sans perte d'autorité ni effet non autorisé |
| Qualification comparative | Mono-agent vs multi-agent : qualité, profondeur, fiabilité des sources, latence, consommation/coût, résultat utilisateur |
| Simplification / exit | Retirer seulement les mécanismes redondants dont le remplacement est prouvé ; WEB direct, services propriétaires et PostgreSQL conservés |

Agents de production ou d'effet externe non autorisés par la délégation read-only initiale. La topologie détaillée et les limites parent/enfants restent à raccorder aux contrats existants dans le futur mandat.

## 8. Trajectoire et réserves

| Ordre | Étape | État |
|---|---|---|
| 1 | QA de sortie et réception technique du socle | ACCEPTED WITH RESERVES |
| 2 | Vérifications LIVE ponctuelles (2–3 demandes) et revue de viabilité | NOT RUN / GO DISTINCT REQUIS |
| 3 | Convergence de la cible : délégation read-only, responsabilités Nora/Studio, domaines D1–D9, allocation, continuité et simplification | NOT STARTED pour la délégation ; autres axes engagés/à consolider selon preuves ; mandat distinct |
| 4 | Qualification cognitive intégrée, comparaison pertinente et exit du macro-lot | NOT RUN |
| 5 | Réception du macro-lot sous gate Morris | NOT PASSED |
| 6 | Reprise ML5 à partir de N03 sous GO | ON HOLD |
| 7 | N04–N08, variantes et qualification globale R6 | NOT RUN / DEFERRED / NOT STARTED |

N02-A-01/02/03 et MP-14/15/16 ouverts ; Q04 Git LIVE non rejoué, Q05 non apparié, Q06 utilisateur échoué ; Q01–Q14 non validés globalement. CT-10/11 différés. Aucun GO LIVE, délégation, commit produit technique, PR, merge, migration ou promotion déduit de ce document.

## 9. Reprise et maintenance

Relire SEF, Roadmap, décision du 04/12, conception et ce suivi sur la branche réellement courante. Vérifier main, HEAD, dernier Handoff et snapshot avant analyse structurante ; comparer les candidats, lire les fichiers/tests/consommateurs. Distinguer preuves rapportées, code relu, tests réexécutés et décision Morris. Actualiser le checkpoint, l'historique, les états par capacité, les réserves et le prochain gate après chaque revue utile ; synchroniser les pointeurs nécessaires, sans dupliquer les contrats. Pour les prompts Cursor, lire routing guide et template SFIA v2.6 depuis Git. État local inaccessible = NON OBSERVÉ. Pas de mandat permanent D1 ni de modification normative D2 implicite.

## 10. Consolidation documentaire initiale (historique)

Allowlist D1 : présent suivi, section factuelle de la Roadmap, renvoi non normatif de la conception, suivi allocation/FinOps, dossier de qualification, registre de couverture. Branche candidate seulement, base 72509f5a. Le conducteur, le suivi général ML5 et delivery-history comportent des modifications dans le snapshot Cursor : préserver ces fichiers sur la branche produit et les réconcilier lors du gate Git technique approprié. Décisions et contrats normatifs intacts. Aucun changement de code, tests, main, branches de revue, DB, CI ou environnement.

**Statut historique de la consolidation initiale : DOCUMENTED — LIVE TRACKING / APPLICATION TECHNICAL CANDIDATE SUBMITTED FOR REVIEW / NO PRODUCT INTEGRATION OR PROMOTION.**

## 11. Poursuite du 04/12 — borne catalogue

Base documentaire locale réalignée sur `9a183b56` par fast-forward. Les travaux techniques locaux sont restés non commités.

La sortie d'une génération nominale est le minimum du reliquat d'enveloppe au-dessus de la réserve, de `outputMaxTokens` du catalogue (128 000) et de la place restante dans `contextMaxTokens`. Une borne explicite plus basse est conservée. Un modèle absent du catalogue est refusé. Les 32 tours ne s'appliquent que si le client fournisseur a été installé avec un transport substitué.

Preuves exécutées dans ce passage : borne effective, demande nominale à 128 000, neuf générations hors campagne, garde, PostgreSQL `sfia_next_e2e` pour une réponse persistée et un rejeu de même clé. Les suites navigateur historiques ne sont pas rejouées : elles injectent un état UNKNOWN et visent un serveur DEV, pas ce candidat sous transport substitué.

`g-live-env-test` reste absente et non réutilisable. Aucune reconstruction. Délégation non commencée. NO RELEASE. NOT ADOPTED.

## 12. QA de sortie — 04/12

GO Morris : qualifier le candidat fe4c7e76, sans rouvrir l'architecture. Base produit `9a183b56`. DEV :3100 et RECETTE :3200 non utilisés.

Exécuté sur `sfia_next_e2e`, port PostgreSQL 5433, schéma 031 :

- tour applicatif persisté et rejeu de la même clé ;
- commande de tour, y compris outil D4 sur le profil analyse ;
- lease expiré ;
- échec technique : acquis antérieurs conservés, travail non RUNNING ;
- continuité de réalisation et de contrat : suites passées ;
- garde de ressources, borne catalogue, frontière WEB, comptage E03, pré-effet Cursor.

Le navigateur a visé le build isolé `qc93WWKaftHacxsbF9Jbg` sur 127.0.0.1:3198. Le fournisseur est substitué dans le processus : les hôtes OpenAI ne sortent pas. Après persistance, la réponse HTTP est abandonnée. Le bandeau de reprise affiche le message assistant. Le brouillon saisi ensuite est conservé. Le compteur de générations ne bouge pas à la réconciliation.

Réserves : la synthèse cognitive sous contrainte n'est pas démontrée (le refus de réserve produit la restitution technique). L'adaptation de modèle au-delà de Luna Medium initiale n'est pas une application effective nouvelle. Les suites navigateur historiques qui forcent la fixture Nora ne constituent pas cette preuve et n'ont pas été rejouées comme substitut. `g-live-env-test` reste perdue. À ce checkpoint QA, réception non encore décidée ; décision technique ultérieure au §13. Aucune adoption, aucun LIVE.

## 13. Préparation LIVE historique — 04/12, non exécutée (dispositif non reconduit comme gate)

Morris a reçu le candidat `9f3dceaa` avec réserves. La campagne `native-mono-agent-live-20261204-01` n'existe pas et n'a pas été créée. `g-live-env-test` est définitivement non réutilisable.

Les 32 tours sur un client réel ne s'activent que si la lane est DEV, la porte de campagne est ouverte, l'autorisation nomme exactement cette campagne, et l'enveloppe requise est active et non suspendue. La variable expérimentale seule ne change rien. Le transport substitué n'est pas une autorisation LIVE. Une qualification LIVE refuse la substitution OpenAI et les fixtures Nora, et n'enchaîne pas les superviseurs historiques.

Le Handoff de préparation rapporte les tarifs Standard consultés le 04/12 : Luna 0,10 / 0,50 USD par million, Terra 1 / 5, recherche WEB 10 USD pour 1 000 appels plus les tokens au tarif du modèle. Au-dessus de 272 000 tokens d'entrée, le tarif long contexte s'applique à toute la requête. Le Handoff n'a pas trouvé de prix publié pour `POST /responses/input_tokens`. Son hypothèse pessimiste assimile le comptage à une entrée Terra et estime que l'exposition dépasse 5 USD ; cette assimilation n'est pas un tarif établi. Le chiffrage doit être revu, notamment les plafonds opposables et le nombre de comptages, avant GO. Aucun appel n'a été émis.

PREPARED — NOT RUN. STOP — LIVE BUDGET NOT QUALIFIED.

## 14. Checkpoint historique — consolidation D1 du 04/12/2026

*Antérieur à l'arbitrage de pilotage §15. Les exigences de campagne et de réception cognitive préalable sont supersédées.*

**Réception technique du socle : ACCEPTED WITH RESERVES BY MORRIS** sur [9f3dceaa](https://github.com/mcleland147/sfia-workspace/tree/9f3dceaa0b177fab551811392761c212389d3270/projects/sfia-studio-next), [QA/Handoff 3473e6a2](https://github.com/mcleland147/sfia-workspace/blob/3473e6a2cae81d466168f82d33429746bc31e44a/sfia-review-handoff/latest-chatgpt-review.md). Preuves déterministes SDK et PostgreSQL, non-régressions D7 de composant, perte d'ACK navigateur provoquée après persistance et récupération sans nouvelle génération, brouillon préservé. Build QA qc93WWKaftHacxsbF9Jbg, serveur isolé arrêté. La réception ne vaut ni validation cognitive LIVE, ni adoption, ni réception exhaustive D7. Réserves : allocation adaptative effective et synthèse cognitive sous contrainte non démontrées, minimum natif de sortie non confirmé, couverture D7 intégrée non exhaustive, CT-10/11 FinOps différés. g-live-env-test définitivement non réutilisable.

**Dernier candidat de préparation LIVE, soumis à revue :** [81306257](https://github.com/mcleland147/sfia-workspace/tree/813062574b0490db4ae92b4e5ee60f3fad2542ce/projects/sfia-studio-next) / [Handoff c897456b](https://github.com/mcleland147/sfia-workspace/blob/c897456b88c81e968da6a06010927337761e031f/sfia-review-handoff/latest-chatgpt-review.md), build 4lIup-GXI-RfHoa3kFY_M, non démarré selon Cursor. STOP — LIVE BUDGET NOT QUALIFIED / PREPARED — NOT RUN. Campagne proposée native-mono-agent-live-20261204-01 non créée, zéro appel fournisseur rapporté. 32 tours provisoires sous conditions de campagne DEV implémentés selon Cursor, huit tests rapportés ; revue de ce delta et retests de sécurité requis avant tout GO réel. Le budget de 5 USD et l'enveloppe cumulée de 1M sont des propositions, non autorisées pour dépense ; le prix du comptage natif n'est pas établi par les sources consultées par Cursor. L'exposition supérieure à 10 USD rapportée est une hypothèse pessimiste, pas un tarif confirmé ni une facture. Ne pas traiter UNKNOWN comme zéro ; vérifier les tarifs/conditions réellement applicables et le nombre maximal d'opérations opposables, puis soumettre un budget borné et les paramètres précis à Morris. Aucun GO LIVE, bascule du DEV servi, délégation ou promotion.

Corpus préparé dans le Handoff : S1 conversation simple, S2 deux notes internes synthétiques contradictoires, S3 Git Chantiers360 à 8c398c494dd918272aab5b2653777c6c21d2e76e avec texte T08 mais contexte MaintiPlan historique indisponible et droit runtime à confirmer, S4 recherche publique ciblée nouvelle (texte exact N02-07 absent). Ne pas prétendre à une comparaison appariée ni à Q06. Les textes et oracles sont dans le Handoff, à valider avant GO. L'architecture, la politique 1M/2M produit et les limites locales restent inchangées.

Mandat Morris de cette consolidation : actualiser directement la documentation du chantier sur la branche candidate et préparer la reprise dans un nouveau chat. Allowlist : suivi spécifique, Roadmap factuelle, conception (renvoi factuel), conducteur (as-built uniquement), allocation/FinOps, suivi ML5, delivery-history, registre de couverture et dossier de qualification. Contenus documentaires du dernier snapshot capitalisés sans code ni effet ; les décisions D2 et contrats normatifs restent intacts. Base avant commit `9a183b56dc9dd229bc51275d9a9611c012fd345d`. Les travaux locaux sont NON OBSERVÉS directement ; ne pas présumer un FF sans chevauchement. Le prochain mandat doit réconcilier les documents déjà présents localement, préserver tout delta technique et vérifier les arbres. Aucun commit technique, PR, merge, LIVE, adoption ni promotion.

**État historique :** R5 IN PROGRESS / ML5 OPEN / N01–N02 ACCEPTED WITH RESERVES / N03 ON HOLD / N04–N08 NOT RUN / V01–V12 DEFERRED / R6 NOT STARTED / NO RELEASE / NOT ADOPTED. L'action antérieure de préparation de campagne est supersédée par §15.

## 15. ÉTAT COURANT — pilotage réajusté (04/12/2026)

**Pilotage réajusté — décision Morris du 04/12 :** construire par capacités cohérentes, vérifier localement les évolutions, qualifier globalement le résultat. Deux ou trois demandes LIVE ponctuelles en DEV suffisent pour apprécier la viabilité du socle reçu techniquement ; aucune campagne mono-agent exhaustive ni réception comparative préalable à la construction de la délégation. Qualification cognitive intégrée et comparaison pertinente sur la cible suffisamment complète, en fin de macro-lot. Tests déterministes, sécurité et non-régression proportionnés à chaque livraison ; réserves tracées, seuls les risques réellement bloquants imposent un arrêt. Aucun GO LIVE, BUILD, PR, merge ou promotion déduit.

[Arbitrage canonique §5](../../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md) ; trajectoire §8 et vérification intermédiaire §6 actualisées. **Préparation historique du 04/12 — PREPARED / NOT RUN, non reçue, non reconduite comme gate :** [snapshot 81306257](https://github.com/mcleland147/sfia-workspace/tree/813062574b0490db4ae92b4e5ee60f3fad2542ce/projects/sfia-studio-next) / [Handoff c897456b](https://github.com/mcleland147/sfia-workspace/blob/c897456b88c81e968da6a06010927337761e031f/sfia-review-handoff/latest-chatgpt-review.md). Build `4lIup-GXI-RfHoa3kFY_M` non démarré selon Cursor ; campagne native-mono-agent-live-20261204-01 non créée, zéro appel rapporté. STOP budget historique conservé pour ce dispositif non autorisé ; propositions 5 USD, 1M et 32 tours provisoires non adoptées. Ce STOP ne constitue plus un chantier autonome à lever pour poursuivre la refonte. Les protections existantes, l'admission réelle, l'isolation DEV et le GO Morris avant émission restent obligatoires ; aucune réutilisation de g-live-env-test. Les risques techniques constatés demeurent à traiter selon leur impact réel, sans nouvelle mécanique de campagne.

Réserves conservées : adaptation effective au-delà du modèle initial et synthèse cognitive sous contrainte non prouvées ; minimum natif de sortie non confirmé ; couverture D7 intégrée non exhaustive ; réservations de sortie, comptage WEB et modèles admis à instruire selon risque réel ; CT-10/11 différés. Ne pas considérer le delta 81306257 comme accepté. Préserver les travaux locaux NON OBSERVÉS et réconcilier ce commit documentaire avec les modifications locales éventuelles, sans reset/merge du snapshot/FF forcé ni écrasement du code. Prochaine action : préparer le minimum pour les essais ponctuels et soumettre le GO LIVE distinct, puis revue de viabilité et poursuite de la construction sous mandat ; aucun GO consommé par la présente publication.

**R5 IN PROGRESS / ML5 OPEN / N01–N02 ACCEPTED WITH RESERVES / N03 ON HOLD / N04–N08 NOT RUN / V01–V12 DEFERRED / R6 NOT STARTED / NO RELEASE / NOT ADOPTED.**

## 16. Vérification ponctuelle LIVE — 04/12

GO Morris dans la session : tests 1, 2 et 3, arrêt si le coût connu approche 5 USD. Runtime isolé 127.0.0.1:3197, base `sfia_next_e2e`, build `4lIup-GXI-RfHoa3kFY_M`, processus arrêté. Pas de fixture, pas de transport substitué, pas de campagne 32 tours. Cursor et GitHub forcés en mode scripté. DEV 6952 et RECETTE 96312 inchangés.

Les trois demandes utilisateur ont répondu COMPLETE. Conversation simple en 9,4 s, sans outil. Notes internes en 14,2 s, quatre lectures documentaires (les notes ont été déposées deux fois par le harnais) et la contradiction quatre heures / un jour ouvré est restituée sans décision métier inventée. Recherche publique en 131,1 s, 8 appels d'outils, extraits utilisés, ouvertures de pages échouées et limite dite par Nora. Modèle demandé : gpt-6-luna, effort medium, plafond historique de 8 tours. Coût estimé enregistré environ 0,08 USD, couverture PARTIAL. Facture fournisseur non rapprochée. Ce n'est pas une réception cognitive exhaustive.

## 17. Délégation lecture seule — corrigée le 04/12

La première version ne prouvait pas l'admission Studio ni le bornage des vrais outils SDK. La version corrigée :

- chaque mission construit son propre agent ;
- l'admission passe par `admitModelEffort` puis `assertSdkInvocationAdmission` dans un scope d'invocation enfant ;
- un couple connu mais non admis (Terra high sous la politique v0.2) ne produit pas d'émission ;
- une liste de références vide n'ouvre pas toutes les lectures : seulement la découverte déjà bornée par le service propriétaire ;
- le garde cognitif n'est pas remis à zéro ;
- aucun plafond enfant de 4 tours : cette valeur n'est pas adoptée ;
- le web n'est pas exposé au spécialiste.

L'adaptation du parent ne change pas le modèle au milieu d'un Runner. Une proposition admise s'applique à la prochaine invocation du même travail. Une proposition refusée conserve le couple déjà admis. Preuves sous transport substitué. Pas de LIVE de cette capacité. L'ouverture de page web du matin reste sans cause nouvelle. Aucun mécanisme historique n'a été retiré : le conducteur conserve la reprise technique, le bail et l'état terminal.

## 24. Rattachement et conducteur — 04/12

La PR #695 est dans `main` au commit `28b4c93c`. En RECETTE, une recherche dans Intervenio et AtelierFlux s'est arrêtée sur le probe : un appel, aucun outil, conducteur non lancé. Le Web était configuré en LIVE.

Le probe ne demande plus que la relation. Il n'a pas d'outils et sa prose n'est pas la réponse. Une relation valide ouvre le conducteur avec la liste normale, donc le Web, la lecture documentaire et Git lorsqu'ils sont admis. Une relation CLARIFY, même avec un identifiant, attend le Pilote. Un échec technique dit la limite et propose une reprise explicite, sans choisir un travail et sans prétendre que le Web est coupé.

Quatre écarts de la revue du snapshot `7ddf876e` sont corrigés. Les choix de reprise qui portent la même demande restent distincts. Le probe passe par les mêmes modes, la même frontière et le même garde que les autres invocations, et une exception du SDK ne remonte plus sans restitution. La reprise conserve le texte original, sans coupe à 2000 caractères. Une annulation n'offre pas de bouton de relance. Preuve substituée sur un projet réellement créé.

Contrôle de comptabilisation du 4 décembre, après la revue du snapshot `8e670269`. Le conducteur de cette branche ne relance pas de segment dans la même invocation. Une frontière technique avec un plafond de trois segments n'a produit qu'un segment. Le probe de 40/12 et le conducteur de 100/25 sont persistés une fois, à 140/37. La reprise du même travail ajoute 100/25 et ne réintroduit pas le probe. Le travail non sélectionné reste à zéro. Une sortie de probe inconnue n'est pas convertie en zéro ni comptée deux fois.

L'essai RECETTE de 16:26 sur `4ba2ce87` a rejeté le probe : note `PROVIDER_SCHEMA_OR_OUTPUT`, tour `UNKNOWN`, choix présents mais non finalisés, donc affichés comme expirés. Le probe demande uniquement `relation`. Un identifiant nul est une absence. Le champ `cognitiveWorkRelation` reste celui du conducteur. Une récupération technique reste actionnable sans déclarer le tour `COMPLETE`. L'échec du probe qualifie le contact avec la synthèse d'émission déjà utilisée par le conducteur : un comptage seul n'est pas une génération, et un essai incertain n'est pas un contact confirmé. RECETTE non redéployée. L'essai DEV Assistant de conduite a ensuite montré des ouvertures peu informatives et un arrêt à 8 tours. La citation reste courte. La fenêtre rendue à Nora est distincte. Un fragment `#page=N` désigne la page lue. N02 non clos. N03 ON HOLD.

## 23. Réception Morris — 04/12

Décision : **ACCEPTED WITH RESERVES — COGNITIVE REFACTORING**. Candidat reçu `d6a5fa36768d8a967e2e84c94d5b6b15855c1bfb`, arbre web `a1b08e51fcc01d75c617c96d8337cbf422bed0fe`, handoff `f71a9ef13dd6186f0b2a1d2a58331c77f38d194b`, build servi `46jsEaAfwGwF-AyLHP3hc`. Dernière preuve LIVE : page HSE ouverte sans projet, couverture PARTIAL, deux recherches, une ouverture, 47,5 s, 0,0226 USD enregistrés, travail COMPLETE, suffisance SUFFICIENT, bail libre. La réception ne ferme pas ML5 et ne vaut pas adoption.

| Réserve | Impact | Propriétaire | Preuve déjà là | Sortie |
|---|---|---|---|---|
| Git LIVE non joué | Aucune lecture de dépôt observée sur ce candidat | Morris, puis Cursor sous GO | La base isolée n'avait aucun dépôt autorisé | Un GO et un dépôt réellement autorisé |
| Délégation LIVE non observée | Le spécialiste n'a pas été appelé pendant les tours facturés | Morris | Preuves substituées de délégation et de refus | Une délégation réelle, seulement si le besoin l'appelle |
| Modèle appliqué UNVERIFIED | Le modèle demandé n'est pas la preuve du modèle servi | Morris | `model_requested` observé | Une observation fournisseur du modèle appliqué |
| Comparaison mono-agent non qualifiée | Pas de choix d'architecture par la performance | Morris | Les deux formes existent dans le code reçu | Une comparaison décidée, pas un essai forcé |
| FinOps CT-10/11 | Le coût enregistré n'est pas une facture | Morris | 0,0226 USD sur le dernier tour, couverture incomplète | Le lot FinOps déjà différé |
| D7 intégré non exhaustif | La continuité de composant ne couvre pas tout le dossier | Morris | Non-régressions de composant déjà reçues | La campagne D7, hors de cette consolidation |
| Restitution sous contrainte | L'extrait documentaire borné est prouvé par test, pas par un échec intégré rejoué | Cursor | `cognitive-final-reception.test.ts` | Un parcours intégré seulement si une correction devient nécessaire |
| Vigilance WEB | Répétitions, reconductions ou couverture surestimée | Morris, au fil des usages | 25 recherches puis 4, puis 2 sur la page HSE | Surveiller ; pas de nouveau quota dans ce cycle |

Aucun chantier n'est ouvert pour lever ces réserves. N03 reste ON HOLD. Le code applicatif local correspond à l'arbre reçu. Push, PR, merge et RECETTE ne sont pas autorisés par cette réception.

## 22. Contrôle final — 04/12

Trois points. Un probe inutilisable ne rattache plus au seul travail ouvert : il demande une clarification et ne le modifie pas. La lecture documentaire garde 500 caractères de l'extrait déjà rendu, pas le document. La page HSE `maintenance.htm` a été ouverte sans projet, couverture PARTIAL, deux recherches, une ouverture, 47,5 s, 0,0226 USD, build `46jsEaAfwGwF-AyLHP3hc`. Nora sépare ce qu'elle a lu de ses recommandations. Travail COMPLETE, suffisance SUFFICIENT, bail libre. Preuve : [contrôle final](../../../validation-qualite/qualification-integree/controle-final-refonte-cognitive-20261204.md).

Réserves non levées : Git LIVE non joué ; délégation LIVE non observée ; modèle appliqué UNVERIFIED ; comparaison mono-agent non qualifiée ; FinOps CT-10/11 différé ; D7 non exhaustif. Réception non prononcée. N03 non repris.

## 21. Requalification ciblée — 04/12

GO : documents et web, arrêt à 1 USD enregistré, sans Git. Préparation `prep_982b5582`. Analyse documentaire utile en 29,3 s sur `K0cMl9JuWsWxYPYQ0YpeS`. Recherche réelle : 4 recherches et 4 ouvertures en 111 s sur `YqtUCsWscmwab7Zu-CrgM`, texte non rendu faute de scope de session. Dernier tour sur `JTBFYlTgivYZDuWk206k5` : aucune nouvelle recherche, réutilisation des synthèses, 57,5 s. Travail OPEN / AWAIT_PILOT / SUFFICIENT, bail libre. Coût 0,0885 USD. Rapport : [requalification](../../../validation-qualite/qualification-integree/rapport-requalification-cognitive-20261204.md). Réponses intégrales versionnées à côté. Réception non prononcée. N03 non repris.

## 20. Causes de la qualification — 04/12

Le second tour n'a pas atteint maxTurns. L'observation porte `PROVIDER_SCHEMA_OR_OUTPUT` : la qualification structurée a été refusée après la lecture des trois documents. Le message ne gardait que les titres.

Le travail est resté OPEN / CONTINUE parce que des questions déterminantes pour le Pilote étaient encore ouvertes. La suffisance était SUFFICIENT. L'interruption CONTINUE ne décrivait pas une investigation encore en cours. Le bail était libre.

Sur 25 recherches, 10 ont échoué avec « Connection error ». Les autres ont abouti. Les ouvertures ont été tentées (9) et aucune n'est devenue une lecture. Le chemin d'ouverture refusait toute redirection, y compris vers le même site. Les URL découvertes portaient `utm_source=openai`, distinctes de l'URL sans ce paramètre. Le probe d'un travail déjà ouvert refaisait une investigation complète avant le segment : le tour web a eu deux générations, 10 puis 5 recherches.

Les réponses intégrales sont dans [reponses-qualification-cognitive-20261204.md](../../../validation-qualite/qualification-integree/reponses-qualification-cognitive-20261204.md). Elles n'ont pas été régénérées.

## 19. Qualification cognitive intégrée — 04/12

Cinq demandes LIVE sur le build `xniGB4Gwgsx_F2Hn7N4bd`, préparation `prep_f2f2757a-5a08-4aa6-b46d-b6aa540a9fdb`, travail `cgw_fba628bf-03c9-45a8-84c4-57b5b9493a9c`. Rapport : [qualification cognitive intégrée](../../../validation-qualite/qualification-integree/rapport-qualification-cognitive-integree-20261204.md).

Nora a cadré le besoin, cité les trois documents, cherché des références HSE, dit que les pages n'avaient pas été ouvertes, repris les acquis et laissé les arbitrages au Pilote. Le second tour s'est arrêté sur une limite technique après les lectures. Vingt-cinq recherches pour une demande. Sept générations cognitives ont demandé Terra medium ; le modèle appliqué reste UNVERIFIED. Le spécialiste n'a pas été appelé. Git non joué : aucun dépôt autorisé dans la base isolée. Le projet n'a pas été créé : le produit exige un nom inspecté. Le travail reste OPEN, interruption CONTINUE, suffisance SUFFICIENT, bail libre, readiness faux. Coût enregistré 0,1159 USD, couvertures PARTIAL et UNKNOWN. Le serveur isolé est arrêté. Réception non prononcée. N03 non repris.

## 18. Parcours produit intégré — 04/12

Le chemin prouvé est `postUserMessageAndNora`, puis `runNoraCognitiveTurn`, puis `generateNoraReply`, avec le SDK réel, un transport substitué et PostgreSQL `sfia_next_e2e`.

Une délégation en analyse demande Terra medium. Cette ressource apparaît dans la requête enfant. Le parent reste Luna. La synthèse est persistée et le travail ne reste pas RUNNING.

La poursuite du même travail demande ensuite Terra medium au fournisseur. Le premier tour reste Luna. Ce n'est pas un changement au milieu du Runner.

Terra high, connu et non admis, ne figure dans aucune requête.

Une recherche publique scriptée puis une ouverture hors découverte se terminent en une restitution. La même clé de tour ne relance pas le fournisseur. Une qualification indisponible qui a seulement découvert une URL ne crée plus de travail.

Le conducteur conserve le bail, l'enveloppe, la restitution sous contrainte et l'état terminal. `semanticContinueWork` n'est plus appelé par le chemin nominal. La réserve de restitution du conducteur reste utilisée lorsqu'un segment demande explicitement à continuer et que l'enveloppe s'arrête. Le probe d'attachement reste : il qualifie le rattachement, il n'est pas une seconde conduite.

Réserves : pas de LIVE de ce parcours, cause de l'ouverture du matin non établie, journal d'outils qui ne compte pas l'appel du spécialiste, annulation d'un enfant déjà parti non rejouée, D7 intégré non exhaustif, CT-10/11 différés. Qualification intégrée non engagée. NOT ADOPTED.
