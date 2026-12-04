# SFIA Studio Next — Arbitrage Morris : conduite cognitive native et délégation adaptative

Date : 04/12/2026, Europe/Paris. Autorité : Morris. **VALIDATED IN CONTENT BY MORRIS — GO D2 GIT BORNÉ / NO BUILD GO.**

| Référence | Valeur |
|---|---|
| Produit main | `d0544f44d8d9676dbe04682948f6daf90ec3a6a7` |
| Branche candidate et base avant publication | `fix/next-cognitive-investigation-efficiency@a7f3bae3d36623182d0fcdfc054eb1501488f8d6` |
| Code de référence (inchangé) | `7391b90ae93b25e12daae7383029458054b1a7f4` |
| Étude et faisabilité | [Conception v0.5 immuable](https://github.com/mcleland147/sfia-workspace/blob/a7f3bae3d36623182d0fcdfc054eb1501488f8d6/projects/sfia-studio-next/architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md), §§9, 14–16 ; STATIC FEASIBILITY — FAVORABLE WITH CONDITIONS |
| Diagnostic | [Handoff FULL 7e4cdd3c](https://github.com/mcleland147/sfia-workspace/blob/7e4cdd3c742b1ec4f0e18a347f95dc22408498a6/sfia-review-handoff/latest-chatgpt-review.md) |
| Statut | R5 IN PROGRESS / ML5 OPEN / N03 ON HOLD / R6 NOT STARTED / NO RELEASE / NOT ADOPTED |

**Mise à jour de portée — 04/12/2026 :** voir §5 (arbitrage ultérieur de pilotage), qui prévaut sur les exigences de réception cognitive mono-agent préalable figurant aux §§1 et 4. Les autres orientations et protections demeurent applicables.

## 1. Décision et portée

Le 04/12, Morris valide explicitement les sept orientations de la conception v0.3 (« je valide on peut continuer »), puis valide les dispositions complémentaires et autorise la contribution D2 des cinq documents identifiés ci-dessous. Cette décision porte sur le contrat de transformation et les frontières d'autorité, pas sur une implémentation testée ni une adoption.

| ID | Orientation validée |
|---|---|
| 01 | Conduite cognitive native principale de Nora avec Agents SDK ; une seule autorité cognitive, retrait conditionnel des boucles intellectuelles propriétaires redondantes. |
| 02 | Qualification sémantique proportionnée ; SEM conservé, compatibilité initiale des sorties et consommateurs. |
| 03 | Allocation cognitive découplée de la segmentation : Nora apprécie/propose ses moyens ; Studio admet et protège les ressources. |
| 04 | Multi-agent adaptatif via Agents as Tools, facultatif, Nora consolide et reste interlocutrice. |
| 05 | Conservation des services, autorités et coordination des effets propriétaires D1–D9. |
| 06 | Continuité minimale et PostgreSQL unique ; choix des primitives natives supplémentaires selon besoin et preuve. |
| 07 | Restitution durable indépendante du transport ; résultat terminé récupérable sans nouvelle génération. |

Dispositions complémentaires validées :
- Protection des ressources aux frontières techniques réelles, sans suppression prématurée des garanties. Conserver les références historiques 1M tokens réévaluation / 2M plafond administratif ; la protection 120 segments demeure applicable à l'existant jusqu'à remplacement équivalent qualifié. Pas de conversion arbitraire en appels, changement du modèle initial, hausse de budget ou calibration implicite. Enveloppe cumulative parent/enfants, réserve de restitution, admission et limites explicites ; arbitrer la calibration nécessaire avant activation.
- Maintien de la compatibilité D3–D7 et de la persistance PostgreSQL pour le premier socle : identités, révisions, filiation, provenance, contrôles READY, fingerprint, restrictions, mandat et idempotence. Suffisance Nora distincte de readiness propriétaire ; aucune migration ou changement d'autorité induit.
- Délégation adaptative initialement en lecture seule ; pas d'effet enfant, de délégation récursive par défaut, de catalogue systématique ou d'orchestrateur concurrent. Premier périmètre d'étude interne/Git ; WEB direct et garanties d'egress conservés, ancien worker WEB imbriqué non réintroduit.
- Macro-lot unique au sein de ML5 : « conduite cognitive autonome et délégation adaptative », avec qualification intermédiaire du socle mono-agent avant activation du multi-agent, puis preuve comparative et qualification intégrée. Pas de quatrième correctif empirique A/B/C, pas de réouverture globale de FinOps. Le futur mandat précisera les frontières de livraison justifiées par les preuves et risques.
- Alignement normatif des cinq documents sur la branche candidate, sans code, main, PR, merge ni promotion.

## 2. Supersession et capitalisation

Pour la **cible à construire**, cette décision remplace le choix de conduite B multisegment du [contrat historique du conducteur](https://github.com/mcleland147/sfia-workspace/blob/a7f3bae3d36623182d0fcdfc054eb1501488f8d6/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md), les dispositions de continuation/progression applicative systématiques et l'organisation des corrections A/B/C pour les travaux futurs prévues dans la [décision du 03/12](2026-12-03-efficience-investigations-cognitives.md) et le [contrat v1.0 immuable](https://github.com/mcleland147/sfia-workspace/blob/a7f3bae3d36623182d0fcdfc054eb1501488f8d6/projects/sfia-studio-next/architecture-technique/nora/contrat-efficience-investigations-cognitives.md). Elle ne révoque pas les exigences produit CT-01–11, les protections applicables à l'existant, les choix de persistance et production intégrale, ni les réceptions, preuves et réserves historiques. Les descriptions as-built historiques sont conservées ; tout écart cible/code reste KNOWN GAP jusqu'à livraison et preuve. L'exclusion de l'orchestration multi-agent généralisée reste valide ; la délégation cognitive adaptative bornée est désormais retenue. SEM-01–08, R4/DATA-01, ENV-01, SEF, conventions de nommage et droits propriétaires restent inchangés.

A/B reçus avec réserves de construction, acquis C préservés ; CT-10/11 finalisation FinOps différée. N01/N02 réceptions historiques maintenues ; N02-A-01/02/03 et MP-14/15/16 ouverts, Q06 résultat utilisateur échoué, efficience LIVE non validée. N03 ON HOLD. Aucun nouveau LIVE ni reprise Equipéo. Le diagnostic serveur terminal n'établit pas une réussite utilisateur ; la qualité de la réponse persistée n'a pas été revue. Faisabilité statique favorable avec conditions ; exécutabilité, qualité et performance cible non démontrées.

## 3. Contrats et mandat D2

Sources normatives alignées : [conducteur et production](../../architecture-technique/conducteur-cognitif-et-production-nora.md) et [efficience v2.0](../../architecture-technique/nora/contrat-efficience-investigations-cognitives.md). [Conception](../../architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md) capitalise cartographies et réserves, sans se substituer aux contrats ; [Roadmap](../roadmap.md) trace l'état courant. En cas de divergence historique, la présente décision et les dispositions actives alignées prévalent pour la transformation cible, sans rendre le code existant conforme par déclaration.

GO explicite Morris du 04/12 : « GO D2 Git borné aux cinq documents identifiés dans ta proposition, sur la branche candidate fix/next-cognitive-investigation-efficiency, sans modification de code, main, PR, merge ou promotion. Aucun GO de construction implicite. » Allowlist sous `projects/sfia-studio-next/` :
- `architecture-technique/conducteur-cognitif-et-production-nora.md`
- `architecture-technique/nora/contrat-efficience-investigations-cognitives.md`
- `governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md`
- `governance/roadmap.md`
- `architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md`

Création de la présente décision et mise à jour des quatre fichiers existants, commit distant documentaire sur base vérifiée ; aucun autre chemin ni opération. Relecture distante, diff, SHA, références croisées et absence d'écart code à vérifier. Aucune mutation runtime/DB/CI, pas de migration, activation de modèle/service, changement de seuil, autorisation LIVE, PR/merge/promotion, release ou ADOPTED. Mandat clos après vérification ; toute autre modification normative exige gate approprié.

## 4. Gate suivant

Préparer sous GO distinct le contrat de construction SFIA v2.6 depuis les sources Git applicables, sur même lignée. Exigences : audit ciblé des consommateurs, SDK réellement installé et frontière d'émission, calibration compatible et protection équivalente, D3–D7, reprise, tests et exit. STOP si pivot de persistance, autorité, sécurité, politique de ressources ou contrat structurant non couvert ; pas de suppression prématurée. Référence mono-agent qualifiée avant activation délégation ; démonstration comparative, preuves déterministes/SDK transport substitué/DB/BROWSER/LIVE distinctes ; LIVE sous autorisation dédiée. Aucun mandat Cursor, GO de construction ou publication technique par cette décision.

**ORIENTATIONS ET CONTRAT DE TRANSFORMATION VALIDÉS EN CONTENU — ALIGNEMENT DOCUMENTAIRE CANDIDAT / EXECUTABILITY AND BEHAVIOR PROOF PENDING / NO BUILD GO.**

## 5. Arbitrage ultérieur Morris — qualification proportionnée et trajectoire de construction (04/12/2026)

**VALIDATED IN CONTENT BY MORRIS — GO DOCUMENTAIRE DIRECT BORNÉ / NO LIVE OR BUILD GO.** Morris a demandé de ne pas industrialiser une campagne intermédiaire alors que la refonte cognitive est à son premier socle, puis a validé la proposition de pilotage réajustée et demandé sa mise à jour directement sur Git. Cet arbitrage applique SEF-02, SEF-05, SEF-07, §4 et §6 ; il ne modifie pas le SEF ni SFIA v2.6. Il remplace exclusivement les dispositions antérieures exigeant une référence mono-agent cognitivement qualifiée ou une campagne complète avant la délégation. Les preuves historiques et réceptions techniques ne sont pas réécrites.

### 5.1 Trois niveaux de validation

- **Construction locale :** tests déterministes, intégration et non-régression adaptés au blast radius, à chaque livraison significative ; sécurité, droits, admission et effets propriétaires restent des invariants.
- **Vérification cognitive LIVE ponctuelle :** deux ou trois demandes naturelles en DEV isolé pour apprécier la viabilité d'une capacité nouvelle. Pour le socle actuel : conversation simple, analyse documentaire interne, investigation ciblée Git ou WEB (sélection selon les droits et sources disponibles). Observer cohérence, qualité utile, outils/sources réellement mobilisés, terminaison et restitution, durée et consommation observées. Tracer résultats réels, limites et réserves ; pas de benchmark, de corpus reconstruit, de réception cognitive exhaustive ni de nouvelle infrastructure de campagne. Ne pas répéter systématiquement ces essais à chaque modification : les réserver aux évolutions qui nécessitent une observation réelle.
- **Qualification cognitive intégrée :** en fin de construction du macro-lot sur une cible suffisamment complète ; couverture représentative des capacités, qualité, autonomie, allocation, délégation, continuité, domaines applicatifs, sécurité, efficience et résultat Pilote, avec comparaison pertinente à conditions connues et exit des mécanismes remplacés. Oracles et exigences existants conservés, comparaison mono/multi seulement à conditions comparables ; preuves manquantes explicitement NOT RUN/BLOCKED. Ne pas confondre cette qualification avec R6 globale ni avec ADOPTED.

### 5.2 Trajectoire de construction réajustée

1. Socle de conduite native mono-agent : réception technique avec réserves sur 9f3dceaa, acquise à ce périmètre.
2. Vérifications LIVE ponctuelles, sous autorisation dédiée ; revue de viabilité et traitement des seuls écarts qui empêchent la suite ou compromettent un invariant. Réserves non bloquantes tracées avec impact et exit, sans cycle autonome systématique.
3. Poursuivre la construction de la cible : délégation adaptative Agents as Tools read-only, convergence des responsabilités Nora (cognition et consolidation) / Studio (admission, services, persistance, autorité des effets), mobilisation des domaines D1–D9, allocation cognitive adaptative découplée de la segmentation, continuité et simplification des mécanismes redondants après preuve d'équivalence. Ces axes sont regroupables selon dépendances, risques et contrats ; ni ordre rigide de sous-lots ni nouveau conducteur parallèle. Pilote seul décide via HumanDecision.
4. Qualification cognitive intégrée de la cible et réception du macro-lot sous gate Morris ; reprise N03 ensuite selon Roadmap et décision distincte.

### 5.3 Ressources, préparation et gates

La préparation 81306257 / c897456b reste une preuve historique PREPARED — NOT RUN ; le STOP budget de la campagne proposée n'est pas levé pour ce dispositif, qui n'est plus le prochain objectif. Ni création de cette campagne ni adoption des 5 USD, 1M proposés pour l'essai ou 32 tours provisoires ; aucun budget nouveau fixé par cet arbitrage. Le budget, les droits et l'environnement effectivement nécessaires aux quelques essais doivent être autorisés avant émission, avec contrôles existants et vérification proportionnée du candidat réellement servi. Pas de nouveau modèle de campagne, de reconstitution MaintiPlan, de finalisation FinOps CT-10/11 ni de nouvelle politique de ressources pour ces vérifications. Conserver 1M/2M produit, protections historiques jusqu'à équivalence démontrée, réserve de restitution, sécurité, droits, idempotence, isolation DEV et absence d'effet externe non autorisé. Un défaut de sécurité, d'autorité, d'admission, de persistance ou de maîtrise des ressources qui rend l'essai ou la suite dangereux reste bloquant ; aucun contournement du STOP sur l'effet concerné. Si LIVE ne peut être exécuté, déclarer NOT RUN/BLOCKED et soumettre l'impact sur la poursuite à Morris, sans fabriquer une preuve. Les réserves de la revue du delta (réservation de sortie, comptage WEB, modèles admis, protection de l'émission) restent ouvertes et sont à instruire proportionnellement au risque, non en chantier préalable systématique.

### 5.4 Mandat de synchronisation

Demande Morris : « mets à jour la documentation sur Git directement pour reprendre un peu là cette nouvelle logique de pilotage et la trajectoire de construction réajustée ». Périmètre retenu par ChatGPT : aligner uniquement les sources existantes directement concernées, sans nouveau référentiel, sur `fix/next-cognitive-investigation-efficiency@d5558d648849831f2ff986f9076a9beca392d6ee` (main d0544f44 inchangée). Allowlist sous `projects/sfia-studio-next/` :
- `governance/decisions/2026-12-04-conduite-cognitive-native-et-delegation.md`
- `governance/roadmap.md`
- `architecture-technique/conducteur-cognitif-et-production-nora.md`
- `architecture-technique/nora/contrat-efficience-investigations-cognitives.md`
- `architecture-technique/nora/convergence-openai-studio/conception-conduite-cognitive-et-delegation.md`
- `construction/chantiers-actifs/convergence-openai-studio/suivi-conduite-cognitive-et-delegation.md`
- `construction/chantiers-actifs/allocation-cognitive-adaptative-et-finops.md`
- `construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md`
- `validation-qualite/qualification-integree/dossier-qualification-integree.md`
- `validation-qualite/couverture/ml5-registre-couverture-et-revue-developpement.md`
- `construction/delivery-history.md`

D2 ponctuel sur la décision, les clauses de gate du conducteur, du contrat d'efficience et de la Roadmap ; synchronisation documentaire des autres sources. Aucun changement de code, tests, paramètres, SEF, méthode, branches de revue, environnement, DB, CI ou droits. Un commit documentaire, diff et relecture distante ; aucun GO technique, dépense, PR, merge, release ou adoption. R5 IN PROGRESS / ML5 OPEN / N01–N02 ACCEPTED WITH RESERVES / N03 ON HOLD / R6 NOT STARTED / NO RELEASE / NOT ADOPTED.
