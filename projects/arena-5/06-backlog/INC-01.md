# Arena Five — Backlog INC-01

[Projet](../README.md) · **V1.0 VALIDÉE — cycle 05 clôturé avec réserves (INC-01 uniquement)** · 30 décembre 2026 (Europe/Paris) · Profil Standard · Aibō pilote, ChatGPT mentor.

## 1. Objectif et limites

INC-01 est le premier parcours vertical observable : un gérant ou collaborateur fictif se connecte, consulte le planning journalier partagé des terrains Pastore, Beckham et Bodmer en lecture seule, change de date, utilise les modes clair/sombre et se déconnecte. La récupération du mot de passe est testable localement. AP-01 : développement et recette locaux, données fictives uniquement, aucune production, cloud, compte réel, notification externe, paiement réel ni coût engagé.

Sont exclus : création, consultation détaillée, déplacement/annulation de réservation, blocage/déblocage, encaissement, historique et paramétrage opérants, espace client autonome. Les points d'entrée hors lot ne déclenchent aucune action fictive ou réelle. Ce lot n'est pas un MVP exploitable commercialement. Aucune écriture métier autorisée ; les opérations techniques Auth et seed isolé sont distinctes.

## 2. Backlog priorisé

P1 = parcours principal et protections nécessaires ; P2 = récupération du mot de passe, intégrée à INC-01 malgré son ordre de réalisation secondaire. Priorités de réalisation, non scores ni estimations d'effort. Les deux EPICs et cinq US ont été validés par le pilote pendant les échanges ; les derniers compléments de recette sont validés par son « ok go » de clôture.

| EPIC | ID | User Story | Priorité | Dépendance principale |
|---|---|---|---|---|
| EPIC-01 Authentification | US-01 | Se connecter | P1 | Auth locale, profils fictifs, écran de connexion |
| EPIC-01 Authentification | US-02 | Récupérer son mot de passe | P2 | Auth locale, Mailpit, écrans de récupération et réinitialisation |
| EPIC-01 Authentification | US-03 | Se déconnecter | P1 | US-01 ; état session et navigation |
| EPIC-02 Planning et disponibilités | US-04 | Consulter le planning journalier | P1 | US-01 ; modèle D2, données de test, service lecture, UX-01 |
| EPIC-02 Planning et disponibilités | US-05 | Naviguer dans le planning | P1 | US-04 ; composants calendrier, contrat navigation |

## 3. EPIC-01 — Authentification

### US-01 — Se connecter

En tant que gérant ou collaborateur, je souhaite me connecter avec mes identifiants, afin de consulter l'espace de gestion.

Critères d'acceptation :
- Avec des identifiants valides et un profil interne actif/habilité, chacun des deux profils fictifs accède au planning.
- Des identifiants incorrects déclenchent un message d'erreur ; profil absent, inactif ou session invalide : accès refusé par défaut.
- Un utilisateur non authentifié ne peut pas accéder directement au planning ni obtenir ses données. Vérification serveur de la session, du rôle et de l'état actif avant chaque consultation.
- Une tentative d'accès métier direct non autorisée (y compris Data API avec un jeton client) et une tentative d'écriture métier sont refusées ; aucune donnée de gestion en cas de refus. Rôle runtime lecture seule distinct de l'administration/migration/seed.
- Aucun détail nominatif client ni financier n'est renvoyé dans la grille.

Sources : G03/G05, C1, ADR-002, ADR-003, PL-01-CA1/7. La preuve de sécurité relève du runtime/QA ; masquer un bouton ne constitue pas un contrôle d'accès.

### US-02 — Récupérer son mot de passe

En tant que membre du personnel, je souhaite réinitialiser mon mot de passe, afin de retrouver mon accès en cas d'oubli.

Critères d'acceptation :
- Une demande de réinitialisation peut être effectuée.
- Le lien de réinitialisation est reçu dans Mailpit local pour le compte fictif ; aucun e-mail externe ni SMTP réel.
- Un lien expiré ou invalide est refusé.
- Le nouveau mot de passe permet de se connecter avec le profil actif/habilité.

Sources : G05, ADR-002, PL-01-CA7. Durées, écrans et comportement d'erreur exacts à confirmer à la revue UX/contrat de réalisation.

### US-03 — Se déconnecter

En tant que membre du personnel connecté, je souhaite me déconnecter, afin de sécuriser mon espace de travail.

Critères d'acceptation :
- La session prend fin pour le navigateur concerné.
- L'utilisateur revient à l'écran de connexion.
- Les pages protégées et leurs données ne sont plus accessibles sans authentification ; vérifier les deux profils fictifs.

Sources : G05, ADR-002, PL-01-CA7.

## 4. EPIC-02 — Planning et disponibilités

### US-04 — Consulter le planning journalier

En tant que gérant ou collaborateur, je souhaite consulter le planning du jour, afin de connaître les disponibilités de chaque terrain.

Critères d'acceptation :
- Le planning affiche par défaut la date courante du centre (Europe/Paris pour ce scénario) ; la date fictive de la maquette n'est pas codée en dur.
- Les trois terrains sont visibles : Pastore, Beckham et Bodmer.
- Les créneaux respectent les horaires d'ouverture, y compris les fermetures à minuit rattachées à la bonne journée. Les heures libres sont calculées (D2).
- Chaque créneau affiche l'état Libre, Réservé ou Bloqué conforme aux données fictives. Une réservation unique de deux heures est un bloc distinct de deux réservations contiguës séparées.
- Gérant et collaborateur habilités consultent le même état depuis la même source ; le service ne réalise aucune écriture métier. Aucune donnée client nominative/financière ni détail historique n'est retourné.
- Relire la source à l'ouverture, au retour au premier plan et toutes les 30 secondes tant que la page est visible (cible G08 à éprouver, pas de promesse de push instantané).
- Une lecture échouée ou incohérente ne présente jamais un créneau inconnu comme libre. États de chargement, erreur, reprise/essai et absence de données à qualifier au contrat UX.
- L'affichage respecte les frames desktop UX-01 V1.3, modes clair/sombre ; adaptation téléphone à qualifier au contrat UX, comparaison des captures runtime avec les sources avant verdict visuel fort.
- Les actions hors périmètre restent clairement non opérantes ; aucun détail ou comportement simulé présenté comme réalisé.

Sources : G02/G03/G04/G06/G07/G08, D2/dictionnaire, PL-01-CA1/3/4/5/6/7, conception fonctionnelle CA-02. L'intégrité des futures écritures concurrentes (CA-01/37) reste une gate des lots d'écriture, non une capacité réalisée ici.

### US-05 — Naviguer dans le planning

En tant que gérant ou collaborateur, je souhaite consulter le planning à une autre date, afin de connaître les disponibilités futures ou passées.

Critères d'acceptation :
- Les flèches permettent de consulter le jour précédent ou suivant.
- Le calendrier permet de sélectionner une date en naviguant par mois et année.
- Le raccourci « Revenir à aujourd'hui » est disponible uniquement dans le calendrier ; il ferme le calendrier et actualise la grille.
- Après changement de date, la source est relue ; horaires et disponibilités correspondent à la date sélectionnée, avec bornes horaires correctes.
- Une date invalide est refusée sans lecture des occupations pour cette date ; afficher l'état d'erreur défini en UX.
- Une navigation rapide ne provoque pas l'affichage du résultat obsolète d'une autre date comme résultat courant.

Sources : UX-01 V1.3, G07/G08, PL-01-CA2/3/4/6.

## 5. Dépendances et tâches de réalisation (non engagées)

```mermaid
flowchart TD
    S["Socle local : environnement, Auth, base, seed"] --> A["US-01 Connexion"]
    A --> P["US-04 Planning"]
    P --> D["US-05 Navigation"]
    A --> L["US-03 Déconnexion"]
    A --> R["US-02 Récupération (P2)"]
    D --> Q["Recette INC-01"]
    L --> Q
    R --> Q
```

| Groupe de tâches techniques à qualifier | Stories / gate |
|---|---|
| Vérifier environnement isolé Node/Supabase CLI et conteneurs, versions, démarrage/arrêt/reprise local, espace technique autorisé et secrets hors Git | Précondition commune ; cycle 07 si pertinent |
| Finaliser contrats UX connexion, récupération/réinitialisation, erreurs/chargement, adaptation téléphone et actions hors lot | US-01/02/03/04/05 selon écran — cycle 04 ciblé avant code UI |
| Préparer migrations SQL versionnées, DDL, contraintes exactes, seed fictif séparé, deux profils individuels ; revoir ADR-003 et PL-01 | US-01/04 ; contrôle droits, isolation, seed et réinitialisation avant exécution |
| Auth C1, garde serveur, contrôle accès, récupération locale, session/déconnexion | US-01/02/03 |
| Service Planning serveur et grille D2, état, date, fuseau, actualisation, navigation/reprise | US-04/05 |
| Tests métier, sécurité et UI : accès/refus, Data API, écriture interdite, calcul/horaires, regroupement, erreurs, navigation, fraîcheur, récupération Mailpit, captures runtime clair/sombre/téléphone | Toutes US ; QA cycle 09, build/typecheck/lint et preuves de reproduction selon G11 |

Ne pas confondre tâches techniques et US. L'ordre des branches après US-01 est indicatif, dépendances précises et capacité à confirmer dans le contrat de réalisation. Aucun chiffrage d'effort, taille ou sprint inventé.

## 6. Traçabilité de recette et revue de sortie

| PL-01 | Couverture US | Preuves attendues (non exécutées) |
|---|---|---|
| CA1 | US-01/04 | Accès deux profils, données identiques, refus sans données |
| CA2 | US-04/05 | Jour courant, flèches, calendrier et retour à aujourd'hui |
| CA3 | US-04/05 | États, réservation 2 h vs contiguës, bornes jour/minuit |
| CA4 | US-01/04/05 | Pas d'écriture, échec sans faux Libre, données obsolètes ignorées |
| CA5 | US-04/05 | Captures runtime desktop clair/sombre, téléphone qualifié |
| CA6 | US-04/05 | Relecture ouverture/date/focus et cible 30 s page visible |
| CA7 | US-01/02/03 | Auth, refus profil absent/inactif, accès direct et écriture interdits, Mailpit local |

Revue INVEST : indépendance autant que possible (dépendances explicites), valeur observable, négociabilité dans le périmètre, taille limitée et critères testables ; estimabilité à confirmer avec capacité/prérequis, aucun effort estimé à ce stade. Découpage 2 EPICs/5 US cohérent avec le premier parcours vertical, sans anticipation des futurs lots. Les critères fonctionnels et techniques définissent des résultats attendus, pas de tests passés.

**Verdict : cycle 05 COMPLETE WITH RESERVES — backlog INC-01 V1.0 validé, aucun DELIVERY READY.** Aibō a validé le découpage en deux EPICs (« ouais c'est bon »), EPIC-01 (« ouais »), EPIC-02 (« c'est bon »), les derniers compléments et la clôture (« ok go »). Publication consolidée en fin de cycle ; pas de commits d'étapes intermédiaires, conformément à sa consigne. Aucune validation globale du cycle 04 ni du détail physique de persistance. Le cadrage des autres incréments n'est pas clos.

Réserves : contrat UX ciblé et validation visuelle avant code UI ; environnement local et mandat technique distinct, DDL/seed et sécurité à qualifier ; estimation/capacité et contrat d'exécution à borner ; QA sur preuves. R2/R5, UX-02 et trop-perçu restent hors lot et réservés aux incréments dépendants. Les futures écritures métier ne sont pas autorisées.

**Suite : cycle 04 repris de manière ciblée pour INC-01** (connexion, récupération/réinitialisation, adaptation mobile, états chargement/erreur/absence de données et actions hors lot), puis cycle 07 si nécessaire ; GO cycle 08 distinct et QA cycle 09. Aucun prompt Cursor ni installation maintenant.

Bilan pédagogique : le pilote a validé un découpage par valeur et la couverture des critères, distingué US et tâches techniques ; prochain exercice : contrôler le contrat UX et justifier la fidélité aux sources, puis confronter les résultats aux preuves. Aucun niveau SFIA ni autonomie de réalisation attribués.

## 7. Sources et garde-fous

- [Cadrage](../01-cadrage/cadrage.md), [conception V0.2](../02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md), [architecture fonctionnelle](../03-architecture-fonctionnelle/README.md), [UX/UI](../04-ux-ui/README.md).
- [Architecture technique V1.0](../05-technical-architecture/README.md), [revue cycle 06 V1.0](../05-technical-architecture/revue-sortie-cycle-06.md), [G01–G11](../05-technical-architecture/arbitrages-cycle-06.md), [PL-01 V0.8](../05-technical-architecture/domaines/planning-reservations/ecrans/planning.md), [D2](../05-technical-architecture/modele-donnees.md), ADR-002/003.
- [Template SFIA v2.6 §4](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/prompts/templates/sfia-cycle-execution-template.md), [guide de routage](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/method/sfia-fast-track/core/sfia-cycle-routing-guide.md), [méthode cycles §4.5](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/method/sfia-fast-track/documentation/capitalization/sfia-v2/sfia-v2.5-project-cycles-method-candidate.md), référence candidate sans promotion de doctrine.
- Qualification : cycle 05 Standard, découpage et validation documentaire, blocs produit/backlog, traçabilité, QA et dépendances ; pas de changement structurant d'architecture. Reprise HEAD `d8be9cdb5d5e4ea508467716fa141dad463af937`, main `c3f8895804ab0df784f16fe27775430e6e675355` vérifiés. Studio N/A. Périmètre uniquement `projects/arena-5/` sur `docs/arena-5` : nouveau livrable backlog, index, journal. Aucun autre projet, méthode, main, code, PR/merge, Cursor, installation, service réel. Arrêt si divergence Git ou périmètre non arbitré ; revue par contenus et diff GitHub. Gates Morris conservées.
