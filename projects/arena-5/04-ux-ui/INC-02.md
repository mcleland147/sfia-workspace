# Arena Five · INC-02 — UX/UI

**V1.0 VALIDÉE AVEC RÉSERVES — Cycle 04 ciblé** · 1er janvier 2027 (Europe/Paris) · Exercice AP-01 · Profil Standard.
[Projet](../README.md) · [Backlog INC-02](../06-backlog/INC-02.md) · [Index UX](README.md)

## Décision de sortie

Aibō a demandé un lot complet de maquettes, plutôt qu'une révision écran par écran. Après revue groupée des cinq EPICs, GO pour les corrections fonctionnelles et la déclinaison mobile des parcours principaux (automatisation de la réalisation des maquettes, pas validation pixel par pixel par le pilote). Le lot de référence est enregistré dans Figma : [fichier Arena Five](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five), version `2439447836806909591` (« INC-02 · V1.0 — Gestion interne, desktop et mobile »). Version antérieure `2439426594988037461` conservée ; le lot INC-01 et les écrans historiques ne sont pas remplacés.

**Couverture : 35 états desktop 1440 × 900 en deux thèmes (70 frames), 14 états mobiles 390 × 844 en deux thèmes (28 frames) = 98 frames ciblées, toutes les 10 US représentées.** Les groupes initiaux V0.1 restent identifiables ; corrections et mobile constituent la revue V1.0 enregistrée. Les maquettes sont éditables et statiques, pas un prototype cliquable, pas une application. Les écrans historiques d'identification client et d'encaissement complètent ce contrat lorsque nécessaires ; notamment [identification client clair](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=38-1126) / [sombre](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=38-2150).

## Contrat visuel et fonctionnel

- Réutiliser structure, navigation de gestion, thèmes, composants et langage du lot INC-01 ; ne pas réinventer un shell. Planning demeure point d'entrée ; détail, blocages, finance et historique l'articulent. Conserver préférence système initiale et choix manuel persistant tels que validés INC-01.
- État et action clairement distincts ; bouton principal contextualisé, retour/annulation sans mutation, feedback d'échec explicite, confirmation avant action destructrice ; conserver saisies sur conflit. Pas de statut fictif de succès/« Libre » si une lecture ou une mutation échoue.
- Dérogation de modification tardive (<24 h) explicite et motivée ; annulation hors acompte remboursable à hauteur du net réellement versé, même tardive. Aucun remboursement automatique d'un flux local, payeur d'origine et moyen d'origine comme référence ; confirmation de remboursement séparée de l'annulation.
- Exemple blocage sans conflit : 19–21 h. Blocage avec réservation : conséquences explicites et annulation imputable au centre, remboursement à suivre indépendamment.
- Notifications locales exclusivement simulées : 60/0/60 € puis 80/60/20 € (total/versé/solde), rappel 48 h et 12 h, dernier 21 h précédent si hors plage. Exemple match 10 janvier 17 h : 8 janvier 17 h, 9 janvier 21 h.
- Acteur historique identifiable (noms fictifs Alex et Sam dans les exemples), jamais le seul rôle ; consultation lecture seule. Pas de données réelles.
- Mobile : mêmes règles et actions, cartes adaptées à la largeur, contenu vertical et action principale accessible. Maquettes des parcours nominaux et états critiques, pas duplication exhaustive de chaque variante desktop. Toute variante complémentaire dérive du contrat commun, avec contrôle du clavier, défilement, états vides/erreur, focus et lisibilité réelle lors de la recette.

## Inventaire desktop

### EPIC-03 · Gestion des réservations — [groupe](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-6578)

| État | Clair | Sombre |
|---|---|---|
| US06 · Détail réservation — référence existante | [107:6581](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-6581) | [107:6743](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-6743) |
| US07 · Création — origine et confirmation | [107:6905](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-6905) | [107:7097](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-7097) |
| US07 · Création — conflit | [107:7289](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-7289) | [107:7477](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-7477) |
| US07 · Création — confirmation existante | [107:7665](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-7665) | [107:7784](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-7784) |
| US08 · Modification — déplacement nominal existant | [107:7903](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-7903) | [107:8068](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-8068) |
| US08 · Modification — réduction et trop-perçu existants | [107:8233](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-8233) | [107:8397](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-8397) |
| US08 · Modification — conflit | [107:8561](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-8561) | [107:8743](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-8743) |
| US09 · Annulation — client, sans paiement | [107:8925](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-8925) | [107:9116](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-9116) |
| US09 · Annulation tardive — dérogation | [107:9307](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-9307) | [107:9498](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=107-9498) |
| US08 · Modification — dérogation tardive | [115:8346](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=115-8346) | [115:8552](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=115-8552) |

### EPIC-04 · Blocage et déblocage — [groupe](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-13344)

| État | Clair | Sombre |
|---|---|---|
| US10 · Nouveau blocage | [108:13347](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-13347) | [108:13539](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-13539) |
| US10 · Blocage — réservations impactées | [108:13731](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-13731) | [108:13916](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-13916) |
| US10 · Blocage — conflit de mise à jour | [108:14101](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-14101) | [108:14279](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-14279) |
| US10 · Blocage enregistré — confirmation | [108:14457](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-14457) | [108:14638](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-14638) |
| US11 · Consultation d’un blocage | [108:14819](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-14819) | [108:15001](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-15001) |
| US11 · Déblocage — confirmation | [108:15183](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-15183) | [108:15361](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-15361) |
| US11 · Déblocage — succès | [108:15539](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-15539) | [108:15715](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-15715) |

### EPIC-05 · Encaissements et remboursements — [groupe](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-16423)

| État | Clair | Sombre |
|---|---|---|
| US12 · Encaissement — saisie carte existante | [108:16426](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-16426) | [108:16582](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-16582) |
| US12 · Encaissement — paiement intégral existant | [108:16738](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-16738) | [108:16900](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-16900) |
| US12 · Encaissement — solde concurrent existant | [108:17062](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-17062) | [108:17219](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-17219) |
| US13 · Enregistrer un remboursement | [108:17376](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-17376) | [108:17576](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-17576) |
| US13 · Remboursement — non effectué | [108:17776](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-17776) | [108:17957](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-17957) |
| US13 · Remboursement — enregistré | [108:18138](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-18138) | [108:18326](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-18326) |
| US09/13 · Annulation centre — totalité à rembourser | [108:18514](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-18514) | [108:18705](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=108-18705) |

### EPIC-06 · Historique et suivi financier — [groupe](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-8324)

| État | Clair | Sombre |
|---|---|---|
| US13 · Dossiers financiers à régulariser | [109:8327](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-8327) | [109:8505](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-8505) |
| US14 · Historique — liste filtrable | [109:8683](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-8683) | [109:8933](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-8933) |
| US14 · Historique — aucun résultat | [109:9183](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-9183) | [109:9326](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-9326) |
| US14 · Historique — détail lecture seule | [109:9469](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-9469) | [109:9662](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-9662) |
| US09 · Annulation — confirmation persistante | [109:10123](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-10123) | [109:10310](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-10310) |

### EPIC-07 · Notifications locales simulées — [groupe](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-10631)

| État | Clair | Sombre |
|---|---|---|
| US15 · Confirmation de réservation — simulation | [109:10634](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-10634) | [109:10824](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-10824) |
| US15 · Modification — rappels recalculés | [109:11014](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-11014) | [109:11197](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-11197) |
| US15 · Annulation — rappels révoqués | [109:11380](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-11380) | [109:11560](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-11560) |
| US15 · Remboursement — notification en échec | [109:11740](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-11740) | [109:11923](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=109-11923) |
| US15 · Remboursement — notification simulée | [111:8362](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=111-8362) | [111:8541](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=111-8541) |
| US15 · Rappel à venir — planification locale | [111:8720](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=111-8720) | [111:8905](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=111-8905) |

## Inventaire mobile — [groupe](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8422)

| État | Clair | Sombre |
|---|---|---|
| US06 · Détail réservation | [116:8425](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8425) | [116:8457](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8457) |
| US07 · Création | [116:8489](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8489) | [116:8524](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8524) |
| US07 · Conflit de création | [116:8559](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8559) | [116:8581](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8581) |
| US08 · Modification | [116:8603](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8603) | [116:8646](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8646) |
| US08 · Dérogation tardive | [116:8689](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8689) | [116:8721](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8721) |
| US09 · Annulation payée | [116:8753](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8753) | [116:8787](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8787) |
| US10 · Nouveau blocage | [116:8821](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8821) | [116:8856](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8856) |
| US10 · Blocage avec réservations | [116:8891](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8891) | [116:8919](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8919) |
| US11 · Déblocage | [116:8947](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8947) | [116:8968](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8968) |
| US12 · Encaissement | [116:8989](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-8989) | [116:9018](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-9018) |
| US13 · Remboursement | [116:9047](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-9047) | [116:9090](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-9090) |
| US13 · Suivi financier | [116:9133](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-9133) | [116:9165](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-9165) |
| US14 · Historique | [116:9197](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-9197) | [116:9236](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-9236) |
| US15 · Notification simulée | [116:9275](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-9275) | [116:9300](https://www.figma.com/design/fFLvo7qwCmagHQDD0EHojV/Arena-Five?node-id=116-9300) |

## Revue et réserves

- Vérifications de construction : paires clair/sombre et dimensions relevées ; 28 frames mobiles, aucune fin de contenu au-delà de la zone prévue dans le contrôle de géométrie. Corrections ciblées sur réservation, finance, blocage et notification ; conservation du design INC-01. Vérifications visuelles par échantillons, pas de revue exhaustive pixel par pixel.
- La validation groupée porte sur les règles et le périmètre, pas sur un résultat runtime. Le contrat de réalisation doit relier précisément les frames et composants existants au code, puis comparer le rendu réel (desktop/mobile, deux thèmes, états critiques, captures obligatoires pour une assertion visuelle forte).
- Cycle 04 **clôturé avec réserves pour INC-02 seulement**, cycle 04 global suspendu hors lots qualifiés. Aucun DESIGN READY global, aucun code modifié, aucun test fonctionnel de l'INC-02 exécuté.
- Hors lot : compte et espace client, acompte à distance, paiement réel, SMS/e-mail réels, tarification administrable, reporting commercial, production. Les réserves commerciales R2/R5 sont inchangées.

## Sources pinées

- [Conception fonctionnelle](../02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md) (voir arborescence et règles actuelles dans le [projet](../README.md)), architecture technique V1.0 et DUX-01/DUX-02.
- Base documentaire `6ca553fa59179f8664f66c1c2b33753dc7b96b9b`, [clôture INC-01](../08-delivery/INC-01-closure-report.md), [backlog INC-02](../06-backlog/INC-02.md). Méthode officielle en lecture seule `c3f8895804ab0df784f16fe27775430e6e675355`.
