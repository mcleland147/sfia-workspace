# Arena Five · UX/UI

[Projet](../README.md) · Cycle 04 · Standard · **UX-05 V1.2 · VALIDÉ SOUS RÉSERVE (trop-perçu) · 30 décembre 2026** · UX-04 V1.2 VALIDÉ (encaissements et garde-fous) · UX-03 V1.0 VALIDÉ (consultation) · UX-01 V1.3 VALIDÉ (navigation) · UX-02 V1.2-b5 PROPOSÉ (compatibilité bandeau) · UX-02 V1.1 VALIDÉ (panneau, entrées et identification) · Cycle global suspendu, non clôturé · INC-01 ciblé validé avec réserves

**Reprise ciblée INC-01 :** [lot UX/UI V1.0](INC-01.md) — décision Aibō « ok go » après couverture 5/5 US, 17 états et 68 frames Figma. Lot de conception ciblé clôturé avec réserves, sans clôture globale du cycle 04 ni preuve runtime.

## Objectif du cycle

Transformer l'architecture fonctionnelle clôturée avec réserves (DAF-07) en parcours et écrans utilisables. Le pilote apprend à arbitrer l'expérience utilisateur ; ChatGPT produit les jets documentaires. Sur décision du pilote, la conception UX/UI s'effectue directement dans [Figma — Arena 5](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV). GitHub reste la source de vérité des décisions, règles UX et versions référencées. Le premier jet Markdown V0.1 est conservé dans Git.

- Socle : espace de gestion pour le gérant et le collaborateur, mobile et ordinateur d'accueil. Les deux offres A/B partagent ces usages.
- Extensions conditionnelles : accès client (B) et acompte à distance (R2/R5). Elles restent des options à qualifier et ne doivent pas empêcher la progression du socle.
- Résultat attendu, proportionné à l'exercice : parcours, écrans clés, règles UX et composants utiles, écarts, décisions de design, contraintes d'interface. Le parcours, la structure et la revue visuelle s'effectuent progressivement dans Figma (frames/dimensions à confirmer) avant tout code ; aucun design system complet imposé. Contrat visuel et comparaison runtime lors de l'exécution future, pas de verdict visuel fort à ce stade. Pas de backlog, choix de stack, stockage, paiement fournisseur, livraison ou engagement commercial.
- Sources : [cadrage](../01-cadrage/cadrage.md), [conception](../02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md), [architecture](../03-architecture-fonctionnelle/README.md). Méthode officielle en lecture seule à `9d714b9728afd8a0b5097a42622f162cb8a2211f` : template §4.1, routing §6.5, Engineering Principles, Knowledge Layer §6. Les standards de reprise UX/UI et de design Figma (drafts) éclairent la progression, sans leur attribuer un statut de baseline. Dossier `04-ux-ui/` cohérent avec les trois dossiers précédents ; destination projet au sens du routage.
- Gates : revue humaine par le pilote de chaque proposition ; arbitrages Karim avant de figer les écrans/options concernés ; sortie du cycle selon les livrables et preuves (DESIGN READY / DESIGN READY WITH RESERVES / NEEDS DESIGN ARBITRATION). Aucun READY aujourd'hui. Le seul périmètre d'écriture est Arena 5 sur sa branche dédiée ; aucun Cursor, code, PR, merge ni main modifié ; Figma autorisé pour le fichier d'exercice dédié uniquement. Stop en cas de divergence Git ou décision métier nécessaire non qualifiée.

## UX-01 · Planning et réservations — premier jet V0.1

**Question à résoudre :** quelle vue de planning permet au personnel de voir immédiatement ce qui est libre ou occupé, pour gérer une demande au téléphone ou à l'accueil ?

Point d'entrée : « Planning et réservations » de l'espace de gestion, dans la carte DAF-03. Les deux membres du personnel doivent pouvoir consulter le même planning et agir selon les droits validés. Trois terrains identiques ; départs à l'heure pleine, réservations d'une ou deux heures. La disponibilité réelle reste déterminée par les horaires, réservations et blocages.

| Option | Avantage | Limite |
|---|---|---|
| A · Vue journalière, trois terrains côte à côte | Comparer les terrains à un horaire donné et agir rapidement | Changer de date pour voir les jours suivants ; adapter l'affichage mobile |
| B · Vue hebdomadaire par terrain | Aperçu des disponibilités sur plusieurs jours | Changer de terrain pour comparer simultanément ; davantage de navigation pour une demande immédiate |

**Recommandation : A** comme vue principale, avec changement de date simple. Une vue semaine supplémentaire n'est pas nécessaire au premier jet ; l'intérêt reste à challenger. A et B ci-dessus sont des options de représentation UX, sans rapport avec les offres commerciales A/B.

### Aperçu fonctionnel basse fidélité — illustration fictive

**Planning et réservations · Vendredi · ‹ Aujourd'hui ›**

| Heure | Terrain 1 | Terrain 2 | Terrain 3 |
|---|---|---|---|
| 16 h–17 h | Libre | Réservé | Libre |
| 17 h–18 h | Réservé | Libre | Bloqué |
| 18 h–19 h | Réservé | Libre | Bloqué |
| 19 h–20 h | Libre | Réservé | Libre |

Extrait, pas une journée entière ni un relevé de réservation réel. Les créneaux réservés de 17 h à 19 h sur le terrain 1 illustrent une même réservation de deux heures. Les cases bloquées de 17 h à 19 h sur le terrain 3 illustrent une même indisponibilité. Une réservation future peut couvrir deux créneaux consécutifs ; la vue détaillée devra la rendre intelligible comme une seule réservation.

- Libre : accès à la création d'une réservation, avec revérification de la disponibilité de toutes les heures demandées.
- Réservé : ouvrir la réservation et ses actions autorisées.
- Bloqué : ouvrir le motif et les actions autorisées de gestion du blocage.
- Si l'option d'acompte est retenue, distinguer la retenue provisoire des créneaux libres et réservés ; cette variante est liée à R2/R5. Les états de règlement restent distincts des états d'occupation.
- La couleur ne sera pas la seule indication de statut. Aucun choix de disposition mobile, de densité, de détail de carte, de charte ou de composant définitif n'est arrêté ici.

Sources de vérification : règles de planning §3–4, droits §5, DAF-03/05/06, CA-01/02/09/37. Aucune nouvelle exigence métier ; aucun test exécuté. L'échange suivant porte uniquement sur la vue principale du planning : la disposition quotidienne des trois terrains est-elle la plus utile au personnel ?

## UX-01 · Planning et réservations — V0.2 · PROPOSÉ

**Décision UX-00 :** Aibō choisit Figma plutôt que les aperçus textuels du chat pour construire et challenger les écrans. GitHub conserve les sources fonctionnelles, décisions, réserves, références de frames et versions ; les modifications des maquettes se font dans Figma, sans remplacer la validation humaine. Aucun changement de périmètre métier.

- **Fichier :** [Arena 5 — UX/UI](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV). [Frame UX-01 · Planning · V0.2](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=2-129) (ID `2:129`, page `0:1`). Version Figma enregistrée `2437316735223562701`, « UX-01 · V0.2 — planning de gestion proposé ». Aucun changement de partage.
- **Transposition du jet V0.1 :** vue jour des trois terrains, navigation date, plage vendredi 14 h–minuit, action Nouvelle réservation et navigation du gérant conforme à DAF-03. Les deux heures réservées ou bloquées d'une même opération sont représentées par un seul bloc. Les autres créneaux sont fictifs, aucune donnée réelle. Le choix de vue principale demeure ouvert.
- **Choix visuels provisoires :** frame bureau 1440 × 900 proposée (non validée), navigation latérale, typographie Inter, texte d'état et coloration distincte ; composants de créneau locaux éditables et boutons issus de Simple Design System, sans adoption d'un design system complet. Mobilité, charte, contenu détaillé de réservation et ergonomie restent à arbitrer. Les écrans conditionnels d'acompte et accès client restent R2/R5.
- **Contrôle :** capture Figma 1440 × 900 inspectée ; structure éditable, 37 frames, 60 textes, 6 rectangles et 32 instances, aucune image aplatie de l'écran. Aucun runtime, prototype interactif, test ni verdict visuel fort. V0.1 [historisée](https://github.com/mcleland147/sfia-workspace/commit/7001de3d7a7a94ea5f714d20be295898c7c88d17). Dernier jet V0.2 PROPOSÉ, aucune version validée du planning.
- **Arbitrage suivant :** le pilote examine la frame dans Figma, challenge l'organisation et valide ou demande une variante. Confirmer les dimensions et la déclinaison mobile avant contrat visuel ; ne pas passer au code.


## UX-01 · Planning et réservations — V0.3 · PROPOSÉ

**Retour du pilote :** nommer les terrains plutôt que les numéroter, conserver une interface sobre et proposer les modes clair et sombre. Les noms « Terrain Pastoret », « Terrain Becam » et « Terrain Bodemer » sont les exemples retenus dans les maquettes, non des noms métier confirmés par Karim. L'avis favorable provisoire sur l'écran ne valide ni le planning complet ni une charte définitive.

- **Frames :** [Clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-62) (ID `7:62`) et [Sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-253) (ID `7:253`), 1440 × 900 chacune, dimensions bureau toujours proposées. Version Figma enregistrée `2437320609314195970`, « UX-01 · V0.3 — noms des terrains et thèmes clair/sombre ». [V0.2 préservée](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=2-129), [trace Git](https://github.com/mcleland147/sfia-workspace/commit/9d72dba8269994a2fd3a0bc4943c19b5d8124067). Aucun changement de partage.
- **Choix de design :** palette neutre, blanc cassé/gris clair ou anthracite, accent vert discret ; vert pour Libre, bleu pour Réservé, gris pour Bloqué, toujours accompagnés du texte d'état. Les deux modes conservent une disposition et une hiérarchie identiques. Une collection de 13 variables sémantiques de couleur (`Arena 5 · Thème`) et deux modes Clair/Sombre évitent de dissocier la conception du planning ; composants de créneau locaux V0.3 et boutons SDS réutilisés. Police Inter conservée. Pas de charte finalisée.
- **Sélecteur :** en bas de la navigation latérale, proposition visuelle statique Clair/Sombre. Interaction, mémorisation de préférence et comportement initial restent à préciser avant réalisation. Les noms affichés ne changent pas l'identité des terrains ni les règles de réservation ; aucune nouvelle fonctionnalité de paramétrage déduite.
- **Contrôle :** captures Figma des deux frames inspectées (1024 × 640, source 1440 × 900) ; titres, noms, états, légende et sélecteur lisibles à l'échelle de revue. Chaque frame contient 39 frames, 63 textes, 6 rectangles et 34 instances ; aucune image aplatie. Contrôle visuel de maquette uniquement, ni mesure formelle d'accessibilité, ni prototype interactif, ni runtime, ni validation d'écran. R2/R5 inchangées.
- **Impacts / suite :** les deux thèmes ajoutent un besoin d'interface à intégrer aux futurs écrans et à la recette ; charge non chiffrée, aucun engagement commercial. Le planning reste le même socle commun. Le pilote examine les deux déclinaisons, puis poursuit les ajustements au fil de l'eau. Dernier jet V0.3 PROPOSÉ ; aucune version UX-01 validée.


## UX-01 · Planning et réservations — V0.4 · PROPOSÉ

**Correction explicite du pilote (validée pour les libellés de l'exercice uniquement) :** Terrain Pastore, Terrain Beckham, Terrain Bodmer. Ces noms remplacent les exemples V0.3. Aucun changement de structure, de palette, de dimensions, de droits ou de fonction ; aucune validation globale du planning ni arbitrage de Karim.

- [Clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-62) et [Sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-253) : six libellés corrigés, noms des deux frames actualisés, IDs conservés. Version Figma `2437327519387793104` ; V0.3 conservée dans l'historique Figma (`2437320609314195970`) et [GitHub](https://github.com/mcleland147/sfia-workspace/commit/b10ab60ff909090bcae0a8a4784bf96a3e1f7e1e). Les liens directs des frames désignent désormais leur état courant V0.4.
- Captures des deux modes inspectées, textes correctement visibles sans troncature. Pas de test runtime ni prototype interactif. R2/R5 inchangées. Dernier jet V0.4 PROPOSÉ, aucune version UX-01 validée. Poursuivre la revue du planning avec Aibō.


## UX-01 · Planning de gestion — V1.0 · VALIDÉ (socle avec ajustements)

**Validation Aibō :** « J'aime bien, je valide », pour le premier jet de l'espace de gestion. Socle V0.4 : vue quotidienne commune des trois terrains, repérage des créneaux, navigation et sobriété, principe des deux thèmes. Le pilote demande simultanément quatre ajustements : sélecteur de thème plus explicite (icônes à challenger), légende Libre/Réservé/Bloqué suffisamment visible et cohérente avec les couleurs du planning, marque affichée « Arena Five », action Déconnexion.

- Première version validée du socle UX-01 = V1.0, snapshot de V0.4, [GitHub V0.4](https://github.com/mcleland147/sfia-workspace/commit/ed39a72402a48907905ac855415f68e3b70bfbad), version Figma `2437357128320937721` « UX-01 · V1.0 — socle du planning de gestion validé ». La validation est limitée à l'organisation et à la direction du design ; elle ne vaut pas approbation sans réserve des détails visuels, ni validation du cycle 04. Les ajustements doivent faire l'objet d'un jet V1.1-b1 avant validation.
- R2/R5, mobile, parcours détaillés, contrat visuel final, interaction de thème et sortie de session réelle restent ouverts. La déconnexion visible est une exigence de navigation et de sécurité de session, pas une nouvelle règle de réservation. Les noms techniques, chemins GitHub et droits ne changent pas. Le choix du nom affiché est autorisé par le pilote de l'exercice ; aucune décision commerciale du commanditaire.


## UX-01 · Planning de gestion — V1.1-b1 · PROPOSÉ

**Objectif :** répondre aux quatre ajustements émis lors de la validation du socle V1.0 sans changer la structure du planning quotidien ni ses règles métier.

| Élément | Proposition et justification |
|---|---|
| Thème | Soleil + « Clair », lune + « Sombre », en haut à droite du planning à côté de l'action principale, choix actif souligné par fond et bordure verts. Plus repérable que le contrôle en pied de menu et plus compréhensible que les icônes seules ; conserver les libellés accessibles lors de l'implémentation. |
| Statuts et légende | Vert doux = Libre, bleu = Réservé, ambre doux = Bloqué (au lieu de gris, pour distinguer visuellement indisponibilité et neutralité du fond). Trois pastilles de 124 × 30 px en bas avec texte 15 px, fonds et textes exactement liés aux mêmes variables sémantiques que les créneaux. Légende indicative, non filtre. |
| Nom | Afficher Arena Five, conserver l'identifiant et le dossier historique `projects/arena-5/`. |
| Déconnexion | Icône de sortie et libellé explicite au pied de la navigation, sous le rôle Gérant. Proposer la même disponibilité pour les collaborateurs et, ultérieurement, l'espace client si retenu. Fin de session réelle, retour à la connexion et accès protégé après déconnexion à vérifier en réalisation/recette, pas de comportement implémenté ici. |

**Palette proposée** (fond/texte) :

| État | Clair | Sombre | Ratio texte/fond calculé (clair / sombre) |
|---|---|---|---|
| Libre | #E0EFE4 / #285B40 | #254536 / #A9E3BE | 6,63 / 7,27 |
| Réservé | #D6E6F7 / #244C70 | #294763 / #BDDDF7 | 7,05 / 6,82 |
| Bloqué | #F2E3CD / #70471E | #4B3726 / #F5D4A8 | 6,38 / 7,93 |

Ratios calculés pour ces paires de couleurs uniquement, pas un audit d'accessibilité complet. Les statuts restent identifiés par du texte. Les trois fonds et le texte Bloqué ont été ajustés dans la collection sémantique existante ; composants de créneau conservés. Icônes Sun, Moon et Log out réutilisées du Simple Design System. Aucun système parallèle.

- **Frames :** [Clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-62) / [Sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-253), 1440 × 900. IDs inchangés, liens directs vers le dernier jet ; version Figma `2437333815246281673`. Socle V1.0 conservé par version enregistrée `2437357128320937721` et [commit de validation](https://github.com/mcleland147/sfia-workspace/commit/6391e1f33e843bb8fa012efeabe2a3e1fcd98356). Captures des deux modes contrôlées ; défaut initial de contraste du texte de légende corrigé et vérifié par nouvelles captures, icônes et déconnexion lisibles.
- **Statut et portée :** V1.1-b1 PROPOSÉ, dernière validation V1.0 (socle uniquement). Aucun prototype interactif, test runtime ou décision d'architecture technique. La position des contrôles et la palette ambre sont propositions ChatGPT ; les exigences d'affichage Arena Five et Déconnexion émanent du pilote. Thème initial/persistance, adaptation mobile, comportement logout et parcours détaillés à spécifier avant réalisation. Aucun changement de R2/R5, de droit ni d'offre commerciale. Le cycle 04 reste ouvert.


## UX-01 · Planning de gestion — V1.1 · VALIDÉ (périmètre du premier jet)

**Retour Aibō du 29 décembre :** le planning est jugé cohérent pour un premier jet, la légende explicitement appréciée ; « Améliore juste le visuel de l'horaire et après on passe aux différents clics, aux différents chemins [...] ». Accord de progression sur le socle V1.1-b1 et sa direction visuelle, avec réserve ciblée de présentation de la plage d'ouverture. La version V1.1 correspond au jet existant (Figma `2438422761242314834`, [GitHub V1.1-b1](https://github.com/mcleland147/sfia-workspace/commit/1c6656564f202cdc0f8389d3368dea15898f48eb)), pas à une validation de la future retouche, ni à une validation du cycle complet ou d'un comportement réel. Les thèmes, la légende, le nom affiché, les terrains et la déconnexion restent inchangés.

**Suite :** jet ciblé sur le libellé à côté de Vendredi, puis conception ergonomique des actions et parcours de gestion une à une. Commencer par le clic sur un créneau libre et/ou Nouvelle réservation, sans anticiper de choix fonctionnels ou techniques. R2/R5, mobile, interactions et recette restent ouverts.


## UX-01 · Planning de gestion — V1.2-b1 · PROPOSÉ

**Retouche ciblée :** à côté de Vendredi, « 14 h – minuit » est désormais une pastille d'information neutre avec icône d'horloge SDS 16 px, libellé Inter Medium 16 px (au lieu de 13), texte principal contrasté et fond surface adapté au thème. Dimensions 144 × 33 px. L'icône renforce le repérage sans se substituer au texte ; la pastille ne constitue ni un bouton, ni un état, ni un filtre. Horaires métier, jour, navigation, légende, noms, droits et règles existantes inchangés.

- **Preuves :** [Clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-62) / [Sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-253), version Figma `2438414296951135301`, cadres 1440 × 900 et IDs inchangés. Deux captures inspectées : horaire visible, aligné, sans recouvrement, icône adaptée aux deux modes. Composant Clock réutilisé ; pas de nouvelle collection de couleurs. Dernière validation V1.1 conservée en historique (Figma `2438422761242314834`, [commit](https://github.com/mcleland147/sfia-workspace/commit/1e2e0f8dbd1a435c8f46c4d54bd9d1394a39213d)).
- **Statut / suite :** jet V1.2-b1 proposé, V1.1 reste la dernière version validée pour le premier écran. Passer à la conception des clics et parcours de l'espace de gestion après revue de cette retouche ; première question : accès à la création d'une réservation depuis un créneau libre et depuis Nouvelle réservation. Aucun parcours, prototype, test runtime ou READY déclaré ; réserves R2/R5 inchangées.


## UX-01 · Planning de gestion — V1.2-b2 · PROPOSÉ

**Retour Aibō :** accord sur le principe de présentation V1.2-b1 ; demande d'un fond de couleur et d'un petit encadré autour de l'horaire, harmonisés dans les thèmes clair et sombre. Le pilote demande expressément de voir puis valider le jet avant l'ouverture des parcours et différentes pages. Le libellé de la plage existante « 14 h – minuit » est conservé : aucune modification des horaires métier déduite.

- **Variante :** bleu-gris neutre (différent des états du planning), fond clair `#E2E9EE`, contour `#B5C3CC` ; fond sombre `#283840`, contour `#506673`. Bordure fine 1 px, pastille 146 × 35 px, texte et horloge inchangés. Deux variables sémantiques d'information ajoutées à la collection de thèmes existante, sans modifier les couleurs des créneaux ni les autres contrôles. Pastille informative, non interactive.
- **Preuves :** [Clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-62) / [Sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-253), version Figma `2438418882911078678` ; deux captures contrôlées, reste du planning inchangé. V1.2-b1 préservée dans l'historique Figma `2438414296951135301` et [GitHub](https://github.com/mcleland147/sfia-workspace/commit/0664107383bddf9fda7f28af6da54aca43a49365).
- **Gate :** V1.2-b2 PROPOSÉ, dernière version validée V1.1 ; attendre validation explicite avant UX-02 (création de réservation). Aucune validation du cycle, aucun prototype, runtime ou changement des réserves R2/R5.


## UX-01 · Planning de gestion — V1.2 · VALIDÉ

**Décision Aibō du 29 décembre 2026 :** « Ouais, c'est bien, allez, on valide. Maintenant on passe au suivant ». Validation du jet V1.2-b2, encadré de l'horaire et planning bureau en deux thèmes, sans réserve visuelle nouvelle. [Jet publié](https://github.com/mcleland147/sfia-workspace/commit/b158eec5053a955b347b81d3dda54cd484e72d4c) ; version Figma validée `2438423719030503136`, [clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-62) et [sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=7-253), 1440 × 900. Aucun changement de contenu visuel ; historique conservé. Dernière version validée UX-01 V1.2. Validation limitée à la maquette de planning : mobile, interactions, cycle 04, runtime et R2/R5 restent ouverts. Autorisation d'ouvrir UX-02, création de réservation, par les deux points d'entrée.


## UX-02 · Créer une réservation (espace de gestion) — V0.1 · PROPOSÉ

**Question :** comment ouvrir une création de réservation au téléphone ou à l'accueil, sans faire perdre au personnel le contexte du planning ? Point d'entrée DAF-03 « Planning et réservations », voir UX-01 V1.2 validée ([commit](https://github.com/mcleland147/sfia-workspace/commit/93a23658ab55789f123e287d3ab0358ffae03248)). Pas de nouvelle règle métier ni arbitrage de Karim.

| Option | Avantage | Limite |
|---|---|---|
| Panneau latéral sur le planning | Le contexte reste visible ; même formulaire depuis les deux entrées | Masque une partie du planning, adaptation mobile à préciser |
| Page dédiée | Plus d'espace pour des cas complexes | Rupture de contexte, navigation plus longue |

**Recommandation proposée : panneau latéral** de 510 px sur le planning bureau 1440 × 900. Le planning reste en arrière-plan mais non actionnable pendant l'ouverture. Une seule logique de formulaire en réalisation ; les quatre frames illustrent deux états d'entrée et deux thèmes, pas quatre applications. Les composants et variables de thème existants sont conservés ; champs éditables Figma locaux (recherche bibliothèque Input/Select/Button sans résultat), pas de système parallèle.

- Depuis le créneau libre illustratif Pastore vendredi 15 h – 16 h : date affichée, terrain et heure préremplis, durée proposée 1 h modifiable à 2 h. Total initial 60 €. Vendredi est le libellé de la journée fictive de la maquette ; la date calendaire complète devra être explicite en réalisation. Pas d'acompte pour ce scénario, y compris si option active. Deux heures disponibles sur le même terrain de 15 h à 17 h = 120 € ; choix dynamique non maquetté en V0.1.
- Depuis Nouvelle réservation : date affichée préremplie, terrain et heure non renseignés, 1 h proposée. Total non calculé avant sélection d'un créneau complet. Les disponibilités et prix viennent des règles validées (§3–4), pas d'une saisie commerciale de l'opérateur. Aucun départ hors heure pleine ni choix de 2 h quand les deux heures ne sont pas disponibles.
- Recherche du réservataire sur son numéro : pas de création automatique de compte, prénom/téléphone requis pour la fiche, email facultatif ; recherche préalable, distinction des numéros partagés (§6). Les cas de recherche trouvée/non trouvée/ambiguë seront traités ensuite. Bouton final grisé sans identification, puis revérification atomique de toutes les heures avant confirmation (CA-01/02). Pas de retenue pendant la consultation/saisie, notification seulement après confirmation effective. Le cas sans acompte n'impose pas de paiement au moment de créer ; encaissement à l'accueil selon §4. R2/R5 inchangées.

### Maquettes et prototype Figma

Version Figma enregistrée `2438419807377587282`. Quatre frames dans le même fichier, captures contrôlées dans les deux thèmes ; aucune modification visuelle du planning validé. 12 interactions de prototype lues après création : clic de chaque entrée vers sa frame, Annuler et × vers le planning correspondant. Navigation entre frames représentant le panneau (pas d'overlay natif, ni formulaire fonctionnel), interactions de survol des boutons conservées. Pas de test du lecteur de prototype ni runtime ; clics limités au créneau exemple et au bouton Nouvelle réservation. Champs, sélection de durée, recherche, création effective, conflits, paiements et notification non interactifs à ce stade.

| Entrée | Thème | Frame | Source clic | Annuler / fermer |
|---|---|---|---|---|
| Créneau libre Pastore 15 h – 16 h | clair | [31:130](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=31-130) | `7:127` | `31:281` / `31:247` |
| Nouvelle réservation | clair | [31:285](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=31-285) | `7:83` | `31:436` / `31:402` |
| Créneau libre Pastore 15 h – 16 h | sombre | [31:440](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=31-440) | `7:323` | `31:591` / `31:557` |
| Nouvelle réservation | sombre | [31:595](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=31-595) | `7:279` | `31:746` / `31:712` |

**Gate :** UX-02 V0.1 PROPOSÉ (aucune version UX-02 validée) ; UX-01 V1.2 demeure validée. Examiner la disposition et les deux entrées, puis détailler l'identification du client (fiche existante, nouvelle fiche et ambiguïté). Mobile, thème dynamique, confirmation, acompte conditionnel, autres parcours et contrat visuel restent ouverts. Aucun READY, aucune validation cycle 04. Sources : cadrage, conception §3–6, CA-01/02, architecture DAF-03/05 et validation UX-01 V1.2. Aucun code ni choix technique structurant.


## UX-02 · Créer une réservation — V1.0 · VALIDÉ (panneau et entrées)

**Décision Aibō, 29 décembre 2026 :** « Ouais, je valide, ouais. » Validation explicite de la disposition du panneau latéral et des deux états d'entrée (créneau libre prérempli ou bouton Nouvelle réservation). Le jet [V0.1 publié](https://github.com/mcleland147/sfia-workspace/commit/f14adb1eaa64a1bd2f2a0a0249ce157c6a6b59f8) est figé dans l'historique Figma `2438436067591057286`. Dimensions 1440 × 900, quatre frames et thèmes inchangés. Cette première validation UX-02 ne porte pas sur le comportement réel du formulaire, l'identification, la confirmation, les paiements, le mobile ni le cycle 04. R2/R5 inchangées. Prochaine évolution V1.1-b1 : recherche de fiche par téléphone, résultat existant, absence de fiche ou ambiguïté, selon conception §6.


## UX-02 · Créer une réservation — V1.1-b1 · PROPOSÉ (identification du client)

**Question :** identifier correctement le réservataire par téléphone sans quitter le panneau V1.0 validé. Sources : conception §6 (réservation téléphonique avec ou sans compte), §3–4, CA-01/02 et architecture DAF-03/05. Aucun nouvel arbitrage métier de Karim.

| Option | Avantage | Limite |
|---|---|---|
| Recherche et résultat dans le formulaire | Le créneau et son tarif restent visibles ; moins de navigation | Gérer les états du résultat dans l'espace disponible |
| Page ou fenêtre de recherche séparée | Plus d'espace pour des recherches complexes | Rupture du contexte et clics supplémentaires |

**Recommandation proposée :** garder le panneau existant et afficher les résultats sous le champ Téléphone du client. Contrat visuel proposé : même panneau de 510 px, même planning bureau de 1440 × 900, mêmes styles et thèmes, aucune modification visuelle du planning UX-01 V1.2. Les données illustratives sont fictives et les numéros masqués.

- **Recherche préalable :** le personnel saisit le numéro puis clique sur Rechercher. Le résultat ne signifie pas que l'appelant possède un compte. Le prénom et le numéro sont confirmés avec l'appelant avant sélection.
- **Une fiche :** afficher le prénom et le numéro ; le personnel sélectionne la fiche confirmée. Réutiliser la fiche, sans doublon ni création automatique de compte.
- **Aucune fiche :** afficher un champ Prénom obligatoire et E-mail facultatif ; conserver le numéro saisi. La création de la fiche vient avec l'enregistrement de la réservation, après contrôle des données. Dans le jet, les champs sont vides et le bouton est désactivé.
- **Plusieurs fiches :** présenter les prénoms et le numéro partagé ; sélectionner uniquement la fiche confirmée. En cas de doute, suspendre la sélection et réaliser la vérification nécessaire ; ne pas fusionner de fiches ni divulguer des réservations antérieures. Le rattachement futur d'un compte à une fiche reste soumis aux règles §6, non traité par cet écran.
- **Fiche sélectionnée :** affichage synthétique et action Modifier ; changer le numéro ou la fiche réinitialise la sélection avant nouvelle recherche. Créer la réservation n'est activable que si le créneau est complet, disponible et le client identifié. La disponibilité réelle doit être contrôlée à l'enregistrement (CA-01/02). Aucune retenue, confirmation, notification ou opération d'encaissement n'est exécutée par cette maquette.

### Maquettes Figma et preuve

Version Figma enregistrée `2438428092387836120`, « UX-02 · V1.1-b1 — identification du client ». [Validation V1.0 conservée](https://github.com/mcleland147/sfia-workspace/commit/c8bfc73c43e240fd5a07851a775a5ba299f88b51) (Figma `2438436067591057286`). Dix nouvelles frames, cinq états × deux thèmes. Contrôle visuel des cas fiche unique, absence, partage en clair et partage/sélection en sombre ; autres cadres issus des mêmes bases. Aucun test runtime ni test d'usage.

| État | Clair | Sombre |
|---|---|---|
| Numéro saisi | [38:306](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=38-306) | [38:1330](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=38-1330) |
| Fiche existante | [38:505](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=38-505) | [38:1529](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=38-1529) |
| Aucune fiche | [38:710](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=38-710) | [38:1734](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=38-1734) |
| Numéro partagé | [38:916](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=38-916) | [38:1940](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=38-1940) |
| Fiche sélectionnée | [38:1126](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=38-1126) | [38:2150](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=38-2150) |

**Prototype limité :** depuis le créneau exemple de chaque thème, clic sur le champ Téléphone simulant une saisie prédéfinie → Rechercher → fiche existante → Sélectionner → fiche sélectionnée ; Modifier ou clic sur le numéro ramène à la recherche. Annuler/× ramènent au planning correspondant. Interactions de navigation relues via Figma ; pas de test du lecteur. Les cas « aucune fiche » et « numéro partagé » sont des états de revue visuelle distincts pour le moment (pas de saisie libre, de base de données, de sélection dynamique, ni d'enregistrement). Le second point d'entrée générique V1.0 garde son état existant ; le scénario cliquable part du créneau exemple prérempli.

**Gate :** dernier jet UX-02 V1.1-b1 PROPOSÉ, dernière version validée UX-02 V1.0 (panneau et entrées). Examiner la clarté de la recherche et des trois situations, puis concevoir la confirmation effective (retour au planning, conflit de disponibilité et message). R2/R5, mobile, expérience d'erreur, sélections dynamiques, autres parcours et contrat visuel final restent ouverts. Aucun READY, aucun code, aucun changement des droits ni du cycle 04.


### Arbitrage UX-02 — mode de création du compte personnel · VALIDÉ (29 décembre 2026)

**Aibō :** « Option A pour moi. » Le personnel crée ou réutilise la fiche client (prénom et téléphone obligatoires, e-mail facultatif) mais ne crée pas de compte personnel et ne déclenche pas d'invitation dans le périmètre retenu. Le client s'inscrit en autonomie avec vérification de l'e-mail et du téléphone, et retrouve sa fiche/réservations seulement après le rapprochement sécurisé prévu en conception §6. L'option B de rattachement vérifié de la fiche existante, déjà validée en conception, reste inchangée : la lettre A désigne ici exclusivement le **mode de création du compte**, indépendant des options de rattachement et des offres commerciales A/B. Une invitation assistée pourra être réexaminée si un besoin est confirmé. Les options de création assistée sont écartées du périmètre actuel, non interdites pour toute évolution future. Aucun changement de maquette ni de droits nécessaires ; décision ponctuelle du pilote, pas arbitrage commercial de Karim. UX-02 V1.1-b1 reste PROPOSÉ (maquette d'identification à valider), V1.0 dernière version validée pour le panneau et les entrées. R2/R5 inchangées.


## UX-02 · Créer une réservation — V1.1 · VALIDÉ (identification du client)

**Décision Aibō, 29 décembre 2026 :** « oui je valide », répondant explicitement à la demande de validation de la maquette d'identification V1.1-b1. Le [jet publié](https://github.com/mcleland147/sfia-workspace/commit/cc298fb8bc980c3fe8646cb9ef349b240ae62a3a) et [l'arbitrage sur l'inscription autonome](https://github.com/mcleland147/sfia-workspace/commit/56d8733a26837beb852daa2584fb9d09c133a811) sont conservés. Version Figma validée `2438445379114128992`, même contenu, dix frames 1440 × 900 en clair/sombre et navigation simulée de la fiche existante. Validation limitée à l'ergonomie et aux états de recherche définis : pas de création réelle, de validation de la confirmation, du mobile, des paiements, du lecteur de prototype ni du cycle 04. R2/R5 inchangées. Prochaine évolution V1.2-b1 : confirmation réussie sans acompte, retour au planning et traitement du conflit de disponibilité.


## UX-02 · Créer une réservation — V1.2-b1 · PROPOSÉ (confirmation et retour au planning)

**Question :** comment montrer au personnel qu'une réservation sans acompte est réellement confirmée, sans créer une page ni ajouter de clic inutile ? Sources : conception §3–4 (créneaux, règles de confirmation), §5 (journal), §6 (notifications), CA-01/02 et DAF-03/05. Précédent [UX-02 V1.1 validé](https://github.com/mcleland147/sfia-workspace/commit/70b2456aad5cdd29a943f513f75b9e8a3e053e26) ; aucun nouvel arbitrage Karim.

| Option | Avantage | Limite |
|---|---|---|
| Page ou fenêtre de récapitulation après création | Espace dédié au détail | Rupture du contexte et action de fermeture supplémentaire |
| Retour immédiat au planning avec message et créneau actualisé | Action confirmée et planning prêt pour la demande suivante ; pas de page supplémentaire | Le message doit être lisible sans recouvrir les actions |

**Recommandation proposée : retour direct.** Le clic « Créer la réservation » déclenche la vérification atomique de l'ensemble des heures. Un clic seul ne constitue jamais une confirmation. Exemple fictif : terrain Pastore, vendredi 15 h – 16 h, total dû 60 €, sans acompte ; compte client non obligatoire.

- **Succès :** après création effective, fermer le panneau, rester sur le même jour, afficher la cellule « Réservé » en bleu selon la légende validée, présenter « Réservation confirmée » et le terrain/la plage dans un encadré vert non bloquant à côté du titre (354 × 52 px), fermable par ×. Fermer le message ne modifie pas la réservation ou le planning. La notification client est déclenchée après confirmation réelle selon conception §6 (SMS pour une fiche sans compte) ; le message dans l'interface ne présume pas le succès d'un envoi. Réservation confirmée ne signifie pas paiement reçu : le total reste à encaisser lorsqu'aucun versement n'a été enregistré. Historiser la création avec auteur et référence, conformément à §5.
- **Conflit de disponibilité :** si entre la consultation et l'enregistrement le créneau est pris, aucune réservation de cette demande n'est créée ni confirmée ; pas de notification de confirmation, ni encaissement. Conserver panneau, créneau demandé et fiche client sélectionnée, rafraîchir le planning derrière le panneau ; « Ce créneau n’est plus disponible » et « Choisissez un autre créneau disponible. », dans la zone de récapitulatif à la place du prix devenu non applicable, avec fond informatif bleu-gris et libellé explicite. Le bouton de création est grisé jusqu'à une nouvelle sélection disponible et un tarif recalculé. Aucun changement de terrain ou d'heure automatique. Si abandon, retour au planning actualisé sans message de réussite. En cas de conflit sur une réservation de deux heures, ne retenir aucune heure partiellement.

### Maquettes / preuve Figma

Version enregistrée `2438439417204801264`, « UX-02 · V1.2-b1 — confirmation et conflit de disponibilité ». Six nouvelles frames bureau 1440 × 900 (trois états × deux thèmes), mêmes composants de cellule et variables de thème, police Inter. Quatre captures principales contrôlées après ajustement ciblé de l'emplacement de l'encadré ; aucune modification visuelle du planning de référence ni des panneaux V1.1. La cellule de l'exemple est passée de Libre à Réservé dans les nouvelles frames, les autres cellules restent identiques. Les couches sont éditables ; aucun runtime ni test utilisateur.

| État | Clair | Sombre |
|---|---|---|
| Réservation confirmée | [45:905](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=45-905) | [45:1441](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=45-1441) |
| Planning actualisé sans message | [45:746](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=45-746) | [45:1282](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=45-1282) |
| Conflit, panneau conservé | [45:1071](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=45-1071) | [45:1607](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=45-1607) |

**Prototype limité :** depuis la fiche sélectionnée précédemment validée, clic « Créer la réservation » → succès simulé ; × du message → planning actualisé (le créneau reste Réservé). Le conflit est une variante de revue visuelle distincte, non déclenchée dynamiquement : Annuler/× ramènent au planning actualisé. La nouvelle sélection d'un créneau et le recalcul ne sont pas interactifs dans cette variante. Les interactions de ces clics ont été relues via Figma ; aucun lecteur de prototype ni runtime testé. Les autres contrôles/navigation et effets automatiques ne sont pas qualifiés pour ce jet (maquettes de scénarios, pas une application multi-réservations ni une recherche réelle). Aucun lien de paiement, encaissement ou envoi réel.

**Gate :** dernier jet UX-02 V1.2-b1 PROPOSÉ, dernière version validée UX-02 V1.1 ; UX-01 V1.2 inchangée. Demander à Aibō la validation du retour planning, du message et de la gestion du conflit ; poursuivre ensuite l'ouverture du détail d'une réservation existante. Les R2/R5, paiements conditionnels, mobile, autres parcours et contrat visuel final restent ouverts. Aucun READY, aucun code ni élargissement de cycle.


## UX-02 · Créer une réservation — V1.2-b2 · PROPOSÉ (bandeau temporaire)

**Retour Aibō :** accord sur le principe du retour immédiat au planning du même jour après création réussie, créneau passé de Libre à Réservé, confirmation indiquant terrain et horaire. Demande de remplacer l'encadré fermable V1.2-b1 par un long bandeau temporaire, sans croix ni clic de fermeture. Cette orientation ne constitue pas encore une validation de la nouvelle maquette ni de l'ensemble du jet V1.2.

- **Variante proposée :** bandeau horizontal couvrant la zone de travail (1180 × 30 px en bureau 1440 × 900), en haut, hors commandes et planning ; fond et accent verts repris de la version précédente, texte Inter 15 px, « Réservation confirmée — Terrain Pastore · 15 h – 16 h ». Aucun bouton ni croix. **Durée proposée : cinq secondes** (à valider) ; disparition automatique sans décaler le planning ni modifier le créneau réservé. Le message est déclenché uniquement après confirmation réelle, et non au simple clic. Le planning demeure la preuve durable à l'écran. Pour la future réalisation, la disparition ne doit pas voler le focus ni perturber une nouvelle action ; feedback accessible à qualifier, sans masquer l'état Réservé.
- **Preuves Figma :** version `2438441341293506043`, deux nouvelles frames [48:1010](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=48-1010) (clair) et [48:1177](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=48-1177) (sombre) ; deux captures contrôlées : bandeau lisible sur une ligne, commandes et légende accessibles, aucun recouvrement. Prototype : clic sur Créer la réservation dans la fiche sélectionnée → nouvelle frame de succès → transition AFTER_DELAY 5 secondes vers planning actualisé [45:746](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=45-746) / [45:1282](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=45-1282). Interactions relues ; lecteur non testé, ni runtime. Le créneau reste Réservé après disparition. [V1.2-b1 conservée](https://github.com/mcleland147/sfia-workspace/commit/45cdfc4de415ae5c7d0ebfc0109e5821256ac711) (Figma `2438439417204801264`, frames [45:905](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=45-905) et [45:1441](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=45-1441)).
- **Portée :** seul le retour visuel de succès évolue. Le conflit de disponibilité de V1.2-b1 (panneau et fiche conservés, bouton grisé, nouvelle sélection nécessaire) reste inchangé et à valider ; aucune modification des règles de réservation, paiements, notifications ou droits, pas d'arbitrage Karim. R2/R5 inchangées. Dernier jet V1.2-b2 PROPOSÉ, dernière version validée UX-02 V1.1 ; UX-01 V1.2 inchangée. Après revue, passer au détail d'une réservation existante. Aucun READY, aucun code ni validation du cycle.


## UX-02 · Créer une réservation — V1.2-b3 · PROPOSÉ (agencement du bandeau)

**Retour Aibō :** « On peut pas mieux l'agencer ». Le principe du bandeau temporaire reste inchangé ; son implantation en haut bord à bord du jet V1.2-b2 est à améliorer. Le mentor recommande de réutiliser l'espace libre de la ligne de date plutôt que d'ajouter une rangée ou de déplacer le planning.

- **Variante :** bandeau horizontal arrondi 530 × 44 px (bureau 1440 × 900), à droite de Vendredi et de la pastille des horaires, à gauche des commandes Précédent/Aujourd'hui/Suivant. Position x556, y100 ; aucun recouvrement par les commandes, la grille ou la légende. Texte de confirmation Inter Semi Bold 16 px, détail du créneau 15 px, mêmes couleurs et variables que V1.2-b2. Sans croix, disparition après cinq secondes toujours proposée. Le créneau reste Réservé, aucune action requise ; pas de décalage de la grille. Durée, aspect et emplacement restent à valider.
- **Preuve :** Figma `2438443901644266459`, deux nouvelles frames [52:1098](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=52-1098) (clair) et [52:1259](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=52-1259) (sombre) ; deux captures contrôlées dans le contexte du planning. Clic de création redirigé vers le nouveau bandeau, transition AFTER_DELAY 5 secondes vers le même planning actualisé [45:746](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=45-746) / [45:1282](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=45-1282) ; configuration relue, lecteur non testé, aucun runtime. [Jet V1.2-b2 conservé](https://github.com/mcleland147/sfia-workspace/commit/f1011c9fc5adc1ae3df165de40e0e76948396a17) (Figma `2438441341293506043`, [48:1010](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=48-1010) / [48:1177](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=48-1177)).
- **Portée :** exclusivement implantation visuelle du feedback, aucun changement de règles, droits, planning de référence, conflit de disponibilité, R2/R5 ou cycle. V1.2-b3 PROPOSÉ, dernière version validée UX-02 V1.1 ; UX-01 V1.2 inchangée. Demander la validation avant ouverture du détail de réservation.


## UX-01 · Planning — V1.3-b1 · PROPOSÉ (navigation par date)

**Retour Aibō :** agencement du bandeau V1.2-b3 jugé « beaucoup mieux ». Demande de supprimer les boutons textuels Précédent/Suivant, de pouvoir avancer/reculer par flèches et d'accéder au calendrier global pour choisir la date. Retour favorable sur l'aspect du bandeau, pas de validation globale de la confirmation, durée ni conflit.

**Recommandation du mentor :** remplacer les libellés par deux chevrons de proximité autour d'un bouton date (icône calendrier + date complète) ; leur conserver le sens jour précédent/suivant. Clic sur date : calendrier mensuel, accès au mois et à l'année, flèches de mois, puis sélection directe du jour. Fermer le calendrier et actualiser la grille et les horaires du jour choisi ; garder Aujourd’hui en raccourci. Dans la réalisation, commandes nommées pour lecteurs d'écran, clavier et focus à qualifier. Une grille d'occupation de tout le mois serait une vue supplémentaire, non requise ici ; préserver la grille journalière des trois terrains, plus simple, et les couleurs/légende validées. Aucun changement métier, aucune nouvelle règle de disponibilité. Les dates du 8 et 15 janvier 2027 sont des exemples fictifs (vendredis), le 15 illustre un autre état d'occupation.

### Maquettes 1440 × 900

| État | Clair | Sombre |
|---|---|---|
| Planning, date et flèches | [56:1225](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=56-1225) | [56:2153](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=56-2153) |
| Calendrier ouvert | [56:1358](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=56-1358) | [56:2286](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=56-2286) |
| Autre date sélectionnée | [56:1580](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=56-1580) | [56:2508](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=56-2508) |
| Confirmation compatible | [56:1743](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=56-1743) | [56:2671](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=56-2671) |
| Planning après disparition du message | [56:1879](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=56-1879) | [56:2807](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=56-2807) |

**UX-02 V1.2-b4 PROPOSÉ — compatibilité :** conserver le bandeau vert temporaire sans croix, sur la ligne de date, à droite des horaires et à gauche d'Aujourd’hui (516 × 44 px, x772 y100). Le créneau reste Réservé après disparition automatique de cinq secondes (durée proposée, en attente d'arbitrage). Aucune validation métier ni nouvel effet de paiement. Conflit V1.2-b1 inchangé.

**Preuves et limites :** version Figma `2438447363385103745` ; six captures inspectées (calendriers ouverts, autre date, confirmations, deux thèmes). Prototype partiel : clic sur la date ouvre/ferme le calendrier ; choix des 8/15 janvier, et deux transitions AFTER_DELAY 5 s vers planning actualisé sans message. Les chevrons jour/mois, sélecteurs mois/année, Aujourd’hui et autres dates illustrent les commandes futures, non câblées ; la frame du 15 est un état terminal de démonstration. La création déjà prototypée reste raccordée à V1.2-b3 jusqu'à validation, sans écrasement des maquettes antérieures. Aucun test du lecteur Figma ou runtime, aucune donnée réelle. [Jet précédent conservé](https://github.com/mcleland147/sfia-workspace/commit/cba0b9cfee10e1bb0b9bcfc191d8795056d65604).

**Gate :** derniers jets UX-01 V1.3-b1 et UX-02 V1.2-b4 PROPOSÉS ; dernières versions validées UX-01 V1.2 et UX-02 V1.1. Après validation de la navigation et du retour de succès, harmoniser les écrans dépendants, puis reprendre le détail de réservation existante. Conflit à valider ; R2/R5, paiement conditionnel et mobile restent ouverts. Cycle 04 ouvert, aucun READY ni code.


## UX-01 · Planning — V1.3 · VALIDÉ (navigation et raccourci calendrier)

**Décision Aibō — 29 décembre 2026 :** retour favorable sur la navigation V1.3-b1 puis validation explicite du raccourci « Revenir à aujourd’hui » dans la prévisualisation du calendrier (« ça c'est très très bien… on va conserver ça »). Le bouton permanent est retiré ; accéder au retour en deux clics via la date. La décision porte sur le principe et l'agencement de navigation, pas sur un test de réalisation ni la validation du cycle. V1.3-b1 est remplacée sur ce point ; V1.2 historique préservée. Aucun arbitrage Karim nécessaire : ergonomie seulement.

- Conserver les chevrons jour, date cliquable, sélection mois/année/jour et grille journalière. Calendrier 344 × 375 px (ajout d'un séparateur et raccourci centré, tonalité verte existante, texte « Revenir à aujourd’hui »). Distinguer visuellement aujourd'hui (contour vert) de la sélection (fond vert) lorsqu'ils diffèrent. Si la date courante est sélectionnée, même marque combinée. Retour : fermer le calendrier et actualiser la grille et horaires correspondant à la date courante. Dans le prototype uniquement, vendredi 8 janvier 2027 sert de date actuelle fictive, vendredi 15 janvier de date consultée.
- UX-02 V1.2-b5 PROPOSÉ : après suppression du bouton fixe, bandeau de confirmation conservé à 516 × 44 px, x894 y100, aligné à droite de la grille, sans déplacement de celle-ci. Temporisation cinq secondes proposée inchangée. Aucun nouvel effet de paiement. Conflit de disponibilité inchangé ; ni la confirmation complète ni sa durée ne sont déclarées validées.

| État | Clair | Sombre |
|---|---|---|
| Planning | [61:1600](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-1600) | [61:2770](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-2770) |
| Calendrier ouvert | [61:1718](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-1718) | [61:2888](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-2888) |
| Autre date | [61:1938](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-1938) | [61:3108](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-3108) |
| Calendrier depuis le 15 (retour au 8) | [61:2505](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-2505) | [61:3675](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-3675) |
| Confirmation | [61:2056](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-2056) | [61:3226](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-3226) |
| Planning actualisé sans message | [61:2177](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-2177) | [61:3347](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=61-3347) |

**Preuves :** version Figma `2438460107060645058`, douze nouvelles frames 1440 × 900 en Inter, contrôles structurels (aucun bouton Aujourd’hui permanent), quatre captures vérifiées (calendriers depuis le 15 et confirmations, deux thèmes). V1.3-b1 préservée dans Git et Figma, anciens liens contrôlés inchangés. Prototype : ouvrir le calendrier depuis les deux dates, sélectionner 8/15, revenir à la date actuelle fictive via le raccourci ; deux transitions AFTER_DELAY cinq secondes vers les plannings actualisés. 22 interactions relues. Flèches jour/mois, sélecteurs mois/année, autres dates restent illustratifs ; lecteur Figma non testé, pas de runtime. Ancien flux de création non redirigé jusqu'à validation de la confirmation ; maquettes de confirmation compatibles, pas un flux applicatif complet. Aucun paiement, réservation ou notification réelle.

**Gate :** UX-01 V1.3 VALIDÉ (navigation) ; UX-02 V1.1 dernière validée, V1.2-b5 dernier jet PROPOSÉ (compatibilité). Revue de la confirmation et du conflit puis harmonisation des écrans dépendants et détail de réservation existante. R2/R5, paiement conditionnel, mobile et cycle 04 restent ouverts ; aucun READY ni code.


## UX-03 · Consulter une réservation existante — V0.1 · PROPOSÉ

**Question :** quelles informations et actions doivent être accessibles au gérant ou collaborateur lorsqu'il clique sur un créneau réservé, sans quitter le planning ? Aibō a validé le choix de navigation UX-01 V1.3 et autorisé la prochaine étape (« Ok nickel, on peut passer à l'étape suivante »). Autorisation de progression uniquement : confirmation complète UX-02 V1.2-b5, durée et conflit ne sont pas déclarés validés. Ils restent ouverts à la revue.

**Sources :** conception §3–5 (prix, états séparés, encaissements fractionnés, modification/annulation et droits), §6 (identification par téléphone) ; architecture DAF-03/05/06 ; UX-01 V1.3 et UX-02 V1.1 validées (panneau et identification). Socle partagé A/B, aucune nouvelle exigence commerciale. Périmètre : consultation d'un cas confirmé sans acompte, sans dérouler les actions ni élargir le cycle.

| Option | Avantage | Limite |
|---|---|---|
| Panneau latéral sur le planning | Même contexte et convention que la création ; lecture et retour rapides | Une partie du planning est masquée ; prévoir l'adaptation mobile |
| Page dédiée | Plus d'espace pour un historique détaillé | Navigation supplémentaire, perte du contexte pour un contrôle simple |

**Recommandation proposée :** réutiliser le panneau latéral 510 px, planning visible derrière mais non actionnable, fermeture par × vers la même journée, aucun changement provoqué par la consultation. Exemple fictif en continuité du scénario de création : AF-0007, Yanis, numéro masqué, vendredi 8 janvier 2027, Terrain Pastore, 15 h–16 h, 1 h, canal téléphone, total 60 €, encaissé 0 €, reste à payer 60 €. Confirmation et règlement sont deux états indépendants ; aucun acompte requis pour cet horaire. Ne pas imposer nom de famille/e-mail absent pour la fiche téléphonique. Aucune donnée réelle.

- Haut : référence, terrain, date et plage précise, statut Confirmée. Client : prénom, téléphone et canal de création ; éviter de dupliquer la fiche client et l'historique global.
- Paiement : statut Non réglé, total, encaissé et reste à payer, action « Enregistrer un encaissement » qui ouvrira un parcours dédié. Paiements partiels et remboursements à traiter selon les états et sommes effectifs ; ne pas assimiler confirmation à paiement.
- Pied : « Modifier la réservation » et « Annuler la réservation », accès aux parcours distincts, pas d'effet immédiat. Dans la réalisation les actions dépendent de l'état/droits/règles et de la disponibilité ; contrôles à la modification, dérogation motivée si nécessaire, motif et remboursement applicables à l'annulation, traces obligatoires selon §5. Aucun accès aux réglages commerciaux ni création de compte depuis cette consultation. Les droits du gérant et du collaborateur restent identiques pour ces opérations. Les états terminé, annulé, non honoré et paiement partiel/réglé sont à qualifier progressivement ; pas d'action d'absence immédiate pour l'exemple avant match. R2/R5 inchangées.

### Maquettes Figma et preuve

| État | Clair | Sombre |
|---|---|---|
| Planning actualisé, entrée consultation | [66:2064](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=66-2064) | [66:2458](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=66-2458) |
| Panneau de détail | [66:2180](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=66-2180) | [66:2574](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=66-2574) |

Version Figma enregistrée `2438456472463117176`, quatre nouvelles frames desktop 1440 × 900. Deux captures du détail contrôlées : lecture terrain, identité, montants, états et actions distinctes, navigation et légende conservées derrière ; composants, variables sémantiques et Inter existants réutilisés ; aucun écran aplati. Prototype : clic sur seul créneau Pastore 15 h–16 h des nouvelles frames d'entrée puis × → même planning ; quatre interactions relues. La création antérieure, les autres créneaux, boutons métier et changement de date des nouvelles frames d'entrée ne sont pas raccordés dans ce jet ; aucune modification d'un ancien frame ni effet sur données. Lecteur Figma non testé, aucun runtime, aucun paiement/notification réel. Le scénario peut être ouvert depuis les liens du tableau.

**Gate :** UX-03 V0.1 PROPOSÉ, première version, aucune validation ; UX-01 V1.3 et UX-02 V1.1 dernières validées, UX-02 V1.2-b5 proposée. Examiner le contenu et l'ergonomie avec le pilote, choisir ensuite une action à détailler. Conflit de création, confirmation complète, R2/R5, paiement conditionnel, mobile et cycle 04 non clôturés. Aucun READY, aucun code. Périmètre de publication limité au projet et fichier Figma dédiés, pas de Cursor.


## UX-03 · Consulter une réservation existante — V1.0 · VALIDÉ (consultation et canal)

**Décision Aibō — 29 décembre 2026 :** « l'agencement quand on clique sur un terrain réservé […] ça me va […] toutes les infos nécessaires ». Validation explicite du panneau V0.1, des informations et des points d'entrée d'action. Le pilote précise que le libellé de réservation par téléphone doit refléter l'origine effective et afficher aussi la réservation réalisée via l'application. L'encaissement, la modification et l'annulation seront détaillés ultérieurement : validation du panneau ≠ validation des actions ou du cycle.

**Canal de réservation (pas le motif d'une action) :**

| Origine effective | Libellé de consultation |
|---|---|
| Saisie interne suite à un appel | Réservation par téléphone |
| Saisie interne à l'accueil | Réservation à l’accueil |
| Réservation autonome dans l'espace client (offre B si retenue) | Réservation via l’application |

Le libellé est déterminé par le canal d'origine de la réservation, pas par son mode de paiement ni la dernière personne l'ayant modifiée. Pour la création autonome, le canal est connu automatiquement ; pour une création interne, le formulaire doit permettre de distinguer téléphone/accueil, ce choix UI précis est à harmoniser avec UX-02 avant réalisation (pas de déduction automatique à partir de la seule identité de l'opérateur). Aucun champ texte motif ajouté au panneau ni nouveau périmètre commercial. Le cas en ligne sans acompte et paiement à l'accueil demeure cohérent avec les règles §3–4. R2/R5 inchangées.

**Preuves Figma :** V1.0 enregistrée `2438458651068720987`. Panneau téléphone validé [clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=66-2180) / [sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=66-2574), frames V0.1 préservées. Deux nouveaux états de revue visuelle « Réservation via l’application » : [clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=69-2216) / [sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=69-2416) ; captures contrôlées, seuls libellés de canal différents. Variante contre-factuelle fictive du même cas, pas deux réservations réelles ni un flux autonome implémenté. Le canal accueil est spécifié, sans frame supplémentaire. Le prototype téléphone et ses limites V0.1 sont conservés ; l'authentification, les données et le changement réel de canal ne sont pas prototypés. Aucun lecteur/runtime testé. [Premier jet publié](https://github.com/mcleland147/sfia-workspace/commit/cec56776068eb70e3357969d6907b2f1acda6d96).

**Gate :** UX-03 V1.0 VALIDÉE limitée à la consultation et à l'affichage du canal ; UX-01 V1.3 et UX-02 V1.1 validées, UX-02 V1.2-b5 proposée. Suite : Enregistrer un encaissement, versement effectivement reçu à l'accueil (voir journal), puis autres actions une par une. Harmonisation de la saisie interne du canal, confirmation/conflit de création, R2/R5, paiement conditionnel et mobile restent ouverts. Aucun READY ni code.


## UX-04 · Enregistrer un encaissement à l'accueil — V0.1 · PROPOSÉ

**Question :** comment le gérant ou collaborateur saisit-il un versement effectivement reçu pour une réservation, sans quitter le contexte ni confondre l'enregistrement avec le déclenchement d'un paiement ? Aibō autorise le chantier ciblé après validation UX-03 V1.0 et des trois canaux. Sources : conception §4 (versements à l'accueil, soldes nets, états), §5 (droits, journal), CA-07, architecture DAF-03/05 (responsabilité Gestion des paiements), clarification du bouton UX-03. Socle A/B, hors acompte à distance ; aucune décision commerciale ou technique (TPE, fournisseur, infrastructure).

| Option | Avantage | Limite |
|---|---|---|
| Remplacer temporairement le contenu du panneau latéral | Même contexte, place suffisante pour deux champs, retour au détail | Limite du format bureau à adapter sur mobile |
| Modal additionnelle / page dédiée | Place pour un flux complexe | Superposition ou rupture de contexte inutile pour un versement simple |

**Recommandation proposée :** réutiliser le panneau 510 px, planning en arrière-plan non actionnable. Depuis le détail AF-0007 (Yanis, Pastore, vendredi 8 janvier 2027, 15 h–16 h), afficher contexte et 60 € restant sur 60 €. Saisie de **Montant encaissé** et **Mode de paiement (Carte bancaire ou Espèces)**. Champ initial vide (placeholder 0,00), aucun mode présélectionné ; bouton Enregistrer désactivé tant que montant positif admissible et mode choisi ne sont pas réunis. « Reste à payer après versement » est un aperçu, sans effet avant enregistrement. Annuler/× revient au détail sans enregistrer. L'action désigne un paiement déjà reçu, pas un débit de carte ni une intégration de TPE, ni un acompte à distance. Aucun motif obligatoire supplémentaire pour un encaissement normal.

- Exemple : 30 € reçus par carte ou espèces ; total 60 €, net encaissé 30 €, reste 30 €, état Partiel ; état de réservation Confirmée et créneau Réservé inchangés. Pour un versement de tout le solde, statut Réglé et reste 0 € ; l'action de nouveau versement n'a plus de pertinence. Le cas répété/solde intégral est à représenter après revue, pas une validation anticipée de son ergonomie.
- Proposition de garde-fous : vérifier montant strictement positif, précision de centimes, n'excédant pas le solde actualisé, mode et habilitation ; double clic/rejeu sans doublon. En cas de conflit concurrent ou d'échec, ne pas annoncer un succès ; distinguer un paiement physique reçu mais non enregistré d'un paiement non reçu et inviter à régularisation par personnel, sans recommencer un débit. Qualifier les variantes d'erreur lors de la suite. Chaque versement enregistré conserve référence réservation, montant, mode, auteur, date/heure, et reste traçable, sans réécriture du journal. Les deux rôles de gestion sont habilités ; pas de changement de tarifs, ni de remboursement, ni de traitement automatisé du statut de réservation.
- Succès : retour au **détail** (non au planning seul), nouveau solde et statut visibles ; bandeau vert temporaire « Encaissement enregistré — 30 € » sous l'action, sans croix, disparition après cinq secondes proposée, aucun déplacement des éléments. Le principe reprend le retour visuel UX-02 mais durée et position restent à arbitrer. Après disparition, le détail reste actualisé.

### Maquettes Figma et preuve

| État | Clair | Sombre |
|---|---|---|
| Détail initial, point d'entrée | [73:2292](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-2292) | [73:3835](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-3835) |
| Saisie initiale | [73:2454](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-2454) | [73:3997](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-3997) |
| Montant saisi, mode non sélectionné | [73:2616](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-2616) | [73:4159](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-4159) |
| 30 € · carte bancaire | [73:2778](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-2778) | [73:4321](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-4321) |
| 30 € · espèces | [73:2940](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-2940) | [73:4483](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-4483) |
| Retour détail, confirmation | [73:3102](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-3102) | [73:4645](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-4645) |
| Détail partiellement réglé | [73:3264](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-3264) | [73:4807](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-4807) |

Version Figma `2438464054160512083`, quatorze frames desktop 1440 × 900, Inter, variables de thème existantes, aucun écran aplati. Quatre captures contrôlées (saisie initiale claire, carte sélectionnée sombre, succès deux thèmes), 34 interactions relues. Prototype : depuis détails clonés, clic sur Enregistrer un encaissement, clic champ montant simule 30 €, sélection carte ou espèces/interversion, Annuler ou × retourne sans versement, Enregistrer (seulement état prêt) ouvre le détail actualisé puis transition 5 s vers le détail sans message. Mode avant montant, saisie libre, montant intégral, répétition après partiel, autres actions du détail, erreurs et données réelles non fonctionnels ; les frames sont des états de démonstration. La version UX-03 validée reste intacte ; aucun lecteur Figma/runtime testé, aucun paiement réel, notification, remboursement ni transaction. R2/R5 inchangées.

**Gate :** UX-04 V0.1 PROPOSÉ, première version, aucune validation ; UX-03 V1.0 et UX-01 V1.3 validées, UX-02 V1.1 dernière validée avec V1.2-b5 proposée. Revoir ergonomie et comportement du premier encaissement puis qualifier le règlement complet/erreurs avant autre action si nécessaire. Confirmation/conflit de création, harmonisation canal, R2/R5, paiement conditionnel et mobile restent ouverts. Aucun READY, aucun code. Périmètre Figma/projet dédié uniquement.


## UX-04 · Enregistrer un encaissement à l'accueil — V1.0 · VALIDÉ (versement partiel)

**Décision Aibō — 29 décembre 2026 :** après clarification du pied de panneau présent dans Figma mais omis dans l'aperçu du chat, le pilote reformule le parcours : reste à payer, Annuler et Enregistrer ; lorsqu'il enregistre, retour avec bandeau « Encaissement enregistré — 30 € » et solde diminué, puis conclut « Très bien. Ouais c'est bon ». Validation explicite de la conception du formulaire et du retour de succès du premier versement partiel. La réservation reste Confirmée ; statut de paiement Partiel, encaissé 30 €, reste 30 € pour le cas fictif AF-0007 à 60 €. Aucun nouveau clic de confirmation intermédiaire. Pas de modification des maquettes.

**Preuves :** jet [UX-04 V0.1](https://github.com/mcleland147/sfia-workspace/commit/056dbc682b3695fee66f47b400435dc00a0f6faa) conservé, snapshot Figma validé `2438472008447313458`, mêmes quatorze frames et interactions simulées que V0.1. Formulaire prêt [clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-2778) / [sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-4321) ; retour avec bandeau [clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-3102) / [sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=73-4645). Accord sur le principe du bandeau temporaire ; cinq secondes restent valeur proposée, sans décision explicite de durée. Le choix de mode, enregistrement et retour restent simulations, pas une preuve d'exécution ou de validation technique. Les limites V0.1 demeurent.

**Gate :** UX-04 V1.0 VALIDÉE limitée à ce parcours nominal partiel ; prochain jet pour règlement intégral/répété, erreurs et garde-fous (aucune validation anticipée de leur ergonomie). UX-03 V1.0, UX-01 V1.3 et UX-02 V1.1 validées ; UX-02 V1.2-b5 toujours proposée. Confirmation/conflit de création, harmonisation canal, R2/R5, paiement conditionnel et mobile restent ouverts. Aucun READY, aucun code, aucun changement de périmètre ni arbitrage Karim.


## UX-04 · Enregistrer un encaissement à l'accueil — V1.1-b1 · PROPOSÉ (règlement intégral)

**Question :** que devient le détail de la réservation lorsque le dernier encaissement ramène le solde à zéro ? GO Aibō pour poursuivre l'étude, pas validation préalable de cette proposition. Dernière version validée : V1.0 (versement partiel) [commit](https://github.com/mcleland147/sfia-workspace/commit/cec7836750fbeb45256a3bc53d5cbb7d8a08eaf8).

**Sources :** conception fonctionnelle §4 et CA-07 (versements fractionnés, solde à zéro), cartographie fonctionnelle, UX-03 V1.0 et UX-04 V1.0. Aucun nouveau tarif, moyen de paiement ni règle commerciale.

| Cas fictif AF-0007 · Terrain Pastore | Avant le versement | Après confirmation |
| --- | ---: | ---: |
| Montant total | 60 € | 60 € |
| Montant encaissé | 30 € | 60 € |
| Reste à payer | 30 € | 0 € |
| État du paiement | Partiel | Réglé |
| État de réservation | Confirmée | Confirmée |

- Même formulaire, mêmes interactions ; saisir le versement de 30 €, choisir carte bancaire ou espèces (paiement déjà reçu à l'accueil), visualiser le reste prévu à 0 €, puis Enregistrer. Annuler/× revient au détail partiel sans créer de paiement.
- Le retour après enregistrement réussi affiche Réglé dans un badge vert issu des variables existantes. Masquer l'action Enregistrer un encaissement lorsque le solde est nul plutôt que la laisser grisée : aucune action utile à ce stade. Le montant encaissé correspond aux paiements effectifs nets des remboursements ; ne pas créer un versement au-delà du solde, ni masquer une dette réelle. Les actions Annuler/Modifier la réservation sont conservées et ne sont pas câblées dans ce jet.
- Bandeau temporaire « Encaissement enregistré — 30 € » directement sous le récapitulatif financier, à l'emplacement libéré par l'action. Même style, aucune croix ni nouveau clic ; 5 secondes proposées, puis détail inchangé sans bandeau. Ne pas confondre l'état financier Réglé et l'état métier Confirmée : la réservation et le planning ne changent pas.
- La règle métier du règlement intégral est identique si le premier versement règle tout. Ce jet démontre spécifiquement le deuxième versement de 30 € après le partiel validé. Journaliser chaque encaissement distinct (auteur, date/heure, référence, montant et mode) selon la conception existante ; aucune transaction, notification ni remboursement réel.

### Maquettes

| État | Clair | Sombre |
| --- | --- | --- |
| Détail partiel — départ du second versement | [75:2824](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-2824) | [75:4203](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-4203) |
| Saisie initiale — solde 30 € | [75:2986](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-2986) | [75:4365](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-4365) |
| Montant 30 € saisi — solde prévu 0 € | [75:3142](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-3142) | [75:4521](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-4521) |
| Carte bancaire sélectionnée | [75:3298](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-3298) | [75:4677](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-4677) |
| Espèces sélectionnées | [75:3454](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-3454) | [75:4833](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-4833) |
| Retour — règlement intégral et bandeau | [75:3610](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-3610) | [75:4989](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-4989) |
| Détail réglé — sans bandeau | [75:3774](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-3774) | [75:5153](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=75-5153) |

Version Figma `2438469946834962770` : 14 frames desktop 1440 × 900, Inter, variables existantes ; quatre captures relues (formulaire carte prêt et succès dans chaque thème), 34 interactions relues. V1.0 préservée : entrée du second versement clonée, prototype dédié non relié aux anciennes frames validées ; fermeture du détail conserve la navigation historique vers le planning, dont les données ne sont pas dynamiques. Saisie simulée à 30 €, choix du mode après montant, retour sans versement, confirmation puis délai. Saisie libre, paiement intégral en un premier versement, enchaînement depuis le prototype historique, erreur de saisie/persistance, double soumission et concurrence restent à qualifier/recetter ; aucun lecteur interactif ni runtime testé. Aucun READY.

**Gate :** V1.1-b1 PROPOSÉE, V1.0 dernière version VALIDÉE limitée au versement partiel. Soumettre l'état réglé, la disparition du bouton et la confirmation à Aibō ; traiter ensuite les garde-fous du parcours d'encaissement avant de poursuivre les actions de réservation. R2/R5, UX-02 V1.2-b5, autres réserves et cycle 04 inchangés. Aucun arbitrage Karim ni modification technique.


## UX-04 · V1.1-b2 · PROPOSÉ — retour planning et réouverture après règlement

**Question Aibō :** comment s'articule la suite après le bandeau, lorsqu'on revient dans le planning puis sur le même créneau ? Le bouton d'encaissement doit rester absent à zéro. Validation finale non encore obtenue. Jet précédent [V1.1-b1](https://github.com/mcleland147/sfia-workspace/commit/f5adfc92253f714ec8240a7aa80a0e7e2602ec56) ; dernière validée V1.0 (partiel).

**Parcours proposé :**
1. Après confirmation effective du dernier paiement, actualiser la réservation AF-0007 : total 60 €, encaissé 60 €, reste 0 €, Réglé. Le bandeau confirme uniquement ce nouvel encaissement de 30 € ; il disparaît automatiquement (5 secondes proposées), sans modifier l'état durable.
2. Le collaborateur peut fermer le panneau (×) immédiatement, même avant disparition du bandeau, ou le consulter sans limite. Il revient au planning de la même journée, vendredi 8 janvier 2027 ; le créneau Pastore 15 h–16 h reste Réservé (bleu), puisque le paiement ne modifie pas l'occupation.
3. Un clic sur ce même créneau ouvre le détail actualisé de la même réservation, sans rejouer le bandeau ni ressusciter le bouton Enregistrer un encaissement. Le gérant et le collaborateur doivent retrouver les données persistées les plus récentes, y compris après changement de vue ou rechargement. Ce n'est pas le bandeau qui maintient l'état.
4. Si un événement métier ultérieur autorisé (ex. déplacement vers un tarif supérieur) crée de nouveau un reste dû, l'action d'encaissement redevient disponible pour une somme effectivement reçue. Le bouton dépend du solde courant et des droits/conditions métier, pas du fait d'avoir déjà encaissé. Les droits et règles existants restent inchangés.

**Maquettes du retour** (pas de changement visuel du planning, ni nouvelle couleur/statut dans la grille) :

| État | Clair | Sombre |
| --- | --- | --- |
| Confirmation temporaire — départ du prototype | [77:3356](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=77-3356) | [77:3908](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=77-3908) |
| Détail permanent — réglé | [77:3518](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=77-3518) | [77:4070](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=77-4070) |
| Planning — même date | [77:3678](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=77-3678) | [77:4230](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=77-4230) |

Version Figma `2438470367765547577`, six frames desktop 1440 × 900, Inter, variables existantes. Huit interactions relues : par thème, départ sur confirmation, délai vers détail permanent, × depuis confirmation ou détail permanent vers planning, clic sur la cellule Pastore 15–16 vers détail permanent ; boucle de consultation sans bandeau. Trois captures contrôlées (détail clair/sombre et planning clair). Les frames V1.1-b1 et V1.0 restent intactes. Le prototype V1.1-b2 commence après le paiement et ne recâble pas les formulaires historiques : simulation statique du cas fictif, pas de persistance réelle ni de test lecteur/runtime, ni autres clics du planning. La recette future doit vérifier données persistées, réouverture par un autre utilisateur habilité, changement de journée/rechargement, cohérence du solde et absence de doublon ; pas de décision technique.

**Gate :** V1.1-b2 PROPOSÉE, V1.0 dernière validée (partiel) ; V1.1-b1 jet antérieur préservé. Revue du parcours de retour et réouverture ; garde-fous d'encaissement puis modification de réservation. R2/R5, UX-02 V1.2-b5 et cycle 04 inchangés ; aucun READY ni arbitrage Karim.


## UX-04 · V1.1 · VALIDÉ — règlement intégral et réouverture

**Décision Aibō — 29 décembre 2026 :** « Ouais, voilà, là c'est très bien, c'est bon. Là je valide. » Validation explicite du parcours nominal présenté dans V1.1-b1 et précisé dans V1.1-b2 : règlement du solde, détail Réglé (60 € encaissés sur 60 €, reste 0 €), bandeau temporaire, fermeture immédiate possible, retour au planning du même jour sans changement d'occupation, réouverture sans bandeau ni bouton d'encaissement, maintien des actions de réservation. Si un événement métier autorisé produit un nouveau reste à payer, l'action d'encaissement réapparaît selon le solde et les droits. Le partiel V1.0 reste acquis ; l'évolution est mineure, sans changement de règle commerciale. La durée précise du bandeau (cinq secondes proposées) reste ouverte.

**Preuves :** [V1.1-b1](https://github.com/mcleland147/sfia-workspace/commit/f5adfc92253f714ec8240a7aa80a0e7e2602ec56), [V1.1-b2](https://github.com/mcleland147/sfia-workspace/commit/4c62f341407087fb415495819b024070414196c0) ; snapshot Figma validé `2438486081949163189`, sans modification de maquettes. Les huit liens du retour relus (mêmes six frames desktop 1440 × 900). [Retour/réouverture clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=77-3356) / [sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=77-3908). C'est une validation UX fonctionnelle nominale, pas une preuve de persistance ni de recette applicative. Les prototypes V1.1-b1 et V1.1-b2 demeurent des segments séparés, non recâblés ; aucune opération réelle.

**Gate :** UX-04 V1.1 dernière version VALIDÉE limitée aux cas nominaux ; V1.1-b1 et V1.1-b2 jets antérieurs préservés. Suite : qualifier les garde-fous (montant invalide, double enregistrement, conflit et persistance) avant la modification de réservation. UX-01 V1.3, UX-02 V1.1, UX-03 V1.0 restent validées ; UX-02 V1.2-b5 proposée ; R2/R5 et autres réserves inchangées. Cycle 04 ouvert, aucun READY ni arbitrage Karim.


## UX-04 · V1.2-b1 · PROPOSÉ — garde-fous d'encaissement

**Question :** comment empêcher les erreurs et doublons sans alourdir le formulaire validé ? GO Aibō pour engager cette revue, pas pour valider les choix. Sources : conception §4/CA-07, architecture Paiements, UX-04 V1.1 [validée](https://github.com/mcleland147/sfia-workspace/commit/eda1af061d4412bdc829bdd599ee56a4980525de). Réutiliser le panneau existant plutôt que multiplier les écrans. Cas fictif AF-0007 : total 60 €, initialement 30 € encaissés et 30 € dus.

| Situation | Comportement attendu | Critère de recette (à exécuter) |
| --- | --- | --- |
| Montant saisi invalide (0, négatif, vide, plus de 2 décimales, 40 € pour 30 € de solde) ; mode absent ou action non autorisée | Enregistrer indisponible. Contrôle et message contextuel près du champ, pas de solde prévisionnel trompeur. Vérifier également montant, mode, droits et état du dossier à l'enregistrement. Si le montant réellement reçu est excessif, ne pas le falsifier ; orienter vers vérification/régularisation. | 40 € refusés, aucun paiement/solde négatif, correction à un montant réellement reçu et valide possible. |
| Clic répété ou requête rejouée | Bouton Enregistrement… indisponible, champs et fermeture temporairement neutralisés pendant la réponse (attente bornée, pas de blocage permanent). Une même opération ne doit être comptée qu'une fois, même après rejeu ; deux versements distincts du même montant restent possibles. | Deux clics/rejeux d'une même opération de 30 € donnent un seul versement et un solde de 0 €. |
| Solde devenu inférieur au montant reçu lors d'un enregistrement concurrent | Contrôler le solde courant et les conditions au moment de l'enregistrement. Exemple : un collègue enregistre 20 €, solde 10 €, l'autre avait saisi 30 €. Ne pas créer un doublon ni modifier silencieusement le montant réel. Afficher 10 € et conserver les 30 € reçus dans la demande ; alerte persistante, bouton Vérifier les encaissements pour consulter les opérations existantes. Si les deux paiements ont réellement été reçus, rapprocher et régulariser selon les droits/règles applicables, sans remboursement automatique ni perte de trace. | Le second enregistrement standard n'aboutit pas lorsque le montant excède le solde actualisé ; les versements existants restent exacts. L'écart réel est identifiable et traité par le personnel. |
| Résultat inconnu ou échec d'enregistrement | Pas de bandeau de succès sans preuve. Si réponse inconnue (réseau, délai, fermeture), afficher Dernier solde connu, conserver montant/mode/référence et permettre Vérifier l'enregistrement (retrouver l'issue de cette opération, sans créer un autre versement). Si succès constaté : afficher le détail réel ; si définitivement absent : proposer Réessayer l'enregistrement du même paiement reçu, avec contrôles actualisés ; si non résolu : préserver une possibilité de reprise/rapprochement, pas de re-débit ni de remboursement automatique. | Perte de réponse après persistance : aucune double comptabilisation ; échec avéré avant persistance : tentative récupérable et une seule inscription ; réouverture après incident : état réel relu, opération identifiable pour régularisation. |

**Règle de lecture :** à l'accueil l'argent est déjà reçu (carte ou espèces), ces actions enregistrent le paiement, elles ne déclenchent pas un nouveau débit. Le solde visible est celui des enregistrements effectifs nets des remboursements. Aucune actualisation optimiste de ce solde ni changement d'occupation de terrain. En cas d'incertitude, conserver les éléments utiles (référence, montant, mode, auteur, moment de réception si disponible) et la possibilité de les retrouver même après fermeture/rechargement ; mécanisme technique et gestion de la régularisation à qualifier sans créer un nouveau périmètre commercial. Le bouton de vérification doit mener à un résultat exploitable ou à la rubrique existante Encaissements et remboursements ; il ne signifie pas réencaisser. Un échec avéré peut utiliser le même panneau et la même action Réessayer, sans écran supplémentaire.

### Maquettes d'états (clair/sombre)

| État | Clair | Sombre |
| --- | --- | --- |
| Montant supérieur au solde | [81:3584](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=81-3584) | [81:4365](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=81-4365) |
| Enregistrement en cours | [81:3740](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=81-3740) | [81:4521](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=81-4521) |
| Solde modifié par un collègue | [81:3896](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=81-3896) | [81:4677](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=81-4677) |
| Enregistrement non confirmé | [81:4052](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=81-4052) | [81:4833](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=81-4833) |

Version Figma `2438784806600108839`, huit frames desktop éditables 1440 × 900, Inter, variables existantes. Quatre captures représentatives contrôlées (montant et conflit en clair, attente et résultat incertain en sombre). Variantes de revue statiques, sans interactions ni connexion au parcours nominal ; interactions héritées retirées uniquement des clones pour éviter des transitions trompeuses. V1.1 et ses maquettes intactes. Les anciens critères métier restent inchangés ; critères de recette ci-dessus proposés, non exécutés. Aucun paiement, remboursement, notification, test de persistance ni choix technique réel. Les actions de vérification, reprise et régularisation auront besoin d'une preuve end-to-end en réalisation.

**Gate :** V1.2-b1 PROPOSÉE, V1.1 dernière validée (nominal). Revue Aibō des quatre protections et des libellés, puis UX-05 — Modifier une réservation. UX-02 V1.2-b5, R2/R5, autres réserves et cycle 04 inchangés. Aucun READY ni arbitrage Karim.


## UX-04 · V1.2 · VALIDÉ — garde-fous d'encaissement

**Décision Aibō — 30 décembre 2026 (Europe/Paris) :** « ok go » en réponse à la demande explicite de validation des quatre garde-fous avant UX-05. Portée : montant invalide, double soumission, conflit de solde et enregistrement non confirmé, contrôles et libellés proposés V1.2-b1. Le parcours nominal V1.1 reste acquis. Même formulaire, pas de nouveau débit ni de faux succès ; la vérification d'une opération reçue et la régularisation des écarts restent à éprouver. Aucun arbitrage commercial ni décision technique.

**Preuves :** [jet V1.2-b1](https://github.com/mcleland147/sfia-workspace/commit/158f7273ce547d13ae0d17937b335874ceafc4b0), snapshot Figma validé `2438814372083598284` (huit maquettes statiques inchangées). Critères proposés approuvés en conception uniquement ; aucune preuve d'exécution ou de persistance réelle, aucun lecteur/runtime testé. Durée de bandeau encore proposée ; mise en œuvre et preuve de reprise/régularisation à traiter en réalisation.

**Gate :** UX-04 V1.2 VALIDÉE en conception UX nominale et protections ciblées ; V1.2-b1 préservée. UX-05 — Modifier une réservation peut être engagé sur le socle commun conformément à AF-01/CA-37. UX-02 V1.2-b5, R2/R5 et autres réserves inchangées ; cycle 04 ouvert, aucun READY ni arbitrage Karim.


## UX-05 · V0.1 · PROPOSÉ — modifier une réservation (cas nominal)

**Question :** comment déplacer une réservation depuis son détail sans perdre son contexte ni créer une nouvelle réservation ? Sources : conception §4, CA-06/12/22/23/37 ; architecture AF-01 V1.0 ; UX-03 V1.0 et UX-04 V1.2 validées. Le GO du pilote porte sur les garde-fous UX-04 et la progression, pas sur la validation d'UX-05.

**Options :** A — même panneau latéral, prérempli, planning derrière ; B — page séparée. Recommandation A pour continuité, moindre navigation, réutilisation des composants et simplicité du centre. Pas de nouveau module.

**Scénario fictif choisi par ChatGPT pour la revue :** AF-0007, Yanis, Terrain Pastore, vendredi 8 janvier 2027, 15 h–16 h → 16 h–17 h disponible, même date et durée 1 h, total 60 €, déjà encaissé 60 €, reste 0 €. Aucun acompte ou paiement supplémentaire dans ce cas ; modification à plus de 24 h. Ces données illustrent l'ergonomie, sans décision commerciale nouvelle.

### Parcours proposé

1. Depuis Planning et réservations, ouvrir le détail du créneau réservé puis Modifier la réservation. Conserver référence, réservataire, canal d'origine ; présenter le créneau actuel distinct du nouveau.
2. Préremplir date, terrain, durée et heure. Ne proposer que les horaires compatibles avec le terrain et la durée, réservations/blocages exclus (l'occupation propre de la réservation ne crée pas de conflit avec elle-même si un décalage se chevauche). L'horaire initial reste affiché mais n'est pas proposé comme modification à l'identique. Enregistrer désactivé tant qu'aucun changement effectif valide. Le choix reste affiché à la réouverture du sélecteur.
3. Choisir 16 h–17 h. Réafficher le nouveau total, déjà encaissé et reste à payer (60/60/0 €). Le bouton Enregistrer la modification devient disponible. Annuler ou fermer avant enregistrement ramène au détail initial ; aucune modification d'occupation ni paiement.
4. À la confirmation effective (disponibilité et droits recontrôlés, aucun succès anticipé), déplacer la même réservation, libérer 15 h–16 h et réserver 16 h–17 h sans rupture ni double réservation. En cas d'échec ou d'incertitude, conserver/relire la réservation initiale selon l'état effectif ; pas de bandeau de succès sans preuve. Trace auteur/horodatage, ancienne et nouvelle plage et référence ; confirmation au client et rappels actualisés conformément aux règles existantes, après succès uniquement.
5. Fermer automatiquement le panneau ; le planning reste sur la même journée, seuls les créneaux concernés changent. Bandeau temporaire « Réservation modifiée — Terrain Pastore · 16 h – 17 h », cinq secondes proposées comme UX-02 V1.2-b5 (durée non encore validée globalement).
6. Réouvrir le nouveau créneau : même référence AF-0007, même client/canal, confirmé, nouveau créneau, 60 € réglés, reste à payer 0 €, sans action d'encaissement. Fermer revient au planning actualisé.

### Maquettes Figma (desktop 1440 × 900)

| État | Clair | Sombre |
| --- | --- | --- |
| Détail avant modification | [86:3888](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-3888) | [86:5329](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-5329) |
| Formulaire prérempli | [86:4048](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-4048) | [86:5489](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-5489) |
| Choix d'un horaire disponible | [86:4204](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-4204) | [86:5645](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-5645) |
| Nouveau créneau sélectionné | [86:4360](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-4360) | [86:5801](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-5801) |
| Réouverture du sélecteur (choix conservé) | [87:4420](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=87-4420) | [87:4645](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=87-4645) |
| Planning et bandeau de succès | [86:4516](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-4516) | [86:5957](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-5957) |
| Planning après bandeau | [86:4635](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-4635) | [86:6076](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-6076) |
| Détail après déplacement | [86:4751](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-4751) | [86:6192](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=86-6192) |

Version Figma `2438809042560646932` : 16 frames (8 par thème), Inter et composants/variables existants. Interactions nominales relues dans Figma : sélection, retour sans changement, confirmation, disparition du bandeau, réouverture du détail ; contrôle visuel des formulaires, liste, planning et détail, et vérification de conservation du choix au second affichage du sélecteur. Les frames antérieures sont préservées. Démonstrateur limité à 16 h–17 h ; autres horaires, date, terrain, durée et actions secondaires non interactifs dans ce segment. Pas de données ou de notifications réelles, pas de test runtime. Le segment commence au détail et n'est pas raccordé à l'ensemble des prototypes antérieurs.

**Critères à éprouver en réalisation :** aucun changement avant succès ; refus du créneau devenu indisponible ; une seule réservation déplacée ; ancien créneau libre, nouveau réservé, paiements et référence conservés ; client informé après succès, trace exacte, cohérence à la réouverture. Ce jet ne démontre pas ces propriétés techniques. Les transitions multi-date/terrain/durée, changement de tarif ou de solde (écart/avoir/remboursement à qualifier selon règles), acompte R2/R5 si applicable, délai et dérogations, conflit, double soumission et résultat incertain seront revus séparément. R2/R5 restent à présenter à Karim. Aucune nouvelle règle métier, décision technique ou extension de périmètre.

**Gate :** dernier jet UX-05 V0.1 PROPOSÉ, aucune version validée de ce parcours ; UX-04 V1.2 dernière brique précédente validée. Revue Aibō du déplacement nominal avant les autres cas. Cycle 04 ouvert, UX-02 V1.2-b5 et autres réserves inchangées. Aucun READY.


## UX-05 · V1.0 · VALIDÉ — modification nominale

**Décision Aibō — 30 décembre 2026 (Europe/Paris) :** « ok go » à la demande de challenger/valider le formulaire et le parcours de modification nominale. Portée : panneau prérempli, choix disponible, déplacement confirmé au même tarif, retour automatique au planning, bandeau temporaire, conservation du paiement et de la référence à la réouverture. Aucun autre cas ou règle commerciale validé ; durée exacte du bandeau reste proposée.

**Preuves :** [V0.1 publiée](https://github.com/mcleland147/sfia-workspace/commit/c6438e5ab615575c4ccf59c5f10ce22560f2ee31), snapshot Figma validé `2438817830618062000` (16 frames inchangées). Validation de conception et non de réalisation ; seuls les liens nominaux avec l'horaire 16–17 h sont démontrés.

**Gate :** UX-05 V1.0 VALIDÉE (nominal uniquement), V0.1 conservée. Suite : variation de tarif à la modification, en conservant les sommes encaissées et le nouveau solde ; cas d'acompte, dérogations, conflits et actualisation technique à qualifier. R2/R5 ouvertes, cycle 04 ouvert, aucun READY ni arbitrage Karim.


## UX-05 · V1.1-b1 · PROPOSÉ — prolongation et augmentation du prix

**Question :** comment modifier une réservation déjà réglée lorsque le nouveau total augmente ? Sources : conception §3 (vendredi avant 18 h : 60 €/h, addition des heures), §4 Modifier et Réserver et payer (recalcul, report des sommes versées), CA-07/37 ; architecture AF-01 V1.0 ; UX-05 V1.0 [validée](https://github.com/mcleland147/sfia-workspace/commit/72424d4b1707a3c3f95c8816395077e5d86653db), UX-04 V1.2. Aucun nouveau tarif, moyen de paiement ni règle de blocage. GO Aibō sur le nominal et la progression, pas sur cette variante.

**Cas fictif choisi pour illustrer le prix et le chevauchement avec soi-même :** AF-0007, Yanis, Terrain Pastore, vendredi 8 janvier 2027, 15–16 h → 15–17 h. À 60 €/h, total initial 60 €, nouveau total 120 €, 60 € déjà encaissés et conservés, solde 60 €. Aucune heure après 18 h, aucun acompte nouveau, délai normal respecté. L'heure 16–17 h doit être libre ; 15–16 h est déjà occupée par cette réservation. L'autre réservation 17–19 h n'est pas touchée.

**Option A (recommandée) :** recalculer dans le panneau existant et afficher Nouveau total / Déjà encaissé / Reste à payer, conserver le créneau tant que la modification n'est pas confirmée ; enregistrer la modification sans nouveau débit, puis permettre l'encaissement du nouveau solde selon le parcours UX-04. **Option B :** demander une étape de paiement avant toute prolongation. Cette dernière impose une contrainte métier non prévue pour le socle sans acompte et ajoute une friction ; non retenue comme recommandation dans ce cas. Aucun nouveau paiement automatique ni condition commerciale inventée.

### Parcours proposé

1. Ouvrir le détail réglé (60/60/0 €), Modifier la réservation ; même formulaire prérempli.
2. Sélectionner 2 h. Si l'heure de départ demeure compatible avec les disponibilités et la durée, la conserver ; sinon inviter à choisir un horaire disponible, sans valider le formulaire. Dans ce cas 15–17 h est disponible au sens métier. Afficher immédiatement 120 € / 60 € / 60 €. Revenir à 1 h avant confirmation rétablit le récapitulatif 60/60/0 et désactive Enregistrer si aucun changement. Annuler/fermer ne modifie rien.
3. Enregistrer la modification ; recontrôler l'ensemble des heures, les droits et le tarif, conserver les paiements effectifs. Un succès déplace/étend la même réservation et actualise l'occupation ; en cas de conflit, garder l'intégralité du créneau initial. Pas de nouveau débit ni de faux succès. Confirmation au client sur la modification réussie avec montants et nouveau créneau ; rappels et journal selon sources existantes.
4. Planning même date, bloc de deux heures 15–17 h qui représente une seule réservation, distinct de 17–19 h ; bandeau temporaire « Réservation modifiée — Terrain Pastore · 15 h – 17 h », durée de cinq secondes proposée.
5. Réouvrir le créneau. Réservation **Confirmée** ; paiement **Partiel** ; montant total 120 €, encaissé 60 €, reste à payer 60 €. L'action **Enregistrer un encaissement** réapparaît, en réutilisant UX-04, sans créer de versement fictif. Elle sera disponible selon droits et solde réel positif.

### Maquettes Figma (desktop 1440 × 900)

| État | Clair | Sombre |
| --- | --- | --- |
| Détail initial | [89:4496](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=89-4496) | [89:5629](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=89-5629) |
| Formulaire 1 h | [89:4694](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=89-4694) | [89:5827](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=89-5827) |
| Formulaire 2 h : nouveau solde | [89:4897](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=89-4897) | [89:6030](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=89-6030) |
| Bandeau et planning | [89:5100](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=89-5100) | [89:6233](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=89-6233) |
| Planning après bandeau | [89:5257](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=89-5257) | [89:6390](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=89-6390) |
| Détail partiellement réglé | [89:5411](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=89-5411) | [89:6544](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=89-6544) |

Snapshot Figma `2438807878638098406` : 12 frames éditables, 6 par thème, 24 liens contrôlés par relecture (dont retour 2 h → 1 h, annulation et fermeture, succès, disparition du bandeau et réouverture). Quatre captures représentatives contrôlées : formulaire, planning, détail dans les deux thèmes. Réutilisation des composants existants ; les maquettes V1.0 sont préservées. Démonstrateur limité à ce cas de prolongation ; date, terrain, sélecteur d'horaires et autres actions, dont Enregistrer un encaissement, non interactifs dans ce segment (bouton affiché au solde positif ; parcours UX-04 déjà validé séparément, non raccordé à cet exemple). Aucune preuve runtime, transaction ni notification réelle.

**Critères complémentaires à éprouver :** 15–17 h disponible avec sa propre réservation 15–16 h ; prix 120 €, net encaissé inchangé 60 €, solde 60 €, aucune écriture de paiement ; second créneau indisponible ou devenu indisponible : aucune prolongation, 60/60/0 inchangés ; retour 1 h avant confirmation sans effet ; statut Confirmée distinct de Partiel ; bouton d'encaissement réapparaît puis s'efface au solde nul selon UX-04. Baisse tarifaire avec somme nette supérieure au nouveau total : traitement non spécifié par décision métier, à qualifier séparément (remboursement/régularisation sans solde négatif trompeur). Modification avec acompte R2/R5, autres changements de date/terrain et garde-fous de concurrence ou d'issue incertaine réservés aux étapes suivantes. Aucune fixation de doctrine ni nouvelle règle commerciale.

**Gate :** dernier jet UX-05 V1.1-b1 PROPOSÉ ; V1.0 dernière version VALIDÉE limitée au nominal. Revue Aibō de la prolongation et de l'affichage du montant restant. Cycle 04 ouvert, UX-02 V1.2-b5 et R2/R5 inchangées, aucun READY.


## UX-05 · V1.1 · VALIDÉ — prolongation et augmentation du prix

**Décision Aibō — 30 décembre 2026 (Europe/Paris) :** « ok go » à la demande explicite de valider la prolongation avant d'aborder le trop-perçu. Portée : même panneau, ajout d'une heure compatible, recalcul de 60 à 120 €, maintien des 60 € encaissés, solde 60 €, confirmation de la même réservation et retour au planning ; état de règlement Partiel et action d'encaissement à nouveau visible. Réutilisation du parcours UX-04, aucun paiement automatique. La durée exacte du bandeau reste proposée. Le cas de baisse de prix n'est pas validé par cet accord.

**Preuves :** [jet V1.1-b1](https://github.com/mcleland147/sfia-workspace/commit/4274dc5a4c83d7f9d57c668a9e9c978c22d9c9f6), snapshot Figma `2438819221621580675` (12 frames inchangées). Validation UX, pas de recette runtime ; l'action d'encaissement reste non raccordée dans ce segment.

**Gate :** UX-05 V1.1 VALIDÉE pour le nominal et la hausse de prix, V1.0 et V1.1-b1 préservées. Suite : qualifier la baisse de prix et le traitement d'un éventuel trop-perçu avec arbitrage métier ; autres variantes et R2/R5 ouvertes, cycle 04 ouvert, aucun READY.


## UX-05 · V1.2-b1 · PROPOSÉ SOUS RÉSERVE — réduction et trop-perçu

**Question :** que montrer au personnel lorsqu'une modification autorisée conduit à un nouveau tarif inférieur au net encaissé ? Sources : [conception](../02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md) §3, §4 Modifier et Réserver et payer (report et recalcul), §5 droits et motif obligatoire pour remboursement ; [architecture](../03-architecture-fonctionnelle/README.md) AF-01 V1.0, domaine Gestion des paiements ; UX-04 V1.2, [UX-05 V1.1 validée](https://github.com/mcleland147/sfia-workspace/commit/6e042e71d0e03d471cd6326dd8e95cc0aea5c970). Les sources autorisent les remboursements par les deux membres du personnel et distinguent réussite/échec, mais **ne fixent pas la politique de régularisation en cas de réduction de prix d'une réservation active**. La politique de Karim est à clarifier, sans assimiler ce cas aux règles d'annulation d'acompte.

**Cas fictif indépendant :** AF-0007, Yanis, Pastore, vendredi 8 janvier 2027, 15–17 h initialement réglées 120 € (deux heures avant 18 h), réduction demandée à plus de 24 h vers 15–16 h au prix de 60 €. Sommes nettes réellement encaissées 120 €, excédent 60 €, rien à encaisser. Aucun acompte concerné. Dans l'autre cas où le net encaissé reste inférieur ou égal au nouveau total, recalcul du solde ordinaire, sans remboursement indu.

### Options et recommandation

| Option | Avantage | Limite |
| --- | --- | --- |
| A · Rembourser la différence, puis enregistrer le remboursement effectif par le personnel habilité | Simple, réutilise la rubrique Encaissements et remboursements et le journal ; pas de compte crédit client | Action humaine, destinataire/mode d'origine et traitement des paiements fractionnés à préciser ; contrôle de l'issue nécessaire |
| B · Rembourser automatiquement dès la modification | Moins d'intervention pour certains paiements en ligne | Inadapté aux espèces ou paiements enregistrés sur un terminal externe sans intégration ; gestion des erreurs, coûts et doublons ; politique et prestataire non décidés |
| C · Avoir réutilisable sur une autre réservation | Peut fidéliser un client si accepté | Nouvel objet, suivi de crédits, durée et conditions, risque de complexité ; hors périmètre actuel |

**Recommandation : A pour le socle commun**, sous réserve de confirmer avec Karim que la différence doit être remboursée pour une modification autorisée et selon quelles modalités. Pas de remboursement automatique ni d'avoir dans ce jet. Le libellé « À rembourser » dans les maquettes est une illustration de cette hypothèse, non une règle commerciale validée. Le trop-perçu est une situation financière indépendante du statut de la réservation ; ne pas présenter un solde à payer négatif, ni effacer les sommes reçues.

### Parcours proposé (si A retenue par Karim)

1. Ouvrir le détail réglé : 120/120/0 €, 2 h. Modifier la réservation ; même panneau prérempli.
2. Sélectionner 1 h, conserver le début à 15 h. Nouveau total 60 €, déjà encaissé 120 €, À rembourser 60 €. Aucun remboursement déclenché. Revenir à 2 h ou annuler/fermer : état initial inchangé, aucun remboursement.
3. Enregistrer la modification, revérifier conditions et droits, valeur du tarif et sommes nettes. À la confirmation effective, garder la réservation AF-0007 confirmée pour 15–16 h, libérer 16–17 h, garder 17–19 h intact. Retour au planning même date, bandeau temporaire « Réservation modifiée — Terrain Pastore · 15 h – 16 h ». Les 120 € encaissés sont conservés dans le journal financier ; aucune écriture de remboursement fictive. Prévenir le client de la modification avec ses nouveaux montants suivant §6. La régularisation reste une action distincte ; une erreur de remboursement ne doit pas annuler ou rétablir les heures libérées.
4. À la réouverture : statut réservation Confirmée, paiement Trop-perçu, total 60 €, encaissé 120 €, À rembourser 60 €. Pas de bouton d'encaissement. Bouton proposé « Enregistrer un remboursement » (enregistrement d'un remboursement réellement effectué, pas d'ordre de paiement). Personnel habilité seulement ; montant, destinataire/versements concernés, motif obligatoire, auteur, date/heure et issue tracés. L'action et le suivi doivent rester identifiables depuis Encaissements et remboursements, à qualifier lors de la conception de cette rubrique.
5. Après remboursement effectif de 60 € (non maquetté dans ce jet), conserver l'encaissement brut 120 € et l'opération de remboursement 60 € ; net 60 €, rien à payer/rembourser, paiement Réglé. Confirmation spécifique au client uniquement après succès constaté. Si non réalisé ou résultat incertain, conserver l'excédent à traiter, ne pas annoncer un remboursement accompli et éviter le doublon. Une neutralisation de l'excédent sans versement effectif est exclue de cette recommandation.

### Maquettes Figma (desktop 1440 × 900)

| État | Clair | Sombre |
| --- | --- | --- |
| Détail initial | [91:4946](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=91-4946) | [91:6158](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=91-6158) |
| Formulaire 2 h | [91:5144](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=91-5144) | [91:6356](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=91-6356) |
| Formulaire 1 h · excédent | [91:5347](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=91-5347) | [91:6559](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=91-6559) |
| Bandeau et planning | [91:5550](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=91-5550) | [91:6762](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=91-6762) |
| Planning après bandeau | [91:5705](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=91-5705) | [91:6917](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=91-6917) |
| Détail · trop-perçu | [91:5857](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=91-5857) | [91:7069](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV?node-id=91-7069) |

Snapshot Figma `2438812160192571401` : 12 frames éditables (6 par thème), 24 transitions relues ; quatre captures (formulaire, planning, détails clair et sombre) inspectées. V1.1 intacte. Cas limité à la sélection 2 h → 1 h et au retour au planning/détail ; autres commandes, notamment Enregistrer un remboursement, non interactives. Aucun remboursement, notification, donnée réelle ni test runtime. Le parcours de remboursement (saisie, preuve, confirmation, suivi si échec) reste à concevoir après qualification, en réutilisant les principes UX-04, sans présumer du prestataire.

**Question métier à regrouper pour la restitution à Karim :** « Lorsqu'un client réduit ou déplace sa réservation autorisée vers un tarif inférieur à ce qu'il a effectivement payé, souhaitez-vous lui rembourser la différence ? Si oui, comment restituez-vous le montant (mode et destinataire, notamment plusieurs joueurs ayant versé) ? » Pas d'arbitrage implicite au nom du commanditaire. Ce point conditionne uniquement les écrans et règles de réduction avec excédent ; les autres parcours continuent. Si la réponse ne confirme pas A, revoir cette variante et les règles financières concernées avant implémentation.

**Critères à éprouver, conditionnels à A :** à la modification effective, prix 60 €, net 120 €, excédent 60 €, solde à réclamer 0 ; aucune écriture de remboursement avant opération constatée ; libération seulement à la confirmation ; si conflit/échec, réservation initiale et montants inchangés ; après remboursement confirmé net 60 €, aucune nouvelle somme à réclamer ou rembourser ; motif et trace intègres, pas de double remboursement ni de faux succès. Décliner ensuite les remboursements partiels, les paiements fractionnés et le suivi d'issue, sans sur-architecture. R2/R5 restent ouvertes.

**Gate :** UX-05 V1.2-b1 PROPOSÉE SOUS RÉSERVE, V1.1 dernière validée (nominal et hausse). Revue Aibō de la présentation et recommandation, puis restitution de la question métier à Karim avant de figer le traitement du trop-perçu. Le GO de progression reçu pendant la production autorise la poursuite et publication, ne vaut pas validation d'un résultat pas encore présenté. Cycle 04 ouvert, aucun READY.


## UX-05 · V1.2 · VALIDÉ SOUS RÉSERVE — présentation du trop-perçu

**Décision Aibō — 30 décembre 2026 (Europe/Paris) :** « Là je valide la dernière. » Validation de la maquette de réduction du créneau, affichage distinct du trop-perçu, retour au planning et action de remboursement visible ; validation de l'orientation pour l'exercice sous réserve expresse de l'arbitrage de Karim sur le remboursement du différentiel, le mode et les destinataires. Aucune règle commerciale imposée, aucun traitement de remboursement maquetté ou exécuté. [V1.2-b1](https://github.com/mcleland147/sfia-workspace/commit/44f10f155e86e2e864df3498630b4cb7e7a0160f) préservée ; snapshot Figma `2438818662753835401` (12 frames inchangées). UX-05 V1.2 est la dernière version validée, conditionnelle pour la baisse avec excédent ; le nominal et la hausse de V1.1 demeurent validés sans cette réserve spécifique.

## DUX-01 · VALIDÉ — suspendre UX/UI et progresser par domaine

**Décision Aibō — 30 décembre 2026 :** interrompre la production exhaustive des maquettes, conserver les parcours déjà validés, engager l'architecture technique et découper la conception puis la réalisation par domaine fonctionnel avec une fiche par écran/parcours. Reprendre et ajuster l'UX au fil des incréments concernés pour éviter la reprise prématurée de maquettes. Ce passage est une autorisation de cadrage architectural, pas un GO code ou une validation de cycle.

**État du cycle 04 : SUSPENDU — NON CLÔTURÉ.** Aucun verdict DESIGN READY global ni preuve runtime. Les références validées restent applicables à leur portée.

| Brique | Couverture acquise | Réserve / condition de reprise |
| --- | --- | --- |
| UX-01 V1.3 | Planning desktop clair/sombre et navigation par date | Responsive/mobile et contrat visuel runtime avant mise en service ; maquette de référence disponible pour premier incrément |
| UX-02 V1.1 | Panneau de création et identification client | V1.2-b5 confirmation/conflit proposée ; harmoniser canal téléphone/accueil, exigences de droits et disponibilité avant création réelle |
| UX-03 V1.0 | Consultation et affichage du canal | Actions secondaires et autorisations à traiter par parcours ; pas de réalisation |
| UX-04 V1.2 | Encaissements et garde-fous | Contrôles de persistance et reprise à prouver ; parcours de remboursement non réalisé |
| UX-05 V1.2 | Déplacement nominal et hausse, réduction avec excédent conditionnelle | Politique de trop-perçu à arbitrer par Karim ; autres variantes, délais/dérogations, conflit et acompte à qualifier |
| Non couverts / transverses | — | Annulation, blocage/déblocage, fiches clients, historique, paramétrage, connexion et accès client autonome ; R2/R5, mobile, harmonisation, bandeau durée et notifications |

**Gate :** pas de blocage identifié pour **engager le cadrage d'architecture** du socle commun et du planning en lecture. Les réserves propres à un parcours bloquent sa réalisation si elles affectent le contrat, le design ou la règle métier ; ne pas prétendre qu'elles sont toutes levées. Le cycle 06 Architecture technique peut s'ouvrir avant une couverture UX exhaustive. Préparer le backlog cycle 05, les contrôles d'architecture/DevOps/sécurité pertinents et le contrat visuel avant chaque delivery ; les cycles d'exécution gardent leurs propres gates. Aucun nouveau choix de stack, persistance, hébergement, code, PR, merge ou modification de méthode autorisé.


## DUX-02 · INC-01 UX/UI V1.0 VALIDÉE AVEC RÉSERVES — couverture ciblée

30 décembre 2026 (Europe/Paris) : Aibō valide en bloc les deux EPICs du backlog INC-01 sur présentation des 68 frames et réserves (« ok go »). Voir [contrat de référence et inventaire par US/frame](INC-01.md). Les réserves de DUX-01 restent applicables aux autres lots ; pour INC-01, les maquettes connexion/récupération/déconnexion, mobile et états de lecture/navigation sont couvertes. Contrat visuel détaillé et comparaison runtime restent des gates avant code et validation ; aucune preuve de fonctionnalité ni DESIGN READY global. Prochain cycle : 07 local AP-01, qualification seule avant mandat distinct.


## DUX-03 · INC-02 UX/UI V1.0 VALIDÉE AVEC RÉSERVES — couverture ciblée

1er janvier 2027 (Europe/Paris) : GO Aibō de revue groupée, règles de remboursement hors acompte, corrections desktop et déclinaison mobile principale. [Contrat UX et inventaire INC-02](INC-02.md) : 5 EPICs, 10 US, 70 frames desktop et 28 mobiles (clair/sombre), version Figma `2439447836806909591`. Maquettes statiques ; mobile non exhaustif, parité visuelle/runtime à prouver. Cycle 04 ciblé clôturé avec réserves ; cycle 04 global suspendu hors lots qualifiés. [Backlog INC-02 V1.0](../06-backlog/INC-02.md), cycle 05 clôturé pour le périmètre. Qualification technique avant delivery ; aucun code.
