# Arena Five · Architecture technique

[Projet](../README.md) · Cycle 06 (template §4.1) · **V1.0 VALIDÉE AVEC RÉSERVES — architecture de travail** · 30 décembre 2026 (Europe/Paris) · Profil Critical (arbitrages G01–G11 validés, revue de sortie validée avec réserves)

## 1. Intention et limites

DUX-01 : le pilote suspend le cycle 04 UX/UI sans le clôturer, valide la dernière maquette sous réserve et autorise l'ouverture de l'architecture technique. Construire la solution par domaines et parcours utiles, en réutilisant les maquettes validées ; reprendre l'UX à l'instant où une variante est nécessaire. Ne pas implémenter chaque écran isolément ni maquettiser exhaustivement les variantes à l'avance. Un écran est une unité de **documentation et de revue**, un incrément est un résultat utilisateur complet (il peut nécessiter un écran, des services et des fonctions transverses). Le cycle 05 Backlog / user stories est à engager et borner avant chaque delivery, même si sa préparation est progressive.

Le centre fictif a trois terrains, un gérant et un collaborateur. Cadrage : enveloppe envisagée 4 000 €, jusqu'à 5 000 € si l'accès autonome justifie le supplément, souhait d'environ un mois, aucun engagement ferme. Maintenance ponctuelle privilégiée. Offre A interne commune, B ajoute l'espace client, acompte à distance optionnel (R2/R5). Aucune sur-architecture, duplication métier ou choix technique par habitude.

**AP-01 — Cadre de réalisation pédagogique validé par Aibō (30 décembre 2026) :** Arena Five demeure fictif. L'application, Auth et base de données seront exécutées/testées localement, sans mise en production, hébergement distant, abonnement ou coût technique engagé. Le scénario nominal (coûts, maintenance, prestations envisagées) reste un contexte simulé, non un objectif de delivery. Cible Next.js + Supabase en local (CLI et moteur de conteneurs compatible à vérifier), pas de services réels ; GitHub reste l'unique source de vérité des documents. Le code/runtime local futur relève d'un mandat Cursor distinct. **Cette décision de périmètre prévaut sur les évocations de production/hébergement des ADR historiques sans les réécrire.**

Sources projet : [cadrage](../01-cadrage/cadrage.md), [conception V0.2](../02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md), [architecture fonctionnelle AF-01/DAF-05/DAF-07](../03-architecture-fonctionnelle/README.md), [UX/UI et pause](../04-ux-ui/README.md#dux-01--validé--suspendre-uxui-et-progresser-par-domaine). Reprise GitHub : HEAD `f76ae763e9d6b9fa66b5c0dc5816482d029a8df4`, méthode en lecture seule sur main `c3f8895804ab0df784f16fe27775430e6e675355`.

## 2. Vue applicative logique et cible locale validée (G01/G03/G09)

```mermaid
flowchart TD
    subgraph UI["Interface d'une même application (offre selon Karim)"]
      direction LR
      C["Espace client (B)"] ~~~ G["Espace gestion (socle A/B)"]
    end
    UI --> S["Services applicatifs : contrôles et opérations métier"]
    subgraph D["Trois domaines métier"]
      direction LR
      I["Identité des réservataires"]
      P["Planning et réservations"]
      E["Gestion des paiements"]
    end
    S --> D
    D --> R["PostgreSQL local (Supabase) : persistance commune"]
    S --- T["Transverses : connexion/droits · notifications · historique"]
```

**Lecture :** une application Next.js/TypeScript locale, React/Tailwind, interface adaptée aux deux espaces (B conditionnel), services serveur et accès PostgreSQL via pg, Auth Supabase locale ; services qui appliquent les règles indépendamment des écrans ; responsabilités métier distinctes et données de référence cohérentes. Le découpage est logique et transversal, il ne crée ni trois applications, ni trois bases, ni trois microservices. Les flèches ne sont pas un contrat d'API définitif. Les actions de connexion/droits protègent UI et services ; la traçabilité et les notifications découlent d'événements constatés, pas de clics ou d'états fictifs. L'espace client et les paiements distants ne sont pas engagés.

| Domaine | Responsabilité | Données métier principales (conceptuelles) | Rubriques / écrans |
|---|---|---|---|
| Planning et réservations | Disponibilités, prix/horaires, attribution, déplacement, annulation et blocage ; source d'autorité d'occupation | Terrain, créneau, réservation, blocage ; configuration métier du centre | Gestion : Planning et réservations, Paramétrage du centre. Client B : Réserver un terrain, Mes réservations |
| Identité des réservataires | Créer/retrouver la fiche stable, contacts et rapprochement vérifié, sans confusion opérateur/réservataire | Client ; lien éventuel au compte | Gestion : Fiches clients. Client B : Mon compte (coordonnées) |
| Gestion des paiements | Versements effectifs, remboursements et solde net ; ne réattribue jamais de créneau | Paiement lié à la réservation, état/opérations de remboursement à modéliser | Gestion : Encaissements et remboursements ; panneau de paiement depuis le détail. Client B : Mes paiements |
| Fonctions transverses | Connexion et droits, notifications, historique consultable en lecture seule | Utilisateur interne, comptes/permissions, journal, événements/coordonnées selon besoins | Connexion, déconnexion, historique global côté gestion ; récupération/préférences des comptes si offre B |

Correspondance depuis DAF-05 : les fiches par écran pointent vers le domaine responsable. Le paramétrage du centre n'est pas un quatrième domaine ; seul le gérant peut changer les horaires, tarifs et conditions. La navigation `Historique des opérations` est une fonction transverse visible, pas une base séparée obligatoire.

## 3. Socle technique commun : choix de conception validés et preuves attendues

| Sujet | Exigence issue du besoin | À arbitrer ou prouver |
|---|---|---|
| Frontend | Mode clair/sombre et navigation cohérents, ordinateur d'accueil + téléphone ; réutiliser Figma UX-01 V1.3 | G06 React/Next.js + Tailwind CSS et tokens Figma ; responsive mobile et contrats visuels ciblés à valider avant code |
| Backend / services | Contrôles de droits et disponibilité côté autorité applicative, attribution multi-heures atomique, recalcul des tarifs, écritures financières exactes | G03/G07 : service serveur, PostgreSQL via pg ; transactions pour futures écritures, CA-01/02/37 avant écriture ; INC-01 lecture seule, PL-01 contrat consolidé |
| Données | Une seule occupation active d'une heure par terrain, identité stable, réservation et versements rattachés, historique non modifiable par personnel | D2/AT-07/G04 : structure, contraintes et migrations versionnées/seed fictif ; schéma DDL précis à valider avant exécution ; [ADR-003](adr/adr-003-persistance-locale.md) |
| Auth / sécurité | Gérant/collaborateur partagent planning et droits opérationnels ; paramétrage réservé au gérant ; client B cloisonné | C1/G05 : Supabase Auth local et Mailpit, profil actif/rôle vérifié par serveur, comptes fictifs ; contrôle de sécurité à prouver, aucune donnée réelle |
| Notifications | Après confirmation métier uniquement, rappels mis à jour ; erreur de notification ne doit pas annuler une attribution | Adaptateur/contrat, simulation contrôlée, preuve d'envoi distincte et coût avant intégration réelle ; R2/R5 |
| Environnement et reprise proportionnés | Développement/recette locale, reproductible, données fictives | Vérifier démarrage, arrêt, réinitialisation contrôlée, migrations et seed ; DAT de production, SLA, hébergement distant et dépenses hors périmètre AP-01 |

Exigences non fonctionnelles à préciser : cohérence multi-utilisateur (pas de doublon), confidentialité et habilitations, lisibilité/réactivité, résilience des opérations financières, sauvegarde/restauration, coût et facilité d'intervention. Ne pas inventer d'objectifs de latence ou SLO non exprimés. Le modèle métier à sept objets est conservé ; dictionnaire validé en structure de travail, DDL à relire, interface technique PL-01 consolidée en proposition, pas d'API métier publique supplémentaire pour la lecture.

## 4. Options d'organisation technique (à challenger)

| Option | Atouts | Limites / points à prouver |
|---|---|---|
| A · Application complète organisée en modules métier, persistance transactionnelle commune (monolithe modulaire candidat) | Déploiement et exploitation plus simples, équipe réduite, cohérence des écritures, pas de réseau inter-domaines | Choisir stack et stockage, éviter couplages, contrôler droits et transactions |
| B · Interface et backend géré distincts (approche low-code / services managés candidate) | Réduction du travail d'exploitation et facilité de démarrage si les capacités couvrent le besoin | Coûts récurrents, limites transactionnelles d'occupation, contrôle d'accès, dépendance fournisseur et réversibilité à vérifier |
| C · Services autonomes distribués par domaine | Déploiement indépendant si besoin avéré à terme | Trop de contrats réseau, infrastructure et coordination pour trois terrains et une petite structure ; aucun besoin justifiant cette complexité |

**Historique du cadrage V0.1 :** recommandation initiale A ou B après vérification, sans microservices. L'affinement V0.2 a comparé deux variantes T1/T2 avec les mêmes critères ; décision ciblée du pilote dans ADR-001 V1.0 ci-dessous.

**V0.2 puis V0.3 — Affinement et arbitrage AT-02 :** [ADR-001 V1.0](adr/adr-001-socle-technique.md) compare deux variantes de l'application modulaire : T1 Next.js + PostgreSQL indépendant + Better Auth, T2 Next.js + Supabase (PostgreSQL/Auth managés). T2 validée par Aibō comme socle de travail le 30 décembre 2026, sous réserve de qualification des coûts, garanties d'intégrité, sécurité et réversibilité avant exécution. Les deux utilisent une persistance transactionnelle commune ; l'option T2 n'implique pas un deuxième backend métier. Aucune autre décision technique prise. Les options T1/T2 ne désignent pas les offres commerciales A/B.

### Revue groupée du cycle

À la demande d'Aibō, [grille consolidée G01–G11 V1.0](arbitrages-cycle-06.md) : décision groupée Aibō « oui » le 30 décembre 2026, G01–G11 VALIDÉS en orientations de conception pour AP-01 local ; contrats détaillés, preuves et GO exécution distincts. Réserves Karim fictif et lots différés conservés. Identifiants AT conservés.

### Registre léger des décisions candidates

| ID | État | Objet | Gate / preuve attendue |
|---|---|---|---|
| AT-01 | VALIDÉ — organisation | Une application modulaire (G01), trois domaines existants et fonctions transverses ; fiches écran ; G06 principes UI | Aibō ; invariants AF-01 et contrat visuel à respecter, aucune réalisation |
| AT-02 | VALIDÉ — socle et orientation d'accès | [ADR-001 V1.0 — socle technique](adr/adr-001-socle-technique.md) : T2 Next.js/TypeScript + Supabase (PostgreSQL/Auth) ; G03 SQL serveur via pg, sans ORM | Aibō ; consolider décision persistance et vérifier intégrité, sécurité, connexion locale, GO technique distinct |
| AT-03 | VALIDÉ — trajet INC-01 et orientations | G02 premier lot connexion + lecture planning ; G07 lecture serveur, G08 rafraîchissement, G11 recette locale | Revue du contrat PL-01 et UX complémentaire, backlog/critères, preuve runtime en delivery ; GO distinct |
| AT-04 | VALIDÉ — orientations G09/G10 | [Grille V1.0](arbitrages-cycle-06.md) : Next.js localhost + Supabase CLI/conteneurs locaux ; reproductibilité minimale, AP-01 exclut production/coûts externes | Prérequis et configuration locale à vérifier ; GO technique distinct ; aucune activation/installation à ce stade |
| AT-05 | RÉSERVE | R2/R5 et traitement trop-perçu | Arbitrage Karim ; ne bloquent pas le cadrage planning lecture, bloquent les règles dépendantes |
| AT-06 | VALIDÉ — principe D2 uniquement | [Architecture des données V1.0](modele-donnees.md) : calcul des heures ouvertes, seules occupations attribuées stockées ; D1 écartée | Modèle minimal, transactions, droits et preuves restent à qualifier avant réalisation |
| AT-07 | VALIDÉ — structure de travail et principes G04 | [Dictionnaire Planning V1.0](domaines/planning-reservations/donnees-planning.md), 5 tables cœur + 2 supports, migrations SQL/seed, contraintes et identifiants | Schéma DDL précis, contrôle des droits/concurrence et preuves à réaliser ; pas de DDL ni d'engagement delivery |
| AT-08 | VALIDÉ — C1 et principes G05 locaux | [ADR-002 V1.0 — Auth et habilitations](adr/adr-002-authentification-habilitations.md) : C1 ; [grille V1.0](arbitrages-cycle-06.md) : profils nominatifs fictifs, rôle/actif côté serveur, récupération Mailpit, droits métier inchangés | Préciser configuration locale, accès BD et prouver sécurité ; aucun rôle métier ni compte réel ajouté |

## 5. Organisation documentaire et trajectoire incrémentale proposées

```text
05-technical-architecture/
  README.md                 # vue globale + registre des décisions
  revue-sortie-cycle-06.md  # clôture avec réserves
  arbitrages-cycle-06.md    # grille groupée G01–G11 révisée
  modele-donnees.md         # principe D2 validé, modèle logique et invariants
  adr/
    adr-001-socle-technique.md # socle de travail validé
    adr-002-authentification-habilitations.md # C1 validée, G05 dans la grille V1.0
    adr-003-persistance-locale.md # formalisation des choix G03/G04
  domaines/
    planning-reservations/
      README.md             # flux et frontières du domaine
      donnees-planning.md   # dictionnaire candidat pour PL-01
      ecrans/
        planning.md         # première fiche écran
    identite-reservataires/ # à créer lorsque le domaine est engagé
    paiements/              # à créer lorsque le domaine est engagé
```

Les fonctions transverses sont documentées ici ou dans une fiche dédiée lorsqu'une décision ou un incrément les mobilise. Une fiche écran regroupe : rôle et entrée, parcours fonctionnel, échanges techniques, états, règles et données, interactions avec domaines, dépendances, UI Figma ou source de cohérence, droits, critères de recette, réserves et version. Un panneau peut être une fiche à part sans créer une route ou page d'application séparée. Ne pas créer de fichiers vides pour tout le catalogue.

| Incrément candidat | Résultat utilisateur | Condition de passage à la réalisation |
|---|---|---|
| Socle minimum (pré-requis, non livraison isolée définitive) | Exécution locale/recette isolée et données fictives ; accès approprié et socle de persistance | AT-02/04, modèle minimal, environnement et preuves, gates auth/DevOps pertinents |
| INC-01 · Connexion + planning en lecture (G02 validé) | Personnel fictif se connecte, consulte une date et les trois terrains, horaires et états ; navigation clair/sombre | [Fiche planning](domaines/planning-reservations/ecrans/planning.md), contrats de lecture/données/droits, backlog et critères ; pas de manipulation réservation avant lot suivant |
| INC-02 · Consultation + réservation manuelle (ordre à affiner) | Retrouver un dossier puis enregistrer une réservation fictive autorisée sans doublon | UX-03, UX-02 V1.1 ; avant création, résoudre confirmation, conflits, origine téléphone/accueil, rattachement identité, disponibilité et notifications applicables. Séparer si nécessaire en deux lots utiles |
| INC-03 · Modification et encaissement | Modifier un créneau compatible au tarif applicable et suivre le paiement effectif | UX-05 nominal/hausse, UX-04 ; garanties d'atomicité et de traçabilité ; trop-perçu uniquement après arbitrage Karim ; choisir lots distincts si dépendances le nécessitent |
| Incréments suivants à qualifier | Annulation, blocage, fiches, historique, paramétrage, espace client si retenu | Design structurant et règles à reprendre au juste moment ; R2/R5, remboursement et accès client selon décisions, aucun engagement de l'ordre ou du périmètre commercial |

Pour chaque incrément : **cadrage du parcours → contrat UX ciblé → architecture/flux/données et risques → backlog (cycle 05) → GO delivery distinct (cycle 08) avec sous-cycles techniques autorisés selon méthode → QA (cycle 09), vérification runtime vs Figma → revue humaine/trace → incrément suivant sur autorisation**. Les cycles UI/backend/API/auth/data/DevOps restent bornés et séparés par défaut ; périmètre transversal à décider explicitement, pas de mélange non qualifié. Toute découverte modifiant un besoin, une frontière, un écran validé ou une règle de données entraîne analyse d'impact, retour ciblé au cycle concerné, nouvelle trace et arbitrage avant exécution. Ne pas transformer une dette temporaire en cible. L'approche ne dispense d'aucune validation intermédiaire.

## 6. Qualification et garde-fous

Cycle 06, V0.1 profil Standard (premier jet logique) ; V0.2 profil Critical motivé par la qualification de l'arbitrage structurant AT-02 (stack, persistance, auth), sans acte irréversible. L'ADR explicite les gates applicables. Blocs : architecture applicative et données logiques, dépendances/risques, design coverage et sécurité de principe ; DevOps/QA réels, code, tests, migration, décision détaillée de persistance/auth et intégrations externes non engagées. Aucun prompt Cursor dans ce cycle. Projet d'exercice, pas de chantier Studio : pre-check convergence Studio N/A.

**Gate actuel : V1.0 VALIDÉE AVEC RÉSERVES / cycle 06 clôturé ; G01–G11 V1.0 VALIDÉS en orientations de conception, AP-01 local confirmé. [Revue de sortie V1.0](revue-sortie-cycle-06.md) VALIDÉE : COMPLETE WITH RESERVES au niveau architecture de travail.** Prochain cycle : 05 backlog INC-01, puis UX ciblée et prérequis locaux avant toute autorisation de réalisation. ADR-003 V0.1 et PL-01 V0.8 demeurent proposés, à confirmer au contrat d'exécution. Aucun DELIVERY READY ni DESIGN READY global. Conditions : revue Aibō du découpage ; décisions techniques argumentées et approuvées par l'autorité compétente, périmètre du premier lot, données/droits/contrats et backlog, contrat visuel Figma, preuves de sortie et garde-fous de réalisation. Stop si divergence Git, changement de règle source, extension de périmètre ou risque structurant non qualifié.

Review pack exercice : journal + contenus complets/diff GitHub, validation de la branche `docs/arena-5` uniquement. Fichiers autorisés : index, journal, dossier `05-technical-architecture/` ; autres projets, main, méthode, chemins protégés, PR/merge et code exclus. Technique Cursor : mandat séparé, repo/ref/base et état local à vérifier avant prompt canonique ; pas de code sur branche de documentation. Le référentiel officiel reste lecture seule.

Références méthode lues sur main : [template canonique](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/prompts/templates/sfia-cycle-execution-template.md) §4.1/4.2/6.6, [routage](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/method/sfia-fast-track/core/sfia-cycle-routing-guide.md) §6.4–6.6, [Engineering Principles](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/docs/foundation/sfia-engineering-principles.md), [Repository Blueprint](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/docs/architecture/sfia-repository-blueprint.md), [Decision Engine](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/docs/architecture/2026-06-27-sfia-decision-engine.md), [Rules and Guardrails](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/method/sfia-fast-track/core/sfia-rules-and-guardrails.md), [Architecture Standards](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/method/sfia-fast-track/core/sfia-architecture-standards.md), [Knowledge Layer](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/method/sfia-fast-track/core/sfia-knowledge-layer.md), [Delivery Pipeline](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/docs/architecture/sfia-delivery-pipeline.md). [CKC archi technique](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/method/sfia-fast-track/documentation/capitalization/cycle-knowledge-contracts/pilots/03-architecture-technique.md), [standard décision technique](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/method/sfia-fast-track/documentation/capitalization/sfia-v2/2026-07-07-sfia-v2-technical-architecture-decision-documentation-standard.md) et [design coverage](https://github.com/mcleland147/sfia-workspace/blob/c3f8895804ab0df784f16fe27775430e6e675355/method/sfia-fast-track/documentation/capitalization/sfia-v2/sfia-v2-design-coverage-standard.md) lus comme références candidates, sans promotion de doctrine.


## 7. Historique de clôture

V0.13 proposée conservée dans [le commit de référence](https://github.com/mcleland147/sfia-workspace/commit/b01d4a5d91cfc4d607202b910ecc9aa7920f2e1e). V1.0 valide la portée de l'architecture de travail, non la réalisation ni les détails physiques, sur accord conditionnel du pilote et contrôle des réserves. Décision et preuve de sortie dans la [revue V1.0](revue-sortie-cycle-06.md) et le [journal](../decisions.md).
