# SFIA Studio Next — Méthodologie · Contrat Figma ↔ Cursor

**Version :** 1.2 — 1er décembre 2026  
**Nature :** guide opérationnel de conception, transposition et qualification UX/UI.  
**Périmètre :** Studio Next, R3–R6.  
**Statut :** VALIDATED IN CONTENT BY MORRIS — 01/12/2026 ; guide opérationnel candidat documentaire, non mergé ; efficacité générale NON PROUVÉE, NOT ADOPTED.  
**Objectif :** produire rapidement des interfaces fidèles, fonctionnelles et consultables sur DEV, en capitalisant sur les composants communs et les preuves existantes. L'acceptation de 12.17 ne démontre ni l'efficacité générale de cette méthode ni une conformité pixel-perfect exhaustive.

## 1. Sources, responsabilités et décisions

Ce guide organise la pratique sans remplacer les références suivantes :

- [SEF v0.2](../governance/SEF.md) : macro-lots, responsabilités, preuves, gates.
- [Décision F1/F2](../governance/decisions/2026-11-07-convergence-ux-parcours-fondations-fidelite.md) : fondations et critères de fidélité.
- [Contrat de transposition Figma–code](contrat-transposition-figma-code.md) et [protocole de fidélité Figma–runtime](protocole-fidelite-figma-runtime.md) : acquisition L0/L1/L2, propriétés natives et qualification.
- [Préflight source Figma](../construction/convergence-ux-parcours-pilote-nora/protocole-preflight-source-figma.md) : provenance, couverture et gel de référence.
- [Nommage produit](../governance/product-naming-conventions.md).
- SFIA v2.6 : Routing Guide et template Git `prompts/templates/sfia-cycle-execution-template.md` (notamment §6.6). Aucun template concurrent.

Morris valide les cibles UX, arbitrages, mandats et réceptions ; ChatGPT qualifie, prépare le contrat et revoit les écarts significatifs ; Cursor extrait, construit, teste, documente et publie sous mandat. Les décisions métier restent au Pilote via les mécanismes d'autorité du produit.

**Ordre de vérité :** décisions et contrats applicables, code et preuves effectivement observés, référence Figma validée dans son périmètre, données natives extraites, puis hypothèses explicites. Une maquette ne définit pas de nouveaux droits ni de nouvelles données métier. Un node-id n'est pas un snapshot immuable.

**F1 :** D3 validée par Morris le 01/12/2026 établit une largeur desktop commune de 246 CSS px pour les quatre variantes du rail, sans supprimer leurs responsabilités ni leurs comportements adaptatifs. L'ancienne décision Git du 07/11 mentionne encore 240 px (conversation) et 244 px (inspection) ; amendement canonique à publier sous mandat distinct. Ne pas traiter les anciens PNG comme une nouvelle décision ni modifier les maquettes pour masquer cet écart.

**F2 inchangé :** cible 0 CSS px, maximum 2 CSS px sur x/y/w/h des rectangles stables contractés, à état, données, police, viewport et DPR comparables. Les styles et assets natifs restent contractuels. Aucun seuil global de similarité image n'est adopté. Une réception DEV avec réserves n'est pas une dérogation implicite à F2 ni une preuve F2 exhaustive.

## 2. Principe de delivery : construire une capacité, pas un dossier de mesures

Organiser les travaux par famille cohérente de surfaces, états et interactions. Prendre un écran de référence représentatif lorsque la composition est nouvelle, stabiliser ses composants partagés, puis décliner les variantes dans le même delivery lorsque leurs dépendances sont maîtrisées. Réutiliser les acquis des cycles précédents ; ne rouvrir les fondations que si un écart réel ou une régression le justifie.

| Étape | Action et résultat |
| --- | --- |
| 1 — Cible | Figer les frames, le parcours, les états, les propriétaires et le résultat utilisateur attendu. |
| 2 — Extraction | Lire les propriétés natives nécessaires à la transposition des composants concernés, identifier les écarts et conserver le PNG de référence. |
| 3 — Réalisation | Construire dans les vrais composants Studio, avec leur structure, leurs tokens et leurs contraintes de layout. |
| 4 — Comparaison et correction | Ouvrir tôt le rendu comparable, superposer à Figma, mesurer les écarts contractuels et corriger leurs causes. Contrôler aussi les données réelles disponibles. |
| 5 — Livraison DEV | Exécuter les contrôles proportionnés, produire un pack complet, publier le candidat exact sous GO et permettre la revue Morris. |
| 6 — Réception et suite | Regrouper les écarts résiduels ; poursuivre la famille suivante ou traiter une anomalie réellement bloquante. Qualification intégrée/RECETTE distincte. |

Ces étapes appartiennent au même lot lorsqu'elles servent un résultat commun. Ne pas créer un cycle pour chaque carte, mesure, archive ou document. Standard par défaut ; Critical si impact transversal, sécurité, autorité, persistance ou risque réel. Les contrats sont courts, orientés résultats et exceptions ; Cursor garde l'autonomie de réalisation dans son périmètre. Les obligations SFIA du profil et les gates Morris restent applicables.

## 3. Préparer une maquette exploitable

Chaque surface doit être identifiée : fileKey, page, frame/node-id, route ou surface, état fonctionnel, viewport, référence validée et éventuels overlays. Distinguer une frame contractuelle des variantes exploratoires et des calques cachés. Une frame autonome présente son shell, bandeau, contenu et états/instances applicables. Identifier les actions, leurs conditions et leurs transitions ; un prototype n'établit pas l'effet métier.

### Structure et composants

Hiérarchie recommandée : écran → shell → contenu → section → composant → élément. Auto Layout requis pour les nouveaux flux (stacks, cartes, lignes, panneaux et actions) ; relever layoutMode, direction, ordre, alignement, padding, gap, FIXED/HUG/FILL, min/max, débordement, scroll et croissance du texte. Position absolue pour les superpositions intentionnelles, pas pour corriger arbitrairement la composition. Ne pas inférer Auto Layout d'un export code : lire les nœuds natifs. Les anciennes maquettes ne sont restructurées que si nécessaire et sous mandat.

Réutiliser un composant par responsabilité et décliner ses variantes. Identifier maître, instance, overrides, styles et variables. Une valeur locale ne devient pas automatiquement un token global. Les noms de chantier ou numéros de frames ne deviennent pas des noms de composants.

### Typographie et assets

Identifier famille, poids, taille, line-height, letter-spacing, alignement, wrapping et troncature. Vérifier la police effectivement rendue par le navigateur, et pas seulement `font-family` ; la version, les axes variables et les métriques peuvent différer de Figma. Utiliser les ressources locales/licenciées de Studio. Ne pas créer de second mécanisme de chargement.

Pour chaque icône/asset concerné, identifier source, maître/variante ou SVG exact, dimensions, couleurs, stroke, états, cadrage et droits. Une forme approchante ne remplace pas l'asset contractuel. Toute substitution modifiant la cible nécessite l'arbitrage applicable. Conserver les noms accessibles, le focus et la lisibilité.

Décrire le reflow et les états utiles : vide, chargement, erreur, refus, UNKNOWN, désactivé, hover/focus. Une dimension desktop est une référence, non une taille fixe imposée à tous les viewports. Une planche mobile longue n'est pas nécessairement un viewport navigateur. Ne pas inventer un état absent du contrat.

## 4. Extraction ciblée avant code

- **L0 — inventaire** : frames/états visibles, rôles, références, viewport, zones et éléments contractuels.
- **L1 — composition** : hiérarchie, bounds, layout, instances, overlays ; utiliser les opérations Figma MCP disponibles (`get_metadata`, `get_design_context` et lectures natives utiles).
- **L2 — propriétés implémentables** : inspecter les descendants concernés jusqu'aux propriétés nécessaires (layout, dimensions, contraintes, spacing, typo, styles, variables, assets, états). Ne pas s'arrêter aux grands rectangles si les éléments internes sont à réaliser.

Extraire une fois les composants communs et réutiliser les contrats déjà vérifiés à référence inchangée. Réexaminer seulement les parties modifiées, les dépendances affectées et les variantes nouvelles. L'inventaire contractuel reste complet pour le périmètre effectivement livré ; une extraction ciblée n'autorise ni valeur inventée ni élément oublié. Une qualification exhaustive annoncée exige les preuves correspondantes.

Conserver le PNG natif, date/version si accessible, node-ids et empreinte. Les propriétés natives restent l'oracle des styles ; le PNG est l'oracle du rendu. Le code React/Tailwind illustratif du MCP est une aide à la lecture, non du code produit à coller. Si une propriété critique est inaccessible, chercher une autre lecture autorisée ou déclarer la lacune et arrêter la partie concernée. Les parties indépendantes peuvent avancer sous le même contrat.

Le mapping peut tenir dans une matrice unique et concise :

`frame/état | nœud/parent | responsabilité | propriétés attendues | composant/DOM | mesure/style/test | delta/verdict | réserve/exit`.

Résoudre les coordonnées relatives Figma en coordonnées comparables au viewport DOM ; ne pas comparer des origines différentes. Les statuts source COMPLETE_FOR_COMPONENT, PARTIAL, UNRESOLVED, OUT_OF_SCOPE restent utilisables. Ne pas transformer la matrice en livrable indépendant systématique.

## 5. Transposition et comparaison : deux oracles complémentaires

### Oracle A — fidélité à Figma

Rendre la frame de référence avec les vrais composants Studio et les données de maquette compatibles avec les contrats métier, dans le harness de référence existant lorsque nécessaire. Utiliser mêmes textes, état, thème, police, locale, viewport, zoom, DPR, scroll et navigateur identifié. Mesurer les rectangles stables et les styles calculés ; comparer côte à côte puis en overlay (50 % par défaut) et, si utile, par Pixel Diff régional à conditions identiques. Les divergences non comparables sont identifiées, pas masquées ou transformées en PASS.

### Oracle B — adaptation aux données produit

Utiliser une consultation réelle déjà disponible et autorisée, ou un parcours représentatif sur une base de test isolée. Vérifier wrapping, références longues, états, accès, lisibilité, actions et défilement. Les mêmes composants, projections, tokens et styles doivent servir les deux oracles. Une fixture ne doit ni remplacer le runtime produit ni déclencher un effet métier ; les valeurs Figma ne sont pas injectées dans les données réelles.

Ordre des corrections : causes communes pertinentes (police, token, shell, CSS concurrent) → structure → hiérarchie et styles internes → adaptation au contenu. Éviter les offsets arbitraires, règles spécifiques à Horizon, composants concurrents et troncatures destinées seulement à améliorer un score. Ne pas corriger un écart raster en déformant la typographie sans établir sa cause.

Le dispositif existant (`/projects/visual-reference`, contrôle `visual-reference-gate`, build distinct et contrôle de capture) doit rester isolé : activation explicite, providers simulés, pas de credentials réels, pas de base métier, pas de reprise de superviseurs, route fermée sur le runtime nominal et les lanes non autorisées. Les parcours authentifiés de test se font sur la base isolée prévue à cet effet. Ne pas étendre le harness si les tests existants suffisent.

## 6. Contrôles et preuves proportionnés

| Dimension | Contrôle |
| --- | --- |
| Structure et fonction | Présence, ordre, contenu, état, actions, permissions, absence de faux effet et cohérence des parcours. |
| Fidélité | Propriétés natives, assets, styles et rectangles contractuels F2 ; mesure sur sélecteurs stables, capture comparable. |
| Adaptation | Textes longs, scroll, responsive applicable, clavier, focus, contrastes et absence de collision. |
| Non-régression | Surfaces et états réellement affectés ; réutiliser les suites existantes. Une variante de rail seule n'est pas une preuve d'un parcours complet. |
| Qualité | Tests, build, typage et contrôles applicables au profil et aux fichiers modifiés. |

Les états contractuels sont recensés et implémentés ; distinguer explicitement tests déterministes, navigateur, F2 et LIVE/REAL. Exercer les états significatifs et les parcours à risque selon le contrat. Les états non exercés restent NOT RUN ou NOT PROVEN ; planifier leur sortie à la qualification intégrée, sans revendiquer une conformité globale. Si le contrat courant exige leur qualification avant livraison, cette exigence reste bloquante sauf arbitrage Morris explicite.

**Intégrité des captures :** contrôler viewport réellement utilisé, DPR, dimensions PNG, unicité du shell, absence de duplication anormale et provenance ; utiliser le contrôle existant avant comparaison. Ne pas employer une capture de chargement, de session non autorisée ou de mauvaise variante comme preuve du parcours. Une preuve finale doit correspondre au candidat final ; une baseline historique est identifiée comme telle. Deux images identiques ne prouvent pas à elles seules que le rendu est correct.

**Pack minimal du delivery :** références Figma natives, comparaison avant/après des zones modifiées, mesures/styles contractuels, captures runtime des états réellement exercés, résultats techniques et réserves. Si applicable, archive locale mono-cycle avec manifeste frame/état, fixture, SHA source, build, viewport/DPR, date, provenance et empreintes. Ne pas dupliquer ces preuves dans plusieurs rapports. Le Review Pack SFIA Light/Full reste complet selon son profil, avec contenu intégral des créations textuelles et modifications exactes ; handoff canonique vérifié lorsque requis. Les binaires sont identifiés par source/licence/empreinte. Une publication Git ne remplace pas le pack.

Le Pixel Diff aide à localiser les différences ; aucun taux global ne prouve la fidélité, notamment lorsque les textes ou les données diffèrent. Comparer les régions et les propriétés, sans inventer de tolérance au-delà de F2.

## 7. Livraison DEV, réception et STOP

**Avant publication :** vérifier sources critiques, conformité aux critères applicables du contrat, absence de régression bloquante, sécurité/autorité, isolation ENV-01, tests requis, diff et chemins, pack et preuves pré-publication. Publier uniquement sur la branche et dans le périmètre autorisés ; build exact et vérification distante. Pas de PR, merge, CI volontaire, changement RECETTE ou nouvel effet LIVE sans GO distinct.

D4 (ML5, cycle A) et le contrat du cycle B ont permis une validation isolée pré-publication puis une consultation historique sur le DEV actualisé. Pour les prochains lots, inscrire explicitement cette séquence dans le contrat si elle est adaptée et autorisée ; elle n'est pas un droit de publication général. Conserver le build sûr précédent ; si le contrôle post-publication échoue, restaurer le runtime et signaler le candidat distant non accepté, sans réécriture destructrice du Git distant.

**Revue Morris :** le résultat disponible sur DEV est jugé sur son utilité, sa cohérence et sa qualité graphique. Regrouper les écarts résiduels dans un delivery de la même famille, sauf blocage réel. Une anomalie graphique hors tolérance ou un élément non qualifié ne devient pas conforme parce que Morris accepte un rendu DEV : tracer le périmètre de l'acceptation et les réserves. Une livraison partielle ou dérogation aux gates en vigueur nécessite son GO explicite.

**STOP :** source critique absente/ambiguë, conflit de décision ou de contrat, défaut d'autorité, sécurité, isolation, intégrité des données/preuves, action manquante ou erronée, régression bloquante, gate obligatoire non satisfait. Ne pas ouvrir un cycle entier pour une finition non bloquante déjà acceptée ou explicitement reportée. Le niveau d'acceptation détermine la sortie, jamais une appréciation implicite de Cursor ou ChatGPT.

Verdicts distincts : `FIGMA CONTRACT READY — READY FOR DELIVERY`, `FIGMA CONTRACT INCOMPLETE`, `FIGMA TO RUNTIME ALIGNED — READY` (seulement périmètre prouvé), `FIGMA TO RUNTIME PARTIAL — DELIVERY REQUIRED`, `REVIEW INCONCLUSIVE — RUNTIME SCREENSHOT REQUIRED`, `READY FOR MORRIS DEV REVIEW`, acceptation visuelle DEV par Morris, qualification intégrée et adoption. `DETERMINISTIC PROVEN` n'est pas `READY FOR REAL`. Aucun de ces états ne vaut automatiquement merge, RECETTE, release ou ADOPTED.

## 8. Checklist de reprise courte

Avant code : résultat, frames et états, références natives, composants propriétaires, écarts importants, données/fixtures, risques et critères d'acceptation. Pendant : premier rendu tôt, correction des causes communes, comparaison Figma et adaptation produit. Avant livraison : tests, mesures et captures utiles, réserves, diff complet, SHA/build, handoff, publication DEV sous mandat. Après livraison : contrôle réel autorisé, revue Morris et corrections groupées. Synchroniser code, tests, preuves et documentation dans le même lot ; ne pas créer un cycle de recopie.

## 9. Retour d'expérience et capitalisation

### Ensemble 07 (21/11/2026) — acquis de la v1.1

L'expérimentation Page 10 a amélioré l'extractibilité native (Auto Layout, instances, tokens) ; 370/370 rectangles source comparés à Page 09 avec delta 0 sur ces seuls éléments, 11/11 états exercés et 40/40 assertions F2 critiques PASS rapportés. Morris accepte le périmètre observé le 21/11 après correction du ratio Acquis/À clarifier. Cela ne prouve ni l'effet indépendant d'Auto Layout, ni la fidélité exhaustive, ni Nora LIVE. Les références et le protocole détaillé de cette expérimentation restent consultables dans la [version v1.1 immuable](https://github.com/mcleland147/sfia-workspace/blob/cc9cc9205338a26d98ce76115986834043a0cb08/projects/sfia-studio-next/ux-ui/methodologie-contrat-figma-cursor.md) ; [PV utilisateur](../validation-qualite/ensemble-07-recette-utilisateur-20261121.md).

### ML5 / lot 2 (30/11–01/12/2026) — enseignements de 12.17

Les premières transpositions étaient structurellement proches mais graphiquement insuffisantes. Les corrections répétées sur un écran ont été ralenties par des fondations non stabilisées, une police de substitution, des données Figma/runtime différentes, des preuves de candidats mélangés, puis des captures dupliquées et des contrats trop denses. Un harness avec fixture comparable et les composants réels a rendu la comparaison exploitable ; il ne remplace pas l'adaptation aux données réelles. Inter 4.1 locale, rail desktop commun 246 CSS px et corrections du shell sont publiés au candidat `63ee33fc` ([handoff A](https://github.com/mcleland147/sfia-workspace/blob/b2ec041bffe544690ad5892cde51b446e0537c95/sfia-review-handoff/latest-chatgpt-review.md)). La duplication des captures a été corrigée ; un contrôle existe désormais. Le cycle B a ciblé les composants internes de 12.17 et publié `cc9cc920` ([handoff B](https://github.com/mcleland147/sfia-workspace/blob/b1533ecf77d887c320e0eaa31d5873d55570b8cd/sfia-review-handoff/latest-chatgpt-review.md)). Morris accepte visuellement ce rendu DEV le 01/12 sur la capture Chantiers360 transmise. Les mesures de panneaux et de cartes sont favorables, mais F2 global non prouvé, archive B non relue, huit autres états non requalifiés et réserves de non-régression maintenues. Le handoff B n'inclut pas le diff utile (revue Git directe possible) ; ne pas reproduire cette omission.

**Règle de capitalisation validée en contenu par Morris :** réutiliser les fondations stables, extraire une fois les composants partagés, comparer tôt, corriger les causes communes, utiliser les deux oracles quand nécessaires et livrer une famille cohérente d'écrans. Le coût de preuve doit rester proportionné au risque et à la portée du verdict. La méthode est une base de travail améliorée à éprouver sur les prochaines surfaces, non un standard universel dont l'efficacité serait déjà démontrée.
