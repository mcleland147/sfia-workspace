# SFIA Studio Next — Suivi des travaux du bilan de réalisation (N07)

| Champ | Valeur |
| --- | --- |
| Date | 13/12/2026 — après recette humaine sur Procura |
| Statut | DOCUMENTED — suivi factuel candidat ; revue et consolidation en cours |
| Rattachement | R5 / ML5 / N07, continuité N08 |
| Référence de conception | [Dossier V0.13](dossier-architecture-bilan-realisation.md), contenu validé par Morris en conversation le 13/12, base documentaire c7b1e76f |
| Candidat technique inspecté | feat/next-realization-bilan @ 166cac5466f0bc07aa97f96d12329681d6e2436d |
| Baseline main | 3532536d2a224611e99ea77f83d17d3880c1f7ca |
| Dernier handoff | 09f55c527b72fef39c514aa5e4ee7587d0122bc0 |
| RECETTE rapportée | 166cac54, BUILD_ID yxDNZ7Om1PUw1GK4o0Rt9, port 3200, PID 42378, next start, version 0.0.0-dev |
| État local / DB / processus | NON OBSERVÉ directement par ChatGPT ; observations runtime rapportées par Cursor et captures Morris |

## 1. Objet et frontière

Ce document suit le lot de construction N07 au sein de ML5, sans dupliquer le [suivi global ML5](suivi-macro-lot.md) ni remplacer le contrat de conception V0.13. Il conserve les travaux, preuves, écarts, arbitrages à préparer, réserves et conditions de sortie. Il ne valide pas de nouvelle architecture ni de changement de doctrine. Les orientations de correction ci-dessous sont des recommandations ChatGPT, non des GO. Le périmètre reste : consultation autonome, production/persistance d'un bilan unique, restitution et qualification intégrée. N08 métier, observabilité/FinOps transverse, nouvelle migration ou moteur, PR, merge et adoption sont hors de ce suivi opérationnel.

N05/N06 ACCEPTED WITH RESERVES, intégrés sur main. N07 IN PROGRESS sur branche candidate ; cycle 1 reçu avec réserves, socle cycle 2 reçu avec réserves, cycle 3 en cours et non reçu, cycle 4 NOT OPENED. N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. La Roadmap de main porte encore l'état historique N07 NOT OPENED ; ne pas lui attribuer la vérité du candidat non intégré.

## 2. Journal des livraisons

Les SHA courts renvoient à des commits dont les handoffs immuables sont listés ci-dessous. Les en-têtes des packs ont été relus sur Git ; les résultats de tests et identités locales restent rapportés par Cursor, non réexécutés ici. Les tests de régularisation ne sont pas cumulés comme des preuves indépendantes.

| Ensemble / livraison | Candidat | Handoff engineering | Résultat et limites |
| --- | --- | --- | --- |
| 1 — autonomie | f0d4342b | d840d063e104ee077f6d1a96ebb810b95512628f | Lecteurs réalisations, décisions, trajectoire ; extension 300k/64k ; 183 tests rapportés ; pas de bilan persistant. |
| 1 — régularisation | 6c221e8f | e7416e45250de367e98be6da7f768cba96ea7350 | Frontière source/offset/empreinte, refus extension indue, budget et provenance ; 189 tests rapportés dont PG. Mobilisation naturelle >300k non jouée. |
| 2 — production | c43f7c3a | 86f7284dc597eca9f7bbda7719f7a494a2de34e6 | Orientation A, cinq textes, rejeu, complément, rectification ; simplification forme handoff ; 118 tests ciblés rapportés. |
| 2 — régularisation | 9dd8b5cf | 384dc88db3f002e4513b2b3ddd2c54f3c832a851 | Marqueur absence jugement, jeton transactionnel, concurrence, droits, tour scripté, conservation historique. |
| 2 — régularisation finale | bcd5b286 | e80136667d4cd97bd333af5d164d544bcf872d6f | Admission, reprise, compatibilité porteurs, compléments/rectifications concurrents ; lecture 490 008 caractères avec enveloppe de test, distincte du plafond opérationnel ; 10 PG rapportés. |
| 2 — finalisation | d73a2c5e | efe0907a023dbc32af6e8c850994c94bd4e5c8e6 | Admission relue en transaction, effet vs contenu restreint, provenance et projection ; socle accepté avec réserves. |
| 3 — parcours | 37f83c4e | 8bd49f2000a6bebb4a03273484dd4e1900611d49 | Gate A : droits dérivés, reprise et fixture bail ; trois onglets et parcours raccordés ; navigateur non prouvé. |
| 3 — finalisation | 5f239469 | 6d775f59a110120d65e891b56b1a45cee9e5cf85 | Référence stable, protection du message et identité des tentatives ; Playwright bloqué avant le bilan, HQA à faire. |
| 3 — livraison RECETTE | 3592043f | 68918f86fe37091dc00fec3a058295823ca74d03 | Protection paraphrase et pièce tardive ; données Procura conservées ; premier essai utilisateur : réponse masquée, UX insuffisante. |
| 3 — UX / diagnostic | 1622a335 | 685bd5d1ac6b48400428c466e6a8c37363c79607 | Bilan et réponse effectivement enregistrés selon diagnostic DB ; références d8 non résolues, masque conservé ; première remédiation UX. |
| 3 — restitution / UX | 166cac54 | 09f55c527b72fef39c514aa5e4ee7587d0122bc0 | Résolution d8 par objet, 21 tests rapportés, styles et brouillon déterministe, action unique dans suivi ; RECETTE livrée. Bilan visible à la HQA, écarts résiduels ci-dessous. |

URL des handoffs : https://github.com/mcleland147/sfia-workspace/blob/<SHA>/sfia-review-handoff/latest-chatgpt-review.md (remplacer <SHA> par le SHA de la ligne). Candidat courant : https://github.com/mcleland147/sfia-workspace/tree/166cac5466f0bc07aa97f96d12329681d6e2436d.

## 3. Confrontation à V0.13

| Exigence / section | État au candidat | Niveau et réserve |
| --- | --- | --- |
| §§2.4, 5.4 — autonomie, décisions/trajectoire, sources antérieures | Lecteurs exposés au tour commun ; bilan paginé | IMPLEMENTED ; provenance de certains lecteurs non résolue (ARCH-01), autonomie LIVE exhaustive non démontrée. |
| §§2.5, 5.2 — 300k, 64k, extension bornée et cumulative | Budget partagé, frontières et extension par page ; pas de reset | COVERAGE rapportée ; cas >300k en test 120 appels, plafond opérationnel D4 50/Git 100 inchangé ; preuve LIVE ouverte. |
| §§4.8, 5.3 — production typée et persistance A | submit_realization_bilan capture ; service conversation matérialise ; ligne D8 existante, préfixe canonique et marqueur absence jugement | IMPLEMENTED ; création réelle observée via bilan consultable et diagnostic Cursor. Unicité, admission, fencing, concurrence/reprise : PG rapporté. |
| §§3.5, 5.3.5 — complément/rectification | Opérations explicites, historique, contrôle d'état | IMPLEMENTED ; oracles PG rapportés ; usage LIVE et rendu/lien échange à qualifier. |
| §§3.2, 6.2 — restitutions distinctes, forme handoff | Exigences de titres assouplies ; handoffs historiques incomplets préservés | IMPLEMENTED ; disponibilité n'est pas conformité. |
| §§2.3, 4.5 — demande et discussion dans Travail | Rattachement métier, préremplissage avant envoi ; réponse annonce bilan | OBSERVÉ sur captures ; navigation pendant tour, identité des réponses historiques, non-régénération/non-écriture par simple discussion à qualifier bout en bout. |
| §4.2 — Analyse Nora | Synthèse + 4 sections observées | PARTIAL : hiérarchie et scroll, compléments non observés ; visionneuse Travail appauvrie. |
| §§4.3–4.4, 4.8 — inventaire, tests, Git, provenance, accès | Pièces originales et faits détenus affichés | PARTIAL : valeurs brutes, compléments factuels et non-applicabilité mal projetés ; accès livrable/contrat à vérifier. |
| §6.5 — preuves et sortie | Double publication des candidats/handoffs, RECETTE opérateur | PARTIAL : pas de réception cycle 3 ni qualification intégrée cycle 4 ; documentation normative et oracles à réconcilier. |

## 4. Observations humaines sur RECETTE

Support : Procura, réalisation « Document technique sur les refus d'approbation Procura », tentative efx_f0794e2e-6c6b-45eb-b894-858eef5239da, contrat tctr_1ae64eff-1826-4447-af1d-fb5d677b4afb V2. Bilan rqual_e67d971b et réponse msg_a38ff5ce d'après diagnostic Cursor. Handoff historique INCOMPLETE, document APPROVAL-REFUSAL-DESIGN.md au commit 900750a8175a703578b1013754236b80039f26ac. Les observations sont attachées aux captures et à l'enregistrement vidéo communiqués par Morris, non versés au dépôt. Elles ne constituent pas une lecture DB indépendante ni une preuve de l'ensemble des droits.

Le premier tour avait enregistré le bilan, mais le rendu était masqué : journal D8 et résolveur divergeaient. Le candidat courant rend le bilan lisible sur le cas observé. L'analyse sépare la réalisation documentaire des tests/build exclus, explicite le handoff incomplet et l'absence de vérification Git indépendante, conserve les sept arbitrages métier ouverts. Ne pas confondre cette réalisation avec une autre analyse historique NON_CONFORMING visible dans la conversation. La synthèse conversationnelle reste trop développée sur certaines réponses ; distinguer historique et nouveau comportement. La visionneuse ouverte depuis Travail et la discussion jointe sont observées, mais la lecture n'affiche que deux blocs. Le suivi propose encore « Demander le bilan à Nora » sur un bilan existant. Morris rapporte un clic « Voir le contrat » sans effet ; la vidéo montre également des écrans de contrat accessibles à d'autres moments, donc pas de conclusion universelle sur ce bouton.

La vidéo (117,6 s) confirme une attente spécifique à des sélections de bilans existants : vers 100–106 s, le panneau reste sans bilan visible avant apparition vers 107 s. Une autre séquence est également lente ; il ne s'agit pas d'une mesure HTTP. Les autres navigations sont relativement fluides. Aucune régénération n'est établie.

## 5. Registre consolidé des écarts

Priorités et solutions ci-dessous proposées pour revue Morris. HIGH = défaut du résultat nominal ou risque de droits, à traiter ou arbitrer explicitement avant réception. MEDIUM = finition à intégrer au même lot si possible. OPEN ne signifie pas cause racine mesurée. Distinguer preuves code, HQA, tests Cursor et hypothèses.

| ID | Nature / état | Constat et impact | Sortie proposée |
| --- | --- | --- | --- |
| ARCH-01 | HIGH — code, runtime à démontrer | Les décisions sont journalisées par row.id, la trajectoire par trajectory:id@revision ; sourceRefRestricted ne les résout pas. Le repli fail-closed peut masquer un bilan valide après une lecture autorisée. Autres formes de refs à inventorier, dont fichiers workspace. | Convergence des références émises/relues avec propriétaires existants et identité/version ; nominal avec décision/trajectoire, refus inter-projet, retrait/rétablissement et anciennes références. Ne pas autoriser un préfixe en bloc. |
| ARCH-02 | HIGH — risque code | consultRealizationBilan résout les droits plusieurs fois et peut construire surfaces/provenance avant un second contrôle dérivé. Si le second devient défavorable, restricted peut coexister avec un payload préparé auparavant. | Un résultat serveur cohérent ; aucun texte, complément ni référence sensible dans réponse restreinte ; test de divergence intra-requête, droits actuels et restauration. |
| ARCH-03 | HIGH — code + HQA | Projection Livrables & vérifications fondée surtout sur dossier/manifest/Git ; les références Nora (label, origine, note) ne matérialisent pas clairement les compléments factuels typés nécessaires à §4.8. Tests exclus affichés non établis. | Réutiliser les faits propriétaires et transmettre les compléments utiles avec origine/portée/référence ; états non applicable, inconnu, déclaré, observé distincts ; pas de parsing cognitif ni manifeste obligatoire. |
| ARCH-04 / UX-05 | HIGH — code + HQA | Travail ne compose que synthesis et analysis en Markdown, au lieu de la présentation canonique complète. | Même lecture canonique et composant partagé, cinq textes, compléments et trois onglets/accès ; droits, agrandissement et sélection préservés. |
| FCT-01 | HIGH — code + HQA | CursorRealizationSurface lit body.found/restricted alors que GET renvoie body.reading ; action demander erronée. | Absent -> demander ; enregistré/restreint -> consulter ; erreur/chargement distincts, pas de réanalyse ; preuve de parcours. |
| FCT-02 | HIGH — HQA, diagnostic à établir | Voir le contrat sans effet sur essai Morris ; callback recherche le contrat puis active inspection, donc vérifier présence de la version exacte, surface et gestion d'erreur. | Ouvrir le contrat autorisé exact sur chaque surface, y compris historique ; retour conserve le bilan. Pas d'assertion de cause avant reproduction. |
| FCT-03 | HIGH — code + HQA | Ligne du document produit sans accès direct dans Livrables ; sources complémentaires en texte. | Lien/lecteur propriétaire au commit exact, contrôlé ; état inaccessible explicite. |
| FCT-04 | MEDIUM — HQA | Compteur « bilans » du registre peut compter des réalisations ; messages post-enregistrement longs ou contradictoires à contrôler. | Statuts/compteurs vrais ; annonce concise après effet réel, pas de confusion avec verdict ou acceptation. |
| UX-01/02 | MEDIUM — HQA | Double encadrement, espace perdu, onglets/en-tête disparaissent au scroll. | Panneau unique ; contenu seul défilant, identité et navigation persistantes ; capture à largeur normale et réduite. |
| UX-03 | HIGH — HQA | Livrables, tests, Git peu structurés ; labels bruts observed/held/GIT_COMPARISON_BOUNDED et SHA longs. | Appliquer §4.7, hiérarchie, état métier, actions, SHA court et détail consultable. Ne pas transformer une déclaration en preuve. |
| UX-04 | HIGH — HQA | Sources complémentaires ressemblent à un dump de déclarations et consultations. | Regrouper par source réelle, distinguer disponibilité/consultation/observation et origine ; supprimer doublons d'affichage sans effacer provenance. |
| PERF-01 | HIGH — HQA + répétitions code | Lecture lente spécifique au bilan ; contrôles D8/Git réitérés en série. Cause temporelle non mesurée. | Diagnostic navigateur/API/DB/Git, comparer absent/présent, froid/chaud et sources multiples ; réutiliser résultat de droits dans même requête si sûr ; vérifier revocation et payload fail-closed ; aucun cache persistant de droits par défaut ; pas d'appel Nora/écriture bilan en consultation. Mesurer avant/après ; objectif candidat <2s à discuter après baseline. |
| TRA-01 | RÉSERVE TRANSVERSE PROPOSÉE | Activité Nora historique et LIVE : libellés techniques, présentation répétitive, logs, coûts/consommation. | Reporter la présentation et l'observabilité générale au chantier transverse envisagé par Morris, sauf perte de provenance, données fausses, sécurité ou blocage N07. Propriétaire de sortie futur chantier à confirmer. |

### 5.1. Références de code pour la revue

Sous web/src au candidat 166cac54 :
- domains/proofs/realization-bilan.ts L238–275, L472–719, L1005–1167 : lecture, droits dérivés, projection et répétitions.
- domains/conversation/decision-read-tools.ts L125–150 ; trajectory-read-tools.ts L68–101 : références journalisées.
- domains/proofs/studio-qualification.ts L55–100, L139–239 ; domains/integrations/resource-service.ts L34–115 ; authorization-service.ts L650–688 : contrôle courant des dépôts et inventaire GitHub, déduplication inflight seulement. gateRead peut aussi constater un retrait et synchroniser le statut ; lecture seule signifie aucun nouveau bilan ni effet métier, pas aucune mise à jour technique de droits.
- domains/conversation/realization-bilan-tool.ts L1–180 ; conversation/service.ts L2530–2585 ; consultation-budget.ts L69–109 : capture, matérialisation, provenance et extension.
- components/figma/CursorRealizationSurface.tsx L566–571, L961–991, L2321–2368 : enveloppe GET, sélection, contrat/pièces.
- components/figma/CanonicalBilanReading.tsx L134–241 : sections et projections.
- app/projects/[projectId]/page.tsx L1399–1435 : visionneuse qui réduit le contenu à synthesis + analysis.
- app/api/projects/[projectId]/realization/attempts/[attemptId]/bilan/route.ts : GET renvoie { reading } sans appel de génération Nora dans ce chemin.

Liens reproductibles : https://github.com/mcleland147/sfia-workspace/tree/166cac5466f0bc07aa97f96d12329681d6e2436d/projects/sfia-studio-next/web/src.

## 6. Consolidation et sortie proposées

Un seul lot correctif des ensembles 1–3, avec intégrateur unique, sans réimplémenter le socle ni ouvrir cycle 4 avant revue et GO. Regrouper :
A. convergence provenance/droits et performance ; vérifier identité, autorisation, empreinte, références transversales et absence de fuite.
B. contrat de restitution des faits et accès ; projection unique, visionneuse commune, navigation, états du bouton.
C. finitions UX des trois onglets et écran de suivi ; conserver arborescence et design système ; référence HTML V0.13, preuve navigateur.
D. preuves de régression et documentation as-built cohérente ; reprise des scénarios N07/E2E06 pertinents ; double publication sous mandat et livraison RECETTE explicitement autorisée.

Conditions de sortie proposées : cas historique et canonique, absent/en cours/enregistré/restreint/erreur ; vraie production et lecture, discussion sans mutation, complément/rectification et provenance ; aucun nouveau dispatch ; navigation pendant travail et après rechargement ; accès pièces exactes ; révocation/reprise et non-fuite ; mesure performance comparée ; tests ciblés et build ; captures humaines du candidat servi. Tests PG existants à réutiliser et compléter, pas de nouvelle fixture produit artificielle. Les preuves LIVE, déterministes, navigateur et inspection de code sont distinctes.

Réserves maintenues : extension naturellement mobilisée >300k et frontières 50 appels ; Runner SDK bout en bout ; compléments/rectification LIVE et continuité ; CA07/S6 NOT RUN déjà différé par Morris ; non-régressions S4/S5 non rejouées sur ce candidat ; 119 diagnostics TypeScript tests historiques rapportés, différentiel à recontrôler ; rollback DB non exercé ; preuve de navigateur automatisée non achevée. Responsable technique Cursor ; réception et arbitrages Morris ; revue ChatGPT. Le chantier transverse observabilité n'est pas ouvert par ce document.

## 7. Continuité documentaire

Conserver V0.13 comme cible validée et historique de conception. Préparer un addendum candidat : distinguer conception et as-built, tracer A et absence de jugement Studio, extension réellement implémentée, contrat de lecture/projection et droits, préciser réserves et conditions de sortie, relier ce suivi. Ne pas modifier le wireframe ou l'architecture cible pour rendre conforme a posteriori le code incomplet. Synchronisation des documents fonctionnels, techniques et qualification intégrée au lot de convergence sous mandat adapté ; pas de modification Roadmap normative ni réception anticipée.

Revue présente : sources Git et en-têtes des handoffs inspectés, code propriétaire ciblé et captures/vidéo analysés. Non exhaustivité explicite : pas de réexécution des tests, pas de traces HTTP/SQL/Git mesurées, pas de lecture indépendante de la DB locale, pas d'inventaire intégral de tous les consommateurs, pas de qualification LIVE complète. Le prochain mandat technique nécessite pré-check actualisé, template et routing SFIA v2.6 consultés et GO Morris. Aucun prompt Cursor ni effet technique n'est produit par cette publication documentaire.


## 8. Revue indépendante de la consolidation des cycles 1–3 — 13/12/2026

**Statut de revue ChatGPT : NOT READY — CONSOLIDATION PARTIAL.** Candidat technique [7aab6522b](https://github.com/mcleland147/sfia-workspace/commit/7aab6522bdfcfccadf0812ab7b030ec2f1fb58e4), base 166cac546, main 3532536d. [Handoff 3ceb1fa20](https://github.com/mcleland147/sfia-workspace/blob/3ceb1fa204cc6e04bcc5c62d661e59dffc152ad6/sfia-review-handoff/latest-chatgpt-review.md), blob 9741155bfd2a8d247733adb4c3c94daf48906670. Diff distant vérifié : 19 fichiers, +232/-40. Dossier V0.14 inchangé. Cursor rapporte 23 tests PASS et aucun nouveau diagnostic src ; tests non réexécutés par ChatGPT. DEV rapporté 7aab6522b / 3100 / PID 95067 ; RECETTE 166cac546 / 3200 / PID 42378, non repromue. État local et runtime NON OBSERVÉS directement.

| Écart | Revue après consolidation | Condition de sortie restante |
| --- | --- | --- |
| ARCH-01 / ARCH-01a | PARTIAL — décisions, trajectoires, fragment documentaire raccordés ; workspace : chemin relatif + propriété de la tentative cible insuffisants à eux seuls pour reproduire le contrôle du lecteur propriétaire ; provenance exacte, droits courants et identité à vérifier. Pas de fuite avérée. | Inventaire des références réellement émises ; alignement sur les contrôles propriétaires, notamment workspace source ; tests positifs/négatifs, révocation/restauration, historique et isolation. |
| ARCH-02 | CORRECTED au périmètre inspecté/testé — projection issue d'une seule lecture ; analyse et provenance dérivée masquées. | Maintenir invariants et tester absence de références sensibles, y compris compléments et sources imbriquées. |
| ARCH-03 / FCT-03 | OPEN — faits surtout issus du dossier/manifeste/Git ; compléments utiles non structurés selon §4.8, tests exclus non distingués, livrables non directement consultables. | Faits propriétaires + compléments Nora attribués, états distincts ; accès au fichier/commit exact, sans manifeste obligatoire ni seconde cognition. |
| ARCH-04 / ARCH-04a / UX-05 | PARTIAL — composant CanonicalBilanReading commun, mais Travail ne transmet pas les actions d'ouverture du contrat/SDK/handoff ; parité fonctionnelle non atteinte. | Lecture et actions communes, cinq textes, compléments, trois onglets, pièces et sélection, agrandissement. |
| FCT-01 | CORRECTIF PRINCIPAL VERIFIED par inspection et oracle d'enveloppe — { reading } ; unknown ne donne pas une demande. | États chargement/erreur explicites et reprise ; parcours navigateur enregistré/restreint/absent. |
| FCT-02 / FCT-02a | PARTIAL — panneau titre/instruction, version non substituée ; pas de récupération propriétaire si version exacte non chargée ni réutilisation complète du ContractViewer. | Contrat exact complet dans les deux surfaces ; retour préserve bilan/onglet ; contrôle historique et droits. |
| FCT-04 | PARTIAL — compteur réalisations corrigé, annonce/états encore à contrôler. | Vérité des états et comptages, annonce courte après effet enregistré. |
| UX-01/02 | OPEN / À VÉRIFIER — double encadrement non traité par le diff ; deux éléments sticky top:0, risque de chevauchement non observé. | Panneau unique, identité/onglets persistants, seul contenu défilant, captures normale/réduite. |
| UX-03/04 | OPEN — traduction partielle des labels, structure des livrables et sources complémentaire encore pauvre. | Appliquer le contrat visuel ; sections lisibles, accès, regroupement des sources et distinctions de preuve. |
| PERF-01 | PARTIAL — cache de requête AsyncLocalStorage, déduplication de certaines résolutions et suppression d'un second contrôle dérivé. Test générique 2 chargements → 1 ; aucun chronométrage réel. | Mesures HTTP/navigateur/DB/Git avant/après, absent/présent et répétitions ; aucune relance Nora, aucun cache durable de droits ; objectif indicatif sous 2 s non contractuel. |
| TRA-01 | DEFERRED — chantier transverse activité/traçabilité/logs/coûts/consommation. | Préserver vérité et provenance nécessaires à N07 ; ne pas ouvrir le chantier ici. |

Incident ENV-01 à tracer : premier démarrage DEV héritant de la lane RECETTE, arrêté selon Cursor avant usage ; second démarrage en DEV. Absence d'accès DB RECETTE lors du premier démarrage non vérifiée indépendamment. Vérifier isolation avant tout prochain démarrage ; ne pas déclarer la réserve historique cookies ni le rollback DB résolus.

**Suite approuvée par Morris en conversation :** un mandat final ciblé de convergence des cycles 1–3, avec tests, double publication Quality DEV + Review Handoff et livraison RECETTE après gates techniques. Pas de nouvelle réception implicite. Ne pas réimplémenter persistance ni autonomie cognitive. Préserver les données Procura. Revue humaine et chronométrage RECETTE sur le candidat servi, puis décision distincte d'ouverture du cycle 4. Le chantier transverse et N08 restent fermés ; CA07/S6 LIVE DEFERRED BY MORRIS — NOT RUN. N07 IN PROGRESS, cycle 3 non reçu, cycle 4 non ouvert, R5 IN PROGRESS, ML5 OPEN, R6 NOT STARTED, NO RELEASE, NOT ADOPTED.
