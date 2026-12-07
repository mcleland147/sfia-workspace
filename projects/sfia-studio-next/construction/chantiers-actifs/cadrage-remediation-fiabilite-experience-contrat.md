# SFIA Studio Next — Cadrage du macro-lot de fiabilité et d'expérience du contrat

**Date :** 07/12/2026 — Europe/Paris  
**Autorité produit et arbitrages :** Morris  
**Nature :** restitution des orientations validées en conversation et cadrage intégré de remédiation N05 ; modalités techniques candidates à qualifier.  
**Statut :** DOCUMENTED — accord de principe et arbitrages de contenu identifiés ci-dessous ; pas de VALIDATED SPEC exhaustive, ni GO de construction, ni preuve de réalisation, ni ADOPTED.  
**Destination Git proposée :** `projects/sfia-studio-next/construction/chantiers-actifs/cadrage-remediation-fiabilite-experience-contrat.md` sur `docs/next-n05-qualification-consolidated`.  
**Usage :** fil conducteur du futur contrat Cursor SFIA v2.6. Ce document n'est pas ce contrat et ne confère aucun mandat d'exécution ou de publication supplémentaire.

## Checkpoint de cadrage — 07/12/2026 — arbitrage après qualification DEV (v0.2)

Le cadrage initial ci-dessous est conservé comme référentiel de fond et historique de décision. Le présent checkpoint précise les orientations Morris intervenues après sa publication ; il prévaut sur les anciennes indications de périmètre et de sortie. Statut DOCUMENTED, non normatif, pas de VALIDATED SPEC exhaustive.

**Trajectoire Morris du 07/12/2026 :** finalisation A/B/C et livraison DEV du macro-lot 1 → qualification et réception Morris → macro-lot 2 « Disponibilité et autorité de réalisation » → chantier transverse dédié à la restitution conversationnelle Nora / Studio → poursuite de la qualification intégrée selon les gates Morris. Aucun GO N06, merge, promotion ou adoption induit. Le chantier conversationnel est **KNOWN GAP — DEFERRED BY MORRIS / NO BUILD GO** ; le report n'est ni une correction ni une acceptation.

Références : [cadrage du macro-lot 1](cadrage-remediation-fiabilite-experience-contrat.md) ; [suivi du macro-lot 1](suivi-remediation-fiabilite-experience-contrat.md) ; [cadrage initial du macro-lot 2](cadrage-remediation-disponibilite-autorite-realisation.md) ; [trajectoire globale ML5/N05](suivi-realisation-gouvernee-et-resultats-ml5.md).

| Sujet | Orientation actualisée |
| --- | --- |
| 1 — Nommage | Conserver le nom d'intervention pertinent ; distinguer la mission confiée à Cursor dans le titre du contrat ; ne pas substituer un titre générique ; stabilité lors d'un enrichissement, liberté Nora. |
| 2 — UX | DA et layout existants appréciés par Morris ; mise en forme professionnelle du contenu (paragraphes, sous-titres, listes, espaces) ; pas de refonte Figma. |
| 3 — Instruction | Profondeur proportionnée, structure libre mais lisible ; lors d'une révision conserver exigences, précision et structure pertinente, sans template figé ni gate cognitif. |
| 4 — Cohérence et restitution | Rubriques 4 et 5 : reprendre fond et forme, audit des informations et consommateurs ; préserver les six rubriques et instruction intégrale, trois restitutions, compatibilité canonique, autorité effective séparée. |
| 5 — Chaîne documentaire | Sources Git nécessaires sélectionnées par Nora ; proposition de publication sous décision humaine ; qualification naturelle sur projet documenté à compléter ; R24 au point d'effet relève du lot 2. |
| 6 — Continuité | Découverte et lecture ciblée de tous les contrats accessibles, références propriétaires, résolution id/clé y compris unchanged_applicable, conservation de l'historique et refus d'ambiguïté. Ne pas sélectionner à la place de Nora. |
| 7 — Réponses et activités | Conserver les corrections d'activité déjà réalisées et tester leur non-régression. Pas de nouveau travail sur la finalisation conversationnelle ou les projections d'activité dans le prochain cycle ; anomalies ouvertes, reportées au chantier transverse. Les états propriétaires de tentative/refus/dispatch restent lot 2. |

Candidat de référence [candidat aa24112b](https://github.com/mcleland147/sfia-workspace/commit/aa24112b81ceb8a0d978cb02ed8b76b233e89721), [handoff 867a2d68](https://github.com/mcleland147/sfia-workspace/blob/867a2d681d5b873f2be2e7d8446d3a8aa74c478d/sfia-review-handoff/latest-chatgpt-review.md) : corrections partielles revues, 64 tests ciblés et typecheck rapportés PASS, pas de build ni livraison de ce candidat. DEV rapporté à 8180a721 ; nouveau contrat Critical A/B/C préparé et GO Morris de construction/publication/build/livraison DEV accordé, résultat non reçu. Le suivi opérationnel porte les preuves et les réserves détaillées. Aucun changement de doctrine, de persistance ou de frontière d'autorité approuvé.

## 1. Contexte, références et résultat attendu

N05 a été reçu par Morris avec réserves. Les anomalies doivent être traitées avant N06. Le découpage en deux macro-lots a été accepté par Morris :

1. **Fiabilité et expérience du contrat** : de la demande du Pilote à un contrat technique complet, lisible, cohérent, versionné et inspectable, dont les sources de réalisation sont exploitables.
2. **Disponibilité et autorité de réalisation** : disponibilité Git et Cursor, configuration durable RECETTE, exactitude du mandat et contrôles au point d'effet, tentatives, refus, dispatch, reprise, restitution réelle et sécurité applicable.

Les deux lots contribuent à une même trajectoire de qualification intégrée ; ils ne constituent pas deux moteurs, deux baselines ou deux promotions indépendantes. Les sept sujets de ce document sont des axes d'un macro-lot cohérent, pas sept cycles documentaires ou techniques. Le regroupement des sujets initiaux 6 et 7 (continuité et intégrité/versionnement) est une proposition d'organisation, sans réouverture du chantier cognitif global. Aucun arbitrage architectural n'est induit par ce regroupement.

### 1.1 État Git vérifié le 07/12/2026

| Référence distante | SHA |
|---|---|
| `main` | `48314eb3f66ce4df7d1b7736196da12d78991cce` |
| `fix/next-recette-operational-authority` (candidat technique RECETTE rapporté) | `d73083369d622f2b01e1cd879d8fe8a784e7c33f` |
| `docs/next-n05-qualification-consolidated` (consolidation documentaire candidate) | `78526942c203dd27167437494bba04554ac3b60f` |

Dépôt `mcleland147/sfia-workspace` ; périmètre Next `projects/sfia-studio-next/`. Le candidat documentaire ajoute la consolidation au candidat technique sans modifier son arbre runtime, selon la comparaison effectuée lors de la reprise précédente. Base de travail à revérifier avant lancement ; état local, DB et runtime NON OBSERVÉS par ChatGPT. RECETTE 3200 et DEV 3100 : références rapportées dans la Roadmap, à ne pas confondre avec une observation directe. N05 ACCEPTED WITH RESERVES ; N06–N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Les anciens checkpoints READY/C5 ne sont pas la cible actuelle.

### 1.2 Sources de référence (chemins relatifs à Next)

- [SEF](../../governance/SEF.md), notamment principes macro-lots, impact, propriétaires et §10 ; [Roadmap](../../governance/roadmap.md) ; [convention de nommage](../../governance/product-naming-conventions.md).
- [Rapport N05 et registre R01–R35](../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md), état courant du 06/12.
- [Décision ML4/ML5 du 07/11](../../governance/decisions/2026-11-07-ml4-git-publication-ml5-cursor-trajectoire.md) ; [conduite cognitive native du 04/12](../../governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md) ; [exclusivité cognitive du 05/12](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md) ; [usage réel RECETTE et frontière d'autorité du 06/12](../../governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md).
- [Préparation cognitive et réalisation technique gouvernée](../../conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md) ; [intégration Git gouvernée](../../conception-fonctionnelle/integration-git-gouvernee.md) ; [production contractuelle native](../../architecture-technique/nora/contrat-technique-production-contractuelle-native.md) ; [qualification cognition/exécution ML5](../../architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md).
- [Ensemble 08, as-built Git/publications](../ensemble-08-git-et-publications/as-built.md) et [matrice de capacités](../ensemble-08-git-et-publications/matrice-capacites-git-chaine-2026-11-22.md). Les preuves historiques ne valent pas preuve LIVE de la chaîne intégrée actuelle.
- Sources d'observation : captures Procura fournies par Morris les 06–07/12 (titre, six rubriques, instruction intégrale, restitution), échanges de cadrage correspondants et constats EquipLoans consignés dans N05. Les captures n'ont pas été versées dans ce document ; elles établissent une observation visuelle, pas une preuve DB/SDK.
- Processus externe : `method/sfia-fast-track/core/sfia-cycle-routing-guide.md` et `prompts/templates/sfia-cycle-execution-template.md` à lire depuis Git lors du futur routage. Aucun template concurrent.

## 2. Arbitrages et invariants transverses

| Sujet | Orientation retenue par Morris |
|---|---|
| Découpage | Deux macro-lots, commencer par la fiabilité et l'expérience du contrat. |
| Transmission | Maintenir le contrat intégral, les quatre engagements, les six rubriques et l'instruction technique ; Cursor reçoit les informations de toutes ces parties, organisées par chapitres. Ne pas substituer la seule instruction technique au contrat. |
| Qualité | L'instruction technique doit expliquer concrètement le travail de Cursor, être suffisamment précise et structurée ; les autres rubriques restent complémentaires. |
| Restitution | Ni ajout ni suppression arbitraires. Rechercher une restitution juste, cohérente, lisible, sans mots inutiles ni informations manquantes ; attention prioritaire à la rubrique 5. |
| Cognition | Nora est autonome dans sa compréhension, sa sélection des sources et sa production ; le Pilote apprécie et corrige son travail. Studio n'est pas un juge de pertinence. |
| Sources | Distinguer les documents consultés par Nora des documents nécessaires à Cursor. Une consultation n'implique pas une lecture obligatoire par Cursor. |
| Git | Git demeure la source de vérité documentaire des réalisations. Un document interne nécessaire en tant que document doit être rendu disponible sur Git ; pas de canal de mise à disposition temporaire concurrent comme cible. |
| Proactivité | Nora identifie les besoins documentaires et propose les publications utiles en mobilisant la capacité existante, sans gate documentaire ni vérification cognitive imposée par Studio. |
| Autorité | Publications sous autorité du Pilote ; pas de merge automatique ; Studio fournit les faits et applique les protections objectives existantes. |

Morris a donné un accord de principe sur nommage, UX, qualité, restitution, intégrité/versionnement et fidélité des activités ; il a précisé les sujets 3–5 et validé les principes de la chaîne documentaire le 07/12. Les exemples UI, chemins Procura, structures de données, méthodes de lecture Git et regroupements techniques ci-après sont des illustrations ou pistes, pas des décisions d'implémentation.

**Responsabilités :** Nora comprend, propose, qualifie, compose et orchestre ; Pilote arbitre, révise et décide des effets ; Studio matérialise, versionne, restitue et contrôle identité, propriété, droits, intégrité, restrictions et concurrence ; Cursor réalise techniquement dans les limites du mandat. Morris décide des arbitrages de construction et des gates ; ChatGPT conçoit/revoit ; Cursor intégrateur exécute sous contrat ; Git trace. Ne pas confondre ces rôles externes avec les rôles produit.

**Protections conservées :** opération native D7, propriété du tour et fencing transactionnel, admission durable, version/empreinte exactes, idempotence, STOP, restrictions, isolation, autorisation humaine distincte et restitution. Pas de retour READY obligatoire, C5, armement par scénario, préflight MCP bloquant, moteur sémantique ou lexical parallèle, second modèle d'autorité ou validation de contenu par Studio. Un contrôle de schéma/format/intégrité n'est pas un jugement cognitif. Pas de nouvelle persistance, abstraction, migration ou modèle de dépendance sans nécessité démontrée et arbitrage Morris si structurant.

## 3. Sujet 1 — Nommage et identité des objets

**Réserves :** R01–R03. **Constat :** Procura affiche un titre qui constitue en réalité une description du résultat et des restrictions, répété à plusieurs endroits. Les titres sont parfois tronqués.

- Intervention = travail à accomplir, identité durable ; contrat = mandat technique ; version = état successif du même contrat ; tentative = exécution d'une version autorisée. Préserver la filiation existante, sans créer d'identités parallèles.
- Nora produit des titres métier concis, cible cinq à six mots maximum selon l'attente Morris ; cette consigne est éditoriale/cognitive, pas un nouveau contrôle de longueur bloquant. Pas de troncature arbitraire au milieu d'un mot. Une description complète reste dans la mission, le résultat et les exclusions appropriés.
- Supprimer les répétitions d'affichage inutiles dans registre, panneau et visionneuse ; distinguer titre du travail, titre du contrat, version et état. Exemple non normatif : « Contrôle d'éligibilité des approbateurs ».
- Revoir le fallback de titre observé dans `nora-contract-bridge.ts` (résultat attendu / résumé) et sa provenance avant modification. Ne pas demander à Studio de fabriquer un titre en interprétant le langage naturel.

**Acceptation :** plusieurs missions naturelles, dont une nouvelle mission et une révision ; titres lisibles et stables au niveau pertinent ; identités, clés et filiation inchangées ; aucune perte de description ni réécriture des anciens contrats.

## 4. Sujet 2 — UX/UI de consultation du contrat

**Réserves :** R03–R06, R08. **Constat :** base UX existante conservée (quatre engagements, six rubriques, instruction exacte) ; manque d'espacement, hiérarchie, puces, sous-sections et séparation des niveaux de lecture ; données techniques brutes et répétitions.

Les six rubriques existantes restent : (1) Mission et résultats ; (2) Périmètre et effets ; (3) Exécuteur, capacités et autorité ; (4) Limites, arrêt et réversibilité ; (5) Vérifications, preuves et sources ; (6) Identité, version et intégrité. L'instruction technique demeure consultable séparément dans le contrat. Pas de refonte générale de l'espace de travail.

- Structurer et espacer titres, sous-titres, listes et paragraphes ; employer les structures natives existantes ou une représentation adaptée, sans parsing linguistique arbitraire pour deviner le sens des textes.
- Rubrique 3 : distinguer besoins de capacités, permissions nécessaires et permissions accordées ; ne pas répéter le même inventaire sans utilité.
- Rubrique 4 : distinguer STOP métier/mandat, risques, réversibilité réelle et diagnostics internes ; pas de promesse de rollback automatique. Les protections techniques ne sont pas supprimées si leur libellé est amélioré.
- Rubrique 5 : hiérarchiser sources, critères, preuves, rapport SDK, Review Handoff, productions Git et formats de restitution ; conserver l'accès aux détails et au texte exact. Séparer lecture métier et détail technique plutôt que masquer les informations.
- Titres/provenance/type/révision des sources fiables, indisponibilité explicite, liens lorsque autorisés ; identifiants techniques consultables au niveau approprié. Ne jamais inventer un titre ni exposer un contenu révoqué.
- La mention « Lire l'instruction exacte » / « Texte canonique exact » doit désigner ce qu'elle montre effectivement. Rendre inspectable l'ensemble contractuel qui sera transmis, sans prétendre que le champ instruction seul constitue tout le payload.

**Acceptation :** vrais contrats longs, toutes les rubriques et leur contenu intégral, défilement/lecture accessibles, captures runtime comparables à l'oracle Figma applicable. Figma à relire avant décision visuelle ; aucune lecture des PNG absents ou des maquettes non consultées n'est présumée.

## 5. Sujet 3 — Qualité de l'instruction technique de Nora

**Réserves :** R09, R10, R33. L'instruction technique répond à « que doit concrètement réaliser Cursor ? », tandis que les autres chapitres décrivent mission, périmètre, autorité, limites, preuves et identité. Le contrat global conserve toutes ces parties.

**Constat Procura :** Nora fournit déjà des règles pertinentes (interdiction d'auto-approbation, intervention DSI pour les achats IT sans DSI à toutes les étapes, suppléance soumise à absence/désignation préalable/équivalence des habilitations), un périmètre isolé, des tests et livrables. Cependant, le détail technique est compacté dans un paragraphe « Élaboration Nora (contexte technique) ». Entrées, sorties, comportements, cas limites et sources à consulter méritent d'être approfondis. La qualité réelle du résultat Cursor n'est pas encore prouvée.

**Attendu :** Nora produit une instruction structurée, proportionnée, directement exploitable, avec une profondeur adaptée à la complexité. Selon la mission : objectif technique, comportements/règles applicables, données d'entrée et de sortie, erreurs et cas limites, refus métier distinct d'une impossibilité de conclure, interface/contrat logiciel, sources de réalisation, tests et livrables. Nora conserve l'autonomie de choisir les sections, leur profondeur et l'information nécessaire. Aucun nouveau template rigide, contrôle de mots-clés ou longueur arbitraire. Ne pas inventer une règle métier manquante ni figer une architecture prématurément. Cursor conserve la liberté de conception technique dans le mandat.

**Exemple indicatif, non spécification Procura :** décrire le contrôle d'éligibilité pour une étape explicitement fournie ; préciser les informations nécessaires (demandeur, personne évaluée, étape, nature de l'achat, habilitations, suppléance selon besoin), résultats motivés et conditions où les données sont insuffisantes ; tests des refus et cas limites. Ne pas arbitrer les seuils de 1 000/5 000 €, la contradiction DSI historique, l'ordre du circuit ni les responsabilités non retenues. Ne pas intégrer le module à Chantiers360, créer un workflow complet ou imposer des effets hors mandat.

**Acceptation :** plusieurs contrats naturels de complexités différentes ; instruction utile, structurée et précise à la revue du Pilote, sans surspécification ; révision V2 exprimant toute la mission finale, pas seulement l'acte de révision. Contrôle du contenu par revue et essais, non par nouveau moteur Studio. Observation de la qualité réalisée en N06/N07.

## 6. Sujet 4 — Cohérence du contrat intégral et obligations de restitution

**Réserves :** R06, R07, R09, R32 (partie éditoriale), R33. Arbitrage explicite : maintenir le contrat intégral transmis à Cursor ; ne pas enlever d'informations parce qu'elles existent dans d'autres rubriques. Corriger les redondances injustifiées et ambiguïtés sans perte d'obligation.

### 6.1 Fonctionnement constaté au candidat d7308336

Dans `web/src/domains/conversation/nora-contract-bridge.ts` (120–245), Studio assemble le champ instruction à partir de la mission, du résultat, de contraintes, de sources consultées, des questions/contradictions et de la production Nora placée sous « Élaboration Nora ». Il génère aussi des volets et libellés, notamment `claim fence invalid` en STOP. Dans `web/src/components/figma/ContractViewer.tsx` (208–388), l'inspection montre les volets et détails ; « Texte canonique exact » montre `instructionText` seul. Dans `web/src/domains/execution/technical-contract.ts` (60–190), `projectIntegralContract` compose titre, identités, engagements, volets, instruction, critères, preuves, restitution, exclusions, risques, exécuteur, STOP, réversibilité et Git. `projectCursorTransmission` ajoute les métadonnées de lancement. Dans `cursor-attempt-service.ts` (1513–1648), le payload et son empreinte sont persistés avant appel ; dans `cursor-sdk-adapter.ts` (655–849), l'instruction seule est refusée, l'empreinte du payload vérifiée et le texte envoyé via `agent.send(payload)` sur le chemin LIVE autorisé. Aucun envoi LIVE Procura n'a été établi. L'affichage, l'instruction canonique et le payload sont trois représentations distinctes ; ne pas les confondre.

### 6.2 Résultat attendu

- Maintenir la totalité des six rubriques, des engagements et de l'instruction, les critères/preuves, les protections et les obligations de restitution dans la transmission. Ne pas faire des rubriques un simple résumé non transmis.
- Identifier la provenance et le propriétaire des contenus ; les compositions déterministes de Studio sont légitimes lorsqu'elles matérialisent des informations et protections utiles, mais ne doivent pas réinterpréter la mission. Structurer la production de Nora et sa restitution, sans ajouter des informations gratuites ou des formulations contradictoires.
- Préserver les trois responsabilités de restitution : rapport SDK (résultat et retour original), Review Handoff (dossier de revue), productions Git (artefacts et références). Examiner les consommateurs, schémas/manifestes et données réellement nécessaires avant toute rationalisation ; aucune suppression a priori ni second template SFIA. Garder les détails techniques et l'intégrité même si l'UX les replie.
- Rendre cohérentes les formulations de publication Git : un besoin de preuve ou une opération autorisable ne constitue pas un droit effectif ; une exclusion de publication n'est pas levée par une obligation générique. R32 : branche/base, chemins, mandat exact et restrictions à clarifier avant N06 avec le lot 2. Ne pas masquer `claim fence invalid` au prix de supprimer la protection réelle ; distinguer diagnostic technique et condition d'arrêt utile au destinataire.
- Distinguer empreinte du corps canonique, empreinte de l'instruction et empreinte de transmission. Comparer le contrat inspecté au contenu effectivement remis à l'adaptateur : tous les éléments applicables, aucune mutation sémantique, métadonnées de lancement identifiées et légitimes. Ne pas exiger une égalité brute entre la seule instruction et le payload complet.

**Acceptation :** inspection et tests de capture du payload en transport substitué ; preuve de conservation des six rubriques, instruction, obligations et restrictions ; absence d'élargissement de mandat ; restitution lisible et correspondance avec le texte canonique. Preuves REAL R07/R10 et exactitude provider à compléter N06/N07, sous arbitrage explicite, pas de dispatch anticipé.

## 7. Sujet 5 — Chaîne documentaire Nora → Git → contrat → Cursor

**Réserves :** R08, R18, R20, R24 ; dépendances R13/R32/R35 avec lot 2. Les cinq principes acceptés par Morris : Git référence documentaire des réalisations ; Nora sélectionne les documents nécessaires ; Nora propose proactivement les publications en réutilisant la capacité Git ; autorité du Pilote et absence de merge automatique ; Studio fournit les faits et protège les effets sans nouveau gate documentaire.

### 7.1 Deux usages, pas deux sources de vérité

| Usage | Finalité | Règle |
|---|---|---|
| Sources consultées | Connaissance, analyse et traçabilité du travail de Nora | Peuvent être internes, Git, Journal ou autres sources autorisées ; ne sont pas automatiquement à relire par Cursor ni opposables au mandat. |
| Sources de réalisation | Références que Nora demande à Cursor de consulter | Si un document interne est nécessaire en tant que document, proposer sa publication sur Git et référencer la version pertinente. Ne pas substituer une copie temporaire interne à la référence Git. |

Les documents internes restent des objets persistés de travail et de connaissance ; la version publiée constitue la référence documentaire de réalisation. Publication ne signifie ni validation métier, ni merge, ni adoption. Pas de publication obligatoire de tout document interne. Nora peut retranscrire des éléments de contexte utiles dans l'instruction, sans contourner le principe Git en substituant une copie ad hoc à un document nécessaire. La sélection des sources et de leur pertinence appartient à Nora, sous la revue du Pilote.

### 7.2 Capacités existantes et diagnostic

La décision du 07/11 et Ensemble 08 définissent déjà la publication native D4/D6/D7/D8/D9 : choix document/révision/dépôt/branche/chemin, inspection, autorisation, publication, restitution et merge distinct. Réutiliser ce chemin, sans nouveau moteur de publication dédié à Cursor. D4 et Git READ disposent d'outils de recherche/lecture ; D9 rapporte provenance et faits Git. Les accès Git de Studio et de Cursor restent distincts ; Morris administre Cursor hors Studio.

Constats au candidat `d7308336` (inspection ciblée) :

- `web/src/domains/conversation/d4-read-tools.ts` fournit recherche et lecture de révisions, mais ne restitue pas directement les publications correspondantes dans ce chemin ; `git-read-tools.ts` fournit la provenance Git et distingue commit SHA et blob SHA.
- `conversation/service.ts` (1829–1848) injecte les faits de publication du projet, limités à trois entrées dans `formatPublicationOwnerFactsSnippets` ; `publication-effect-view.ts` (274–307) présente des SHA abrégés et ne donne pas dans ces snippets l'identité de la révision interne. Une liste récente n'est pas une réponse complète sur un document donné.
- `integrations/publication-projection-service.ts` s'appuie sur `documentPublicationRefs`, les tentatives et les faits observés ; `publication-document-target.ts` résout un document/révision existant ; `conversation-publication-authority.ts` admet le mandat de publication sous conditions. `nora-adapter.ts` distingue D4, publication Git et production D7.
- Ces limites sont des pistes causales, pas une preuve du motif de la réponse Procura. Rechercher une projection ou consultation ciblée des correspondances existantes (document/révision ↔ publication) plutôt que charger l'historique complet ou inventer de la persistance.

### 7.3 Conduite cognitive attendue

Nora se projette dans la réalisation : informations requises, documents à relire, disponibilité/version de ces documents sur Git, écarts importants, droits et références connus. Elle peut proposer la publication d'un document nécessaire et en expliquer l'intérêt au Pilote, au lieu de produire des références internes inexploitables. L'enrichissement du contexte donne des faits à Nora, pas des décisions. Aucun scan imposé de tous les documents, nouveau vérificateur de publication ou porte de passage déterministe.

Parcours illustratifs, pas trois workflows à coder :

1. **Déjà publié :** Nora sélectionne les sources pertinentes et prépare le contrat directement avec références exploitables.
2. **Non publié :** Nora identifie le besoin, propose document/révision/destination, le Pilote autorise, la capacité native publie et restitue les faits, Nora reprend ou complète la préparation du même travail. Une préparation partielle reste possible avant publication si utile ; ne pas déclarer la source disponible à tort.
3. **Révision plus récente :** Nora apprécie l'impact. Une correction de forme ou un ajout hors mission n'exige pas automatiquement une republication ; une modification de règle applicable peut nécessiter publication et révision contractuelle. Une hypothèse non arbitrée ne devient pas une exigence.
4. **Refus, échec, accès indisponible :** restituer fidèlement l'état ; Nora adapte la proposition ou signale l'impossibilité de réaliser correctement la mission ; aucune publication, fusion, autorisation ou disponibilité fictive. Reprise sans duplication ni réécriture historique.

### 7.4 Références et branche documentaire

La source de réalisation doit être exploitable : titre, dépôt, chemin, branche/ref pertinente, commit réel vérifié (pas un blob SHA confondu avec un commit), révision interne correspondante si applicable, indication de la consultation attendue. Ne pas inventer de SHA, lien ou contenu ; respecter les droits de lecture et les révocations. En cas de publication ancienne ou de résultat partiel, conserver les faits et les limites. La représentation exacte est à qualifier avec les modèles existants.

Une branche documentaire distincte de la branche technique peut convenir : Cursor lit la référence Git indiquée sans fusion forcée et sans élargir le périmètre de mutation. La publication/PR/merge sont des actes distincts ; une PR ouverte ne prouve pas une fusion. Ne pas imposer `main` ou une organisation de chemins non arbitrée. L'accès effectif de Cursor et la possibilité de lire cette ref restent à éprouver, sans gate de préqualification Cursor dans Studio. Exemple fictif : `mcleland147/chantiers360`, `procura/docs/regles-approbation.md`, branche `docs/procura-regles`, commit réellement produit à fournir. Aucun chemin, dépôt ou branche de cet exemple n'est mandaté par ce document.

Dans la rubrique 5, distinguer lisiblement « Sources consultées par Nora » et « Sources nécessaires à la réalisation », sans enlever le reste du contrat. L'instruction technique peut préciser les parties à relire. Le payload conserve les références de réalisation, le contexte consulté et les autres rubriques nécessaires.

### 7.5 Dépendances opposables (R24)

Ne pas confondre consultation, source nécessaire à Cursor et restriction objective d'applicabilité. `web/src/domains/execution/mandate-applicability.ts` (74–94) filtre actuellement les références D4 CONSULTED/VERIFIED comme déterminantes ; la vérification générale (257–298) n'appelle pas directement cette fonction. Examiner tous les consommateurs, les protections déjà applicables et le modèle avant de modifier. Ne pas réactiver une vérification globale qui rendrait toute consultation bloquante ou toute nouvelle révision invalidante.

Nora apprécie la portée métier d'un changement et propose si nécessaire une révision ; Studio conserve et contrôle les faits et les restrictions explicitement opposables (identité/version, accès, intégrité, révocation, mandat applicable) sans juger le fond. Une nouvelle publication ne modifie pas silencieusement le contrat déjà enregistré. La représentation de la dépendance réellement opposable et son enforcement au point d'effet doivent être instruits conjointement avec le lot 2 ; si une évolution de modèle ou de politique d'autorité est nécessaire, STOP et arbitrage Morris. R24 reste OPEN avant N06 ; absence de nouveau gate n'est pas absence de protection applicable.

### 7.6 Acceptation documentaire

Cas naturels avec document non publié, déjà publié, publication ancienne, source Git hors branche de travail, refus ou échec, plusieurs documents/publications dont une plus ancienne que les trois snippets récents, plusieurs projets et références. Démontrer sélection pertinente, distinction des usages, proposition proactive, réutilisation de la publication native sous mandat de test explicite, références exactes et reprise du même contrat. Tests négatifs droits/révocation et absence de publication non autorisée ; preuve de lecture par Cursor LIVE réservée à N06/N07. Ne pas publier dans un dépôt métier réel pour tester sans mandat spécifique.

## 8. Sujet 6 — Continuité, intégrité et versionnement du contrat

**Réserves :** R11, R15, R19–R23, R29, R33. Regroupement proposé des anciens sujets 6 et 7. Le périmètre est la continuité du travail contractuel, non la reconstruction générale de la cognition, du Journal ou du modèle de connaissance.

- Préserver la production native `submit_cursor_contract_production`, seule admission de préparation ; ne pas réintroduire une seconde intention globale, une investigation obligatoire ou READY. L'outil prévoit création V1, révision, mission indépendante, contrat distinct dans une même intervention et absence de nouvelle version si inchangé applicable.
- Nora retrouve et lit le bon contrat dans un projet avec plusieurs interventions/contrats ; une consultation n'est pas une mutation ; si ambiguïté réelle, Nora clarifie ; une clé explicite inexistante ne crée pas un nouveau contrat.
- Révision = mission finale complète, non delta. EquipLoans V1→V2 avec ajout du README : conserver la règle RM-03 retenue (date de retour obligatoire), périmètre, exclusions, critères, tests et mandat non modifiés ; ajouter la documentation demandée. Ne pas inventer la résolution des deux formulations historiques RM-03 ; date présente n'est pas une autorisation globale. V1 historique intacte, V2 courante, identité et filiation exactes.
- Comparer opération canonique admise, corps matérialisé, empreinte, version consultée et projection de transmission. Préserver fencing, admission durable avant mutation, idempotence, reprise après perte de propriété/ACK ; un résultat déjà commité doit être retrouvé sans nouveau contrat ni version. Un D7 valide n'est pas annulé par une sortie conversationnelle finale invalide ; une collection optionnelle invalide ne doit pas produire de données partielles trompeuses.
- R19–R22 : vérifier seulement les questions ouvertes, contradictions, lectures et reprises qui impactent le contrat ; préserver la distinction Journal/investigation et les IDs stables ; aucune fusion de modèles ni nouveau rapprochement lexical. Les réserves hors périmètre restent ouvertes.

**Acceptation :** nouveau projet réellement neuf ; V1, V2, nouveau contrat indépendant, même intervention distincte, lecture/reprise naturelle, mauvaise clé, plusieurs contrats, version inchangée, interruption et rejeu. Comparaison exhaustive des champs significatifs, non-duplication, historiques et décisions préservés. Tests intégrateurs SDK transport substitué/PostgreSQL et observation naturelle Nora ; pas de simple fixture considérée comme preuve utilisateur.

## 9. Sujet 7 — Fidélité des réponses et activités de Nora (historique, périmètre actualisé par le checkpoint)

**Réserves :** R11, R12, R17, R22, R23. Constats : annonce de contrat non enregistré dans un incident historique ; activité « En cours » ou « Suspendu » alors que tour COMPLETE/contrat matérialisé. Certaines corrections sont déjà implémentées, mais la preuve naturelle complète reste à acquérir.

- Aligner résultat propriétaire de l'opération, état du tour et activité affichée ; Nora restitue les faits, sans annoncer un effet non établi. Studio rend les motifs de refus/échec intelligibles sans diagnostics internes inutiles.
- Préserver les états partiels, la reprise et la corrélation exacte ; ne pas présenter une préparation comme une autorisation ou un dispatch.
- Les anomalies de suivi des tentatives (notamment « Tentative préparée » après Non), refus et rapprochement DISPATCHED relèvent principalement du lot 2 ; synchroniser les interfaces sans les rouvrir dans ce lot sauf dépendance démontrée.

**Acceptation :** succès, échec, interruption/reprise, enveloppe finale invalide avec D7 admis, aucun faux succès ; cohérence des faits DB, tour, UI et réponses naturelles. Ne pas falsifier d'état historique.

## 10. Organisation intégrée, impacts et frontières

**IN :** les axes de fiabilité et expérience du contrat, avec restriction du sujet 7 selon le checkpoint du 07/12 : non-régression des acquis, sans nouveau correctif conversationnel ni reprise des projections d'activité ; modifications fonctionnelles/UX/cognitives/techniques nécessaires dans le mandat courant A/B/C, tests, documentation Next courante, preuves, revue. Les solutions doivent réutiliser les propriétaires et capacités existants. Le futur intégrateur qualifie le blast radius (API, DB, modèle, droits, SDK, UI, tests, documents, données historiques) avant modification.

**OUT :** chantier transverse de restitution conversationnelle Nora / Studio, différé après les deux macro-lots ; refonte globale Nora, Journal, produit ou navigation ; nouveau moteur sémantique, gate de publication/fraîcheur, canal documentaire temporaire concurrent, second moteur D7, nouveau template SFIA ; administration Cursor/MCP/Git ; changement de branche/base ou permission non autorisés ; nouvelle persistance sans arbitrage si structurante ; reset, backfill, réécriture historique ; dispatch métier REAL, N06/N07, promotion, merge ou intervention DEV sans GO. Pas de réouverture globale de N01–N04.

Organisation candidate, à qualifier dans le futur prompt : (a) conception intégrée des responsabilités/contenu et sources, (b) mise en cohérence des composants existants de production/transmission et contexte documentaire, (c) UX et continuité, (d) preuve intégratrice commune. Parallélisme uniquement si interfaces/fichiers maîtrisés et intégrateur unique ; pas de fragmentation en cycles artificiels. Préserver le candidat technique RECETTE et le dataset Procura ; aucune migration ou changement d'environnement implicite. Ne pas imposer un hardening local non lié au résultat.

### 10.1 Couverture des réserves N05 et passage au lot 2

| Réserve(s) | Traitement envisagé |
|---|---|
| R01–R06 | Lot 1 nommage, UX et restitution |
| R07, R10 | Lot 1 contenu/inspection/substitution ; comparaison et résultat REAL à N06/N07 |
| R08–R09 | Lot 1 sources, structure et payload ; vérification point d'effet coordonnée lot 2 |
| R11–R12, R15, R23, R29, R33 | Lot 1 continuité, intégrité et preuves ciblées ; acquis d'activité conservés ; reliquats conversationnels et d'activité reportés au chantier transverse, sans solder le registre |
| R13 | Lot 2 inventaire Git dynamique, rattachement, droits ; dépendance de la chaîne documentaire |
| R14, R16 | SUPERSEDED ; non-régression du remplacement et préservation de l'autorité |
| R17 | Lot 1 faits contractuels et non-régression ; lot 2 états propriétaires de tentatives, refus et dispatch ; synthèse conversationnelle reportée |
| R18–R22 | Lot 1 uniquement impact contractuel, reste au registre |
| R24 | Lot 1 représentation/usage cognitif des sources ; lot 2 applicabilité au point d'effet ; OPEN préalable N06 |
| R25–R27 | Lot 2 disponibilité, configuration, modes et tests d'autorité ; pas de mode silencieux |
| R28 | Synchronisation documentaire et as-built dans chaque lot |
| R30–R31, R34 | Lot 2 refus, rapprochement, concurrence, lecture après révocation et preuve Procura read-only |
| R32 | Lot 1 restitution/ambiguïtés ; lot 2 mandat exact, branche/base/chemins, publication et contrôles |
| R35 | Transverse selon impact ; Figma, ACL/révocation et confinement, CI, cookies ; pas de clôture historique implicite |

Cette cartographie est un plan de traitement, pas une mise à jour des statuts du registre. Toute réserve partielle ou différée doit rester visible avec raison, responsable, preuve attendue et exit. Les protections nécessaires à un effet réel doivent être établies avant N06 ; les preuves qui nécessitent N06/N07 sont explicitement arbitrées par Morris.

### 10.2 Preuves et critères de sortie intégrateurs

- Preuves déterministes et intégration PostgreSQL/SDK transport substitué : identité, admission native, fencing, non-duplication, versions, références, droits, autorisation, exactitude payload et non-régression. Comparer avec baseline et expliquer les échecs préexistants au lieu de les solder par affirmation.
- Exercices naturels de Nora et captures navigateur sur contrats simples/complexes, plusieurs contrats et sources, V1→V2, refus et reprise documentaire, activités cohérentes ; ne pas confondre SCRIPTED, navigateur et LIVE.
- Revue du code, contrats et consommateurs de restitution ; preuve du payload inspecté et remis au SDK substitué sans perte d'informations. REAL Cursor (lecture effective des sources, qualité résultat, retours SDK/handoff/productions) à traiter en N06/N07, jamais simulé comme provider proof.
- Documentation Next synchronisée dans le même lot ; toute contradiction code/doc = KNOWN GAP. Respecter les références historiques et nommage validé. Pas de réécriture du passé.
- Revue ChatGPT sur candidat exact et preuves, Review Pack/Handoff selon SFIA v2.6, puis arbitrage Morris. Aucun GO préparation ne vaut PR, merge, livraison, réception ou adoption.

## 11. Points ouverts avant le contrat de réalisation (liste initiale, état courant dans le suivi)

1. Qualifier la représentation des sources de réalisation et des dépendances opposables R24 dans les structures existantes, et la consultation ciblée des publications par révision ; arbitrage si nouveau modèle requis.
2. Qualifier les consommateurs des trois restitutions et la composition des contenus Nora/Studio pour résoudre les ambiguïtés sans retirer de chapitre ou d'obligation.
3. Relire le contrat visuel/Figma applicable et arrêter les ajustements de présentation ; exemples de ce document non normatifs.
4. Qualifier la couverture des tests, les surfaces réellement affectées et les conditions de preuve de sortie de chaque réserve ; planifier coordination lot 2 et limites REAL avec Morris.
5. Vérifier la branche/base, le routing guide et le template canonique SFIA v2.6 et préparer un seul contrat complet, profil Standard par défaut ou Critical si risque justifié. STOP avant lancement si pré-check incomplet. Le GO de publication de ce document n'autorise aucun travail technique.

**Conclusion :** la cible est un contrat complet construit par Nora, inspectable par le Pilote, matérialisé et transmis intégralement par Studio, avec des sources Git sélectionnées et rendues accessibles grâce à la proactivité de Nora. Le résultat recherché est une réalisation plus fluide, précise et fiable, sans bureaucratie supplémentaire ni déplacement des frontières d'autorité. Les mandats déjà accordés et leurs limites sont tracés dans le suivi ; la réception reste à décider par Morris.
