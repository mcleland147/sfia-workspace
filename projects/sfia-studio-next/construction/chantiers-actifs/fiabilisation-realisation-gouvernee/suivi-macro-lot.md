# SFIA Studio Next — Suivi de la fiabilisation de la réalisation gouvernée (N05–N06)

**État courant — 14/12/2026 :** N05–N06 intégrés avec réserves ; N07 reçu globalement avec réserves par Morris et intégré sur main (§62) ; CI post-merge PASS. N08 NOT RUN. Les checkpoints précédents sont historiques.

**Version :** v0.2 — 11/12/2026, Europe/Paris, construction DEV
**Rattachement :** R5 / ML5 ; qualification intégrée N05 (préparation) et N06 (réalisation).  
**Statut courant :** N05/N06 ACCEPTED WITH RESERVES intégrés ; N07 ACCEPTED WITH RESERVES — MORRIS FINAL ACCEPTANCE ; INTEGRATION COMPLETE ; RECETTE b32517a5 ; ML5 OPEN / R5 IN PROGRESS ; N08 NOT RUN.
**Mode :** suivi évolutif non normatif, capitalisation des décisions déjà prises et des preuves ; ni nouvelle doctrine, ni Roadmap concurrente, ni spécification d'architecture adoptée.  
**Autorité :** Morris arbitre et réceptionne ; ChatGPT prépare et revoit ; Cursor réalise la technique sous SFIA v2.6. Dans Studio, le Pilote autorise les effets par HumanDecision.  
**Mandat documentaire :** GO Morris du 11/12 pour créer et publier ce seul document sur Git, emplacement délégué à ChatGPT. Contribution directe documentaire bornée (SEF §10), sur la branche dédiée `fix/next-governed-realization` créée depuis `main@c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Aucun droit de modifier main, de créer une PR, de merger ou de promouvoir n'en découle.

## 1. État courant et finalité

**Actualisation 12/12/2026 :** le §25 consolide la qualification LIVE sur V2, les préconditions d'autorité vérifiées, les arbitrages A23–A26 et les trois axes de finalisation. Le §24 et les checkpoints précédents conservent leur valeur historique ; la campagne courante est au §25.5.

**N05 ACCEPTED WITH RESERVES — FINALIZATION REQUIRED.** La préparation cognitive et la révision du contrat ont fonctionné ; le mandat Git présente un défaut structurel à lever. La réception historique avec réserves n'est pas annulée.

**N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED.** La première réalisation a produit et publié un composant réel. Morris décide de maintenir N06 ouvert tant que la supervision, les interruptions, les états dégradés, la reprise et la qualité des informations présentées ne sont pas suffisamment éprouvés.

**N07 DEFERRED UNTIL N05–N06 RECEPTION ; N08 NOT RUN.** R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Résultat utilisateur : préparer un contrat cohérent, autoriser exactement la version inspectée, suivre et comprendre le travail réellement effectué par Cursor, maîtriser les interruptions et incidents, retrouver les retours techniques corrélés et poursuivre le dialogue avec Nora sans confondre réalisation terminée et conformité métier.

Les statuts Git de la [Roadmap](../../../governance/roadmap.md) et du [dossier de qualification](../../../validation-qualite/qualification-integree/dossier-qualification-integree.md) sur main datent de la sortie N05 du 09/12 et précèdent le run réel. Leur désynchronisation est identifiée ; les décisions historiques ne sont pas réécrites. Leur mise en cohérence normative sera réalisée sous mandat approprié au sein du lot, pas par ce commit mono-fichier.

## 2. Chronologie et preuves de référence

| Date | Fait / décision | Référence et limite |
|---|---|---|
| 09/12 | Réception E4 et sortie N05 avec réserves ; intégration et CI post-merge vertes | [Décision Morris](../../../governance/decisions/2026-12-09-reception-delegation-parallele-sortie-n05.md), [PR 701](https://github.com/mcleland147/sfia-workspace/pull/701), [PR 702](https://github.com/mcleland147/sfia-workspace/pull/702). Ne prouve pas une exécution REAL. |
| 09/12 | Qualification d'entrée N06 : racine workspace temporaire absente, mandat ambigu, STOP historique | [Handoff 2c0dfec4](https://github.com/mcleland147/sfia-workspace/blob/2c0dfec4465c36a4f41502f22ccb2a30801c5fca/sfia-review-handoff/latest-chatgpt-review.md) |
| 09/12 | Rétablissement opérationnel RECETTE, racine durable et credential disponible sans appel | [Handoff 0dec2c6a](https://github.com/mcleland147/sfia-workspace/blob/0dec2c6a76a42477ed04ccd115ea00bfca113159/sfia-review-handoff/latest-chatgpt-review.md). Réserve de complétude du diff local ; compléments partiels dans l'investigation du 11/12, copie immédiatement antérieure non retrouvée. |
| 09/12 | Révisions V2 puis V3 du même contrat Procura via Nora ; règles métier conservées, sources internes facultatives, incohérence Git persistante | Revue des captures et corroboration DB du 11/12. Pas de modification SQL ni nouveau contrat artificiel. |
| 09/12 | Morris accepte explicitement R32 pour ce premier essai et donne GO REAL N06 ; décision effective dans Studio | GO consommé pour la V3 et la tentative ci-dessous, non réutilisable. |
| 09/12 | Réalisation terminée ; publications métier vérifiées indépendamment sur Git ; trois restitutions collectées | Voir §3. La conformité n'est pas réceptionnée. |
| 11/12 | Morris demande de maintenir N06 ouvert et de finaliser N05 puis N06 avant N07 | Arbitrage de trajectoire en conversation ; remédiation intégrée et preuves complémentaires. |
| 11/12 | Investigation Critical cycle 9, lecture seule ; revue ChatGPT favorable avec compléments | [Handoff 57ea92df](https://github.com/mcleland147/sfia-workspace/blob/57ea92df267d7309f9ac73ef779ee426c8673826/sfia-review-handoff/latest-chatgpt-review.md), blob `3eb15400f433642a7784d5dcecda530614f233ec`. Publication mono-fichier vérifiée. Aucun correctif ni nouveau dispatch. |
| 11/12 | A6–A13 approuvés ; cockpit épuré, grammaire d'activité fonctionnelle déterministe, restitutions cliquables ; GO de construction en conversation, publication documentaire explicitement demandée | Détails §4–§8. L'architecture détaillée, le mapping exact des événements et les preuves restent à établir. |

### Environnements et Git

- Baseline engineering distante au 11/12 : `main@c2fd6f0551ae396d07a6e1d108a7b906b1702a43`.
- RECETTE rapportée : port 3200, `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, arbre web `de725dd3f18502516b8e679cdf040cf336e13b1b`, build `bSNjwhFFCJnGOdOop14uv`, schéma 032, Nora LIVE/GitHub REAL/Cursor LIVE. PID 90663 lors de l'investigation, non présumé courant. DEV 3100 rapporté arrêté, DB DEV distincte ; état local NON OBSERVÉ directement par ChatGPT.
- Ancienne branche utilisée pour l'investigation : `fix/next-public-web-search@d2a8325ff650fdfbf65626a8ef8beeeb6f867770`, 184 commits derrière main selon comparaison distante. Code analysé par Cursor depuis le worktree RECETTE. Ne pas repartir de cette ancienne branche.
- A12 : branche dédiée issue du main vérifié, `fix/next-governed-realization` ; développement isolé en DEV, RECETTE préservée. Aucun push de code, PR, merge ou promotion sans GO adapté.

## 3. Premier run Procura : preuve de référence à conserver

| Objet | Référence |
|---|---|
| Projet | Procura — composant autonome d'éligibilité des approbateurs |
| Contrat V1 | `tctr_d95e2453-ff21-47a6-82b1-5b9a4ffc7ddf`, historique, non exécuté |
| Contrat V3 | `tctr_1a22778c-a73b-43b8-9376-cab07dca1867` |
| Empreinte V3 | `29ae888a8bc8c56f1efc8f812544f43345e97aa4d1f59b180a1435fc5721c93a` |
| HumanDecision | `dec_0a950890-60f9-46cc-ad9f-730fe5dca2aa` |
| Tentative | `efx_4b0c0345-6836-48a7-97f0-b7842a306b76` |
| Run SDK | `run-3c7bc88e-1e82-4f22-9bf8-3921da5f29ad` |
| Empreinte transmission | `d7af5511d48258ab41801f27a91176d8c2c0419a377e0dca1fb6e053e89ce6e4` (texte persisté, recalcul égal ; non relu chez le fournisseur) |
| Dépôt métier | `mcleland147/chantiers360` |
| Base | `8c398c494dd918272aab5b2653777c6c21d2e76e` |
| Branche | `procura/approval-eligibility-v1` |
| Travail | [d6c0287f](https://github.com/mcleland147/chantiers360/commit/d6c0287fbd433fe82faf53ea1a794a8831eaedb2) |
| Restitution | [44852940](https://github.com/mcleland147/chantiers360/commit/448529402dfb239ca0863bd4c68767343924d9b2) |
| Handoff métier | [REVIEW-HANDOFF.md](https://github.com/mcleland147/chantiers360/blob/448529402dfb239ca0863bd4c68767343924d9b2/procura/approval-eligibility/REVIEW-HANDOFF.md) |
| Manifeste | [collection-manifest.json](https://github.com/mcleland147/chantiers360/blob/448529402dfb239ca0863bd4c68767343924d9b2/procura/approval-eligibility/collection-manifest.json) |

V3 : version/empreinte/autorisation et tentative corroborées par lecture DB Cursor ; deux chapitres Git contradictoires dans les 23 537 octets persistés. Horodatages UTC du 09/12 : décision 18:07:33.862, accusé 18:07:39.247, rapport 18:10:15.315, handoff 18:10:19.395, productions 18:10:35.612. Fin terminale `finished` persistée, instant de fin fournisseur non établi ; intervalle entre envoi et réception du rapport ≠ durée exacte du run.

ChatGPT a vérifié la publication distante, les deux commits, 13 fichiers ajoutés exclusivement sous `procura/approval-eligibility/`, base main inchangée à la vérification. Cursor déclare 15 tests réussis, non rejoués indépendamment. Conformité du module, incohérences d'entrées métier et seuils financiers non arbitrés relèvent de N07, pas d'une correction implicite du module. Trois restitutions collectées ≠ trois restitutions conformes ou accessibles à tout instant. Le dossier historique reste intact : pas de réécriture rétroactive de mandat, preuve ou état.

## 4. Registre des arbitrages Morris

| ID | Décision validée en conversation | Limite / condition |
|---|---|---|
| A1 | Racine durable du workspace Cursor en RECETTE | Provisionnement au démarrage ; isolation des lanes. |
| A2 | Conserver Chantiers360 pour Procura, sans isolation supplémentaire spécifique | Dépôt et périmètre explicitement autorisés ; pas d'extension arbitraire. |
| A3 | Cursor peut créer une branche dédiée, committer, pousser et publier ses productions, rapport et manifeste dans le périmètre convenu | Sous mandat et HumanDecision distincts ; pas de main, PR, merge, déploiement, force-push ni suppression ; pas de données sensibles publiées. Nom de branche délégué. |
| A4 | Réviser le contrat via Nora, retirer le STOP historique inapproprié | Pas de correction directe DB. Les conditions STOP légitimes et règles métier restent. |
| A5 | Accepter le risque résiduel du cwd sans sandbox | Protections natives et restrictions existantes maintenues ; cwd ≠ sandbox. |
| A6 | Restaurer le mandat Git structuré complet, produit explicitement par Nora | Aucun second autorisateur, aucune permission inférée depuis la prose ; cohérence des projections et empreintes. |
| A7 | Fiabiliser la collecte SDK et l'actualisation automatique de l'expérience | Exploiter les événements réellement exposés ; pas de progression fictive ; pas de transport imposé avant vérification. |
| A8 | Accepter les variations Markdown légitimes du handoff | Identité, contradictions, corrélation et droits restent stricts ; handoff principalement destiné à Nora. |
| A9 | Reprise ciblée et idempotente au démarrage | Préserver dossiers et horodatages ; ne pas relancer silencieusement une analyse historique ; reprendre seulement ce qui manque réellement. |
| A10 | Interruptions, erreurs, reprises et réponses Nora comme critères obligatoires de réception N06 | Qualifier les limites réelles du SDK, demande vs confirmation, résultats partiels, absence de doublon ; pas de rollback promis. |
| A11 | Accepter temporairement le modèle appliqué comme non établi si fournisseur ne l'expose pas | Afficher demandé vs appliqué, ne pas inventer ; réserve tracée. |
| A12 | Repartir du main courant pour une branche dédiée au correctif engineering | Développement DEV, RECETTE protégée ; pas de reprise de l'ancienne branche publique web. |
| A13 | Cockpit opérationnel épuré pour le Pilote | Conserver design system et écran existant ; hiérarchiser, simplifier, enrichir les activités réelles et masquer par défaut les détails techniques. Voir §6. |

A1–A5 sont les arbitrages d'entrée et de préparation ; A6–A13 ceux de remédiation. R24 : supersession maintenue selon décision antérieure ; pas de retour à la fraîcheur documentaire globale, READY/C5 ou double contrôle Git/local ; droits D4, HumanDecision et intégrité restent opposables. La réserve R32 acceptée pour un essai ne vaut pas acceptation définitive du défaut. Les arbitrages ne sont ni preuve d'implémentation, ni autorisation de nouveaux effets métier.

## 5. Écarts et périmètre de remédiation

Les causes sont rapportées par l'investigation du 11/12, plusieurs corroborées par ChatGPT depuis le code Git. Les nouvelles solutions précises sont candidates jusqu'à preuve et arbitrage si changement structurant.

| Écart / priorité | Cause et constat | Orientation / preuve de sortie |
|---|---|---|
| N05-R32 — P0 | V2/V3 : `publicationOps` absent (non tableau vide) ; schéma de l'outil Nora et `gitScopeFromNora` ne le transportent pas. Ancien enrichissement supprimé le 07/12. UI et transmission indiquent « aucune » alors que prose autorise branche/commit/push. | Mandat canonique complet, explicitement produit, persistant, inspectable et transmis ; distinguer absent et interdit, aucune autorisation dérivée de la prose ; contrat historique préservé. Tests de création/révision/lecture/aucun Git/mutation locale ou publication. |
| N06-SUP — P0 | Deux observations seulement ; `Agent.getRun` + `wait()` échoue sur run local détaché. `onDelta` ignore le contenu. Poll client conditionnel déjà présent. Fraîcheur figée ; fin non horodatée en observation ; branche/base et publication mal projetées. | Collecte native utile et réconciliation non bloquante ; état actualisé, événements ordonnés et corrélés, distinction activité réelle vs absence de nouveaux événements ; rendu navigateur sans clic ; fin observée et durée qualifiée sans inventer heure fournisseur. |
| N06-BOOT — P0 | Boot du 11/12 : pipeline PARTIAL réentré, timestamps écrasés sans nouvelle tentative ou décision. Appel fournisseur non attesté. | Reprise ciblée selon faits et droits, préserver historique, pas de réanalyse ou recollecte injustifiée ; test redémarrage/reprise/idempotence. |
| Cycle de vie N06 — P0 | STOP, erreurs, pertes d'accusé, double envoi et états incertains insuffisamment éprouvés en REAL. | Tests déterministes, navigateur, preuve LIVE bornée du STOP ; effet partiel conservé, état inconnu honnête, pas de redispatch ; distinguer demande/confirmation/fin naturelle concurrente. |
| N06-HANDOFF-ID — P1 | Handoff présent, identifiants en liste Markdown gras ; parseur accepte lignes simples/tableau. `HANDOFF_IDENTITY_ABSENT` ; sdkRunId déclaré non fourni alors que Studio le connaît. | Tolérance syntaxique bornée + contrôles stricts ; identité et absence explicitement déclarée distinctes, corrélation fiable aux pièces/attempt ; pas d'exigence impossible sur une identité non transmise. Original conservé ; pas de faux COMPLETE. |
| N06-NORA — P1, critère obligatoire | Aucun tour Nora pendant ce run ; bilan existant déterministe explicitement distinct. Contexte factuel à enrichir et usage conversationnel à éprouver. | Studio donne les faits, Nora les exploite lorsque le Pilote la sollicite ; réponses contextualisées, pas de supervision LLM par tick, pas de conformité prématurée. |
| N06-MODEL — réserve A11 | Modèle demandé composer-2.5, modèle servi non établi. | Distinction visible et provenance ; pas d'assertion non attestée. |
| N05-R35 / historiques | Cwd sans confinement OS prouvé ; réserves R01–R35 et N01–N04 restent traçables. | A5 maintenu ; pas de nouvelle sandbox ni clôture mécanique. Qualifier impact et exit de chaque réserve applicable avant réception. |

Un seul macro-lot de finalisation N05–N06 : A contrat/autorité ; B supervision ; C états et reprise ; D réception/corrélation technique ; E accompagnement et UX. Le découpage est une organisation interne, pas cinq cycles indépendants. Responsabilités D6 autorité, D7 contrat/tentative/retours bruts, D9 faits Git, D8 qualification, D3 Nora. Conserver source de vérité unique, pas de moteur concurrent. API/DB : réutiliser les contrats et persistance existants si suffisants ; aucune migration ou nouveau bus décidé. STOP avant choix structurant non couvert.

OUT : qualification de conformité N07, continuité N08, remédiation du code Procura, refonte cognitive globale, nouvelle sandbox, FinOps/observabilité transverses au-delà du suivi nécessaire, promotion STABLE. R07/R10 et conformité métier restent traçables à la frontière N06/N07.

## 6. Contrat UX validé en orientation — cockpit de réalisation

Morris approuve l'esquisse de ChatGPT et les précisions suivantes le 11/12. Il s'agit d'une référence d'expérience, pas d'une nouvelle page ni d'une maquette Figma pixel-perfect. Conserver les composants, tokens, navigation, design system sombre et structure générale existants ; adapter la surface de suivi (en cours, terminale, interrompue, échouée, incertaine). Les détails d'implémentation et le rendu navigateur seront revus dans ce même macro-lot.

### 6.1 Hiérarchie de lecture

| Zone | Contenu nominal | Détails / comportement |
|---|---|---|
| En-tête | État réel (« Réalisation en cours », « terminée », « arrêt demandé », etc.), titre/contextualisation lisibles | Pas de succès présumé, durée seulement si base fiable ; fraîcheur / indisponibilité explicite. |
| Réalisation (gauche) | Nom métier de l'intervention, courte description, exécuteur, version du contrat et état d'autorisation | Présenter le périmètre Git si pertinent : dépôt, branche/base mandatées distinctes des références réellement observées ; opérations prévues, pas d'IDs bruts systématiques. |
| Limites du mandat | Accès dépliable, libellé naturel | Conditions STOP et exclusions intactes et consultables ; ne pas afficher tout le texte en jaune. Mettre en évidence uniquement une restriction/alerte effectivement pertinente. |
| Activité (droite) | Chronologie lisible, icônes fonctionnelles homogènes, libellés, horodatage et détail contextuel utile | Actualisation automatique, éviter défilement imposé lors d'une lecture ; états d'appel d'outil distincts du résultat, événements natifs utiles et non techniques ; pas de détails secrets ni pseudo-progression. |
| Restitutions | Trois lignes : « Rapport Cursor » / « Compte rendu original » ; « Review Handoff » / « Dossier technique pour Nora » ; « Productions Git » / « Fichiers et livrables publiés » | Icône, statut réel et chevron. Ligne entière cliquable si consultable sous droits courants, focus clavier et sémantique accessible. Aucun lien/bouton redondant sous le statut. Inaccessible : pas de fausse interaction ; motif accessible. SHA, chemin, détails et provenance secondaires. |
| À retenir | Synthèse opérationnelle brève, contextualisée selon l'état : ce qui est connu, effets observés, limite/action éventuelle | Pas simple répétition 3/3 ; synthèse déterministe à partir des faits, pas de verdict métier anticipé. |
| Traçabilité technique | Repliée par défaut | Tentative, décision, contrat/version/empreinte, agent/run, instruction/transmission, horodatages, Git refs, diagnostics utiles sous droits ; pas de secrets. Permet l'investigation sans polluer le cockpit. |
| Actions | Voir contrat, retour au travail, interruption si applicable, bilan/résultats, actualiser en secours | Réutiliser les actions existantes et leurs conditions ; pas de nouveau moteur d'autorisation ni automatisme de relance. |

Les trois restitutions restent distinctes. Le Review Handoff est destiné principalement à Nora, non à une lecture systématique du Pilote. Le Pilote conserve la possibilité de consulter les pièces accessibles ; la synthèse cognitive de conformité relève de N07.

### 6.2 Esquisse de référence (structure indicative)

```text
Réalisation [état réel] — [contexte projet]

┌─ Réalisation ───────────────────┐  ┌─ Activité de la réalisation ─────┐
│ Titre et description métier     │  │ icône · événement réel · heure   │
│ Cursor · contrat · autorisation │  │ icône · événement réel · détail  │
│ Périmètre Git si pertinent      │  │ état et actualité observables     │
│ ▸ Consulter les limites         │  │ ...                               │
└─────────────────────────────────┘  └───────────────────────────────────┘
Restitutions
  [icône] Rapport Cursor     Compte rendu original       [statut]  ›
  [icône] Review Handoff     Dossier technique pour Nora  [statut]  ›
  [icône] Productions Git    Fichiers et livrables        [statut]  ›
À retenir : synthèse opérationnelle utile, pas conformité présumée.
▸ Traçabilité technique               [Actions pertinentes / bilan]
```

Positionnement exact des zones adaptable à l'écran existant, sans réinventer le layout. Les icônes renforcent la signification, pas un décor ou un code couleur seul. Captures avant/après et pendant une réalisation en DEV exigées pour la revue visuelle ; preuve REAL ultérieure distincte. Les captures conversationnelles de référence ne sont pas ajoutées au dépôt par ce mandat.

### 6.3 Grammaire d'activité — mapping candidat à formaliser

| Fait reçu (si exposé par le SDK) | Libellé fonctionnel candidat | Icône sémantique indicative |
|---|---|---|
| Lecture/recherche de sources | Consultation des sources / exploration du projet | file-search / search |
| Écriture/modification observée | Création de fichier / modification du composant | file-plus / file-code |
| Commande de test identifiée | Exécution des tests | flask-conical |
| Action Git identifiée | Opération Git | git-branch |
| Erreur/blocage observé | Difficulté rencontrée | alert-circle |
| Prise en charge / statut / fin observés | Réalisation prise en charge / en cours / terminée | activity / check-circle |
| Autre événement utile ou inconnu | Libellé neutre fidèle, ou détail technique replié | selon catégorie réelle |

Exemples illustratifs, pas reconstitution des trois minutes du run Procura. Traduction déterministe à partir de discriminants et données réels ; conserver provenance et corrélation ; grouper/dédupliquer sans masquer un changement significatif. Une commande de test n'établit pas le succès du test ; un appel Git ne prouve pas le push. Pas de déduction métier depuis un nom de commande ambigu. Pas de chaîne de pensée, sortie brute sensible ni stockage d'un flux intégral inutile. Si les événements manquent, afficher l'état connu, la dernière observation et la limite. Aucun événement inventé, aucun appel LLM par événement.

## 7. Point technique SDK et stratégie d'intégration

Vérification ChatGPT sur main : `web/package.json` déclare `@cursor/sdk ^1.4.2`, `web/package-lock.json` épingle exactement 1.4.2 (référence canonique : fichier au SHA main indiqué ci-dessus). Version effectivement installée sur la lane à relever par Cursor, pas déduite du semver.

Documentation publique officielle consultée le 11/12 :
- [Annonce SDK — 29/04/2026](https://cursor.com/changelog/sdk-release) : exemple de run local et itération `run.stream()`.
- [Notes de version Cursor](https://prod.cursor.com/docs/release-notes) : 1.4.0 (14/11) expose notamment des mises à jour de consommation par appel modèle local via onDelta ; 1.5.0 (24/11) ajoute des mises à jour shell en cours et améliore les événements de début/fin d'étapes locales. Ce qui relève de 1.5.0 ne peut pas être présumé disponible en 1.4.2.
- [Fiabilité SDK — 04/06/2026](https://cursor.com/changelog/sdk-updates-jun-2026) : corrélation requestId et améliorations de wait local.

Les possibilités documentées ne valent pas preuve en runtime installé. Avant implémentation : relever types et exports réels de la version verrouillée ; examiner onDelta/onStep, run.stream(), statut, résultat, getRun, cancel, magasin local, identité/horodatage, comportement attaché/détaché, replay/reconnexion et fin. Produire une matrice événement/capacité/version/local/détaché/provenance/limite/mapping. Vérifier si le callback natif ou le stream suffit, éviter deux consommateurs non dédupliqués. Ne pas appeler un fournisseur ni mettre à niveau le SDK sans autorisation ; si la version verrouillée ne permet pas une capacité essentielle, présenter options/risque/compatibilité et demander arbitrage. Ne pas promettre un stream exhaustif ni une latence garantie.

Point de départ existant : `web/src/domains/execution/cursor-sdk-adapter.ts` (blob `d611d6c742b8f068d33b2d52561e58835b270e95`), `cursor-attempt-service.ts`, `cursor-autonomous-restitution.ts`, `technical-contract.ts`, `technical-contract-fingerprint.ts`, `restitution-format.ts`, `web/src/domains/conversation/cursor-contract-production-tool.ts`, `nora-contract-bridge.ts`, `web/src/components/figma/ContractViewer.tsx`, `CursorRealizationSurface.tsx`, `realization-followup.ts`, `realization-presentation.ts`, `web/src/instrumentation-node.ts`. Identifier les routes, contexte Nora, tests et autres dépendances réelles avant modification. Ne pas copier l'architecture historique ni ajouter une abstraction gratuite.

## 8. Contrat de réception et campagne

Les critères ci-dessous consolident la direction validée par Morris ; les cas techniques détaillés et seuils doivent être formalisés par Cursor, puis revus sans réduire la cible.

| ID | Critère de sortie | Preuves attendues |
|---|---|---|
| CA01 | Contrat préparé/révisé sans contradiction matérielle ; sources nécessaires distinguées | Tests de production/révision, contrat inspectable, versions historiques intactes, Nora LIVE à qualifier sous GO. |
| CA02 | Mandat Git complet et fidèle : dépôt, effet, opérations, base/branche selon connaissance et liberté accordée ; absence ≠ interdiction | Schéma, persistance, UI, texte assemblé et empreinte cohérents ; aucune permission automatique. Cas lecture/sans Git/mutation/publication/ambiguïté. |
| CA03 | Version exacte autorisée et transmise | HumanDecision, IDs, empreintes et texte persisté, corrélation à la tentative ; distinguer réception fournisseur et preuve locale. |
| CA04 | Parcours nominal LIVE réel | Nouvelle autorisation exacte, run et effets Git observés, preuve distante au SHA et scope. Pas de réutilisation GO du 09/12. |
| CA05 | Suivi automatique utile, sans clic répété, activité pendant la réalisation | Types SDK et mapping vérifiés, tests de collecte et navigateur, preuve LIVE d'activité significative réellement disponible ; pas d'exhaustivité supposée. |
| CA06 | États, chronologie et données techniques fiables | Début/fin observés, exactitude des timestamps, ordre/déduplication, fraîcheur, références Git, état terminal et durée qualifiés ; écart éventuel explicitement documenté. |
| CA07 | Interruption réellement éprouvée | Essai LIVE borné dédié après parcours nominal ; demande/arrêt observé ou non confirmé/fin naturelle/effets partiels. Une limite fournisseur exige arbitrage et exit, pas de PASS inventé. |
| CA08 | Échec, incertitude et résultats partiels compréhensibles | Tests déterministes des états avant/après envoi, erreurs/absence de retour, navigateur ; complément REAL uniquement si nécessaire et autorisé. |
| CA09 | Reconnexion/reprise et idempotence | Même tentative/run, pas de second send, restrictions D6 opposables, replay/double clic, tests négatifs. |
| CA10 | Démarrage sans réécriture injustifiée des dossiers ni appel modèle historique silencieux | Test des dossiers terminaux collectés et réellement incomplets, invariants d'horodatage et compteurs d'appels. |
| CA11 | Restitutions techniques reçues et corrélées, accessibilité et limites exactes | Handoff historique expurgé/fixture légitime de format, identités contradictoires rejetées, original préservé, SHA et droits ; distinct du verdict N07. |
| CA12 | Accompagnement Nora et cockpit lisibles | Réponses contextualisées sur avancement/blocage/STOP/issue, faits vs déclarations ; preuve navigateur et interaction cognitive LIVE sous GO, variantes d'état et accessibilité ; captures runtime comparées au contrat UX. |

Campagne candidate : S1 préparation/révision (contrat déterministe, navigateur, puis usage Nora réel) ; S2 run nominal LIVE ; S3 interruption LIVE après suivi nominal lisible ; S4 erreurs/états partiels déterministes ; S5 reprise/boot et absence de duplication ; S6 accompagnement Nora dans les états pertinents, combinable avec S2/S3. Regrouper les preuves compatibles ; deux réalisations LIVE envisagées (nominale puis STOP), davantage uniquement si besoin justifié. Les essais adverses déterministes utilisent les harness existants. Pas de panne fournisseur, perte d'ACK réelle, concurrence destructive ou nouvelle réalisation sans mandat. La décision d'élargir N06 aux interruptions modifie l'oracle initial nominal : consolider le cahier de qualification sous mandat approprié, sans réécrire l'histoire.

Sortie : preuves suffisantes, corrections vérifiées, réserves requalifiées avec exit ; réception explicite Morris de N05 et N06, idéalement sans réserve. Pas de réception automatique par un rapport Cursor ou une CI verte. N07 ensuite : D8/D9 qualification des faits et conformité, analyse cognitive de Nora, décision du Pilote ; N08 continuité.

## 9. Suivi opérationnel et gates

| Étape | État au 11/12 | Suite |
|---|---|---|
| Investigation | REVUE FAVORABLE AVEC COMPLÉMENTS | Handoff 57ea92df, diagnostics ci-dessus |
| Arbitrages A6–A13 | VALIDÉS EN CONVERSATION | Publication de ce suivi, aucun ADOPTED |
| Construction intégrée | À ENGAGER sous contrat Cursor SFIA v2.6 | Pré-check local, vérification SDK et contrat visuel, implémentation et tests DEV ; STOP si choix structurant |
| Revue delivery | NOT RUN | Review Pack / Handoff engineering, diff, tests, captures, impacts, docs et décision Morris |
| Livraison RECETTE | NOT AUTHORIZED | Candidat immuable, contrôles ENV-01, rollback ; GO distinct |
| Qualification REAL | NOT AUTHORIZED / NOT RUN pour nouveaux runs | Chaque nouveau contrat/mandat inspecté et HumanDecision spécifique |
| Réception N05–N06 | NON ACCORDÉE pour la finalisation | Verdict et réserves explicitement arbitrés |
| N07 / N08 | DIFFÉRÉ / NOT RUN | Suite après réception |
| Observabilité / FinOps transverses | DIFFÉRÉ | Après qualification intégrée ; pas de second ledger |

La prochaine réalisation engineering doit intégrer dans le même lot les changements de code, tests, contrat visuel, preuves, documentation as-built et suivi/delivery-history applicables. Les changements normatifs, PR, merge, promotions et effets métier restent sous gates Morris distincts. Aucune modification Procura lors des corrections Studio. Aucun nouveau choix de version SDK, schéma, moteur, modèle ou architecture validé par ce suivi.

## 10. Sources et tenue du suivi

- [SEF](../../../governance/SEF.md), [Roadmap](../../../governance/roadmap.md), [ENV-01](../../../governance/environnements-recette-et-promotions.md), [Product Versioning](../../../governance/product-versioning.md), [Nommage](../../../governance/product-naming-conventions.md).
- [D7](../../../conception-fonctionnelle/realisation-operationnelle-gouvernee.md), [D8](../../../conception-fonctionnelle/resultats-et-preuves.md), [D9](../../../conception-fonctionnelle/integration-git-gouvernee.md).
- [Contrat technique Travail avec Nora](../../../architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md), [Observabilité transverse](../../../architecture-technique/contrat-observabilite-transverse.md), [UX Travail avec Nora](../../../ux-ui/contrats-visuels/convergence-ux-ui-globale/conception-ux-travail-avec-nora.md).
- [Rapport N05](../../../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md), [Qualification intégrée](../../../validation-qualite/qualification-integree/dossier-qualification-integree.md), [Couverture ML5](../../../validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md), [Handoff d'investigation immuable](https://github.com/mcleland147/sfia-workspace/blob/57ea92df267d7309f9ac73ef779ee426c8673826/sfia-review-handoff/latest-chatgpt-review.md).
- [Historique des livraisons](../../delivery-history.md), [suivi précédent délégation cognitive](../delegation-cognitive-parallele/suivi-macro-lot.md). Ne pas rouvrir le macro-lot E4 pour une réserve sans impact.
- Sources de méthode SFIA v2.6 : routing guide et template canoniques de Git ; ce fichier ne constitue pas un template parallèle.
- Décisions A1–A13 : arbitrages explicites de Morris en conversation les 09 et 11/12, consolidés ici à sa demande. L'esquisse et le mapping des libellés sont distingués des événements réels et de l'architecture détaillée.

Maintenir ce document comme fil de suivi unique : ajouter les checkpoints, SHA, preuves, réserves, arbitrages, état de recette et prochaine action sans écraser les faits historiques. La publication sur branche candidate ne vaut pas merge. Ne pas inventer de SHA, horodatage fournisseur, état local ni preuve d'exécution.

## 11. Checkpoint de construction — 11/12/2026

Construction DEV sur `fix/next-governed-realization`, base `12aaa8313ecca3c5021de3a229be304161c79b21`, elle-même sur `main@c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Worktree dédié. Aucun commit projet, aucun push de code, aucune PR, aucun merge, aucune promotion. RECETTE 3200 laissée en écoute (PID historique 90663). DEV de qualification visuelle démarré sur 3100 en Cursor SCRIPTED et GitHub scripted. Version produit inchangée : `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

SDK installé dans ce worktree : `@cursor/sdk` 1.4.2, lockfile inchangé. Aucun appel Cursor LIVE. Les types 1.4.2 exposent `onDelta` (`InteractionUpdate`, dont `tool-call-started` et `tool-call-completed`), `run.status`, `run.conversation()`, `run.supports()`, `durationMs` et `model` lorsqu'ils sont présents. `wait()` n'est plus utilisé pour rafraîchir un run détaché. `onStep` et `run.stream()` ne sont pas un second consommateur. Les deltas de texte, de pensée, de tokens et de sortie shell ne sont pas conservés. Une commande de test ou un `git push` déclaré ne prouve ni le succès des tests ni une publication distante.

Mandat Git : `publicationOps`, `excludedPublicationOps`, `branchChoice` et `baseSha` sont produits par l'outil Nora lorsqu'ils sont fournis. Une liste absente n'est plus projetée comme « aucune ». Une liste vide est une absence explicite. Les incohérences entre champs structurés sont affichées. La prose n'accorde rien. Les empreintes des corps historiques sans ces champs ne changent pas. Aucune réécriture de V1/V2/V3.

Boot : un dossier `PARTIAL`, `COMPLETE` ou `FAILED` n'est pas rejoué. Le démarrage ne relance plus une analyse Nora historique. Une collecte réellement inachevée (`COLLECTING`, `IDLE` ou absente, sans horodatage de collecte) peut reprendre. Une réalisation non terminale reste au superviseur.

Handoff : les lignes d'identité en liste Markdown gras sont lues. Un `sdkRunId` explicitement non fourni reste absent ; Studio ne l'invente pas. Une identité contradictoire est rejetée.

Cockpit : la surface de suivi existante présente l'état, le mandat aéré, l'activité, trois restitutions cliquables si accessibles, une synthèse opérationnelle et la traçabilité repliée. Captures DEV du harness visuel, pas une exécution Procura.

Nora reçoit ces faits opérationnels dans le contexte de continuité lorsqu'elle est sollicitée. Aucun appel de modèle par événement.

Réserves de ce checkpoint : CA04, CA05 LIVE et CA07 LIVE non exécutés ; le test d'intégration PG du texte transmis n'a pas été rejoué dans ce cycle ; le modèle servi reste non établi tant que le SDK ne le rapporte pas ; à 390 px le repère Pilote existant chevauche le texte du périmètre Git. Prochaine action : revue ChatGPT, puis GO Git et campagne REAL distincts. N05–N06 non réceptionnés. N07 et N08 non commencés.

## 12. Checkpoint de consolidation — 11/12/2026

Morris valide les corrections de revue et demande la publication du candidat sur la branche dédiée, en plus du Review Handoff. Cette consigne vaut pour ce cycle. Elle ne modifie pas la méthode SFIA et n'autorise pas un push universel.

Confidentialité : l'activité nominale ne conserve plus la commande, le chemin, la recherche ni le message d'erreur. Elle conserve la catégorie, la phase, l'identifiant d'appel lorsqu'il existe, et un libellé fonctionnel. Une opération Git distante déclarée ne prouve pas la publication.

Intégrité : l'observation LIVE est écrite sous le verrou de la tentative. Une demande STOP ou une fin déjà établie n'est pas remplacée par l'instantané lu avant l'appel SDK. Une observation fournisseur échouée ne rafraîchit pas l'heure de fraîcheur.

Reprise : un dossier PARTIAL ou FAILED déjà horodaté comme collecté n'est pas rejoué. Sans cet horodatage, la collecte interrompue peut reprendre. Une qualification déjà identifiée en échec n'est pas relancée.

UX : Actualiser est en haut du panneau d'activité. Les opérations Git sont lisibles en français. Les SHA complets restent dans la traçabilité. Le bouton « Consulter le rapport » n'est plus dupliqué. À 390 px, le rail ne garde plus une hauteur de viewport. La carte Git mesurée est dans le flux.

Preuves de consolidation : tests unitaires du lot, test PG `ml5-c1-restitution-destination.pg.test.ts` (6 tests), typecheck `src/` sans erreur nouvelle, captures du harness DEV.

Qualification manuelle restante, sans run dans ce cycle :
- Environnement : DEV ou RECETTE après un GO de promotion distinct. Entrée : Exécution, suivi d'une tentative autorisée.
- Activité réelle : lancer une réalisation déjà autorisée et vérifier que les libellés n'affichent ni commande ni chemin. Interdit : un secret ou un argument libre dans l'activité.
- Interruption : demander STOP pendant le run. Attendu : « arrêt demandé » tant que le fournisseur ne confirme pas, puis « interrompue » si le statut annulé est observé. Interdit : un rollback annoncé ou un second envoi.
- Nora : demander l'avancement dans le fil. Attendu : les faits Studio, pas une conformité. Preuve : la réponse et l'absence de nouvel essai.

CA04, CA05 LIVE, CA07 LIVE et CA12 LIVE restent ouverts. Ils ne bloquent pas la publication du candidat.

## 13. Checkpoint de revue et finalisation ciblée — 11/12/2026

**Mandat documentaire :** Morris demande explicitement à ChatGPT de consolider le suivi existant sur Git et valide les corrections de revue et les dernières finitions UX. Contribution documentaire directe bornée au présent fichier, sur `fix/next-governed-realization` à partir de `90a5385c3a7c30df384849502f84c0f3c6c5868a`. Aucun changement de code par ChatGPT ; aucun merge, PR, promotion ou GO REAL induit. Les orientations ci-dessous complètent §6 et prévalent sur les exemples visuels antérieurs lorsqu'elles diffèrent.

### 13.1 Candidat consolidé et preuves

- [Candidat DEV 90a5385c](https://github.com/mcleland147/sfia-workspace/commit/90a5385c3a7c30df384849502f84c0f3c6c5868a), arbre web rapporté `437aac1c35eca8c75b981f1c876fe11f844d1f0f`, base main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Avant ce checkpoint : deux commits d'avance, aucun retard, 29 fichiers dans le diff global. SHA distant et diff vérifiés par ChatGPT ; identité des fichiers locaux/runtime rapportée par Cursor, non attestée directement.
- [Handoff du delivery initial 1fee6be9](https://github.com/mcleland147/sfia-workspace/blob/1fee6be97145955f93ede06ee5c31f2fdddea527/sfia-review-handoff/latest-chatgpt-review.md) ; [handoff de consolidation f447d9f1](https://github.com/mcleland147/sfia-workspace/blob/f447d9f19eac0164a6879d1f3f2e693e118f8254/sfia-review-handoff/latest-chatgpt-review.md), blob `8cae7af0bddb1441b359178a18f78743d204fa95`, mono-fichier vérifié. Rapport et code candidat complémentaires.
- Acquis implémentés : mandat structuré et absence distincte de liste vide, SDK 1.4.2 inchangé, collecte d'événements natifs et reprise de conversation sans wait bloquant sur run détaché, activité nominale minimisée et phases explicites, écriture sous verrou, reprise ciblée des collectes, parseur Markdown tolérant, cockpit et contexte opérationnel Nora. Ne pas requalifier ces acquis comme LIVE PROVEN.
- Tests rapportés : 9/9 du lot, 9/9 suivi, 6/6 PostgreSQL destination de restitution, typecheck src sans nouvelle erreur. Tests de transmission (5), bridge Nora et format restitution passés lors du passage précédent. Erreurs préexistantes dans certains tests hors lot ; ni build global ni suite globale PASS revendiqués. Aucun test rejoué par ChatGPT.
- DEV 3100 : navigateur harness Horizon, Cursor/GitHub scriptés ; états en cours, terminé, arrêt demandé, retour partiel, clic rapport et largeur 390. Morris a examiné le rendu terminal consolidé et confirme l'amélioration générale ; nouvelles finitions ci-dessous. Capture fournie en conversation, pas d'ajout au dépôt. Ce n'est pas le run Procura. RECETTE 3200 non modifiée selon Cursor.

### 13.2 Écarts restants validés pour correction

| Réf. | Observation / preuve | Contrat de correction |
|---|---|---|
| Finalisation terminale | [cursor-attempt-service.ts, L2405–2430](https://github.com/mcleland147/sfia-workspace/blob/90a5385c3a7c30df384849502f84c0f3c6c5868a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts#L2405-L2430) : retour après persistance terminale sans claim actif, avant collectTripleRestitution et runAutonomousRestitutionAfterTerminal ; superviseur s'arrête sur terminal. Occurrence LIVE non éprouvée. | Faire converger les chemins terminaux vers la collecte applicable, indépendamment du claim de dispatch, selon droits et mécanismes existants ; aucune duplication, reprise légitime conservée ; pas d'appel Nora automatique historique. Test de régression effectif du chemin sans claim actif, avec et sans collecte déjà conclue. |
| Intégrité concurrente | Même service : la projection entière issue de l'état pré-lecture fournisseur est encore transmise à la fusion sous verrou. Le verrou seul ne prouve pas l'absence de réinjection d'une valeur obsolète. | Appliquer une mise à jour des seuls faits nouveaux à l'état relu sous verrou ; préserver STOP, état terminal, autorité, transmission, rapport, restitution et horodatages. Prouver la non-régression sur concurrence représentative ; pas de deuxième moteur. |
| UX — rafraîchissement | Capture Horizon : bouton avec icône et texte « Actualiser ». | Icône seule en haut à droite ; nom accessible et focus, infobulle si utile, état occupé ; conserver action réelle et actualisation automatique. |
| UX — restitutions | Statuts et chevrons encore en retrait du bord droit. | Aligner les trois statuts et chevrons en fin de ligne, au bord intérieur droit du panneau ; conserver taille discrète, couleurs sémantiques, surface cliquable et droits. |
| UX — périmètre Git | [RealizationFollowup.tsx L214–231](https://github.com/mcleland147/sfia-workspace/blob/90a5385c3a7c30df384849502f84c0f3c6c5868a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx#L214-L231) : succession de phrases produites par gitMandateReading, trop dense. | Présentation structurée par lignes et icônes : dépôt et effet en sous-libellé, branche proposée/imposée/déléguée et observée/déclarée selon preuve, base, opérations en français. Limites dépliables. Supprimer redondances, ne pas masquer une incohérence ou confondre prévu et observé. Ne pas changer le mandat canonique pour simplifier le rendu. |
| UX — synthèse opérationnelle | « À retenir » contient seulement la non-qualification métier sur l'état terminal Horizon. | Intituler « Synthèse opérationnelle ». Court contenu déterministe contextualisé : issue, retours/effets effectivement connus, difficulté ou suite utile. Adapter à en cours/STOP/échec/incertitude/retour partiel/terminée. Pas de répétitions, verdict métier prématuré, modèle affiché ici ou appel LLM supplémentaire. |

Référence UX affinée et approuvée en conversation : conserver layout, design system, panneau droit hors finitions, traçabilité repliée, restitutions cliquables. Pour le périmètre Git (exemple Horizon, non preuve réelle) :

```text
Périmètre Git
[icône GitHub] horizon/app
              Modification du dépôt
[branche]     qual/ex-008-v2
              Branche proposée · Choix délégué
[base]        Base : main
[commit]      Création de branche · Commit · Publication
▸ Consulter les limites
```

La représentation reste conditionnelle aux données disponibles ; lecture seule, sans Git, mandat incomplet et restrictions doivent être fidèlement représentés. La synthèse terminale peut indiquer que les livrables sont publiés et les restitutions disponibles **seulement si ces faits sont établis**. Les données techniques restent consultables selon les droits.

### 13.3 Suite et critères de sortie

Morris valide la correction technique ciblée et les quatre finitions UX. Ne pas ouvrir un nouveau chantier général : une dernière passe du même macro-lot, tests de régression ciblés (dont terminal sans claim et concurrence), navigateur DEV desktop et 390 px, captures du résultat. Maintenir CA01–CA12 ; ne pas relancer toutes les suites sans raison. Les limites de qualification automatique sont traitées par contrôles manuels ultérieurs, sans masquer un défaut avéré d'autorité, d'intégrité ou de confidentialité.

Publication : nouveau candidat de code et documentation sur la même branche dédiée sous mandat borné, puis handoff engineering mono-fichier sur `sfia/review-handoff`, avec SHA du candidat et vérification distante. Pas d'artefacts locaux, secrets ou données. Pas de PR, merge ni promotion implicite. La consigne Morris de publication des futurs candidats accompagne chaque mandat Git ; elle n'est pas une modification normative de SFIA.

Réserves conservées : CA04, CA05 LIVE, CA07 LIVE et CA12 LIVE ; fraîcheur réelle de getRun/conversation sur run détaché ; possible réapparition d'une activité sans identifiant après redémarrage ; modèle servi non établi (A11) ; rendu final à revoir. Les réserves de preuve LIVE ne bloquent pas à elles seules la mise à disposition pour qualification. L'interruption réelle demeure un critère de réception. Aucun nouveau run ni GO REAL dans la finalisation. Après revue du candidat final : GO RECETTE distinct, puis qualification réelle sous mandats spécifiques et réception Morris.

**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; CANDIDATE 90a5385c REVIEWED — TARGETED CORRECTION VALIDATED, NOT IMPLEMENTED ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Roadmap main et décisions historiques inchangées ; synchronisation structurante à traiter sous mandat approprié.

## 14. Checkpoint de finalisation ciblée — 11/12/2026

**Mandat :** finalisation technique T1–T2 et finitions UX1–UX4 sur le candidat documentaire `2d617d9d135df936816604a22409bdfb3d7c0bb0`. DEV seulement. Aucun dispatch réel. Aucune promotion RECETTE. Version `0.0.0-dev`. SDK `@cursor/sdk` 1.4.2 inchangé.

### 14.1 Corrections

- T1. Les deux issues terminales de l'observation LIVE, avec claim actif et sans claim, appellent `ensureTerminalRestitution`. Une collecte déjà conclue (`COMPLETE`, ou `PARTIAL`/`FAILED` horodatée, ou `FAILED` déjà qualifiée) n'est pas rejouée. Une collecte inachevée peut reprendre. Aucun appel Nora. La réponse relit la ligne persistée.
- T2. `observationFacts` ne transmet que les faits nouveaux. L'écriture sous verrou, avec ou sans claim, ne réinjecte pas l'instantané pré-lecture : STOP, arrêt confirmé, terminal déjà établi, transmission, rapport, restitution et horodatages restent ceux de la ligne relue. Un échec d'observation ne rafraîchit pas l'horodatage de fraîcheur.

### 14.2 Finitions UX

- UX1. Le rafraîchissement est un bouton icône de 32 px. Nom accessible et infobulle : « Actualiser l'activité ».
- UX2. Les statuts et chevrons occupent la fin de la ligne, dans la zone de contenu du panneau. Les états non consultables restent lisibles.
- UX3. Le périmètre Git est une liste de lignes icônées : dépôt et effet, branche proposée, imposée ou déclarée, base, opérations. Le mandat canonique n'est pas modifié. Une branche observée n'est pas inventée à partir de la branche prévue.
- UX4. Le titre est « Synthèse opérationnelle ». Le texte dépend des faits : en cours, indisponible, arrêt demandé, arrêt confirmé, erreur, incertitude, retour partiel, ou fin avec publication et restitutions établies.

### 14.3 Validations

- Unitaires du lot : mandat, faits d'observation, synthèse, présentation Git, suivi. 22 tests passés.
- PostgreSQL : collecte terminale sans claim, sans second passage ; observation avec claim qui conserve STOP, transmission et rapport, puis collecte. Les deux tests nouveaux passent.
- La suite historique C4 « collects the three objects after Oui without D8 » échoue aussi sur le commit `2d617d9d`, avant ces corrections : la restitution autonome insère déjà une qualification déterministe. Dette préexistante, non traitée ici.
- Navigateur DEV 3100, harness visuel, Cursor et GitHub scriptés. Desktop : terminée, en cours, arrêt demandé, retour partiel. Largeur 390 : terminée, sans débordement de document. Clic du rapport ouvre la lecture. Le rail mobile mesure 0×0 ; aucun élément fixe ne recouvre le périmètre Git.
- Captures : `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/finalization-finished-desktop.png`, `finalization-running-desktop.png`, `finalization-stop-desktop.png`, `finalization-partial-desktop.png`, `finalization-finished-390.png`.
- RECETTE 3200 non modifiée. Port 3100 inchangé de processus au moment du contrôle initial.

### 14.4 Critères et réserves

CA01, CA02, CA03, CA06, CA08, CA09, CA10 et CA11 restent couverts au niveau déterministe déjà établi, avec T1 et T2 en renforcement de CA06 et CA08. CA04, CA05 LIVE, CA07 LIVE et CA12 LIVE restent ouverts. Ils ne bloquent pas ce candidat DEV.

N05 et N06 ne sont pas réceptionnés. N07 reste différé. N08 n'est pas lancé. Aucune release. Le SHA du candidat est celui du commit `fix(next): finalize realization collection and cockpit` sur `fix/next-governed-realization`, reporté dans le Review Pack après publication.

**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; N05–N06 FINAL CANDIDATE SUBJECT TO REVIEW ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO NEW REAL DISPATCH ; NO RECETTE PROMOTION ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 15. Checkpoint de finition graphique et préparation RECETTE — 11/12/2026

Morris confirme le rendu général du candidat `22b41f95`. Les corrections T1/T2 ont une revue favorable avec réserves de qualification. Le handoff `3fa644d3` est publié mais incomplet au sens du template : il ne contient pas les diffs des douze fichiers. Ce cycle régularise ce contenu dans le Review Pack, sans rouvrir le code T1/T2.

### 15.1 Finition graphique

Iconographie retenue, locale au cockpit, sans nouvelle dépendance :

- dépôt : marque GitHub, 20 px, `#a3acc2` ;
- branche : `git-branch`, 18 px, `#959cf5` ;
- base : `git-fork`, 18 px, `#959cf5` ;
- opérations : commit horizontal, 18 px, `#959cf5` ;
- limites : chevron 12 px, libellé 12 px, poids 500, `#959cf5`, rotation à l'ouverture ;
- restitutions : document, liste de dossier, branche Git, 18 px, `#959cf5`. Les couleurs de statut restent vert, ambre et neutre.

Deux séparateurs `#2b3850` séparent le dépôt, les références et les limites. Un groupe absent ne laisse pas de séparateur orphelin. La synthèse, le rafraîchissement et le layout ne sont pas repris.

Captures non versionnées : `cockpit-final-desktop.png`, `cockpit-limits-open-desktop.png`, `cockpit-final-390.png` dans `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/`. À 390 px le document ne déborde pas. L'avatar de compte peut recouvrir le bouton « Consulter le bilan » : réserve de shell mobile préexistante, hors de cette finition.

### 15.2 Critères canoniques

Le §8 reste la définition. Le rattachement du §14.4 est corrigé ici, sans créer de preuve nouvelle.

| ID | Définition | Preuve existante | Niveau | Réserve |
|---|---|---|---|---|
| CA01 | Contrat préparé/révisé sans contradiction matérielle | Production et révision des cycles N05, contrat inspectable | Déterministe partiel | Nora LIVE non requalifié |
| CA02 | Mandat Git complet et fidèle | Tests unitaires du mandat et empreinte stable | Déterministe | Aucune permission automatique prouvée en LIVE |
| CA03 | Version exacte autorisée et transmise | Empreinte et texte persistés des cycles précédents | Déterministe | Réception fournisseur distincte de la preuve locale |
| CA04 | Parcours nominal LIVE réel | Run Procura historique observé, GO du 09/12 consommé | Non repris | Nouveau run interdit dans ce cycle |
| CA05 | Suivi automatique et activité pendant la réalisation | Collecte scriptée et navigateur harness | Déterministe | Activité LIVE significative non éprouvée |
| CA06 | États, chronologie et données techniques | T2, ordre et déduplication | Déterministe | Fraîcheur fournisseur réelle ouverte |
| CA07 | Interruption réellement éprouvée | Demande d'arrêt en harness seulement | Non éprouvé en LIVE | Essai dédié après S2 |
| CA08 | Échec, incertitude et retours partiels | États harness et tests de projection | Déterministe | Complément REAL seulement sous GO |
| CA09 | Reprise et idempotence | Boot et absence de second envoi scripté | Déterministe | Le reconcile LIVE sans claim n'est pas couvert de bout en bout |
| CA10 | Démarrage sans réécriture injustifiée | `restitutionBootAction` unitaire | Déterministe | Pas de dossier historique réel rejoué ici |
| CA11 | Restitutions reçues, corrélées, droits | Collecte scriptée C4, original conservé | Déterministe | Distinct du verdict N07 |
| CA12 | Nora et cockpit lisibles | Cockpit harness de ce cycle | Navigateur scripté | Interaction cognitive LIVE ouverte |

### 15.3 Écart C4

Le test « collects the three objects after Oui without D8 » attend l'absence de qualification. Le pipeline autonome insère une qualification déterministe. L'échec est reproduit sur `2d617d9d`, avant T1/T2. Cette qualification ne crée pas d'ADOPTED, de HumanDecision d'acceptation ni de merge. La frontière collecte/qualification est réservée à N07. L'oracle n'est pas modifié dans ce cycle.

Les tests PostgreSQL T1/T2 appellent les fonctions de persistance et `ensureTerminalRestitution`. Ils ne traversent pas `reconcileCursorExecution` en mode LIVE. Ce parcours est inscrit au scénario manuel S2. Aucun nouveau harness n'est construit. T1/T2 ne sont pas rouverts.

### 15.4 Préparation RECETTE

Inspection non mutante. RECETTE actuelle : processus 90663, parent `npm exec next start -H 127.0.0.1 -p 3200`, worktree `/Users/morris/Projects/sfia-wt-next-n05-integration`, HEAD `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`, BUILD_ID `bSNjwhFFCJnGOdOop14uv`, port 3200, base `sfia-next-recette-pg` sur 5434. DEV : processus 64071, worktree de ce candidat, port 3100, base `sfia-next-dev-pg` sur 5433. Racine de workspace Cursor RECETTE présente : `/Users/morris/.config/sfia-studio-next/recette/workspaces/cursor`. Aucun secret lu. Aucun appel fournisseur.

Entre `c664fdd9` et ce candidat : `package.json`, `package-lock.json` et les dossiers de schéma comparés ne changent pas. SDK `@cursor/sdk` 1.4.2. Aucune migration indiquée par ce diff. Version `0.0.0-dev`. Les dossiers Procura historiques ne sont pas réécrits.

Le build isolé et son BUILD_ID sont produits après le commit technique et reportés dans le Review Pack. Ils ne changent pas le SHA du code. Le basculement n'est pas exécuté.

Rollback préparé, non exécuté : conserver le worktree `c664fdd9` et le BUILD_ID `bSNjwhFFCJnGOdOop14uv` ; ne pas remplacer `.next` de ce worktree ; redémarrer 3200 seulement sous GO, avec la commande historique ; smoke `/login` sans nouvel envoi Cursor. Pas de rollback automatique des données.

### 15.5 Campagne préparée

S1 contrat. S2 run nominal LIVE, incluant l'observation terminale sans claim et l'absence de second envoi. S3 interruption après S2, mandat dédié. S4 erreurs et retours partiels. S5 reprise sans duplication. S6 Nora, combinable. Le GO REAL du 09/12 est consommé. Aucun dispatch dans ce cycle.

La Roadmap distante reste antérieure à A1–A13. Elle n'est pas réécrite.

**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; FINAL CANDIDATE SUBJECT TO REVIEW ; RECETTE DELIVERY PREPARATION ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RECETTE SWITCHOVER ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 16. Checkpoint de correction visuelle et livraison RECETTE — 11/12/2026

Morris a examiné le candidat `5ab19bb0` et refuse le rendu des séparateurs et du lien « Consulter les limites ». Les icônes sont conservées.

Cause mesurée dans le navigateur DEV :

- Les séparateurs étaient des `hr`. Le style natif laissait une bordure claire, `rgb(243, 245, 255)`, plus épaisse que le filet du cockpit. Le filet de référence `.fig-followup-rule` est un bloc de 1 px, fond `#2b3850`.
- Le titre « Synthèse opérationnelle » restait à 17 px parce que `.fig-followup-card h4` l'emportait sur `.fig-followup-note-title`.
- Le corps de la synthèse restait à 13 px par `.fig-followup-card p`, placé après la règle à 12 px.
- `display: flex` sur `summary` sortait le marqueur natif du flux. Le navigateur montrait donc le triangle natif et le chevron, sur deux lignes.

Correction : les séparateurs Git réutilisent `.fig-followup-rule`. Les titres Git et synthèse sont à 14 px / 600. Le corps de la synthèse est à 12 px / 400. Le contrôle des limites est un `summary` en bloc, avec une ligne interne en flex : un seul chevron de 12 px, libellé 12 px / 500. Styles calculés après correction : séparateurs 1 px, fond `rgb(43, 56, 80)`, sans ombre ; un seul enfant dans le summary. Captures : `cockpit-aligned-desktop.png`, `git-scope-closed.png`, `git-scope-open.png`, `cockpit-aligned-390.png`.

Le GO de ce mandat autorise la livraison RECETTE du commit qui contient cette correction. L'identité servie, le BUILD_ID et le smoke sont historisés après le basculement, sans modifier le code déjà construit.

Livraison effective :

- candidat servi : `2aada52783fb04e147b317a0df55679d30fa8b4d`
- arbre web : `a9a84c0949f45d32f1ac816b2886ff54764dac95`
- BUILD_ID : `aIIdLpVuseL4pscFzyZ0Y`
- worktree durable : `/Users/morris/Projects/sfia-wt-next-recette-governed-20261211`
- URL : `http://127.0.0.1:3200`
- processus : launchd `com.sfia.studio.next.recette.ml4d-ux004`, node 34351, répertoire le worktree ci-dessus
- smoke : `/login` répond 200 ; `/api/portfolio` sans session répond 401
- données avant et après : 13 tentatives, 0 en cours, 9 contrats, 28 décisions, 2 handoffs, une version 3, tentative `efx_4b0c0345-6836-48a7-97f0-b7842a306b76` toujours COMPLETED
- sauvegarde du démarrage précédent : `~/.config/sfia-studio-next/sfia-recette-backups/governed-20261211T1528Z`
- rollback non exécuté : restaurer le script et le plist sauvegardés, relancer le service, BUILD_ID attendu `bSNjwhFFCJnGOdOop14uv`
- le build précédent `61NmwndRLiTq0Cj7v3_Oi` n'est pas servi

Le contrôle visuel authentifié en RECETTE reste à Morris. Aucun test login n'a été réactivé. Aucun envoi Cursor.

**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; RECETTE DELIVERY AUTHORIZED IN THIS CYCLE ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO NEW REAL DISPATCH ; NO PR ; NO MERGE ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 17. Checkpoint de continuité contractuelle — 11/12/2026

Morris a validé le rendu desktop en RECETTE et a engagé S1. Nora a compris deux fois une nouvelle réalisation dans l'intervention existante. Studio a refusé l'enregistrement les deux fois.

Tours lus en lecture seule, conversation `conv_2ab58e41-17cd-41fe-9b87-4e7506239cb4` :

- `tcmd_c00dcf60-ccc8-45a7-ba88-a6d8e94bc715`, 14:50 UTC
- `tcmd_bd526798-851c-4760-a398-257cff209a4a`, 14:56 UTC

Les deux sont COMPLETE. Les deux portent `same_intervention`, l'intervention ouverte `riv_f592bd8e-e539-4aea-82ac-68b0b88b842d` et le contrat d'origine `tctr_1a22778c-a73b-43b8-9376-cab07dca1867`. Le premier tour cite aussi la tentative `efx_4b0c0345-6836-48a7-97f0-b7842a306b76`. Le second ne la cite plus. La confirmation du Pilote n'a pas changé l'intervention structurée : elle était déjà présente. Aucun contrat ni tentative n'a été créé. La V3, empreinte `29ae888a8bc8`, reste rattachée à cette intervention. Le dépôt, la base `procura/approval-eligibility-v1`, le choix délégué et les opérations create_branch, commit, push étaient dans les arguments.

Cause : `service.ts` ne transmettait `interventionId` que pour une filiation corrective. Le bridge recevait donc une intervention vide, ne la trouvait pas dans la préparation courante, et refusait toute déduction. Le contrôle de rattachement est conservé. La référence explicite de Nora est maintenant transmise, vérifiée, et ne transforme pas la nouvelle réalisation en révision. Une intervention partagée par plusieurs contrats n'est plus traitée comme une intervention inconnue. Une référence contradictoire, étrangère ou clôturée reste un refus sans écriture.

Preuve PostgreSQL : nouveau contrat V1 DRAFT dans l'intervention identifiée, mandat Git de base non-main conservé, historique et nombre de tentatives inchangés, troisième contrat sans identifiant explicite lorsque l'intervention est unique, refus étranger, contradictoire et intervention clôturée. 31 tests du lot passent. Les icônes d'activité du harness mesurent toutes 16 px ; l'écart signalé n'est pas reproduit. Les limites structurées d'un contrat sont groupées ; la phrase unique du harness reste une liste sans catégorie inventée.

CA01 n'est pas un PASS LIVE. CA02 reste à inspecter sur le contrat réel après livraison. S2 n'est pas autorisé. RECETTE n'est pas basculée.

**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; S1 CONTRACT CONTINUITY FAILURE OBSERVED ; CA01 NOT SATISFIED ON THE CURRENT REAL SCENARIO ; CA02 LIVE CONTRACT VERIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO RECETTE SWITCHOVER ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 18. Checkpoint de livraison RECETTE — continuité contractuelle — 11/12/2026

Deux contrôles complémentaires ont précédé le basculement.

La propagation suit `continuityRefsForContractBridge`, la même fonction que le service de conversation. Pour `same_intervention`, elle transmet l'intervention nommée et n'en fait pas une filiation corrective, même si un contrat ou une tentative d'origine sont aussi nommés.

Dans un même projet, un contrat, une tentative ou une clé qui désignent l'intervention A, avec un `interventionId` de l'intervention B, n'écrivent rien. Le motif est « Références incompatibles — aucune création ». Le cas cohérent, origines et intervention identiques, crée un V1 DRAFT dans cette intervention, avec la base Git `procura/approval-eligibility-v1`, sans modifier l'empreinte historique. La suite d'autorité PostgreSQL passe, 10 tests.

Candidat servi : `0292433622c2609fbbbdab8408e0cb5f4de4285d`. Arbre web `0f5b0664be4f66179ab8ed24d609c23b37cef604`. BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`. Worktree `/Users/morris/Projects/sfia-wt-next-recette-continuity-20261211`. Processus 59032. URL `http://127.0.0.1:3200`. `/login` 200. `/api/portfolio` sans session 401. Lane RECETTE, Cursor LIVE, GitHub réel, base 5434. SDK 1.4.2.

Avant et après : 13 tentatives, 0 en cours, 9 contrats, 2 interventions, 28 décisions, 2 handoffs. Intervention `riv_f592bd8e` ouverte. Contrat `tctr_1a22778c` version 3, empreinte `29ae888a8bc8`. Tentative `efx_4b0c0345` terminée. Les deux tours refusés restent COMPLETE. Aucun rejeu.

Sauvegarde : `~/.config/sfia-studio-next/sfia-recette-backups/continuity-20261211T1630Z`. Rollback non exécuté. Il restaurerait `2aada527` et le BUILD_ID `aIIdLpVuseL4pscFzyZ0Y`. DEV 3100, processus 64071, inchangé.

Le GO de livraison de ce mandat est consommé. S1 sera repris par Morris dans la conversation existante. CA01 et CA02 LIVE restent ouverts. S2 n'est pas autorisé.

**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; S1 REAL REPLAY PENDING ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 19. Checkpoint — simplification de la continuité contractuelle — 11/12/2026

Le troisième tour réel, `tcmd_b486503a-f16f-4540-9803-5dbd00c47c3a`, a encore refusé l'enregistrement après la livraison de `02924336`. Nora n'a pas répété l'identifiant. La préparation avait deux interventions ouvertes. Le diagnostic est le handoff `bc465c65`. L'étude d'option B est le handoff `1f71ad94`. Morris a validé l'option B et les arbitrages A14 à A18.

Le fonctionnement implémenté tient en une décision. `decideSameInterventionAttachment` choisit l'intervention, ou refuse. La persistance exécute `attach` ou `create`. Elle ne crée plus une intervention seulement parce que l'identifiant est vide, sur le chemin de conversation. Une référence explicite invalide, étrangère ou close n'est pas remplacée par une autre. La mémoire de rattachement est la dernière intervention explicite admise pour `same_intervention` dans le même travail cognitif, lue sur les tours déjà enregistrés. Elle ne traverse pas un autre travail, ni une nouvelle mission. Une origine de contrat peut établir le lieu, sans devenir une filiation corrective. Une tentative seule ne choisit pas le lieu.

Le contenu Git d'une préparation non encore enregistrée est repris quand le champ est absent. Une liste `publicationOps` vide, sans exclusion ni `applicability=changed`, ne retire pas les opérations déjà établies de cette préparation. Le contrat historique n'est pas recopié. Le fait reste visible dans `mandateNote`. Ce n'est pas une permission.

Le bouton « Examiner le contrat préparé » n'est gardé que si l'écriture a réussi. La référence de contrat pointe vers la ligne persistée. Les autres choix de poursuite restent. Les faits applicatifs existants portent le résultat, y compris la note de mandat.

Le service de conversation, avec un fournisseur scripté, a rejoué la forme du troisième incident : refus explicite, puis reprise sans identifiant, liste vide. Le résultat est un brouillon version 1, clé distincte, dans l'intervention nommée, opérations de publication conservées, empreinte historique intacte, sans tentative, sans décision humaine, sans intervention nouvelle. Les suites d'autorité, de continuité corrective et de continuité de contrat PostgreSQL passent. CA01 et CA02 LIVE ne sont pas prononcés. RECETTE reste `02924336`. S1 sera repris par Morris après un GO de livraison distinct.

**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; A14–A18 VALIDATED AND IMPLEMENTED IN DEV ; S1 REAL REPLAY PENDING AFTER DELIVERY ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO RECETTE SWITCHOVER ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 20. Checkpoint — finalisation ciblée T1 et T2 — 11/12/2026

La revue du candidat `fb359d3d` a jugé l'architecture favorable et demandé deux corrections avant RECETTE.

T1. Une production dont les références se contredisent n'est plus un rattachement réutilisable. Une omission au tour suivant ne la résout pas, et une référence plus ancienne n'est pas choisie à sa place. Une production cohérente dont l'écriture n'a pas abouti reste utilisable. C'est le cas des deux premiers incidents Procura : l'intervention et l'origine désignaient le même lieu, Studio n'avait pas transmis l'identifiant.

T2. Le contenu n'est repris que si c'est la même préparation non enregistrée. Le même travail cognitif, ni la même intervention, ne suffisent pas. `preparationContinuity=new`, une autre intervention, un autre dépôt ou une autre clé ouvrent une autre préparation. Une nouvelle base ne conserve pas l'ancien SHA. `applicability=changed` ne retire plus à lui seul les opérations Git. Le retrait explicite reste `excludedPublicationOps`.

Le résolveur unique et la séparation attach/create sont inchangés. Aucune table, aucun second moteur. Le bouton d'examen déjà filtré n'a pas été étendu à un dictionnaire de libellés. La référence de contrat reste l'action structurée.

La preuve traverse encore `POST /messages`, le fournisseur scripté, le service, PostgreSQL et la projection. Une contradiction puis une omission n'écrivent rien. Une référence cohérente ensuite écrit. Une préparation cohérente non enregistrée, reprise avec une liste vide, produit un V1 dans la bonne intervention, avec le mandat et le périmètre établis. Une autre préparation du même travail ne reçoit pas ce contenu. Le rejeu du même tour ne crée pas un second contrat.

Le lecteur documentaire et son test sont identiques à `3f9ab72f`. L'échec `DENIED` au lieu de `AVAILABLE` est préexistant, hors lot. CA01 et CA02 LIVE ne sont pas prononcés. RECETTE reste `02924336`.

**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; T1 AND T2 CORRECTED IN DEV ; S1 REAL REPLAY PENDING AFTER DELIVERY ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO RECETTE SWITCHOVER ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 21. Checkpoint — conservation du contenu à la reprise — 11/12/2026

La revue de `25bd4dbe` a montré qu'une reprise d'enregistrement remplaçait l'instruction, les critères et le résultat attendu par le texte de l'acte d'enregistrement.

Une reprise simple conserve désormais la production déjà établie, dans son ensemble. L'instruction destinée à Cursor reste celle de la réalisation, pas celle de la demande d'enregistrement. `preparationContinuity=revise` applique la production complète du tour, sans figer l'ancien brouillon. `preparationContinuity=new` n'hérite rien. Un rattachement résolu différent de celui du brouillon empêche aussi le mélange, même si l'appel omet l'identifiant.

La cohérence des productions antérieures couvre aussi `contractId` et `contractKey`, et refuse une intervention d'origine qui n'est plus ouverte. Le résolveur unique n'est pas dupliqué.

La preuve de service vérifie l'instruction persistée, les critères, le résultat attendu, le mandat, l'empreinte du corps enregistré, une modification explicite, une autre préparation, et une clé qui pointe vers une autre intervention. CA01 et CA02 LIVE ne sont pas prononcés. La livraison RECETTE, si elle a lieu, est consignée dans le checkpoint suivant. S1 reste la reprise manuelle de Morris.

**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; CONTENT PRESERVED ON RESUME ; S1 REAL REPLAY PENDING AFTER DELIVERY ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 22. Checkpoint — livraison RECETTE — 11/12/2026

Le candidat `be787251a246a42300cf0feed7ebb2416587cba5` est servi. Arbre web `464f5aa87a51a8ad0472d898aeedbdcda175e7d2`. BUILD_ID `MH73y3XuW4Lvw2IApDm_B`. Worktree `/Users/morris/Projects/sfia-wt-next-recette-content-20261211`. Processus 23565. Port 3200. `/login` 200. `/api/portfolio` sans session 401. Lane RECETTE, GitHub réel, Cursor LIVE, test login désactivé. SDK `@cursor/sdk` 1.4.2. Aucune migration.

Avant et après : 13 tentatives (2 annulées, 6 terminées, 5 préparées), 9 contrats, 2 interventions, 28 décisions, 2 handoffs. Contrat `tctr_1a22778c` version 3, empreinte `29ae888a8bc8`, brouillon. Tentative `efx_4b0c0345` terminée. Intervention `riv_f592bd8e` ouverte.

Retour arrière : sauvegarde `~/.config/sfia-studio-next/sfia-recette-backups/content-20261211T181547Z`. Elle restaure `02924336` et le BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, worktree `sfia-wt-next-recette-continuity-20261211`. Non exécuté. DEV 3100, processus 64071, inchangé.

CA01 et CA02 LIVE restent ouverts. S1 est la reprise manuelle de Morris dans la conversation Procura. S2 n'est pas autorisé. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; RECETTE DELIVERED WITH RESERVES ; S1 REAL REPLAY PENDING ; CA01 AND CA02 LIVE QUALIFICATION PENDING ; NEW S2 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 23. Checkpoint — supervision progressive et lisibilité — 11/12/2026

S1 est accepté avec réserves par Morris. S2 est la tentative `efx_9ef1f9c5-2619-42aa-be91-48816bf7c267`, run `run-588dd3a7-a99b-45fc-84be-e0ebca434794`, contrat `tctr_d95b5dd0-beeb-4aff-bf5a-ea14b0b9a839` version 1, empreinte `0c04bfcb7b27087c1411b604ddcc0c6b41f741d7eee6d10781878ec9bf77fda4`, intervention `riv_f592bd8e-e539-4aea-82ac-68b0b88b842d`. Le contrat historique `tctr_1a22778c-a73b-43b8-9376-cab07dca1867` reste en version 3. La réception intégrale du texte par le fournisseur n'est pas attestée au-delà de l'accusé SDK. Le cwd n'est pas une sandbox OS.

Le diagnostic a montré 37 activités outil et la fin persistées ensemble à `2026-12-11T18:52:47.553Z`. La cause Studio est établie. La cadence native des `onDelta` LIVE reste non observée. A19 à A22 sont validés. La réserve de lisibilité est traitée dans le même lot, sans modifier le texte canonique.

Le tampon déjà reçu est publié avant `getRun` et `conversation()`. Une lecture en cours n'est pas relancée et n'est pas annulée. `conversation()` sert au rattrapage et à l'état terminal, pas à chaque tick. L'heure d'une activité déjà persistée ne change pas. Actualiser relit les faits déjà disponibles. Les inventaires de sources identifiés sont repliés. Le texte canonique reste intégral.

La preuve déterministe publie des activités avant la fin, pendant une lecture lente, sans second appel. CA05 LIVE n'est pas prononcé. Le candidat servi est `90644d31fba74abcc68dc61e348a5ca6e3edf7b0`, arbre web `9aa6b6889f92334d3fc364e810a8f3e067287236`, BUILD_ID `1diAzmpupgj5IV6S0gPce`. Le retour arrière non exécuté est `be787251`, BUILD_ID `MH73y3XuW4Lvw2IApDm_B`. S3 n'est pas autorisé. N07 et N08 restent différés.

**Statut :** N05 ACCEPTED WITH RESERVES — FINALIZATION IN PROGRESS ; S1 ACCEPTED WITH RESERVES ; S2 OBSERVED ; CA05 LIVE QUALIFICATION PENDING ; CA06 PARTIALLY SATISFIED ; N06 RECEPTION NOT GRANTED ; S3 NOT AUTHORIZED ; N07 DEFERRED ; N08 NOT RUN ; NO NEW REAL DISPATCH ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 24. Checkpoint — revue RECETTE, nouvelle préparation et révision du contrat d'analyse — 11/12/2026

### 24.1. État de référence, correctifs et preuves acquis

Consolidation documentaire directe ChatGPT sous GO Morris du 11/12/2026, SEF §10 (D1), sur `fix/next-governed-realization`, HEAD d'entrée `acbf44370de6ca270ae3cdeec226cc363fe63c2b`, base main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Périmètre documentaire : ce suivi et le registre de couverture ML5. Aucune modification du produit, de la doctrine, des critères d'acceptation, de la Roadmap normative, de main ou de RECETTE ; ni PR, ni merge, ni dispatch. État local NON OBSERVÉ. Les checkpoints précédents restent historiques.

- N05 : réception historique avec réserves du 09/12 conservée ; finalisation des réserves dans le présent macro-lot. S1 accepté avec réserves par Morris. A14–A18 : résolveur unique du rattachement, séparation reprise/révision/nouvelle préparation, conservation du contenu et du mandat applicables, restitution des faits applicatifs, preuve d'intégration PostgreSQL. Correctifs des §17–22 effectivement livrés ; reprise S1 LIVE favorable. Contrat multi-candidats V1 distinct et V3 historique préservée, identités et empreintes corroborées par le diagnostic.
- S2 : réalisation nominale LIVE terminée ; tentative, décision, contrat et run corrélés (§23). Texte de transmission et empreinte établis localement, accusé SDK observé ; réception intégrale côté fournisseur non attestée. Modèle demandé et appliqué rapporté : composer-2.5. Le [diagnostic read-only](https://github.com/mcleland147/sfia-workspace/blob/4c0b736ce4578629e594118c559ddc0c7bcdc338/sfia-review-handoff/latest-chatgpt-review.md) (blob `8d0106b1132bde7c92be24eff6630b3cb933454e`) consolide S1/S2. Effets distants vérifiés dans `mcleland147/chantiers360` : branche dédiée `procura/approval-eligibility-multi-candidate`, [HEAD 34634679](https://github.com/mcleland147/chantiers360/commit/346346799f5f70df225c037428d5d5e42f315cff), base `procura/approval-eligibility-v1@448529402dfb239ca0863bd4c68767343924d9b2` inchangée lors du contrôle, deux commits et sept fichiers dans le périmètre. Rapport, handoff métier et productions recueillis ; 25 tests PASS déclarés par Cursor, non rejoués par ChatGPT ; conformité métier réservée à N07.
- Défaut S2 : 37 activités outil persistées en un lot avec la fin, aucune activité outil intermédiaire disponible ; bouton Actualiser resté en attente selon Morris. Le code rendait la publication dépendante de lectures SDK potentiellement longues. Cause Studio établie dans le code ; chronologie native et durée exacte des appels sur S2 non observées. A19–A22 validés : publication progressive des faits disponibles, consultation passive/polling 3 s, superviseur unique sans nouveau canal de streaming, regroupement des prochaines preuves LIVE sous conditions.
- Correctif T1 livré : tampon acquitté après persistance, publication avant `getRun` et `conversation()`, lecture fournisseur unique détachée du tick, signalement de lenteur à 8 s sans second appel ni annulation fictive, rattrapage et terminal, consultation passive du cockpit. Traces minimales de réception/publication/durée SDK. Preuve déterministe : trois activités accessibles avant la fin malgré deux lectures bloquées ; échec d'écriture puis reprise. CA05 LIVE non qualifié ; cadence des callbacks SDK inconnue. Appariement natif/reconstruit approximatif par type et phase, historique borné (40 observations avec conservation des transitions déterminantes), tampon borné (80, saturation signalée), lecture fournisseur durablement bloquée possible ; pas de garantie d'exhaustivité. Évaluer les impacts réels avant nouveau hardening. `stream()` uniquement si nécessité démontrée et nouvel arbitrage.
- Correctif T2 livré : inventaires de sources repliables, lecture simplifiée et texte canonique exact accessible ; transformation de présentation uniquement. **CONTRACT INSTRUCTION READABILITY — ACCEPTED BY MORRIS** sur captures RECETTE du 11/12 vers 22:12 CET (sources ouvertes/fermées, canonique accessible). Réserve UX initiale close sur ce périmètre visuel ; pertinence des sources réellement transmises distincte (R07/R10). Pas de revendication pixel-perfect Figma ; copie et égalité octet à octet non vérifiées en RECETTE par ChatGPT.
- Références de livraison : [candidat 90644d31](https://github.com/mcleland147/sfia-workspace/commit/90644d31fba74abcc68dc61e348a5ca6e3edf7b0), arbre web `9aa6b6889f92334d3fc364e810a8f3e067287236`, BUILD_ID `1diAzmpupgj5IV6S0gPce`, port 3200, SDK 1.4.2, worktree RECETTE `sfia-wt-next-recette-supervision-20261211`, rollback `be787251` non exécuté. [Handoff engineering FULL](https://github.com/mcleland147/sfia-workspace/blob/125b37c3474c9843b3db46e5ac8f9078d91c8861/sfia-review-handoff/latest-chatgpt-review.md) (blob `86c7e45e7cf0c7f813dab69d769e1f09b5e35a71`) relu et complet ; diff documentaire post-livraison `acbf4437` sans changement de web. Build et tests ciblés favorables rapportés par Cursor, historique S2 préservé lors du redémarrage. Pas de preuve navigateur authentifiée de progressivité dans le cycle technique (login DEV désactivé). Observations runtime locales non réexécutées par ChatGPT.

### 24.2. Nouvelle mission Procura — préparation et révision réelles (sans dispatch)

Morris souhaite éprouver la supervision, l'accompagnement de Nora et le STOP sur une mission d'analyse technique réelle, utile et sans écriture métier. Analyse de l'évaluateur individuel et multi-candidats, règles couvertes, tests, cas limites, non-régression, risques et recommandations ; dépôt `mcleland147/chantiers360`, branche `procura/approval-eligibility-multi-candidate`, SHA de référence `346346799f5f70df225c037428d5d5e42f315cff`, périmètre `procura/approval-eligibility/`. SHA distant vérifié lors de l'inspection V1 ; à reconfirmer au départ. Rapport dans la réponse finale, aucun fichier/artefact dans le dépôt, aucune branche/commit/push/PR/merge/déploiement, aucun arbitrage métier. Tests/vérifications seulement sans effet résiduel ; pas d'installation. Le build standard émet dans dist/ ; ne pas le lancer tel quel dans le dépôt. Le contrat n'autorise aucun effet à lui seul.

- V1 : créée en RECETTE dans l'intervention d'éligibilité existante ; nouveau contrat distinct, mais même intitulé que le contrat de réalisation multi-candidats (« Évaluer plusieurs approbateurs potentiels pour une même étape dans Procura »). Captures Morris vers 22:17–22:18 CET et archive V1. Six rubriques et engagements inspectés par ChatGPT : mission, périmètre, capacités, limites/STOP, preuves/sources, identité globalement cohérents ; 12/12 fichiers Git nécessaires vérifiés au SHA de référence, D4 métier originaux non relus directement ; réserves nommage et mandat structuré. Aucun lancement.
- Demande de révision ciblée : renommer selon la mission d'analyse, expliciter l'absence d'opérations Git d'écriture et interdire tout artefact dans le dépôt, préserver le reste et ne pas créer un autre contrat.
- V2 : captures Morris vers 22:34 CET et archive V2. « Analyse technique et étude de non-régression du composant d'éligibilité des approbateurs Procura ». Compteurs UI avant → après : 2 interventions → 2 ; 4 contrats → 4 ; 6 versions → 7 ; intervention d'éligibilité 3 contrats ; contrat d'analyse 1 → 2 versions, aucune tentative. Le contrat courant V2 est inspectable, non transmis et non autorisé. Renommage, versionnement et conservation de la mission favorables visuellement ; identités/empreintes persistées et historique V1 exact à corroborer. V2 plus structurée et précise (règles, sources, vérifications conditionnelles, exclusions et restitution). L'enrichissement peut résulter de la demande plus précise, du contexte V1 et de l'obligation de reproduire la mission complète ; aucune autocritique automatique ni meilleure qualité systématique en V2 démontrée. Pas de V3 demandée pour la seule densité du texte.
- V2 : Nora dit que la nouvelle version n'a pas encore été écrite, alors que Studio indique « Contrat enregistré, version 2 » et affiche la V2. Avertissement : « La restitution de Nora n'a pas intégré le résultat de l'opération. Vous pouvez reprendre votre échange. » Enregistrement observable dans l'UI, restitution cognitive incomplète. Ne pas rejouer l'opération à partir du seul avertissement.
- V1 et V2 : exclusions d'écriture explicites dans le texte, effet consultation et Git requis ; malgré la demande V2, les opérations prévues restent affichées non établies. La représentation structurée doit distinguer liste vide et absence inconnue ; le contrat d'outil actuel possède `publicationOps` et `excludedPublicationOps`. Cause de l'écart (omission Nora, consolidation/persistance ou projection) non établie. Aucun droit implicite d'écriture n'en découle.

### 24.3. Réserves nouvelles et exit proposés

Les identifiants ci-dessous sont des repères locaux de suivi (§24), pas une renumérotation des R01–R35 ni de nouvelles décisions d'architecture.

| Repère | Constat et statut | Exit / traitement |
|---|---|---|
| 24-R1 / CA01 | Unicité d'intitulé au sein d'une intervention : règle explicitement demandée par Morris. Deux contrats distincts d'une même intervention ne doivent pas partager le même nom ; mêmes noms entre interventions différentes permis ; versions d'un même contrat autorisées. Doublon V1 observé, renommage V2 favorable. Règle non implémentée/généralisée. | Identifier origine du nom lors de la création (contexte hérité, production Nora, bridge/persistance). Nora nomme selon la mission ; Studio garantit l'unicité sans suffixe arbitraire. Définir les modalités de comparaison et traitement des doublons historiques sous mandat approprié ; ne pas réécrire les anciennes versions. Vérifier création, révision, même/différente intervention et concurrence proportionnée. |
| 24-R2 / CA02, R32 | Mandat lecture seule : opérations exclues en prose mais non structurées, y compris V2 après demande explicite. OPEN. | Examiner arguments admis, consolidation, corps persisté, projection et autorité effective ; `publicationOps: []` lorsque aucune prévue, exclusions explicites structurées ; préserver absence ≠ vide. Ne pas inférer un droit d'écriture. Avant prochain dispatch, confirmer la lecture seule et les restrictions effectives ; si non établies, STOP. |
| 24-R3 / A17, CA01/CA12 | Restitution Nora V2 discordante avec fait applicatif enregistré ; avertissement Studio. OPEN. | Corréler tour, résultat d'enregistrement et continuation cognitive (statut, ressources, usage/réconciliation, ownership, erreur). Le code de service conserve la réponse initiale si la continuation est inutilisable ; cause exacte NON OBSERVÉE. Ne pas réécrire le contrat pour résoudre la restitution, ni ajouter un second moteur. Rendre le résultat réellement acquis compréhensible au Pilote, sans faux succès ni réexécution. |
| 24-R4 / R10 | Qualité initiale du titre et suffisance V1 ; V2 plus détaillée après demande. OPEN, pas de défaut global démontré. | Examiner proportionnalité, non-omission des contraintes nécessaires et structuration dès la création ; longueur ≠ qualité. Pas de révision forcée ni multiplication systématique d'appels. |
| 24-R5 / R07, R10, N07 | Sources D4 originales non directement relues par l'exécuteur précédent ; V1/V2 reprises métier sans preuve indépendante de conformité au cadrage. | Distinguer consultation Nora, sources nécessaires à Cursor, sources effectivement utilisées et preuves ; qualifier la suffisance et la provenance en N07, sans anticiper D8 ni déclarer conformité. |
| 24-R6 / UX | Double titre « Instruction technique » dans V2 ; redondances de garde-fous génériques dans mission de lecture seule. Mineur. | Finition locale ultérieure si utile ; réserve de lisibilité des sources déjà acceptée par Morris, ne pas la rouvrir. |

Regrouper les correctifs de finalisation réellement nécessaires après qualification/diagnostic, plutôt que multiplier les cycles. La règle de nommage est actée par Morris dans l'échange ; l'implémentation et ses modalités ne sont pas approuvées par ce checkpoint. Les réserves historiques R01–R35, N01–N04, R35/A5 (cwd non sandbox OS), CA03 (accusé sans preuve d'intégralité fournisseur), R07/R10, C4/D8, dette TypeScript (115 diagnostics rapportés), test documentaire DENIED/AVAILABLE, mobile/Figma et observabilité/FinOps restent gouvernées. Aucun exit inventé.

**Précondition d'autorité avant nouvel effet :** cinq tests de `ml5-cursor-dispatch.pg.test.ts` en échec sur candidat et base précédente selon handoff. Le test « does not call the provider when the contract is no longer ready » attend un refus pour DRAFT alors que `contractStatusAdmitsExecution` admet DRAFT/NEEDS_REVISION/READY et que R24 ne rétablit pas READY/C5 : oracle probablement obsolète, pas de preuve de contournement par ce seul échec. Contrôles au point d'engagement présents dans le code ; quatre autres échecs non qualifiés (dont « keeps the engagement when the real document owner waits »). Leur nature et leur impact d'autorité doivent être établis avant GO REAL ; caractère préexistant insuffisant pour conclure. Aucun nouveau test exécuté dans cette consolidation.

### 24.4. Matrice de qualification courante (évaluation, non réception)

| Critère (§8 inchangé) | État au 11/12 après V2 | Preuve / suite |
|---|---|---|
| CA01 | Favorable S1 ; nouvelle préparation/révision favorable avec réserves | Continuité, V2, nommage et restitution 24-R1/R3 ; corroboration persistée V2 et exit avant réception. |
| CA02 | Favorable S2 en mutation ; incomplet sur lecture seule V1/V2 | Effets Git S2 vérifiés ; 24-R2 et contrôle mandat effectif avant dispatch. |
| CA03 | Favorable avec limite de preuve S2 | Corrélation locale décision/version/texte/empreinte/run ; accusé SDK, pas preuve d'intégralité fournisseur. Nouveau mandat/version à vérifier. |
| CA04 | Favorable LIVE S2 | Réalisation nominale et publication distante ; conformité métier non jugée. |
| CA05 | Défaut S2 ; correctif livré et preuve déterministe ; LIVE PENDING | Observer plusieurs activités significatives avant fin, sans clic ; corréler traces SDK/persistance/projection. |
| CA06 | Partiel ; correctif livré | Fraîcheur, états, chronologie, durée et provenance ; observer en LIVE sans inventer d'heure fournisseur. |
| CA07 | NON ÉPROUVÉ LIVE | STOP spécifique après observation nominale suffisante, distinction demandé/confirmé/non confirmé/fin naturelle, effets partiels. |
| CA08 | Couverture déterministe partielle à consolider | S4 : erreurs, incertitudes, restitution partielle ; réutiliser preuves et compléter seulement si manque significatif. |
| CA09 | Couverture déterministe partielle à consolider | S5 : reconnexion/reprise, unicité tentative/run, absence de redispatch, droits opposables. |
| CA10 | Couverture déterministe partielle ; historique S2 préservé au redémarrage rapporté | S5 : dossiers terminaux/incomplets, horodatage et compteurs ; pas de mutation historique. |
| CA11 | Favorable S2, preuves consolidées | Trois retours et identités corrélées ; pour analyse sans écriture, restitutions adaptées au contrat, productions Git non attendues, partiel si STOP. |
| CA12 | Cockpit et instruction acceptés visuellement sur périmètre observé ; accompagnement Nora LIVE PENDING | S6 : demander l'avancement, difficultés, STOP/issue ; vérifier faits observés vs déclarations et limites. |

### 24.5. Prochaine séquence — CA05, CA06, CA12, CA07

1. **Avant GO REAL** : inspecter la V2 exacte du contrat d'analyse (identité/empreinte/version, instruction, mandat et restrictions effectifs en lecture seule, autorisations Git/D4 applicables, base et HEAD, workspace et identité Cursor, absence de tentative existante pour cette version, disponibilité RECETTE). Qualifier les échecs de tests d'autorité résiduels ; ne pas lancer si un doute matériel subsiste. R35 reste un risque accepté borné, pas une sandbox démontrée. Aucun GO antérieur réutilisable.
2. **CA05/CA06** : après autorisation Morris spécifique et HumanDecision sur V2, observer le run sans Actualiser ; capturer plusieurs activités avant terminal et leurs heures, état de fraîcheur/indisponibilité, début/fin et durée. Le polling 3 s est conservé ; objectif indicatif côté Studio ~6 s après réception d'un événement, non SLA fournisseur. Traces de réception/publication et durées getRun/conversation pour discriminer retard fournisseur et retard Studio. Si les événements arrivent encore groupés, CA05 non satisfait : diagnostic ciblé et arbitrage éventuel du canal SDK natif, sans masquer le défaut.
3. **CA12 / S6** : pendant le même run si fenêtre suffisante, demander à Nora où en est la réalisation, ce qui a été réellement fait, les difficultés et conséquences d'une interruption ; vérifier réponse ancrée dans la tentative et faits disponibles, sans nouveau dispatch.
4. **CA07 / S3** : uniquement après observation nominale suffisante, run toujours actif et GO Morris spécifique pour l'interruption ; demander STOP dans Studio, distinguer demande/confirmation/absence de confirmation/fin naturelle concurrente ; constater effets partiels, état terminal et disponibilité des restitutions. STOP n'est pas rollback. Ne pas retarder artificiellement la réalisation ni inventer d'activité. Si run terminé avant STOP ou fenêtre insuffisante, ne pas prononcer PASS ; nouvel essai borné seulement si nécessaire et autorisé. Le regroupement A22 n'est pas une autorisation d'effet.
5. Contrôler le dépôt inchangé et l'absence de fichier/artefact résiduel selon mandat, collecter traces et résultats corrélés. Consolider S4/S5 et les réserves N05/N06 ; correctif groupé si impact réel, revue, réception explicite Morris puis gates Git distincts. N07 ensuite (qualification des résultats et analyse cognitive), N08 non engagé.

**État courant :** N05 ACCEPTED WITH RESERVES (historique) — FINALIZATION IN PROGRESS ; S1 ACCEPTED WITH RESERVES ; S2 NOMINAL REAL EXECUTION OBSERVED ; SUPERVISION REMEDIATION RECETTE DELIVERED ; CONTRACT INSTRUCTION READABILITY ACCEPTED BY MORRIS ; ANALYSIS CONTRACT V2 PREPARED — NOT AUTHORIZED / NOT DISPATCHED ; CA05/CA06 LIVE REQUALIFICATION PENDING ; CA12 LIVE PENDING ; CA07 NOT RUN ; N06 RECEPTION NOT GRANTED ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO PR ; NO MERGE ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 25. Checkpoint — qualification LIVE après remédiation, arbitrages de simplification et finalisation — 12/12/2026

### 25.1. Références et autorité

Contribution documentaire directe sous GO Morris du 12/12/2026 (SEF §10), limitée à ce suivi et au registre de couverture ML5 sur `fix/next-governed-realization@043e50c933d8b80108d5b9d00b629ad45cb1692d` ; base `main@c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Capitalisation des résultats observés et des arbitrages explicitement validés dans l'échange ; pas de modification normative de la Roadmap, de SEF, des décisions historiques, des contrats existants, du runtime ni des tests. Ce checkpoint précise le périmètre de réception courant et supplante les attentes de campagne §24.5 qui ne sont plus retenues ; les critères et observations historiques restent lisibles. Pas de PR, merge, nouveau dispatch ni promotion. État local NON OBSERVÉ. Références produit : candidat RECETTE `90644d31fba74abcc68dc61e348a5ca6e3edf7b0`, build `1diAzmpupgj5IV6S0gPce`, arbre web `9aa6b6889f92334d3fc364e810a8f3e067287236`, SDK 1.4.2 (identité de livraison rapportée §23–24 ; runtime non réinspecté ici).

**Contrôle d'autorité préalable** : [handoff engineering du 11/12, 23:04 CET](https://github.com/mcleland147/sfia-workspace/blob/65e258a66e1f606b73be3e7822fb26ffb29df230/sfia-review-handoff/latest-chatgpt-review.md), blob `ee6969639dda6ef0e863e4a700a1fdacf9bed0c0`, revu favorablement par ChatGPT. Aucun changement produit ; alignement local FF documentaire rapporté. Les cinq échecs de `ml5-cursor-dispatch.pg.test.ts` (23/28 réussites sur l'arbre servi) sont expliqués par les anciens oracles READY, second contrôle Git, fraîcheur cognitive/D4 et verrou documentaire supprimés selon R24. Décision applicable, restrictions, claim/fencing, empreinte et absence de second envoi restent opposables. Pas de nouvelle exécution des tests pendant ce contrôle. Réécrire les cinq oracles conformément à R24 avant intégration finale, sans réintroduire READY/C5 ni la fraîcheur globale ; conserver la limite de non-recontrôle Git entre autorisation et engagement. R35/A5 demeure : le cwd n'est pas une sandbox OS ; jeton Cursor non inspecté.

- V2 analyse : `tctr_2ba82a8f-4057-498d-a2f7-0c7c38ed76d4`, clé `rctr_tcmd_fc78e1e0-5e96-4b68-bdc1-8bf20f5158d5`, version 2, empreinte `e0b3d17c6e3612d0599340d8f392253e3c2c716cda7c9bcf71e83bfc9ae8b0ae`, intervention `riv_f592bd8e-e539-4aea-82ac-68b0b88b842d`. V1 préservée selon lecture SQL READ ONLY Cursor. Absence de décision/tentative constatée **avant** le lancement, non état actuel.
- 24-R2 précisée : arguments Nora et JSON persisté `gitEffect=read`, `publicationOps` absent, `excludedPublicationOps=[create_branch, commit, push]`. Les exclusions sont bien structurées ; la liste positive a été omise par Nora, pas perdue par Studio. Aucun droit d'écriture induit. Réserve de complétude/lisibilité (absent ≠ vide), non défaut d'autorité démontré. 24-R1/R3/R4/R5/R6 maintenues.
- Mission et référence Git : analyse technique et non-régression sans écriture ni artefact résiduel, résultats dans la réponse finale ; `mcleland147/chantiers360`, `procura/approval-eligibility-multi-candidate@346346799f5f70df225c037428d5d5e42f315cff`. HEAD métier encore identique lors de la relecture Git du présent checkpoint ; ne prouve pas l'absence de tout effet local ou sur d'autres refs.

### 25.2. Résultats du nouvel essai REAL sur V2

GO Morris spécifique REAL EXECUTION V2 / CA05 / CA06 / CA12 donné, puis réalisation engagée depuis RECETTE. Sources : vidéo et captures Morris du 11/12 en soirée, revue ChatGPT et retour utilisateur du 12/12 plusieurs heures après la fin. Il s'agit de preuves d'usage, pas d'une lecture SQL ni de journaux SDK. Identifiants exacts de la nouvelle tentative, HumanDecision, run, empreinte de transmission, heures UTC et données persistées à corroborer. Ne pas confondre cette tentative d'analyse avec la tentative S2 d'implémentation `efx_9ef1f9c5-2619-42aa-be91-48816bf7c267`.

| Critère | Observations et verdict de revue | Limite / suite |
|---|---|---|
| CA05 — activité progressive | Plusieurs activités visibles avant fin (horaires UI 23:23:55, 23:23:57, 23:24:02 ; fin observée 23:24:43). Progression automatique observée dans la vidéo, contrairement aux 37 activités groupées de S2. LIVE FAVORABLE WITH RESERVES (verdict ChatGPT proposé). | Corroborer réception/persistance/affichage, déduplication et provenance ; pas de nouveau chantier streaming sans défaut réel. |
| CA06 — états et fraîcheur | Passage temporaire En cours → À confirmer → En cours alors que des activités sont affichées ; bouton Demander STOP disparaît puis revient. Fin de réalisation observée, durée affichée 50 s. PARTIALLY SATISFIED. | Le seuil de lenteur fournisseur 8 s et `noteObservationUnavailable` sont une piste as-built, pas la cause du cas démontrée. Distinguer état établi du run et qualité de son observation. |
| CA12 — réponse Nora pendant le run (ancien périmètre) | À la question d'avancement, réponse essentiellement sur l'implémentation multi-candidats précédente ; elle indique que l'analyse V2 ne semble pas lancée, alors que le cockpit en montre l'engagement. Réponse prudente sur les sources, mais non ancrée dans la tentative courante. Ancienne attente non satisfaite ; nouvelle décision A23 ci-dessous. | Temps de réponse peu utile par rapport à la durée du run selon Morris. Ne pas ouvrir de chantier de supervision cognitive temps réel. |
| CA07 — interruption | Run terminé naturellement avant que Morris puisse demander STOP. NOT RUN. | Aucune demande ni confirmation d'arrêt démontrée. Essai distinct borné sous GO spécifique après correction de l'action STOP si nécessaire. |
| CA08 / CA11 — restitutions | Écran terminal « Réalisation terminée avec retour partiel » : rapport Cursor « format incomplet », Review Handoff « non reçu/non collecté », productions Git « non observées/non collectées ». Morris constate les mêmes états plusieurs heures après ; aucun résultat exploitable pour lui. | Incident persistant, pas une simple collecte encore en cours supposée. Rapport original et motif de validation exact NON OBSERVÉS directement ; ne pas conclure que le rapport est absent, ni que les trois livrables étaient nécessaires. |

CA04 nominal avec publication et CA11 sur S2 restent favorables ; la restitution de l'analyse en lecture seule est un nouveau cas non satisfait du résultat utilisateur. La conformité métier n'est pas requalifiée par ce checkpoint. Le GO du run V2 est consommé ; aucun nouveau run ni STOP autorisé par le présent mandat documentaire.

### 25.3. Arbitrages Morris A23–A26 — VALIDÉS DANS L'ÉCHANGE, NON IMPLÉMENTÉS

Références : RG-REAL-007 (restitution adéquate et proportionnée), responsabilités D3/D6/D7/D8/D9, SEF-06/07/11. Ces orientations sont actées dans le suivi candidat, pas une nouvelle baseline normative ou une adoption. Modalités techniques à instruire, puis à soumettre à revue et mandat de réalisation.

| ID | Arbitrage validé | Critère de sortie / frontière |
|---|---|---|
| A23 — Supervision cognitive proportionnée | Retirer l'investigation conversationnelle de Nora **pendant** le run du périmètre obligatoire de réception N06 ; le cockpit Studio suffit au suivi LIVE. Une réponse opportuniste éventuelle n'est pas interdite, mais n'est ni un gate ni un chantier dédié. Priorité à l'analyse a posteriori des résultats, difficultés et suites par Nora, principalement N07. | CA12 conserve la lisibilité et l'utilité du cockpit (validation visuelle Morris acquise sur le périmètre observé ; régression à éviter). Le constat de réponse erronément centrée sur la tentative historique demeure traçable ; pas de PASS cognitif inventé. S6 LIVE n'est plus requis. Préserver la capacité de mise à disposition des faits corrélés à Nora pour la suite, sans second superviseur, nouvel appel par tick ni boucle cognitive imposée. |
| A24 — Restitution proportionnée à la mission | Nora définit de manière autonome les résultats/livrables utiles dans le contrat, selon le besoin et les effets autorisés. Cursor restitue le résultat et les références réellement produites. Studio reçoit, conserve et collecte les pièces pertinentes quand elles existent ; pas d'obligation systématique d'un handoff, d'un manifeste et de productions Git pour toute mission. Pas de publication artificielle pour une analyse. | Une mission de lecture seule peut être pleinement restituée par le rapport original. Une mission avec publication fournit les références réelles utiles (dépôt/ref/SHA/chemin selon le cas). Une publication n'est pas créée ni autorisée par la seule attente d'une restitution. Les effets Git inattendus restent constatables et soumis aux règles D6/D9 ; la conformité relève de D8/N07. |
| A25 — Résultat original en premier | Le rapport réellement reçu via Cursor doit rester accessible et corrélé à sa tentative, même lorsqu'il ne respecte pas un schéma de restitution. Format exploitable = facilitateur d'interprétation, pas préalable systématique à la consultation du contenu reçu. | Séparer réception/accessibilité, interprétation structurée et qualité/conformité. Préserver original, provenance, identité, empreinte, restrictions de lecture et contrôles légitimes de secrets/taille. En cas de retour absent, tronqué, rejeté ou incohérent, ne pas inventer de contenu ni de succès. Une pièce attendue réellement manquante doit rester signalée. |
| A26 — Présentation stable des trois restitutions | **Précision Morris du 12/12 : conserver les trois rubriques dans l'IHM** (Rapport Cursor, Review Handoff, Productions Git). Ne pas les masquer selon la mission. Réutiliser la représentation des états existante et prévoir un état lisible « Non applicable » / « Non prévu » pour un livrable non attendu ; libellé et représentation interne exacts à préciser au diagnostic. | Rapport reçu accessible ; handoff ou productions Git non prévus ne déclenchent pas à eux seuls un retour partiel. Une pièce attendue mais absente reste distincte d'une pièce non prévue ; attente inconnue ≠ non applicable ; référence déclarée non observée ≠ publication vérifiée. Un livrable inattendu effectivement reçu/observé reste visible, avec limites ou écarts. Pas de nouvelle typologie de réalisation, de surface conditionnelle ni de multiplication des états. |

A26 remplace explicitement l'idée antérieure ChatGPT de masquer les rubriques non pertinentes. L'applicabilité d'un livrable découle des attentes du contrat et des faits disponibles ; Nora n'a pas à exécuter une investigation supplémentaire pour remplir des champs inutiles. Studio porte la disponibilité factuelle et la corrélation, sans déléguer une décision d'autorité à Nora. Un statut non applicable ne peut ni effacer un effet observé ni signifier que le dépôt est certainement inchangé. Pas de règle normative nouvelle ni de modification rétroactive des obligations gelées, de la version autorisée, des empreintes ou des preuves historiques. Pour les contrats existants, instruire une consultation/récupération compatible avec le retour original déjà conservé ; pas de redispatch pour obtenir un nouveau format. Ne pas confondre obligations produit Cursor et Review Handoff engineering SFIA v2.6, qui reste obligatoire selon son contrat.

### 25.4. Investigation et rationalisation à préparer — trois axes, un macro-lot

**T1 — Finalisation contractuelle N05.** Exploiter les cas réels V1/V2 et les arguments admis/persistés. 24-R1 : comprendre le titre identique à la création alors que la révision sait le renommer ; unicité par intervention selon règle Morris, sans suffixe arbitraire ni réécriture historique. 24-R2 : corriger l'omission de la liste positive vide lorsqu'aucune opération prévue, ou rendre l'information structurée suffisante et cohérente sans inventer des droits. 24-R3 : diagnostiquer l'échec de restitution Nora après enregistrement réussi (A17). 24-R4 : suffisance initiale/proportionnalité, sans inflation du texte ni auto-révision obligatoire. 24-R5 et R07/R10 : conserver la frontière N07 pour provenance et suffisance des sources métier ; 24-R6 finitions mineures uniquement si utiles. Actualiser les cinq oracles R24, en conservant les invariants d'autorité réellement applicables. Pas de nouveau gate ou de second moteur.

**T2 — Supervision et STOP N06.** Corréler les faits du run V2, les logs onDelta/lecture/persistance et la projection. Examiner `cursor-attempt-service.ts` (seuil PROVIDER_READ_SLOW_MS = 8000, état d'observation), `cursor-live-supervisor.ts`, `CursorRealizationSurface.tsx` et conditions d'admission du STOP. Vérifier si une observation lente entraîne à tort la confusion état/fraîcheur et la disparition de l'action STOP. Proposer le chemin le plus simple qui conserve une indication honnête du dernier état connu et de l'incertitude, ainsi que l'action d'arrêt si la tentative identifiable reste admissible ; ne jamais promettre l'arrêt effectif avant observation fournisseur. Préserver CA05 progressif, idempotence, identité de run, STOP demandé/confirmé/non confirmé, course avec fin naturelle, collecte terminale ; pas de nouveau streaming par défaut.

**T3 — Restitutions N06.** Lire en priorité le rapport original de la tentative V2, ses métadonnées et raisons de rejet/incomplétude, le plan autorisé et les restitutions persistées. Comparer à S2 avec publication. Dans le candidat, `restitution-obligations.ts` injecte des obligations communes v1 et le texte du format ; `restitution-format.ts` énumère 24 champs du rapport et 18 rubriques handoff ; `triple-restitution.ts` dépend d'un candidat interprété pour collecter des références (rapport partiel exploitable pour collecte seulement sous conditions incluant dépôt/commit) et initialise handoff/productions comme non reçus/non observés. C'est une rigidité vérifiée dans le code, non la cause exacte de l'incident V2 avant lecture de l'original. Examiner le pipeline de collecte, la projection et le calcul du retour partiel : conserver l'original sûr et lisible, rendre les références complémentaires opportunes sans forcer une publication, garder les trois lignes et l'état non applicable A26. Examiner le traitement des missions avec livrable attendu manquant, rapport libre, JSON invalide, absence de rapport, références réelles, droits/identités contradictoires, terminal interrompu et récupération d'un retour existant. Ne pas introduire un deuxième collecteur, une obligation de JSON artificielle ou un nouveau système de qualification en N06. Ne pas modifier le résultat métier ni le contrat historique.

**Méthode et gates** : investigation groupée read-only sur les preuves existantes, puis proposition de rationalisation avec code source, causes établies/non observées, responsabilités, mécanismes à retirer/conserver, blast radius (API/données/UX/autorité/tests), dette/exit, stratégie de récupération historique sans réécriture canonique, preuves et conditions de livraison. Pas de nouveau dispatch pour diagnostiquer. Regrouper les correctifs justifiés dans un même lot d'implémentation/qualification avec intégration commune ; ne pas transformer chaque réserve en sous-chantier. Aucun GO technique, nouveau schéma, migration, publication candidat, livraison ni action réelle induit par la présente publication documentaire. Le diagnostic et ses modalités seront routés via SFIA v2.6 ; code/tests/runtime relèvent de Cursor. Revue indépendante et décision Morris avant construction.

### 25.5. Matrice courante et trajectoire de réception

| Critère | État après le nouvel essai et A23–A26 | Exit restant |
|---|---|---|
| CA01 | Favorable S1 et révision V2 ; réserves ouvertes | T1 : unicité, restitution après enregistrement, suffisance. |
| CA02 | S2 favorable ; V2 lecture seule autorité corroborée | T1 : complétude liste positive, exclusions structurées préservées. |
| CA03 | S2 favorable avec limite d'attestation fournisseur | Corroborer nouvelle tentative V2 et empreinte ; pas de preuve cryptographique fournisseur supposée. |
| CA04 | S2 nominal LIVE favorable ; V2 fin observée | Distinguer fin du run et qualité des résultats. |
| CA05 | LIVE FAVORABLE WITH RESERVES (proposé) | Consolider traces, conserver la progressivité ; pas de refonte. |
| CA06 | PARTIAL | T2 : état et fraîcheur, STOP, horodatage/déduplication. |
| CA07 | NOT RUN | Essai d'interruption sous GO spécifique ; pas de PASS sur une fin naturelle. |
| CA08 | PARTIAL | T2/T3 : erreurs, incertitude, retours partiels réellement significatifs ; S4 preuves existantes. |
| CA09 | Couverture partielle | S5 : reconnexion/reprise sans redispatch, collecte idempotente. |
| CA10 | Couverture partielle | S5 : redémarrage, dossiers historiques et retours partiels ; préserver historique. |
| CA11 | S2 favorable ; V2 restitution non satisfaisante | T3 : accès au résultat réel et applicabilité des pièces, non-régression des publications. |
| CA12 | Cockpit et instruction favorables visuellement ; A23 validé | Maintenir UX utile ; accompagnement conversationnel LIVE retiré des conditions obligatoires N06. Analyse a posteriori N07, pas de S6 LIVE bloquant. |

Suite : (1) checkpoint documentaire présent ; (2) investigation T1/T2/T3 et proposition simplifiée ; (3) revue ChatGPT/arbitrage Morris puis correction, preuves d'intégration et navigateur, publication et livraison sous mandat adapté ; (4) vérification RECETTE des restitutions de lecture seule et du parcours avec publication, stabilité du cockpit et preuve CA07 avec fenêtre suffisante et GO spécifique ; privilégier récupération du retour existant et preuve déterministe si pertinentes, pas de rejeu gratuit ; (5) consolidation S4/S5 et oracles R24, arbitrage des réserves avec exit ; (6) réception explicite N05–N06 puis gates Git distincts ; (7) N07, exploitation cognitive a posteriori et qualification des résultats par rapport au contrat ; N08 différé.

**État courant :** N05 ACCEPTED WITH RESERVES (historique) — FINALIZATION IN PROGRESS ; S1 ACCEPTED WITH RESERVES ; S2 NOMINAL REAL EXECUTION OBSERVED ; SUPERVISION REMEDIATION RECETTE DELIVERED ; ANALYSIS V2 REAL EXECUTION TERMINAL OBSERVED — RESTITUTION INCIDENT OPEN ; CA05 LIVE FAVORABLE WITH RESERVES (PROPOSED) ; CA06 PARTIAL ; CA07 NOT RUN ; CA11 READ-ONLY RESTITUTION OPEN ; A23–A26 VALIDATED BY MORRIS — NOT IMPLEMENTED ; CA12 LIVE COGNITIVE REQUIREMENT REMOVED FROM N06 RECEPTION SCOPE ; THREE-AXIS INVESTIGATION NEXT ; N06 RECEPTION NOT GRANTED ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO NEW REAL DISPATCH ; NO PR ; NO MERGE ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 26. Checkpoint — macro-lot D1–D5 en DEV — 12/12/2026

Morris a validé D1–D5 avec une exigence de simplification : supprimer et réutiliser, ne pas ajouter de moteur. Le lot est un candidat DEV. RECETTE reste `90644d31`. Aucune réception n'est prononcée.

Retiré : le couplage qui effaçait le rapport original lorsqu'aucune production Git n'était rattachée ; l'injection systématique des obligations de restitution sur le chemin de préparation Nora ; le remplacement de « En cours » par « À confirmer » lorsqu'un run est déjà identifié. Une lecture lente ne retire plus STOP.

Conservé : le superviseur, le polling, le collecteur, les trois rubriques, l'autorité D6, les contrats historiques et leurs textes. Les nouvelles préparations Nora n'emportent plus le boilerplate. Une obligation présente mais non conforme reste refusée. L'absence de boilerplate n'est plus un blocage.

Ajouté, parce que la règle Morris l'exige : le refus d'un second titre identique dans la même intervention, sous le verrou de l'intervention, sans suffixe et sans réécriture. La bannière nomme la version enregistrée quand la continuation de Nora n'a pas intégré le résultat. Les exclusions Git déjà persistées sont affichées. Une pièce non prévue ne rend plus le retour partiel à elle seule. Le libellé est « Non prévu ».

Les cinq oracles R24 attendent désormais le comportement actuel : DRAFT n'empêche pas l'appel, le second contrôle Git et la fraîcheur documentaire ne sont pas rétablis, le verrou documentaire n'est pas tenu. Les refus de décision, de restriction et de claim restent les tests qui les couvraient déjà.

CA07 LIVE n'est pas exercé. Le navigateur authentifié DEV n'a pas été parcouru : le login de test est désactivé. Les vues sont couvertes par les tests de projection.

**Statut :** N05 FINALIZATION IN PROGRESS ; D1–D5 IMPLEMENTED IN DEV ; RECETTE NOT PROMOTED ; N06 RECEPTION NOT GRANTED ; CA07 NOT RUN ; N07 DEFERRED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 27. Checkpoint — fermeture revue ChatGPT ciblée D1–D5 — 12/12/2026

Morris a autorisé un second cycle borné sur le candidat `2cd9486b`, sans rouvrir T1/T2/T3 ni les mécanismes D1–D5 déjà livrés. Objectif : fermer les dix écarts de la revue indépendante par correction dans les producteurs, projections et consommateurs existants.

**Restitution.** « Non prévu » et « Attente non établie » ne sont plus remplacés par « Non collecté » ni signalés comme pièce manquante dans le suivi et le cockpit. Les textes terminaux du suivi sont factuels : plus d’affirmation systématique des trois restitutions. `reviewHandoffExpectation` se distingue du mandat Git seul ; les productions Git restent sur `gitProductionsExpectation`. La synthèse cockpit reçoit les attentes établies, pas les seuls libellés UI.

**Consultation et continuité.** Le rapport Markdown reste consultable sans dépôt Git (preuve C4 PostgreSQL). La bannière Nora lit le titre enregistré après bridge (`getTechnicalContract`). L’outil `submit_cursor_contract_production` documente `publicationOps` (omis / vide / renseigné). **Régression D1 (639a643a) :** réintroduction erronée de `applyCommonRestitution` sur la préparation Nora — corrigée au cycle suivant (§28). Une re-collecte Git reste possible tant qu’une pièce est `inaccessible` ou `not_observed`, sans nouveau moteur (`restitutionGitPiecesRetryNeeded`).

**Qualification.** C4 : 19 PASS (Cursor SCRIPTED, GitHub SCRIPTED, PostgreSQL isolé). Campagne mandatée : 109 PASS (séquentiel). Build production PASS après correction de type cockpit. Navigateur authentifié DEV : NOT RUN (`STUDIO_DEV_TEST_LOGIN=0`). Runtime DEV actif : PID 64071, `next-server` sur `127.0.0.1:3100`, cwd worktree web — mode développement, distinct du dernier `npm run build` (BUILD_ID non attribué au processus dev).

**Statut :** N05 FINALIZATION IN PROGRESS ; N06 RECEPTION NOT GRANTED ; CA07 NOT RUN ; CA11 relecture V2 RECETTE différée ; CA12 NOT RUN ; RECETTE NOT PROMOTED ; N07 DEFERRED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 28. Checkpoint — correction régression D1/D2 — 12/12/2026

**Constat ChatGPT :** au commit `639a643a`, `nora-contract-prepare.ts` et la route API de création manuelle réinjectaient `applyCommonRestitution`, contredisant D1 validé à `2cd9486b`.

**Correction :** suppression de l’injection sur `prepareTechnicalContractFromNora` et sur `POST …/realization/contracts` (hors `fromNoraInvestigation`, déjà passé par prepare). `applyCommonRestitution` / `withScriptedRestitution` restent pour fixtures et contrats historiques explicitement v1 ; `reviewHandoffExpectation` reconnaît l’obligation enregistrée sans imposer de handoff sur une préparation neuve.

**Preuve :** chaîne nominale PostgreSQL (bridge → persistance → READY → autorisation → transmission SCRIPTED) sans `commonObligations` ; contrat historique v1 inchangé ; campagne mandatée **112 PASS** ; build PASS.

**Statut :** D1 REGRESSION CLOSED (DEV) ; RECETTE NOT PROMOTED ; N06 RECEPTION NOT GRANTED ; CA07 NOT RUN ; NO RELEASE ; NOT ADOPTED.

## 29. Checkpoint — admission à l'exécution et préparation contractuelle — 12/12/2026

**Promotion RECETTE précédente (non modifiée par ce cycle) :** candidat `1b0eb3477cf0fdb851a69cdfe3adea76b875920d`, BUILD_ID `koooTZ8aPZw3SK7H5RETm`, handoff `c6daec3f9612204ab640369c04c9be34d913d164`.

**Observations RECETTE (Morris, authentifié) :** rapport V2 historique accessible ; S2 multi-candidats partiellement favorable, non bloquant, sans correction spécifique ; refus correct d'une révision d'un contrat déjà réalisé ; création nominale d'un contrat documentaire Procura (D1 favorable à la préparation) ; révision V2 restructurée au-delà de la demande, titres intervention/contrat identiques, consignes d'arrêt et de réversibilité accumulées ; bouton Exécuter absent.

**Décisions Morris :** C1–C4 VALIDATED BY MORRIS.

**Corrections :**
- C1 — suppression de `contractLaunchBlocked`, qui exigeait `commonObligations` avant Exécuter. L'autorité humaine, le statut, l'historique et l'absence de tentative déjà engagée restent.
- C2 — instructions model-facing de `submit_cursor_contract_production` et du conducteur : V1 suffisante, révision proportionnée, contenu consolidé complet. Pas de second appel Nora.
- C3 — `interventionTitle` distinct de `title`, transmis jusqu'à la création d'intervention. Une révision ou un second contrat ne renomme pas l'intervention existante. Pas de migration.
- C4 — déduplication exacte des garanties Studio déjà injectées (`uniqueContractClauses`). Les restrictions de mission restent.

**Preuves DEV :** rendu statique du bouton Exécuter sans obligations communes ; PostgreSQL isolé pour titres, révision V2 et consignes ; campagne 10 fichiers, 127 PASS (Nora et GitHub SCRIPTED, Cursor SCRIPTED). Build PASS. Navigateur authentifié : NOT RUN — le harness existant dépend d'un login de test interdit sur le DEV nominal.

**Limites :** la proportionnalité cognitive LIVE de Nora n'est pas prouvée par les fixtures. La collecte des futures productions, la qualification du contrat documentaire, la supervision en usage réel et CA07 LIVE restent ouvertes.

**Statut :** N05 FINALIZATION IN PROGRESS ; N06 RECEPTION NOT GRANTED ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. RECETTE inchangée.

## 30. Checkpoint — simplification de la réalisation gouvernée — 12/12/2026

RECETTE C1–C4 rapportée sur 85835e4f / BUILD_ID DT6oOOjTFvMJi3tN12JjD / port 3200, handoff 6f4df6e0. C1 admission navigateur et confirmation favorable au périmètre observé ; réalisation documentaire V2 Procura terminée à 10:43:56, rapport original consultable, supervision progressive favorable sur les observations partielles. Cursor déclare le guide préparé en non suivi sur la base, sans branche dédiée, commit ni push, faute d'autorisation comprise ; aucune publication prouvée, collecte nominale non qualifiée. HumanDecision exacte, transmission persistée et workspace NON OBSERVÉS directement par ChatGPT ; causalité complète à corroborer. S2 historique non bloquant sur décision Morris ; pas de rejeu.

Morris valide le principe directeur, le macro-lot et les arbitrages de séparation des responsabilités : une confirmation du contrat exact, admission/transmission rationalisées, Git délégué distinct des effets Git directs Studio, réception factuelle distincte de l'analyse métier Nora, préservation intégrité/autorité/concurrence/STOP/reprise/historique/continuité N07. Il autorise la mise à jour documentaire directe sur la branche candidate, puis demande une revue avant préparation du mandat Cursor.

Source de conception : [Contrat d'architecture V0.2](contrat-architecture-simplification-realisation.md), §§10–15 ; synchronisation des dossiers D6/D7/D8/D9, conducteur cognitif et contrat technique Travail avec Nora. Inventaire approfondi sur l'arbre web 07254288, limites de fermeture inverse explicites ; aucun changement technique. Ne pas ouvrir un nouveau chantier : un mandat intégré avec fermeture locale des dépendances avant édition, STOP si arbitrage structurant nécessaire. Qualification SFIA v2.6 Critical proposée, GO distinct attendu.

**Statut :** SIMPLIFICATION ARCHITECTURE ORIENTATIONS VALIDATED BY MORRIS ; DOCUMENTATION UPDATED ; DEPENDENCY IMPACT INVENTORY PARTIALLY ESTABLISHED ; IMPLEMENTATION NOT AUTHORIZED ; N05 FINALIZATION IN PROGRESS ; N06 RECEPTION NOT GRANTED ; CA07 NOT RUN ; N07 DEFERRED ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. Aucun runtime ou effet métier modifié.

## 31. Checkpoint — construction de la simplification — 12/12/2026

GO Morris de construction sur l'architecture V0.2 (`db5015e4`). Fast-forward documentaire uniquement. Arbre web d'entrée inchangé.

**Inventaire fermé au périmètre édité.** `mandateCitesCurrentQualification` n'avait aucun refus possible. Retirée, avec ses branches mortes. `qualificationInspectionRef` et `assertCurrentGitAuthority` restent. Le dispatch Cursor n'appelle pas l'autorité Git directe de Studio.

**Axe 1.** La transmission ajoute, seulement après vérification de la décision, que le Oui couvre les opérations prévues par cette version, sans élargir le mandat. Une reprise pré-effet réutilise le texte historique si son empreinte correspond. Nora est instruite de ne pas exiger une seconde autorisation métier après confirmation.

**Axe 2.** Les effets Git portés par Studio conservent `assertCurrentGitAuthority`. Une pièce Git déléguée se vérifie par les lectures du projet, pas par une seconde confirmation.

**Axe 3.** Un rapport Markdown reste l'original. Une fence exacte `sfia-git-piece` (dépôt, commit, chemin) est vérifiée sans manifeste. Le handoff métier n'est pas exigé pour conclure cette pièce.

**Preuves.** Campagne des suites V0.2 : 192 PASS après alignement de l'oracle « Git indiqué : non établi » et du harness scripté de l'analyse. Navigateur authentifié : NOT RUN. RECETTE non modifiée.

**Réserves.** Qualité cognitive LIVE, publication Git réelle, collecte d'une production distante, CA07, réception N05–N06. La tentative documentaire Procura n'est pas relancée.

**Statut :** N05 FINALIZATION IN PROGRESS ; N06 RECEPTION NOT GRANTED ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED. RECETTE inchangée.

## 32. Checkpoint — finalisation de la simplification — 12/12/2026

Revue ChatGPT de `7644d083` : trois écarts. GO Morris de finalisation, sans nouvel arbitrage.

**Transmission.** La reprise pré-effet n'envoie plus une projection reconstruite. Les octets dont l'empreinte a été vérifiée sont ceux passés à `dispatchCursorRun`. Un texte absent ou divergent est refusé. Les nouvelles transmissions indiquent la convention `sfia-git-piece`.

**Collecte.** Une fence n'est lue que si le rapport n'est pas rejeté. Le dépôt est comparé au mandat. Chaque référence conserve son dépôt. La pièce agrégée est la première accessible, pas la première déclarée. Une lecture inaccessible peut être reprise. L'accès au contenu n'est pas une preuve d'attribution.

**Dossier.** Le pipeline nominal ne crée plus de qualification métier et n'applique plus l'heuristique de critères. Le dossier est disponible sans handoff ni production Git lorsque ces attentes sont `not_planned` et que le rapport est reçu. Une analyse Nora explicite peut ouvrir un support d'avis, sans verdict automatique à la réception.

**Preuves.** 27 suites, 195 PASS. Navigateur authentifié NOT RUN. RECETTE non modifiée.

## 33. Checkpoint — convergence des consommateurs du dossier — 12/12/2026

Revue ChatGPT de `8ef01c94` : les consommateurs du dossier ne lisaient pas les mêmes attentes. GO Morris de convergence, sans nouvel arbitrage.

**Attentes.** Le pipeline, l'API, l'interface et le suivi lisent le contrat de la tentative, version comprise. `not_planned` n'est pas une absence bloquante. `expected` manquant reste un écart. `unknown` n'est ni satisfait ni inventé ; le dossier reste consultable. Une obligation historique de handoff reste exigée.

**Rapport.** Un Markdown corrélé, intègre et non rejeté est utilisable même si le parseur v1 dit `format_incomplete`. Un rapport rejeté ne le devient pas parce que son texte existe.

**Accès.** Le rapport SDK dépend de l'identité, de la tentative et des restrictions de son contenu. Il ne dépend pas d'un handoff Git ni des droits Git courants. Les productions Git restent soumises à ces droits, au dépôt canonique, au SHA et au chemin. Une révocation Git retire le fichier et l'analyse qui peut le citer ; elle ne retire pas le rapport autorisé.

**Identité.** Deux pièces de même chemin et même SHA dans des dépôts différents ne sont pas fusionnées. Une référence historique sans dépôt n'en reçoit pas un inventé.

**Preuves.** Parcours intégrés PostgreSQL : rapport seul disponible sans qualification ; rapport et fichier Git consultés, puis fichier refusé après révocation pendant que le rapport reste lu. 25 suites, 196 PASS. Build de production à qualifier dans le même cycle. Navigateur authentifié NOT RUN. RECETTE non modifiée.

**Statut :** N05 FINALIZATION IN PROGRESS ; N06 RECEPTION NOT GRANTED ; N07 DEFERRED ; R5 IN PROGRESS ; ML5 OPEN ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 34. Checkpoint — fermeture des anomalies E1–E12 et R1–R5 — 12/12/2026

GO Morris de correction intégrée sur le registre `aad6ff0f`. Pas de nouvelle architecture.

La projection ne laisse plus le handoff ou le manifeste parce qu'une production a un autre dépôt. POST dispatch réutilise la projection de stop et reconcile. Sans droit Git, les dérivés ne sont pas rendus à Nora et le workspace n'est pas ouvert par le seul rapport SDK. Un rejet explicite reste un rejet. Les pièces v1 et les fences coexistent. Deux SHA du même chemin ne sont pas choisis au hasard. `collectedAt` ne termine plus le dossier. Une référence inaccessible empêche une complétude globale. L'heuristique de jetons n'est plus une satisfaction. Une qualification historique n'est pas réécrite sans avis.

**Preuves.** 25 suites, 197 PASS. Build PASS. Navigateur authentifié NOT RUN. RECETTE inchangée. Le détail est dans le registre, section 6.

## 35. Checkpoint — droits courants et cohérence du dossier — 12/12/2026

Revue ChatGPT de `24db0933` : la présence d'un dépôt dans la liste ne prouve pas un droit courant. GO Morris de fermeture ciblée.

`listProjectGitSources` continue d'exposer `withdrawn`. La consultation n'autorise handoff, manifeste et productions que si `access` vaut `current`. Le gate de qualification interroge ce service. Le verdict historique n'est plus un champ du payload lorsque ce droit manque. Le workspace applique le filtre commun avant troncature. Une référence `received` ne complète pas le dossier.

**Preuves.** Test intégré : source `withdrawn`, rapport SDK conservé, marqueurs de handoff et de verdict absents des réponses, secret workspace refusé. 25 suites, 199 PASS. Build PASS. Navigateur NOT RUN. RECETTE inchangée.

## 36. Clôture de construction avec réserves — préparation de livraison RECETTE — 12/12/2026

CLOTURE DE CONSTRUCTION AVEC RÉSERVES — 12/12/2026. Morris valide la consolidation documentaire et demande la préparation de la promotion RECETTE et de la reprise fonctionnelle dans un nouveau chat. Pas de preuve LIVE nouvelle, pas de réception N05–N06, pas de merge ni ADOPTED. Le registre est clos pour le suivi des corrections DEV de ce lot ; les limites de preuve restent ouvertes en qualification, et un écart observé peut rouvrir l'entrée concernée.

Source technique : [d7ee47c5](https://github.com/mcleland147/sfia-workspace/commit/d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f), arbre web `498edf90919d6144ff8eb0fa4159a5bbae50c6d2` ; main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`. Handoff [ae1ae3c6](https://github.com/mcleland147/sfia-workspace/blob/ae1ae3c60ce456ab80bdf35f21007c4bf2ec5607/sfia-review-handoff/latest-chatgpt-review.md), blob `3228123bce21e0a0936a68603d4dd1e0279dc4de`. Revue ChatGPT favorable pour le gate de promotion RECETTE avec réserves. 199 PASS sur 25 suites (14 PostgreSQL, 11 unitaires) et build PASS rapportés par Cursor, non réexécutés par ChatGPT ; navigateur authentifié NOT RUN. RECETTE précédente rapportée `85835e4f` / BUILD_ID `DT6oOOjTFvMJi3tN12JjD`, non observée localement.

Les anomalies E1–E12 et risques R1–R5 ont été traités/instruits dans les quatre ensembles validés. [Registre](registre-anomalies-simplification-realisation.md) §8 clos pour la construction, [architecture V0.2](contrat-architecture-simplification-realisation.md) §17 consolidée as-built. L'autorité d'exécution n'est pas rouverte ; la consultation protège chaque pièce selon droits courants et provenance, le rapport SDK reste indépendant des droits Git, le dossier factuel ne prononce aucun verdict métier automatique. Les conclusions historiques antérieures sont conservées.

Réserves de qualification : les quatre parcours intégrés demandés ne sont pas individuellement démontrés dans le dernier pack ; le nouveau test exerce REMOVED → withdrawn avec lien conservé, handoff injecté, POST dispatch réel et outils D8, mais pas toutes les variantes de manifeste/production/continuité ; OAuth GitHub réel, Nora LIVE, publication et collecte Git réelles, navigateur authentifié et CA07 restent à qualifier. Les scénarios mixtes, interruption/reprise du pipeline et changement de version factuelle disposent de preuves partielles/rapportées, pas d'une fermeture exhaustive indépendante. Filtre de secrets borné, non exhaustif. Handoff publié et vérifié mais FULL incomplet (REVIEW HANDOFF INCOMPLETE — MODIFIED CONTENT MISSING) ; revue complétée par Git. Aucune fuite réelle reproduite, aucun runtime local observé par ChatGPT.

Dette mineure non bloquante proposée par ChatGPT : (1) helper `gitSourceAccessIsCurrent()` ajouté mais non utilisé dans le diff examiné ; propriétaire intégration Git, sortie lors d'une maintenance utile (réutilisation ou retrait après vérification des consommateurs) ; (2) journal D8 `read_studio_qualification` pouvant indiquer CONSULTED alors que le payload indique FOUND/consulted=false ; propriétaire D8, impact traçabilité, sortie alignement du journal sur la réponse et test ciblé lors d'une maintenance utile, à requalifier si impact constaté en RECETTE. Aucun correctif préventif supplémentaire demandé à ce gate.

### Reprise fonctionnelle après livraison

- Vérifier le manifeste RECETTE, SHA/build réellement servi, isolation et historique ; attendre la revue de livraison, aucun effet métier au titre de la promotion seule.
- Reprendre C1–C4 LIVE et D1–D5 : préparation Nora (V1 suffisante, titres distincts, consignes non dupliquées), révision proportionnée V2, versions conservées, contrat exact confirmé une fois. Exécuter puis Non : zéro effet ; nouveau contrat pour une mission déjà réalisée.
- Contrats neufs privilégiés pour analyse sans publication puis production documentaire bornée avec publication réelle sur branche dédiée et fichiers explicitement autorisés ; utiliser les parcours nominaux, pas de gate de campagne. GO Pilote applicable avant chaque effet, distinct du GO engineering. Vérifier rapport original, rubriques conservées (A24–A26), références Git vérifiées au SHA, complétude, provenance, accès courant, pas de manifeste/handoff systématique ni verdict automatique.
- Observer CA05/CA06 sans rafraîchissement manuel, activité, état/fraîcheur, STOP disponible. CA07 réel sous GO spécifique et run encore actif ; STOP ≠ rollback. CA12 : cockpit, pas d'obligation de cognition Nora pendant run (A23). Vérifier continuité factuelle sans construire N07.
- Historique V2 et S2 en lecture seule ; S2 non bloquant sur décision Morris. Ne pas rejouer le contrat documentaire Procura précédemment terminé ni modifier/supprimer le guide non suivi déclaré. Une nouvelle mission éventuelle est distincte avec mandat propre. Ne pas déduire une cause non corroborée de l'incident antérieur (transmission/HumanDecision exactes non observées).
- Tracer les anomalies et les retests au SHA/build ; correction éventuelle en DEV sous mandat SFIA, nouveau candidat figé et promotion distincte. Morris arbitre la réception N05–N06, puis les gates Git et N07.

**État :** N05 ACCEPTED WITH RESERVES (historique) — FINALIZATION IN PROGRESS ; SIMPLIFICATION IMPLEMENTED IN DEV — FAVORABLE FOR RECETTE PROMOTION GATE WITH RESERVES ; RECETTE NOT YET PROMOTED ; N06 RECEPTION NOT GRANTED ; CA07 NOT RUN ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

## 37. Reprise RECETTE et arbitrage de finalisation — 12/12/2026

**État courant :** N05 ACCEPTED WITH RESERVES (historique) — FINALIZATION IN PROGRESS ; N06 REAL EXECUTION OBSERVED — RECEPTION NOT GRANTED ; N07 DEFERRED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

### 37.1. Références et qualification

- Candidat technique RECETTE : d7ee47c50eaa0afa68ae907fcf4ba34ec06bf31f, arbre web 498edf90919d6144ff8eb0fa4159a5bbae50c6d2, BUILD_ID ZXv-czGJ0corKYJr7uemN, port 3200, schéma 032, delivery_id recette-ml5-d7ee47c5-20261212T154643Z. [Handoff de promotion](https://github.com/mcleland147/sfia-workspace/blob/c99921ec54e3e185e6c5a03b21ab3d54b92ca06a/sfia-review-handoff/latest-chatgpt-review.md) : sauvegarde et rollback disponibles rapportés, DEV 3100 préservé ; réserve procédurale bornée au cycle de promotion acceptée par Morris (pack incomplet). Aucun runtime local directement observé par ChatGPT.
- S0 : contrôles d'entrée conformes selon Morris. S1 : préparation d'une analyse Procura, V1 suffisante, titres distincts, pas de lancement ; attentes SDK et format discordants. S2 : révision V2 ciblée, V1 conservée, réponse Nora incohérente après persistance (24-R3), deux écarts UX. S3 : confirmation/refus, V2 conservée, aucune transmission établie ; absence d'effet fournisseur non indépendamment vérifiée. S4 : exécution LIVE en lecture seule, activités et rapport original consultable observés, réserves fraîcheur/libellés ; handoff « non prévu » conforme à l'ancienne A24 mais écart à la cible nouvellement clarifiée ; aucun rejeu.
- S5 publication métier réelle, S6 interruption réelle CA07, S7 continuité restent ouverts. Ne pas traiter une preuve historique comme couverture du prochain candidat ; retests ciblés après promotion distincte. Préserver contrats/tentatives/productions historiques, Procura et S2 ; aucun effet induit.
- [Investigation Critical 19:09](https://github.com/mcleland147/sfia-workspace/blob/22dac712c812f87b65af892bfb4c7621e838fd24/sfia-review-handoff/latest-chatgpt-review.md), blob 9f44820e3b8011c0b53c1f57ce81abf726161c50 : 7 tests Git PASS rapportés ; fonctions de fenêtre et porte SDK éprouvées, pagination de 500k avec renouvellement artificiel du budget par appel, pas preuve de continuation réelle. D8 coupe à 24k sans suite et peut dépasser le budget résiduel. Transport réel volumineux, persistance volumineuse et Nora LIVE NOT RUN. Fusion et campagne transport abandonnées par Morris ; ne pas relancer.

### 37.2. Arbitrage et macro-lot unique

[Décision canonique du 12/12](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md) : rapport SDK et Review Handoff produit obligatoires ; productions Git métier conditionnées au contrat (publication des livrables réellement créés/modifiés) ; trois rubriques, séparation des mandats, pas de format v1/manifeste obligatoire. Lecture textuelle commune : défaut/max 64k, demande inférieure, pagination, droits et budget existants. Abandon de 250k et du rapport unifié. A24 est supplanté sur le caractère facultatif du handoff ; A23/A25/A26 et les autres simplifications restent opposables. Cible non implémentée.

[Contrat architecture §18](contrat-architecture-simplification-realisation.md) fixe le périmètre de construction : A consultation Nora ; B restitution/mandat ; C corrections résiduelles du [registre §9](registre-anomalies-simplification-realisation.md) ; D intégration et preuves. Un macro-lot, un intégrateur Cursor ; dépendances inverses et tests communs, aucun moteur nouveau, aucun N07. Les anomalies de suivi sont corrigées uniquement si cause/impact objectivés. Les anciennes preuves ne sont pas invalidées par principe.

As-built du candidat DEV : lecture 64 000, obligations stables, fait applicatif post-persistance, en-tête de suivi. Réception non prononcée. Gate : Morris demande la documentation Git et le mandat de construction, avec publication explicite du source DEV au SHA réel sur fix/next-governed-realization en plus du handoff engineering. Code/tests/docs as-built cohérents, candidat DEV identifié et preuves, relecture distante. Revue indépendante ChatGPT, réception DEV Morris, puis GO promotion RECETTE distinct, retests ciblés et finalisation S5–S7. Pas de PR, merge, STABLE, release ou adoption ; aucun changement RECETTE au titre du mandat de construction. Les états historiques de la Roadmap restent traçables ; ce checkpoint est le suivi courant de la finalisation.

## 38. Revue DEV ea1e7eb9 — arbitrage de simplification du mandat (12/12/2026)

HEAD technique ea1e7eb96202a1ef7c7b80a20d58d11f7a481a3e ; arbre web e4c0a85a1931e7bd9fe2b245eb1ee3bb58eab185 rapporté. Code distant vérifié ; handoff 067c4b2e8250d4b06a8d8c9dcdafa80bba696c44, blob 376781c63d919dd4dc3fcf66acabae1ccb480f96 ; contenu FULL incomplet, revue complétée par lecture des sources Git. Build PASS rapporté, DEV next dev port 3100, PID 64071 ; build local TrhClwhsnhDdBkYDwafbK non servi. RECETTE d7ee47c5 inchangée rapportée ; Nora/Cursor LIVE et compositeur authentifié NOT RUN sur candidat. État local NON OBSERVÉ ChatGPT.

## 39. Qualification S0–S7 et correctif de continuité — 12/12/2026

RECETTE sert `33c4cb396523defa52de4ac1e1b2e4cd33638304`, BUILD_ID `kaMb7HMwVkTSmHPAwUC6M`, port 3200, schéma 032. Cette promotion est antérieure à ce lot et n'est pas rejouée. DEV reste le port 3100.

Preuves d'entrée, liées à `33c4cb39`, pas à ce candidat : S0 PASS. S1 PASS avec anomalie de préparation des restitutions. S2 PASS avec anomalie de continuité post-persistance. S3 PASS fonctionnel, validé par Morris. S4 LIVE EXECUTION AND RESTITUTION BEHAVIOR PROVEN, dépôt `mcleland147/chantiers360`, tentative `efx_94f3c0da-f756-4294-8644-5151f4f6a06e`, contrat `tctr_9f996409-6b63-45a4-8583-a6730ab7a5bc` version 2, handoff `af5c4879e98fe4cc10f6536c56a1da9e3e6094e9`. S5 GIT PRODUCTION AND TRIPLE RESTITUTION BEHAVIOR PROVEN, tentative `efx_f0794e2e-6c6b-45eb-b894-858eef5239da`, contrat `tctr_1ae64eff-1826-4447-af1d-fb5d677b4afb` version 2, commit `900750a8175a703578b1013754236b80039f26ac`. S7 PASS — Morris a fermé, rouvert, actualisé et rafraîchi l'application ; conservation rapportée par l'utilisateur, sans vérification DB indépendante. Ces réalisations ne sont pas relancées.

S6 DEFERRED BY MORRIS. CA07 LIVE NOT RUN. Le fonctionnement STOP existant est conservé. Ce n'est pas une condition de réception immédiate, et ce n'est pas une capacité LIVE prouvée.

Ce lot corrige la cause établie de 24-R3 : la continuation avait les métadonnées et pas les lecteurs. Elle peut maintenant lire la version enregistrée et ne peut pas en enregistrer une autre. La préparation connaît les obligations habituelles sans les recopier ni les interdire. Une conversation ordinaire peut identifier une réalisation existante et consulter un résultat déjà disponible, sans qualification de conformité. Le manifeste n'est plus une exigence d'affichage lorsqu'il est absent. [Architecture §20](contrat-architecture-simplification-realisation.md). [Registre §11](registre-anomalies-simplification-realisation.md).

Réserves maintenues : fraîcheur fournisseur S4-OBS-02, compositeur authentifié non rejoué, qualification de conformité réservée à N07. R5 IN PROGRESS. ML5 OPEN. N05 FINALIZATION IN PROGRESS. N06 RECEPTION NOT GRANTED. N07 DEFERRED. N08 NOT RUN. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED. Réception non prononcée.

Verdict ChatGPT : DEV CANDIDATE REVIEWED — TARGETED CORRECTIONS REQUIRED BEFORE RECEPTION. Morris valide le mandat unique : Nora définit les travaux, actions Git et productions nécessaires, sans catégories de mandat ni contrôles sémantiques de compatibilité. Rapport SDK et handoff obligatoires, productions selon mission. [Décision §5](../../../governance/decisions/2026-12-12-restitutions-obligatoires-et-lecture-progressive.md), [architecture §19](contrat-architecture-simplification-realisation.md), [registre §10](registre-anomalies-simplification-realisation.md). Ce checkpoint remplace les dispositions de séparation des mandats du §37. Le correctif qui suit retire les incompatibilités de catégorie et sépare la collecte du handoff. L'instruction de lancement demande ensuite `role: review-handoff`. Les anciens contrats ne font pas l'objet d'un adaptateur. Un seul correctif intégré : mandat/restitutions, lecteurs, post-persistance, tests et preuves. GO construction DEV et publication source candidate + handoff engineering ; réception, promotion, PR et merge séparés. R5 IN PROGRESS ; ML5 OPEN ; N06 RECEPTION NOT GRANTED ; N07 DEFERRED ; NO RELEASE ; NOT ADOPTED.

## 40. Réception fonctionnelle N05–N06 avec réserves — 13/12/2026

**Décision Morris :** « Je valide la réception N05–N06 avec les réserves identifiées. Go consolidation documentaire et préparation de l'intégration Git avant ouverture de N07. »

N05 ACCEPTED WITH RESERVES — N06 ACCEPTED WITH RESERVES BY MORRIS. Sortie fonctionnelle N05–N06 validée le 13/12/2026 ; intégration Git en attente. N07 prochaine capacité, non ouverte ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

### Périmètre reçu et identité
Candidat technique `fe90fc85f78f63b28f8304b36d36c40509042930`, arbre web `9b2f0d15e62d9e87ea42922db40fa0ca04d7cafb` rapporté ; RECETTE port 3200, BUILD_ID `CFfpaMBzm6E9HZ0O0Z2fd`, delivery `recette-ml5-fe90fc85-20261213T003444Z`, schéma 032, version 0.0.0-dev. [Construction finale](https://github.com/mcleland147/sfia-workspace/blob/6aa350e9e3f69ff6d206cbc5a43184dd7e325634/sfia-review-handoff/latest-chatgpt-review.md) : 130 tests ciblés/13 fichiers et build PASS rapportés, tsc global en erreur sur tests déclarés préexistants (antériorité non vérifiée). [Promotion](https://github.com/mcleland147/sfia-workspace/blob/d9b32d55ffb88ab8ce7c0a3072546030bee74489/sfia-review-handoff/latest-chatgpt-review.md) : handoff FULL vérifié, sauvegarde, données et DEV conservés selon Cursor, rollback disponible non exercé. État local NON OBSERVÉ ChatGPT. Le candidat technique et le SHA documentaire d'intégration restent distincts.

### Qualification et preuves
| Parcours | Résultat et niveau de preuve |
|---|---|
| S0 | PASS utilisateur sur 33c4cb39. |
| S1–S2 | Préparation et révision fonctionnelles ; interdiction artificielle du handoff et restitution post-persistance irrégulière observées. |
| S3 | PASS fonctionnel Morris sur refus ; absence d'effet fournisseur non vérifiée indépendamment. |
| S4 | LIVE analyse sur 33c4cb39 ; rapport SDK et handoff consultables, aucune production métier ; [commit handoff](https://github.com/mcleland147/chantiers360/commit/af5c4879e98fe4cc10f6536c56a1da9e3e6094e9) vérifié à distance, pas de modification de code métier. |
| S5 | LIVE production sur 33c4cb39 ; rapport SDK, handoff et livrable distincts ; [commit](https://github.com/mcleland147/chantiers360/commit/900750a8175a703578b1013754236b80039f26ac) vérifié à distance ; APPROVAL-REFUSAL-DESIGN.md et handoff dans le même commit, pas de nouveau manifeste ni modification de code métier. |
| S6 / CA07 | DEFERRED BY MORRIS — LIVE NOT RUN ; fonctionnement STOP conservé. Non requis pour la réception immédiate ; pas de claim de preuve LIVE. |
| S7 | PASS rapporté par Morris : fermeture, réouverture, rafraîchissement, états et données conservés ; DB non vérifiée indépendamment. |
| RT01 | PARTIAL PASS sur fe90fc85 : V1/V2 préparées, comparaison de contenu exacte et aucune demande de retransmission lors du retest ; Nora indique encore en V1 que l'écriture n'est pas confirmée malgré enregistrement ; exclusion générale de publication maintenue. Aucun nouveau dispatch observé. |
| RT02 | PASS fonctionnel sur fe90fc85 : Nora retrouve S4/S5 sans identifiant fourni, synthétise leurs résultats et les sept arbitrages ouverts, cite le livrable et son SHA ; comparaison ChatGPT avec les deux handoffs et le document Git conforme. Consultation des rapports SDK déclarée par Nora ; traces des appels de lecture et absence d'effet fournisseur non vérifiées indépendamment. |

Les preuves LIVE S4/S5 restent attachées à 33c4cb39, pas au candidat fe90fc85. RT01/02 sont des observations de conversation LIVE et non une nouvelle réalisation Cursor. Aucune réception métier des productions Procura ni qualification de conformité N07 n'est induite.

### Réserves acceptées et trajectoire
Voir [registre §12](registre-anomalies-simplification-realisation.md) pour propriétaires, impacts et sorties. Les écarts ne sont pas déclarés résolus. Aucun nouveau cycle N05–N06 préventif ; transfert ciblé vers N07–N08 ou dette différée selon la nature. Aucun changement de doctrine ni nouvel arbitrage technique. Les limites de lecture longue et de budget non démontrées en LIVE restent réservées, sans augmentation des budgets.

### Gate Git
GO Morris de réception et consolidation documentaire sur la branche candidate ; pas de PR, merge, suppression de branche, nouvelle livraison, STABLE ou adoption autorisés. Base technique fe90fc85 ; main c2fd6f0551ae396d07a6e1d108a7b906b1702a43. Consolidation factuelle des documents existants sans changement produit. Comparaison et contrôle de CI/PR avant décision d'intégration. N07 s'ouvre après intégration sous GO distinct ; ML5 et R5 restent ouverts.

## 41. Clôture documentaire N05–N06 — 13/12/2026

**N05 ACCEPTED WITH RESERVES — N06 ACCEPTED WITH RESERVES — INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED.** N07 READY FOR SCOPING / NOT OPENED ; N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

[PR #703](https://github.com/mcleland147/sfia-workspace/pull/703) mergée par merge commit classique sous GO Morris ; ancien main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`, HEAD PR `45a0f8eb53cb3fd8efbfe8fe9e8294e2869be7a9`, merge `6665dfc74bc50802b3975950844f5a53de8cc689`. 55 commits, 89 fichiers exclusivement Next ; comparaison HEAD PR/merge : zéro fichier différent, candidat dans l'ascendance. [CI PR Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49052066036) et [CI historique](https://github.com/mcleland147/sfia-workspace/actions/runs/49052066064) SUCCESS ; [CI post-merge Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49052946234) SUCCESS, 5/5 jobs dont Required Gate, intégrité technique, fonctionnelle/données et navigateur (entrée/refus de connexion opérateur). Les contrôles TypeScript actifs, lint, build et tests déterministes passent ; pas de claim de résolution du tsc global hors contrôles actifs, ni de nouvelle preuve métier LIVE.

Candidat RECETTE reçu `fe90fc85f78f63b28f8304b36d36c40509042930`, BUILD_ID `CFfpaMBzm6E9HZ0O0Z2fd`, port 3200, schéma 032, version 0.0.0-dev ; seuls sept documents diffèrent entre ce SHA et le merge. [Handoff de promotion](https://github.com/mcleland147/sfia-workspace/blob/d9b32d55ffb88ab8ce7c0a3072546030bee74489/sfia-review-handoff/latest-chatgpt-review.md). Aucun changement de runtime, DB, worktree ou suppression de branche réalisé par ChatGPT ; état local NON OBSERVÉ. La RECETTE reste attachée au SHA réellement livré, non au SHA de merge.

Morris demande une PR exclusivement documentaire pour achever N05–N06 dans ce chat, avant reprise N07 dans un nouveau chat. Les réserves acceptées restent ouvertes, avec responsabilités et sorties du registre §12 ; aucun travail correctif résiduel imposé à N05–N06. S6 / CA07 LIVE DEFERRED BY MORRIS — NOT RUN ; S4/S5 LIVE sur 33c4cb39, RT01 PARTIAL PASS et RT02 PASS fonctionnel sur fe90fc85. Pas de nouveau test métier ni de changement de doctrine. N07 n'est ni cadré ni construit par cette clôture ; GO distinct pour sa reprise. Cette PR documentaire n'est pas encore mergée et ne vaut aucune promotion. Voir [registre §12](registre-anomalies-simplification-realisation.md). Le macro-lot de finalisation N05–N06 est reçu et intégré avec réserves ; ML5 et R5 restent ouverts.

## 42. N07 cycle 1 — autonomie de consultation — 13/12/2026

GO Morris de construction du cycle 1 seulement, sur `feat/next-realization-bilan`, depuis main `3532536d2a224611e99ea77f83d17d3880c1f7ca`. Le dossier V0.13 reste sur `docs/next-realization-bilan` au blob `080005b47a45807fa921ff051931cc6896834a0e`. Il n'est pas mergé ici.

As-built de ce cycle : une conversation ordinaire peut lire une réalisation pertinente sans que le Pilote nomme l'identifiant, consulter une décision entière et la trajectoire retenue ou proposée, et demander une page de consultation supplémentaire. L'enveloppe initiale reste 300 000 caractères. Une extension est la page demandée, au plus 64 000 caractères, refusée si la même page est redemandée. La consommation compte les extensions. Le bilan canonique, sa persistance et son parcours ne sont pas construits. Réception N07 non prononcée. N08 NOT RUN. NO RELEASE.

Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

## 60. N07 cycle 4 — qualification intégrée — 14/12/2026

Entrée reçue par Morris : LOT A et LOT B ACCEPTED WITH RESERVES — HQA. CYCLE 3 ACCEPTED WITH RESERVES — MORRIS HQA. COG-01 LIVE HQA ACCEPTED sur le scénario Procura observé. PERF-01 accepté comme usage humain, sans métrique de durée inventée.

Le cycle 4 ne redessine pas N07. Il corrige l'alignement des boutons d'inventaire, le retour à la ligne du menu dans Travail, et le retrait d'une consultation sur la seule chaîne de référence. L'empreinte de contenu du SDK est celle déjà détenue. Celle du handoff est l'empreinte SHA-256 du texte déjà chargé, la même que le contrôle de restriction. L'empreinte d'intégrité du handoff n'est pas utilisée comme preuve de consultation.

La branche documentaire `354b1c94` n'est pas mergée. `suivi-travaux-bilan-realisation.md` reste sur cette branche. Le dossier d'architecture V0.14 reste la référence de conception. La réception globale de N07 n'est pas prononcée. N08 NOT RUN. R6 NOT STARTED. NO RELEASE.

## 59. N07 identité des pièces — 13/12/2026

Rapprochement par identifiant exact. Couverture partielle conservée. Menu de sections réparti. Bouton Consulter commun. Branche documentaire 354b1c94 non mergée.

## 58. N07 finition de lecture — 13/12/2026

Pleine largeur, menu de sections persistant, arbre allégé, actions à droite, libellés de tests distincts, sources regroupées, consigne éditoriale du seul outil de bilan. Branche documentaire 354b1c94 non mergée. RECETTE du commit de cette section.

## 57. N07 régularisation UX — identité, fichiers, tests — 13/12/2026

Correspondance Git exacte ou silence. Fichiers observés sans nature métier inventée. Références Nora hors du tableau des tests. Livraison RECETTE du commit de cette section. Branche documentaire fc1e9051 non mergée.

## 56. N07 lot UX/UI — lecture du bilan — 13/12/2026

Référence visuelle V0.14 §4.7 rendue avant le code. Un panneau, trois onglets, fenêtre de contrat, inventaire sans le Review Handoff. La branche documentaire fc1e9051 n'est pas mergée. RECETTE non promue.

## 55. N07 régularisation — confinement, effet terminal, pièces — 13/12/2026

`lstat` ne traduit plus toute exception en absence. Le résultat durable du bilan est projeté à côté du texte de Nora, après l'enregistrement. Les déclarations de Nora restent des références, pas des tests. Travail ignore une réponse de pièce devenue obsolète. La documentation de la branche `02aa7fc5` n'est pas modifiée. UX-01 à UX-05 restent différés.

## 54. N07 lot technique — performance, réponse unique, analyse — 13/12/2026

GET projet enveloppe les contrôles dans une requête. Un même bilan n'est plus relu pour chaque message. Consulter le bilan change de surface sans rechargement complet. La ligne d'enregistrement est écrite une fois, après la persistance, et une annonce prématurée de Nora est retirée. Le contrat de l'outil distingue synthèse courte et analyse de fond. Les références déclarées ne sont pas des tests vérifiés. UX-01 à UX-05 restent différés. RECETTE non promue. Cycle 4 non ouvert.

## 53. N07 consolidation finale — 13/12/2026

ARCH-01a : `workspace-file:tentative:chemin` reprend les contrôles du lecteur (tentative source, droit de dépôt, workspace, empreinte si le fichier est encore lisible). `d8:read_attempt_workspace_file` sans tentative source reste refusé. Le contrat affiché est celui de la tentative, via ContractViewer. La visionneuse Travail ouvre contrat, SDK et handoff sans quitter le fil. Server-Timing `bilan` et `resolutions` décrivent la requête. TRA-01 et CA07 restent reportés. Cycle 4 non ouvert.

## 52. N07 consolidation des cycles 1 à 3 — 13/12/2026

Le suivi lisait `found` à la racine alors que la route renvoie `{ reading }`. Un bilan existant était donc traité comme absent. La projection restreinte ne transporte plus l'analyse. Les décisions `decision:` et `dec_`, les trajectoires `trajectory:id@revision` et les fichiers d'espace de travail sûrs sont résolus par leur propriétaire. L'inventaire GitHub et l'accès de restitution sont réutilisés dans la requête, sans cache durable. La visionneuse Travail rend la lecture canonique. Le contrat ouvert est la version de la tentative. RECETTE non touchée. Cycle 4 non ouvert. TRA-01 reste reporté.

## 51. N07 restitution des références D8 et intégration visuelle — 13/12/2026

Le masque de `tcmd_8d159254` venait des références `d8:` journalisées par les lecteurs. La lecture résout maintenant l'objet : contrat et empreinte, rapport SDK, handoff exact, production dont le chemin et le commit sont ceux de la tentative, puis le droit Git du dépôt. Les prochains journaux écrivent ces identités directement. Le bilan `rqual_e67d971b` n'est pas réécrit. Le panneau droit, le registre et le brouillon de demande sont ajustés. Cycle 4 non ouvert.

## 50. N07 remédiation UX et diagnostic — 13/12/2026

Morris n'a pas validé l'UX du candidat `3592043f2`. Ce lot retire la double surface de résultats, le titre Reprendre avec Nora, les identifiants en premier niveau et les actions dupliquées. Les trois onglets restent. Un handoff INCOMPLETE n'est pas rendu absent. La cause du masquage du tour `tcmd_8d159254` est établie : les quatre sources consultées sont des références `d8:` que le repli de `sourceRefRestricted` traite comme inconnues. Le bilan `rqual_e67d971b` et le message `msg_a38ff5ce` existent. Aucune correction de cette restriction n'est faite. Cycle 4 non ouvert.

## 49. N07 livré en RECETTE — 13/12/2026

Morris valide le comportement et l'IHM sur Procura en RECETTE. Le candidat figé est `3592043f2`. La base `sfia_next_recette_ml4` a été sauvegardée avant la bascule. Les comptages de projets, messages, tentatives, contrats, handoffs, qualifications et décisions sont identiques avant et après. La tentative `efx_f0794e2e` reste COMPLETED. Cycle 4 non ouvert. Réception non prononcée.

## 48. N07 cycle 3 — finalisation du parcours — 13/12/2026

La référence `bilan` est posée sur le tour après enregistrement. Travail l'ouvre par la lecture canonique. Le message ne recopie plus la synthèse. Si le texte devient restreint, la relecture du message le retire. Une lecture tardive ne se rend pas sous une autre tentative. Le contrat visuel V0.13 a été relu : synthèse, quatre sections, inventaire, pièces. La validation visuelle du runtime servi reste à Morris. Cycle 4 non ouvert.

## 47. N07 cycle 3 — parcours du bilan — 13/12/2026

Morris reçoit le socle du cycle 2 avec réserves et autorise le cycle 3. Gate A : les familles Git, document et contrat sont relues par leurs contrôles existants ; une admission déjà établie n'est plus remplacée ; le bail échouait parce que la tentative dispatchée restait marquée close. Le parcours nominal lit `consultRealizationBilan` et présente Analyse Nora, Livrables & vérifications, Sources & preuves. Le suivi peut rattacher la tentative à Travail sans produire le bilan à la place de Nora. Cycle 4 non ouvert.

## 46. N07 cycle 2 — finalisation ciblée — 13/12/2026

Quatre écarts de la revue sur `bcd5b286` sont repris sans rouvrir le cycle. L'admission durable est relue dans la transaction d'écriture. La reprise distingue un effet enregistré d'un texte inaccessible. La provenance des trois opérations est conservée, et un droit retiré sur une source complémentaire protège le texte qui en dépend. `consultRealizationBilan` compose l'identité, l'analyse enregistrée et les faits du dossier détenu. Le parcours visuel reste au cycle 3. Réception non prononcée.

## 45. N07 cycle 2 — régularisation finale — 13/12/2026

L'admission durable du bilan est l'opération écrite. Le rejeu d'un tour interrompu retrouve le bilan déjà enregistré. La continuité signale le bilan sans le réinjecter. Les sources consultées du tour sont conservées à part des déclarations de Nora. Réception non prononcée.

## 44. N07 cycle 2 — régularisation — 13/12/2026

Même orientation, sans migration. Le jugement Studio et le bilan Nora se lisent séparément. L'écriture du bilan vérifie le contrat enregistré, l'état de réalisation et le jeton du tour dans la même transaction. Les projections de livrables et de sources ne transforment plus les compléments en faits vérifiés. Réception non prononcée.

## 43. N07 cycle 2 — bilan canonique — 13/12/2026

GO Morris après acceptation du cycle 1 avec réserves. Le gate A relie la lecture D8 à l'extension, cesse de déduire CONSULTED du solde, et n'offre plus un index gratuit quand le solde est nul. Le bilan tient dans la ligne D8 existante : cinq textes, compléments, trace de rectification. La colonne verdict n'est pas un jugement lorsque le marqueur de bilan est présent. Aucune migration. Un handoff aux titres libres n'est plus classé incomplet pour ce seul motif. Le parcours visuel reste au cycle 3. Réception non prononcée.

## 61. Réception globale N07 et préparation de l'intégration — 14/12/2026

**N07 ACCEPTED WITH RESERVES — MORRIS FINAL ACCEPTANCE, 14/12/2026.** Lot A, lot B et cycles 1–4 reçus avec réserves. Candidat [b32517a5](https://github.com/mcleland147/sfia-workspace/commit/b32517a53a0293bb3ca934e330e56790505ecaec), arbre web 4c2ddb9931707913885d31ea20c457b5e9bb6bf9. [Handoff cycle 4](https://github.com/mcleland147/sfia-workspace/blob/0caebb1cbb4a0da763ce09e74c87c00296e52da6/sfia-review-handoff/latest-chatgpt-review.md), blob 5e81e0725424339dbf1246d9c12a9fe3a5c6467a. RECETTE rapportée port 3200, BUILD_ID 0s1_WdjA4fo4UekEBeRZ2, PID 48544, next start, schéma 032, version 0.0.0-dev. Morris confirme sur ce candidat : menu secondaire PASS, alignement Consulter PASS ; VIS-04 CLOSED. La décision de réception globale est explicite. Main 3532536d inchangée à l'entrée ; intégration PR/CI/merge et post-merge à réaliser. N08 NOT RUN ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

Les preuves et réserves sont détaillées dans [suivi N07 §13](suivi-travaux-bilan-realisation.md), [registre §31](registre-anomalies-simplification-realisation.md) et le dossier de qualification intégrée. Réconciliation : les documents de conception et de suivi de la branche documentaire sont intégrés comme contenus, sans merger cette branche ; historique technique conservé, checkpoints documentaires D42–D45 ci-dessous. Le candidat runtime reste b32517a5. Suite autorisée : intégration Git contrôlée, PR, CI, merge, CI post-merge ; puis reprise de cadrage N08 selon sources courantes. Pas de nouveau dispatch, livraison runtime ni clôture ML5/R5 impliquée.

## Annexe de réconciliation — historique documentaire N07

Sections D42–D45 reprises de [la branche documentaire au SHA 354b1c94](https://github.com/mcleland147/sfia-workspace/blob/354b1c94345f0178dcc89de851d55230e69322b7/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md). Les numéros cités dans ces checkpoints historiques renvoient à leur snapshot d'origine ; le préfixe D évite une collision avec les sections techniques 42–60. Le §61 prévaut pour l'état courant.

### D42. Transition N07 — finalisation des cycles 1–3 en cours — 13/12/2026

**R5 IN PROGRESS ; ML5 OPEN ; N05/N06 ACCEPTED WITH RESERVES intégrés ; N07 IN PROGRESS ; cycle 1 reçu avec réserves ; socle cycle 2 reçu avec réserves ; cycle 3 non reçu ; cycle 4 NOT OPENED ; N08 NOT RUN ; R6 NOT STARTED ; STABLE NOT AVAILABLE ; NO RELEASE ; NOT ADOPTED.**

Le suivi de N07 est individualisé dans le [dossier d'architecture V0.14](dossier-architecture-bilan-realisation.md) (blob f3f97cb6c5bd4bbba132236d8070c032b2f0037e) et le [suivi des travaux N07](suivi-travaux-bilan-realisation.md), notamment journal des cycles §2, dernière revue §8 et checkpoint de reprise §9. Le [registre global §13](registre-anomalies-simplification-realisation.md) relaie les familles d'écarts N07, sans dupliquer leur suivi détaillé ; §12 conserve les réserves N05/N06.

Git distant contrôlé : main 3532536d2a224611e99ea77f83d17d3880c1f7ca ; [branche technique 7aab6522b](https://github.com/mcleland147/sfia-workspace/commit/7aab6522bdfcfccadf0812ab7b030ec2f1fb58e4), arbre web a945b8a2d7b09d6c69dd795f2b938b73d927baf4 ; [Review Handoff 3ceb1fa20](https://github.com/mcleland147/sfia-workspace/blob/3ceb1fa204cc6e04bcc5c62d661e59dffc152ad6/sfia-review-handoff/latest-chatgpt-review.md). Candidat documentaire distinct, branche docs/next-realization-bilan ; base de la capitalisation de reprise 539518e0. Dernière RECETTE rapportée 166cac546 / yxDNZ7Om1PUw1GK4o0Rt9 / port 3200 ; DEV rapporté 7aab6522b / port 3100. Etat local NON OBSERVÉ. Le dernier handoff rapporte 23 tests PASS, mais aucune preuve runtime UX ni mesure de latence. La revue ChatGPT conclut NOT READY — CONSOLIDATION PARTIAL.

Morris a approuvé un dernier mandat intégré Critical (SFIA cycle 8, RUN) : A architecture/droits/performance ; B finalisation fonctionnelle ; C UX/UI ; D tests, as-built, double publication Quality DEV et Review Handoff, livraison RECETTE sous gates techniques. Le prompt Cursor a été préparé ; aucune nouvelle livraison technique ni nouveau handoff de ce mandat n'est observé au checkpoint. Ne pas relancer une exécution en doublon. Le GO couvre la publication fast-forward sur la branche technique et la promotion RECETTE bornée, pas de PR, merge, STABLE/release ni réception. Pas de nouvelle architecture ou de migration.

Suite : revue du résultat réellement publié, validation Morris en RECETTE sur Procura (bilan déjà enregistré, contrat exact, pièces, trois onglets, visionneuse Travail, action de suivi et latence), actualisation du suivi et arbitrage des réserves. Ensuite décision distincte de réception cycle 3 et GO cycle 4 de qualification intégrée ; N08 reste la capacité suivante, sous son cadrage et son GO. TRA-01 (activité, traces, logs, consommation/coûts) est reporté au chantier transverse ; CA07/S6 LIVE reste DEFERRED BY MORRIS — NOT RUN. Ne pas anticiper la clôture ML5, R5 ou l'adoption.

La présente consolidation est documentaire D1 sur la branche dédiée, sous demande Morris de transition vers un nouveau chat. Elle ne modifie ni SEF, ni Roadmap normative, ni dossier cible V0.14, ni code ou runtime ; aucune PR/merge/promotion effectuée par ChatGPT.

### D43. Recette N07 et arbitrage de finalisation en deux lots — 13/12/2026

**R5 IN PROGRESS ; ML5 OPEN ; N05/N06 ACCEPTED WITH RESERVES intégrés ; N07 IN PROGRESS, cycle 1 reçu avec réserves, socle cycle 2 reçu avec réserves, cycle 3 NOT RECEIVED, cycle 4 NOT OPENED ; N08 NOT RUN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.**

Le mandat §42 a produit le candidat [da028855](https://github.com/mcleland147/sfia-workspace/commit/da02885529c4beb4437dfbf21dc7790a1b949f2a), FF depuis 7aab6522 ; [handoff 1f5d74835](https://github.com/mcleland147/sfia-workspace/blob/1f5d74835b009b2a6fe3c68364342b2a504caefd/sfia-review-handoff/latest-chatgpt-review.md). RECETTE rapportée 3200 / build 8vcV0oo16WAcmId1Yp5KD ; DEV 3100 distinct. 25 tests PG isolés rapportés PASS ; preuve de performance murale et conformité visuelle absentes. Main 3532536d inchangée. Etat local NON OBSERVÉ. La recette Morris constate régression bloquante de fluidité, analyse Nora trop condensée, réponse anticipée corrigée ensuite et écarts fonctionnels/UX résiduels. Revue indépendante et détail des preuves/écarts : [suivi N07 §10](suivi-travaux-bilan-realisation.md) et [registre §14](registre-anomalies-simplification-realisation.md).

Arbitrages Morris : (1) conserver le parcours conversationnel standard, une seule réponse Nora complète après activité et persistance, sans streaming spécifique ; (2) lot A finalisation technique/fonctionnelle/cognitive/performance, puis lot B UX/UI dédié après validation A ; écarts UX maintenus ouverts, pas d'abandon du contrat V0.14 ; (3) publication du candidat source DEV complet versionné sur branche technique autorisée, vérification distante et Review Handoff engineering FULL séparé ; (4) prompt SFIA v2.6 en texte brut. Cycle 4 après réception du cycle 3, puis N08 sous GO distinct. TRA-01 et CA07/S6 restent différés, pas de migration/pivot, pas de PR/merge/promotion implicite. Le GO documentaire D1 de ce checkpoint ne vaut pas exécution ou réception ; lot A à préparer sous contrat Cursor. Aucun changement de code ni de main par ChatGPT.

### D44. Validation d'usage du lot A et lancement de la finalisation UX/UI N07 — 13/12/2026

**LOT A ACCEPTED WITH RESERVES — HQA ; LOT B UX/UI READY FOR EXECUTION sous mandat Cursor ; N07 IN PROGRESS / cycle 3 NOT RECEIVED / cycle 4 NOT OPENED / N08 NOT RUN ; N05/N06 ACCEPTED WITH RESERVES intégrés ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.**

Candidat [53f6b44bb](https://github.com/mcleland147/sfia-workspace/commit/53f6b44bb0dbb36623143e549ca088a249ba0c0c) et [handoff 270de503](https://github.com/mcleland147/sfia-workspace/blob/270de503750fb90033c6a16d1aa7362bf646e5fd/sfia-review-handoff/latest-chatgpt-review.md), RECETTE rapportée 3200 / LUXgblMC1SCvdF5UC7Dx3. Main 3532536d inchangée. 39 tests PASS et build rapportés. Morris rapporte checklist 18/18, fluidité désormais raisonnable, consultation et continuité correctes, nouvelle production LIVE cohérente, demande de passer à UX. Les métriques PERF et certaines preuves de régression restent manquantes ; pas de qualification globale automatique. Nouvelle réserve explicite : fenêtre modale de contrat propre avec fermeture, en lieu et place de l'insertion au-dessus du bilan. Revue des captures et contrat de sortie UX-01..07 : [suivi N07 §11](suivi-travaux-bilan-realisation.md), [registre §15](registre-anomalies-simplification-realisation.md). V0.14 inchangée ; référence HTML §4.7 à rendre et comparer aux captures runtime. Lot B centré sur qualité de lecture, trois onglets, visionneuse et accès propres ; aucun changement de cognition/autorité/persistance. Publication source DEV complète et handoff FULL ; RECETTE suivante sous GO distinct. Après validation Morris du lot B, gate de réception cycle 3 puis cycle 4 et N08. TRA-01, CA07/S6 et réserves historiques maintenus. Contribution D1 sur branche documentaire, sans code, main, PR, merge ou adoption.

### D45. RECETTE UX/UI et finition finale du cycle 3 N07 — 13/12/2026

**LOT A ACCEPTED WITH RESERVES — HQA ; LOT B FINAL POLISH REQUIRED ; N07 IN PROGRESS / C3 NOT RECEIVED / C4 NOT OPENED / N08 NOT RUN ; R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.**

Candidat [0b69d75d](https://github.com/mcleland147/sfia-workspace/commit/0b69d75dc904f6f9dc815f29cdace71b9785881e), [handoff d09be5ca](https://github.com/mcleland147/sfia-workspace/blob/d09be5ca2e1f42812d482eba9542a381482fafcf/sfia-review-handoff/latest-chatgpt-review.md), RECETTE 3200 / CxF0CWqaPLyQGkWaYvHGx rapportée. Main 3532536d inchangée. Captures Morris : modal et visionneuse satisfaisantes au périmètre observé ; bilan amélioré, finition structure, largeur, accès rapides, sources/tests et qualité éditoriale demandée. GO Morris pour contrat intégré [suivi N07 §12](suivi-travaux-bilan-realisation.md) et [registre §16](registre-anomalies-simplification-realisation.md) ; COG-01 limité à l'éditorial des futures productions, aucune modification structurante ni régénération historique. Une seule livraison DEV source + RECETTE dans le même cycle + handoff FULL, après gates techniques ; réserves visuelles non bloquantes admises en RECETTE. Pour les prochains lots nécessitant validation utilisateur, prévoir la livraison dans le mandat initial avec autorisation spécifique, sans modifier ENV-01. Suite : recette courte, décision Morris de réception lot B/C3, puis GO distinct C4 et N08. TRA-01, CA07/S6 et réserves historiques maintenus. Contribution D1 documentaire, aucune mutation code/main, PR, merge ou adoption.

## 62. N07 intégré sur main — 14/12/2026

**N07 ACCEPTED WITH RESERVES — MORRIS FINAL ACCEPTANCE — INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED.** Réception du 14/12/2026 sur le candidat runtime `b32517a53a0293bb3ca934e330e56790505ecaec`, arbre web `4c2ddb9931707913885d31ea20c457b5e9bb6bf9`. [PR #705](https://github.com/mcleland147/sfia-workspace/pull/705) mergée par merge commit classique sous GO Morris ; ancien main `3532536d2a224611e99ea77f83d17d3880c1f7ca`, HEAD PR `6bf97738929a7dbb7f1e84958a97ff472133fab5`, merge [565bf7a3](https://github.com/mcleland147/sfia-workspace/commit/565bf7a3826eb83959bd39c48cf08c2925111487). 39 commits et 62 fichiers exclusivement Next ; comparaison HEAD PR/merge : zéro fichier différent, candidat dans l'ascendance. [CI PR Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49182756030) et [CI historique](https://github.com/mcleland147/sfia-workspace/actions/runs/49182755896) SUCCESS, Required Gates PASS ; [CI post-merge Next](https://github.com/mcleland147/sfia-workspace/actions/runs/49183305639) SUCCESS, 5/5 jobs (détection, intégrité technique, fonctionnelle/données, navigateur, Required Gate). Aucun nouveau test métier LIVE ni preuve exhaustive déduits de la CI.

Voir [suivi N07 §14](suivi-travaux-bilan-realisation.md#14-intégration-git-et-contrôle-post-merge--14122026) pour la trace de sortie. Réserves §31 maintenues. N08 prochaine capacité à cadrer, NOT RUN ; ML5 OPEN / R5 IN PROGRESS. Aucune promotion ni adoption.
