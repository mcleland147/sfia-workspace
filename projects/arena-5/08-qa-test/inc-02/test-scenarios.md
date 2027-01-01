# Arena Five — Recette manuelle INC-02 (cycle 09)

**V1.0 — CAMPAGNE CLÔTURÉE (validation fonctionnelle globale Aibō ; résultats individuels partiels)** · 1er janvier 2027, Europe/Paris · QA/Test · Standard / INC · AP-01 local fictif.  
[Projet](../../README.md) · [Backlog V1.0](../../06-backlog/INC-02.md) · [UX/UI V1.0](../../04-ux-ui/INC-02.md) · [Delivery V0.1](../../08-delivery/INC-02.md)

## 1. Objet et préconditions

Recette utilisateur groupée des dix US-06 à US-15, avec données concrètes, résultats attendus, cas négatifs/limites, rôles, mobile et non-régression INC-01. Les scénarios et oracles du jet V0.1 sont conservés sans changement. La campagne utilisateur est clôturée sur déclaration globale du pilote ; voir registre §5 et [verdict QA-G3](qa-readiness.md). Les résultats Cursor ne sont pas des résultats Aibō. Aucun QA-G4 à ce stade.

- Référentiel documentaire avant ce jet : `docs/arena-5` @ `264228c5efec0ba67adb5f7f17413ad702619e4c`; méthode `main` @ `c3f8895804ab0df784f16fe27775430e6e675355` en lecture seule.
- Dépôt technique privé : main `3e3669eae235b3ae6800fffccb6a86c289942546` vérifié. Dernier handoff distant `81bb336d6e1972e0b48a98f5b36b26e47c51474b`, daté du 01/01/2027 17:02 CET, plus récent que le journal ; Cursor rapporte branche locale `delivery/inc-02`, HEAD main inchangé, code non commité, aucun staged ni push projet. État local non observé directement par ChatGPT ; si divergence, faire confirmer par Cursor avant test.
- Cursor rapporte 46 Vitest réussis, 65 Playwright réussis / 15 ignorés / 0 échec, lint/typecheck/build OK, serveur relancé ; corrections de date invalide, preview de blocage périmée même ID et isolation des nettoyages. Pas de réexécution par ChatGPT ; les réserves sont conservées et la revue complète de sortie reste requise.
- Ouvrir http://localhost:3000/connexion (ou l'origine locale déjà utilisée systématiquement). Utiliser les comptes fictifs existants (Camille Martin, gérant actif ; Alex Bernard, collaborateur actif ; compte inactif pour refus). Ne jamais publier les identifiants/mots de passe ou des captures qui les montrent.
- Deux sessions simultanées : navigateur normal + navigation privée (ou deux profils). Vérifier que les slots de la campagne sont libres **avant** saisie, hormis les conflits créés volontairement. Si un créneau est déjà occupé par une autre campagne, ne pas supprimer l'existant : noter le cas BLOQUÉ, choisir un créneau équivalent (même jour de semaine/tranche tarifaire) et consigner le changement. Les dates fixes sont prévues pour une exécution au 1er janvier 2027 ; si elles sont passées, choisir d'autres dates homologues et recalculer les échéances.
- Aucun reset, reseed, modification de données historiques, script de nettoyage ou suppression par date. Repérer les références réelles AF/BL et les garder ; nouvelle campagne = nouvelles références et téléphones de test libres, sans réutiliser d'anciennes opérations. Pas de paiement, SMS ou mail réel ; moyens carte/espèces = constat simulé. Pas de saisie de données bancaires.
- Tarifs : lun–ven avant 18 h = 60 €/h, dès 18 h = 80 €/h ; samedi/dimanche = 80 €/h. Ouvertures lun–jeu 14–23, ven 14–24, sam 10–24, dim 10–22 ; réservations 1 h ou 2 h sur heures pleines. Pas d'acompte distant. Toutes dates/heures Europe/Paris.

## 2. Jeux de données

Identités et téléphones ci-dessous destinés exclusivement à ce bac à sable (aucun contact externe). E-mail laissé vide ; lors d'une seconde exécution, adapter le suffixe du téléphone en vérifiant son absence. Les alias R01… sont des identifiants de campagne, **pas** des références générées par l'application.

| Alias | Prénom | Téléphone | Canal | Terrain | Date | Horaire | Prix attendu |
|---|---|---|---|---|---|---|---:|
| R01 | Nino | 0699002201 | Téléphone | Pastore | ven. 15/01/2027 | 17–19 h | 140 € |
| R02 | Lina | 0699002202 | Accueil | Beckham | ven. 15/01/2027 | 17–18 h | 60 € |
| R03 | Adam | 0699002203 | Accueil | Bodmer | sam. 16/01/2027 | 18–20 h | 160 € |
| R04 | Inès | 0699002204 | Téléphone | Beckham | dim. 17/01/2027 | 17–18 h | 80 € |
| R05 | Sami | 0699002205 | Téléphone | Pastore | ven. 15/01/2027 | 23–24 h | 80 € |
| R06 | Jade | 0699002206 | Accueil | Bodmer | sam. 02/01/2027 | 14–15 h | 80 € |
| R07 | Hugo | 0699002207 | Téléphone | Beckham | sam. 16/01/2027 | 14–15 h | 80 € |
| R08 | Zoé | 0699002208 | Accueil | Beckham | sam. 16/01/2027 | 14–15 h (concurrent R07) | 80 € |
| R09 | Maël | 0699002209 | Accueil | Bodmer | dim. 17/01/2027 | 21–22 h | 80 € |

R06 : uniquement si le créneau est encore futur et à moins de 24 h au moment du test (sinon prendre un créneau libre futur dans la fenêtre et garder un tarif comparable). Les cas limites à exactement 24 h et moins de 12 h peuvent être préparés avec horloge contrôlée par Cursor ; ne pas changer l'horloge de la machine du pilote.

## 3. Protocole d'exécution par parcours

Les étapes d'une même ligne sont à faire dans cet ordre. Après chaque cas, consigner le résultat effectivement vu, et le verdict OK / KO / BLOQUÉ / NON EXÉCUTÉ. Les cas chaînés dépendent du succès des cas précédents ; en cas de KO, suspendre uniquement la chaîne concernée, relever la référence, capture et heure, puis passer aux cas indépendants. Ne pas corriger ou contourner une anomalie pour obtenir un OK. Un contrôle non accessible à l'UI est à éprouver par Cursor et non déclaré OK manuellement.

### P1 — Créer et consulter (US-06, US-07)

| ID / US | Précondition / actions exactes | Résultat attendu / oracle | Preuve |
|---|---|---|---|
| T01 · 07/06 | Camille connecté. Planning 15/01, Pastore 17 h libre. Nouvelle réservation R01 : durée 2 h, Téléphone, rechercher 0699002201 ; si absent, saisir Nino, email vide. Continuer, vérifier récapitulatif, confirmer une fois. | Avant confirmation total 140 € (60+80), encaissé 0 €, reste 140 €. Référence réelle unique. 17–19 h réservées sur Pastore, un seul dossier, pas deux. | Récapitulatif + planning, référence R01 |
| T02 · 06 | Ouvrir R01 depuis 17 h puis 18 h ; recharger et rouvrir ; ouvrir son URL directe si disponible. | Même référence, état confirmé, Nino et téléphone (masquage éventuel cohérent), Téléphone, Pastore, 15/01, 17–19, 2 h, 140/0/140 €. Actions compatibles avec état. | Détail et référence |
| T03 · 07 | R02, Beckham 15/01 17–18 h, Accueil, Lina / 0699002202. Confirmer. | 60/0/60 €, un dossier distinct R02 ; créneau réservé. | R02 + planning |
| T04 · 07 | Créer une nouvelle réservation de Nino sur Pastore le 16/01 à 12–13 h : rechercher 0699002201, sélectionner la fiche existante vérifiée, confirmer. | 80 €, même fiche client, nouvelle référence et aucun doublon de fiche. Conserver cette référence distincte. | Identité sélectionnée, référence |
| T05 · 07 | Avec un nouveau formulaire, vider le prénom puis le téléphone ; saisir 31/02/2027 puis 31/02 ; sortir du champ. | Champs obligatoires ; date invalide conservée avec message, bouton bloqué, pas de rétablissement silencieux ni d'écriture. | Capture erreur / absence d'enregistrement |
| T06 · 07 | Depuis nouvelle réservation choisir Pastore 15/01 17–18 h déjà pris par R01, tenter confirmation si UI le permet. | Refus ou impossibilité explicite, R01 intact ; conserver saisie si conflit serveur, pas de nouveau dossier/occupation/notification de succès. | Message et planning après actualisation |
| T07 · 07 | Dans deux sessions, Camille prépare R07 et Alex R08 pour le même Beckham 16/01 14 h ; deux écrans ouverts avant validation, confirmer quasi simultanément. | Exactement un dossier confirmé, l'autre refusé/rechargé, aucune double occupation ; saisie perdante préservée en cas de conflit. Si seul un formulaire est accessible, demander la preuve transactionnelle à Cursor. | Deux écrans, références gagnant/perdant |
| T08 · 07 | R05, ven. 15/01 Pastore 23–24 h ; R09, dim. 17/01 Bodmer 21–22 h. Essayer aussi 2 h aux mêmes bornes, un départ 17 h 30 et lun. ouverture avant 14 h (UI ou test serveur). | 1 h à 80 € autorisée dans les deux cas, 2 h au-delà de fermeture impossible, 17 h 30 et hors ouverture refusés, pas de réservation partielle. | R05/R09 + preuves limites |
| T09 · 07 | Dans recherche téléphone de création, entrer 0699002201. Si l'UI autorise une fiche distincte, utiliser prénom Test partagé et confirmer seulement explicitement, pour un autre slot libre (Pastore 16/01 13–14 h). Sinon demander fixture d'ambiguïté isolée à Cursor. | Pas de fusion implicite ; choix de fiche vérifiée ou création distincte justifiée ; pas de duplication involontaire. | Résultat de recherche, choix, référence éventuelle |

### P2 — Encaissements fractionnés et erreurs (US-12)

| ID / US | Précondition / actions exactes | Résultat attendu / oracle | Preuve |
|---|---|---|---|
| T10 · 12 | R01 total 140 €. Encaisser 60 € carte simulée, payeur Nino, réf. QA-R01-P01 ; confirmer après constat simulé. | 140/60/80 €. Un mouvement de 60 €, journal Camille, action encore disponible. | Détail R01 + historique |
| T11 · 12 | Sur R01, essayer 81 €, 0 €, -1 €, valeur non monétaire ; ne rien enregistrer. | Refus explicite >80 ou ≤0 ou format invalide, solde 80, aucun mouvement. | Erreurs et solde |
| T12 · 12 | Alex ouvre R01 dans seconde session au solde 80. Camille encaisse 80 € espèces, payeur joueur fictif Yacine, réf. QA-R01-P02. Depuis écran Alex obsolète, tenter 80 € (ou double-clic en validation normale). | 140/140/0 €, état réglé, action encaissement retirée ; second mouvement total unique de 80 €, double ou soumission obsolète refusée. | Deux sessions, mouvements et journal |
| T13 · 12 | Recharger R01 et examiner le détail. | Les deux paiements distincts 60 carte Nino et 80 espèces Yacine sont conservés, solde 0. Aucun transfert réel. | Détail / historique |

### P3 — Déplacement, modification et réduction (US-08, US-13)

| ID / US | Précondition / actions exactes | Résultat attendu / oracle | Preuve |
|---|---|---|---|
| T14 · 08 | R01 payé 140 €, ouvrir Modifier. Tenter Beckham 15/01 17–19 h chevauchant R02 ; puis date 31/02/2027. | Conflit et date invalide bloqués, R01 et R02 inchangés, paiements/rappels initiaux conservés, aucune écriture de succès. | R01 avant/après et erreur |
| T15 · 08 | Modifier R01 vers Pastore sam. 16/01 10–12 h, disponibilité vérifiée, sans dérogation si ≥24 h. | Même référence, nouveau total 160 €, net 140 €, solde 20 €, ancien 15/01 17–19 h libéré, nouvelle occupation 10–12 h, journal et rappels recalculés. | Avant/après, planning |
| T16 · 12 | R01, encaisser 20 € carte simulée, payeur Jade, référence QA-R01-P03. | 160/160/0 €, trois mouvements, aucun doublon. | Détail |
| T17 · 08/13 | Réduire R01 de 10–12 h à 10–11 h sur le même terrain/jour. | Même référence, 80 € total, net 160 €, solde 0, trop-perçu 80 € à régulariser en finance ; 11–12 h redevient libre, 10–11 reste réservé ; aucun remboursement automatique. | Finance + planning |
| T18 · 13 | R01, essayer de rembourser 81 € sur paiement source Yacine (80 €), puis sur source Nino (60 €) tenter 70 €. | Refus dans les deux cas ; dette 80 € inchangée, pas de mouvement. | Erreur + dette |
| T19 · 13 | R01, sélectionner paiement d'origine Yacine 80 € espèces, motif « Réduction durée QA », enregistrer 30 € puis 50 € en deux constats simulés distincts. | Après 30 € : dette 50 €, net 130. Après 50 € : dette 0, net 80 €, total 80, solde 0, dossier retiré des régularisations. Deux écritures distinctes rattachées à Yacine/espèces, aucune nouvelle restitution au réservataire par défaut. | Finance à chaque étape, journal |
| T20 · 08 | R06 : créer le 02/01 14–15 h (si futur <24h). Modifier vers 15–16 h, tenter sans dérogation/motif puis avec motif « Demande tardive QA ». Refaire aussi en rôle Alex sur un créneau futur <24h équivalent. | Sans motif : refus, aucun déplacement. Avec motif et confirmation : autorisé, même référence, horaire changé et motif tracé. À exactement 24 h : standard sans dérogation à éprouver par Cursor avec horloge maîtrisée. | Refus + nouvelle référence/heure + auteur |

### P4 — Annulation et remboursements séparés (US-09, US-13)

| ID / US | Précondition / actions exactes | Résultat attendu / oracle | Preuve |
|---|---|---|---|
| T21 · 09 | R02 60 € non payé. Annuler origine Client, tenter motif vide puis « Désistement QA ». Lire conséquences avant confirmation. | Motif obligatoire ; confirmation indique aucun remboursement. Après accord, Annulée, Beckham 17–18 h libre, pas de dette ni de paiement, historique et détail conservés. | Avant/après + détail depuis historique |
| T22 · 09 | R01 total 80 €, net 80 après T19. Annuler origine Client, motif « Désistement après réduction QA ». | Prévisualisation dette 80 € ; statut annulé, créneau libéré, aucune action d'encaissement, dette 80 € séparée ; aucun remboursement marqué effectué. | Annulation + finance |
| T23 · 13 | R01 rembourser 60 € à Nino carte (QA-R01-P01) puis 20 € à Jade carte (QA-R01-P03), motif « Annulation QA ». Tenter une nouvelle restitution après dette à zéro et un remboursement sur R02 sans paiement. | Dette R01 80→20→0, net 80→20→0 ; aucune action restante, nouveaux remboursements refusés. Paiement Yacine déjà remboursé intégralement exclu. R02 sans dette. | Deux écritures + refus |
| T24 · 09/13 | Sur R06 (proche du début, non annulée après T20), encaisser 20 € simulés si possible, puis annuler origine Client avec motif « Empêchement tardif QA ». | Malgré <24 h, hors acompte, dette de remboursement égale à 20 € ; pas de pénalité ni de remboursement automatique. Si non payable/inéligible, noter BLOQUÉ et utiliser un dossier équivalent. | Détail, finance, journal |

### P5 — Blocages, concurrence et déblocages (US-10/11, US-09/13)

| ID / US | Précondition / actions exactes | Résultat attendu / oracle | Preuve |
|---|---|---|---|
| T25 · 10 | Camille, Bodmer 16/01 15–17 h libre : bloquer motif « Entretien QA B01 » ; tenter motif vide/date 31/02/2027 avant de confirmer validement. | Invalides refusés, puis deux heures bloquées, une référence BL créée, aucune annulation ni dette. | B01, planning, historique |
| T26 · 10/11 | Essayer réservation sur B01 et blocage chevauchant 16–18 h ; puis ouvrir B01, saisir motif « Entretien terminé QA », confirmer déblocage. | Réservation/blocage concurrent refusés sans effet partiel ; B01 levé, les heures redeviennent libres si aucune autre occupation, entrée de journal conservée. | Messages + B01 après |
| T27 · 07/12 | Créer R03 160 € Bodmer 16/01 18–20 h ; Camille encaisse 60 € carte, payeur Adam, réf QA-R03-P01. | Dossier confirmé, 160/60/100 €. | R03 |
| T28 · 10 | Camille prévisualise blocage Bodmer 16/01 19–21 h motif « Maintenance QA B02 » ; voir R03 impacté, dette 60 €. Sans confirmer, Alex encaisse 20 € espèces, payeur Eli fictif, réf QA-R03-P02 sur le même R03. Camille confirme l'ancienne preview. | Refus explicite prévisualisation obsolète ; aucun blocage, R03 toujours confirmé, 160/80/80 €, 18–20 réservé. Pas d'annulation ni dette. | Prévisualisation des deux sessions puis refus |
| T29 · 10 | Recharger preview B02. Vérifier R03, impact 18–20 h et 80 € à rembourser ; annulations centre explicites, motif « Maintenance QA B02 », confirmer. | B02 19–21 bloqué, R03 annulée origine centre, 18–19 libérée, dette 80 € indépendante. Pas de remboursement automatique ni replanification. | B02 + journal + finance |
| T30 · 11/13 | Débloquer B02 motif « Maintenance terminée QA ». Ouvrir R03 depuis historique/finance. | 19–21 libre si aucune autre occupation ; R03 reste annulée (pas de résurrection), dette 80 € conservée, historique des deux opérations accessible, remboursement possible sur mouvements d'origine. | Planning, R03, historique |
| T31 · 10 | Variante indépendante : créer un dossier fictif sur créneau libre 16–18 h (Bodmer 17/01 par exemple), prévisualiser blocage 17–19 h. Alex réduit le même dossier à 17–18 h avant confirmation de Camille. | Refus à ID inchangé ; dossier modifié conservé, pas de blocage ni annulation. Rejouer avec preview actualisée uniquement si souhaité. | Deux sessions. Si UI impossible, preuve transactionnelle Cursor obligatoire. |

### P6 — Historique et notifications (US-14, US-15)

| ID / US | Précondition / actions exactes | Résultat attendu / oracle | Preuve |
|---|---|---|---|
| T32 · 14 | Historique : filtrer référence R01, opération encaissement, auteur Camille puis Alex (selon actions effectivement faites), 7/30/90 jours et année. Ouvrir une entrée ; chercher référence inexistante QA-INCONNUE. | Dates/heures locales, auteurs individuels, référence, opération, motif et avant/après pertinents, événements système identifiés ; aucun résultat clair ; lecture seule sans action d'édition/suppression. Les opérations du jour apparaissent dans chaque période qui les inclut ; limites temporelles exactes à contrôler avec fixtures datées Cursor. | Filtres + détail |
| T33 · 15 | R04 : créer Beckham dim. 17/01 17–18 h après vérification de disponibilité. | Confirmation SMS **simulée**, 80/0/80 €, terrain/date/heure ; rappel 48 h 15/01 17 h et 12 h avancé au 16/01 21 h (plage 8–21), aucun envoi réel. | Détail communications |
| T34 · 15/08 | Déplacer R04 au lun. 18/01 17–18 h, même terrain ; ouvrir communications puis recharger. | Total 60 €, net 0, solde 60 ; anciens rappels révoqués, nouveaux 16/01 17 h et 17/01 21 h ; confirmation/modification séparées, aucune duplication après refresh. | Communications avant/après |
| T35 · 15/09 | Annuler R04 origine Client, motif « Notification annulation QA ». Vérifier aussi R01 dans historique après ses remboursements. | R04 annulée, rappels révoqués, annulation simulée distincte d'un remboursement effectif ; sur R01 remboursement séparé de l'annulation, aucun envoi externe. | Communications + historique |
| T36 · 15 | Si testable, créer un dossier futur à <12 h (hors réservation existante). Vérifier état d'échec simulé via mécanisme prévu seulement si disponible. | Confirmation seule, aucun rappel passé ; en cas d'échec de notification la réservation réussie reste valide et l'échec est visible. Sinon BLOQUÉ pour complément technique ciblé ; pas de coupure/mutation improvisée. | Capture ou rapport technique |

### P7 — Droits, mobile et régression INC-01

| ID / US | Précondition / actions exactes | Résultat attendu / oracle | Preuve |
|---|---|---|---|
| T37 · 01/03/06/07/14 | Alex se connecte et retrouve R01/R03, finance et historique. Vérifier une mutation métier prévue dans P1–P5. Déconnecter et essayer directement l'URL de détail enregistrée, planning, finance, historique. Se connecter au profil inactif (fixture). | Collaborateur actif mêmes droits opérationnels, auteur nominatif ; déconnexion/accès inactif ou anonyme refusés sans donnée. La protection serveur et accès API direct relèvent du complément technique. | Deux rôles + refus |
| T38 · 04/05 | Planning : jour courant, précédent/suivant, sélectionner 15/01 puis 16/01 puis retour aujourd'hui. Vérifier Pastore/Beckham/Bodmer, états Libre/Réservé/Bloqué sur dossiers de campagne et seeds ; deux heures en un bloc ; deux sessions relecture avec focus/actualisation après mutation. | Date sélectionnée et heures/occupations cohérentes, aucun état obsolète présenté en tant que courant, refresh périodique cible 30 s. Erreur de lecture ≠ Libre (preuve technique si nécessaire). | Planning avant/après |
| T39 · 01–03 | Mode clair puis sombre, préférence persistante après déconnexion/reconnexion. Tester première visite dans profil neuf selon préférence système. Sur compte fictif autorisé, mot de passe oublié avec Mailpit local, lien de récupération et connexion réussie ; cas invalide seulement via fixture/contrôle prévu. | Session et thèmes INC-01 inchangés, récupération locale, aucun mail externe, accès protégé. Ne pas réinitialiser un compte sans accord du pilote ; si non exécuté, reprendre preuve technique. | Capture sans identifiants/mots de passe |
| T40 · 06–15 | Avec fenêtre 390 × 844 (ou appareil compatible), parcourir depuis planning les détails, formulaire de création valide sans confirmer, modification avec dérogation, confirmation d'annulation/blocage, encaissement, remboursement, finance, historique et notifications. Tester thème clair/sombre et navigation/retour. | Parcours principal utilisable, actions et motifs visibles, pas de chevauchement ni action masquée par clavier ; annuler un formulaire ne change rien. Vérifier particulièrement Auteur et Détail dans historique ; les colonnes tronquées sont une réserve observée par Cursor, à qualifier selon possibilité de consulter l'information. | Captures états critiques dans les deux thèmes, préciser viewport |

## 4. Couverture et réserves

- US-06 : T01/02/21/37/40 · US-07 : T01/03–09/27/37/40 · US-08 : T14–17/20/31/34/40 · US-09 : T21–24/29/30/35 · US-10 : T25–29/31 · US-11 : T26/30 · US-12 : T10–13/16/27–28 · US-13 : T17–19/22–24/29–30 · US-14 : T32/37/40 et journaux des mutations · US-15 : T33–36, T14/15/21/29.
- Points exigeant preuve technique indépendante : refus serveur hors ouverture/depart demi-heure et actes non autorisés, concurrence atomique et rollback complet, granularité centime, absence d'orphelins, idempotence, heure exactement 24 h / <12 h et erreur de communication via mécanismes contrôlés, filtres temporels aux bords, freeze/relecture, fixtures INC-01 préservées. Ne pas confondre possibilité limitée par interface et validation du serveur.
- Selon le handoff QA : 15 Playwright ignorés (mobile : cas desktop déjà éprouvés et autres contrôles), détail mobile plein écran au lieu d'une page, tiroirs simplifiés, historique mobile tronqué, Vitest séquentiel ; à classer après contrôle et acceptation réelles. Production, R2/R5, paiement et SMS réels, acompte distant et client autonome hors périmètre. Aucun claim de sécurité production, fidélité exhaustive Figma ou délivrabilité.
- Données fictives choisies pour reproduire des variantes tarifaires/transactions (pas règles nouvelles) ; horaires fixes et état libre à vérifier au démarrage. Aucun accès local prétendu.

## 5. Registre des résultats — clôture sur validation globale

Pour chaque cas : ID, date/heure, environnement/viewport/acteur, référence réelle, donnée réellement utilisée, résultat constaté, verdict, preuve (capture/rapport), anomalie et retest. Format de retour Aibō : `T01 OK — référence AF-… — 140/0/140 €, planning 17–19 ; capture si anomalie` ou `T01 KO — attendu … ; obtenu … ; référence … ; capture`. En cas de retour groupé, indiquer explicitement les cas testés. Ne pas marquer OK les cas non renseignés.

Bilan : **40 cas préparés**, T01 : OK déclaré par Aibō (référence/capture non communiquées) ; T02–T40 : résultats individuels non communiqués. Aucun KO ou blocage individuel signalé. Aibō a déclaré : « J'ai globalement testé l'ensemble de l'appli, donc on considère que la recette est terminée et validée. » Validation fonctionnelle globale enregistrée ; pas de claim 40/40 ni de taux de réussite manuel calculable. Les preuves techniques de Cursor sont distinctes. Une anomalie double réservation, montant faux, rollback incomplet, accès non autorisé, mutation sans confirmation = bloquante jusqu'à correction/retest. Réserves visuelles mineures à arbitrer selon impact utilisateur. Gate QA-G3 réservée à Aibō : critères et recueil de preuves achevés, réserves classées et arbitrées ; PR readiness et actions Git technique sur GO distinct.

## Sources et limites

- Backlog INC-02 V1.0, UX/UI INC-02 V1.0, rapport Delivery V0.1, journal projet et backlog INC-01 V1.0 ; handoff privé `81bb336d6e1972e0b48a98f5b36b26e47c51474b` (rapport Cursor, contenu de la passe annoncé présent, aucune validation QA déduite).
- SFIA v2.6 : template et routage cycle 09, QA/Test Standard et validation checklist en lecture seule ; CKC QA/validation pilote, statut candidate, guidance cognitive uniquement, aucune autorité d'exécution. Studio N/A.
- Périmètre écriture : ce document, index et journal Arena Five (branche docs/arena-5). Aucun code, données runtime, méthode, main, autre projet, PR ou merge. Pas de prompt Cursor généré. Jet initial V0.1 historique conservé au commit `f6ddd56d29fe752717411177bb33a709c56c2fb4` ; V1.0 consolide la décision de clôture de la recette globale sans prétendre avoir obtenu 40 résultats individuels. [Revue QA-G3 V1.0](qa-readiness.md) : GO QA avec réserves, candidat local. Prochaine étape : figer et qualifier le candidat technique sous mandat distinct avant PR readiness.