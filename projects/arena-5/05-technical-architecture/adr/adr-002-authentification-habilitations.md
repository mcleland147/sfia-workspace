# ADR-002 — Authentification et habilitations

[Architecture technique](../README.md) · Cycle 06 · **V1.0 VALIDÉE — mode de connexion C1 uniquement** · 30 décembre 2026 (Europe/Paris) · AT-08 · Profil Critical (sécurité, sessions et autorisations structurantes). Aucun compte créé ni décision effective d'exploitation.

## 1. Contexte et portée

Arena Five : une application web Next.js/TypeScript, PostgreSQL/Auth via Supabase (ADR-001 V1.0, socle de travail validé), D2 et structure de données du planning validés (AT-06/07). INC-01 vise la consultation du planning par le gérant et le collaborateur, en recette avec des données fictives. L'offre B de réservation en autonomie et l'option acompte sont conditionnelles (R5/R2). L'arbitrage concerne l'accès interne et la préparation de la frontière client, pas un écran de connexion déjà validé ni le lancement des modules ultérieurs.

**Deux notions distinctes :** authentification = vérifier l'identité de la personne ; habilitations = déterminer les actions et dossiers auxquels elle a droit. Une fiche réservataire créée au téléphone/à l'accueil n'est pas un compte de connexion. Il n'y a pas de compte partagé pour les collaborateurs, pour préserver l'identité de chaque auteur et révoquer un accès sans affecter l'autre.

## 2. Choix de la connexion

| Critère | C1 — E-mail + mot de passe | C2 — Lien/code de connexion par e-mail (sans mot de passe) |
|---|---|---|
| Usage quotidien au centre | Connexion habituelle sans ouvrir sa messagerie à chaque nouvelle connexion | Oblige à consulter la messagerie à chaque nouvelle connexion hors session valide |
| Mise en place | Auth managée, flux d'invitation et de récupération d'accès à configurer | Auth managée, délivrabilité et expiration de lien/code à configurer |
| Sécurité | Politique de mot de passe, protection des tentatives et session, récupération sécurisée | Pas de mot de passe à retenir, dépend de l'accès à la boîte mail et protection du lien/code |
| Maintenance/coûts | E-mail pour invitation et récupération, maintenance Auth réduite mais contrôles applicatifs nécessaires | Plus d'e-mails de connexion potentiels ; mêmes contrôles applicatifs |
| Adéquation | Familiarité pour deux personnes, usages récurrents | Intéressant si difficulté avec les mots de passe et accès messagerie systématiquement disponible |

**Décision Aibō — 30 décembre 2026 : « je valide la C1 ». C1 retenue : e-mail et mot de passe individuels (Supabase Auth), avec réinitialisation par lien envoyé sur l'adresse vérifiée.** C2 non retenue. [Jet V0.1 préservé](https://github.com/mcleland147/sfia-workspace/commit/3219db40a94da4a0d9b23a8478f7c712ceea15fb). Portée : mode de connexion C1 ; les principes de contrôle, configuration des sessions, gestion du personnel, MFA, droits techniques et accès DB sont encore à examiner dans la grille d'arbitrage du cycle. Les droits métier déjà validés restent inchangés. Aucun GO création de compte, code, paramétrage ni déploiement. Aucune inscription publique au personnel ; ne jamais demander au personnel de partager, transmettre ou stocker un mot de passe en clair. En recette, deux identités distinctes fictives à mettre en place par l'opérateur technique habilité après GO ; aucune création maintenant. Le besoin d'un écran gérant de gestion des comptes internes ou d'un droit d'inviter/révoquer des collaborateurs dans l'application est **à qualifier avec Karim** avant son éventuel développement ; gérant métier n'est pas administrateur du projet Supabase. Ne pas imposer un troisième espace ni console d'administration pour INC-01. En exploitation, l'invitation initiale/les changements d'accès passent par une procédure nominative autorisée, à contractualiser dans AT-04, sans intervention quotidienne. La réinitialisation doit être possible en autonomie. SMTP de production dédié et coût/délivrabilité à confirmer (le SMTP par défaut de Supabase a des restrictions et n'est pas une solution de production) ; pas de fournisseur ni d'envoi activé. Pour l'accès à des données réelles et les opérations sensibles (encaissement/remboursement, administration), évaluer et arbitrer MFA et durée d'inactivité/session avant ouverture, en fonction des risques. Le premier test fictif en lecture ne vaut pas validation de sécurité production.

## 3. Cheminement proposé — accès au planning

```mermaid
flowchart TD
    U["Utilisateur"] --> L["Connexion : e-mail et mot de passe"]
    L --> A["Supabase Auth : identité vérifiée"]
    A --> S["Serveur Arena Five : session vérifiée"]
    S --> R{"Compte métier actif et rôle autorisé ?"}
    R -->|Gérant / Collaborateur| G["Espace gestion · Planning"]
    R -->|Non| D["Accès refusé, aucune donnée métier"]
    G --> X["Déconnexion"]
    X --> L
```

- Succès : le serveur récupère le profil `utilisateurs_internes` par lien unique `auth_user_id` avec l'identité Supabase authentifiée ; identifiant métier stable, nom affiché, rôle gérant/collaborateur, actif. Pour INC-01 aucun autre profil autorisé. Le rôle et l'état actif sont attribués par un processus autorisé, stockés côté serveur/base, non modifiables par l'utilisateur ni déduits d'un choix d'espace ou métadonnées éditables. Refus par défaut si lien absent, ambigu, inactif ou rôle inconnu.
- Échec de connexion : message neutre, réessayer/récupérer accès, ne pas divulguer inutilement l'existence des comptes. Récupération par e-mail : lien temporaire, redirection autorisée seulement, nouveau mot de passe via Auth, pas de mot de passe dans le dépôt ou base métier. Contrat UX à préparer, sans valider une maquette inexistante.
- Session : intégrer le SDK SSR officiel à Next.js, vérifier les jetons côté serveur (pas de confiance dans un état navigateur ou dans un objet session simplement lu). Contrôler le profil actif et les droits à chaque route/action/API/lecture sensible. Les données de gestion ne doivent pas être mises en cache entre utilisateurs ; ne pas conserver de données nominatives en stockage navigateur persistant. Session invalide/expirée → retourner à la connexion, sans données métier.
- Déconnexion : terminer la session locale, supprimer des données d'affichage/caches de l'utilisateur, retourner à la connexion ; une nouvelle lecture protégée doit être refusée. La révocation des jetons de renouvellement n'annule pas instantanément un jeton d'accès déjà émis ; contrôler l'état actif à chaque requête pour refuser immédiatement un profil désactivé, et qualifier invalidation/durée de session selon besoin. Révoquer sessions lors de la désactivation d'un collaborateur et conserver son auteur métier dans les dossiers/historique selon politique de rétention ; ne pas effacer l'historique en cascade.
- L'accès client B n'est pas implémenté par cette proposition : à terme identité authentifiée et rattachement fiche vérifié selon conception §6 et décision UX-02 (création autonome, SMS + référence antérieure lorsque nécessaire, vérification humaine en cas d'ambiguïté ; changement de numéro sans perte d'ID). Une connexion valide ne suffit pas pour donner accès à un dossier historique. Un client ne reçoit ni rôle personnel ni accès à l'espace gestion. Une fiche sans compte n'accède à aucun espace ; le lien de notification futur est soumis au contrôle approprié. Aucune impersonation client par gérant/collaborateur : le personnel a ses propres fonctions de gestion. Modalités du parcours login client et éventuels cas d'une personne cumulant des qualités à qualifier uniquement si B retenue.

## 4. Habilitations métier (rappel des décisions existantes)

| Action métier | Gérant | Collaborateur | Client connecté (si offre B) |
|---|---|---|---|
| Consultation planning | Oui | Oui | Disponibilités sans données d'autres clients |
| Créer/déplacer/annuler, consulter réservation | Toutes selon règles | Toutes selon règles | Ses propres réservations selon conditions |
| Bloquer/débloquer | Oui | Oui | Non |
| Encaisser, rembourser, déroger | Oui | Oui | Non : payer en ligne si option ; pas de fonction d'encaissement/remboursement |
| Consulter paiements et montants | Toutes | Toutes | Ses propres réservations |
| Historique des opérations | Global, lecture seule | Global, lecture seule | Non |
| Modifier/supprimer une entrée historique | Non | Non | Non |
| Paramétrer tarifs, horaires et conditions d'acompte | Oui | Non | Non |

Ce tableau ne crée aucune règle métier nouvelle et ne signifie pas que toutes les fonctionnalités sont livrées. **INC-01 : uniquement lecture du planning par les deux rôles de gestion.** Aucun endpoint d'écriture, de paiement, ni de lecture d'historique ou liste client autorisé dans le lot. La gestion des comptes internes, des invitations/désactivations et des réglages Auth reste séparée : aucun droit nouveau pour gérant décidé par ce document. En particulier, il ne bénéficie pas du compte administrateur Supabase, et le collaborateur ne peut pas se promouvoir. Les droits ne sont pas un système de permissions modulaires configurable à la carte ; deux rôles internes suffisent actuellement. Une autorisation métier ne doit pas outrepasser les conditions de timing, motifs, disponibilité ou statut.

## 5. Contrat de sécurité et frontière données

Authentification par Supabase Auth ; logique métier et contrôles d'autorisation dans les services Next.js. L'interface masque les contrôles interdits ou hors lot pour l'ergonomie, mais cette mesure n'est pas un contrôle de sécurité. Le serveur vérifie la session, le profil actif et la permission (et, pour un client futur, le propriétaire de la réservation) **avant** chaque accès à la donnée ou action métier. Pour PL-01, retourner la grille sans coordonnées du réservataire, paiements ni détails d'historique.

La stratégie précise d'accès SQL/SDK et de privilèges reste à arbitrer séparément : choisir un accès au minimum nécessaire, pas de clé privilégiée dans le navigateur, pas de service role généraliste pour le trafic normal, pas de lecture ou écriture métier directe par le navigateur. Les tables/API DB exposées par défaut doivent être fermées ou restreintes (grants, RLS adaptée, fonctions/relations limitées) ; même si un utilisateur tente d'appeler directement une API DB, aucun accès supplémentaire ne doit être possible. Ne pas prendre une politique RLS pour une garantie d'un rôle qui la contourne. Si une fonction ou un rôle serveur est privilégié, borner strictement ses droits et effectuer des vérifications explicites ; aucun accès client par défaut. Le modèle d'authentification n'est pas un contrat physique de persistance ni un choix d'API.

La récupération des accès, rotation des secrets, contrôle des redirections, limitations de tentatives, logging non sensible, révocation, environnement de recette distinct de la production, procédure de prise en main Karim et preuves de sécurité seront qualifiés au contrat technique/AT-04. Credentials/secrets hors Git et sans données personnelles de recette réelles. Un compte gérant actif ne peut pas réécrire l'historique par accès direct à une API. 

## 6. Preuves attendues (non exécutées)

| Cas | Résultat attendu |
|---|---|
| Identités fictives distinctes gérant/collaborateur, chacune active | Connexion réussie, même planning conforme au rôle, aucun écrasement du contexte |
| Visiteur sans session, session forgée/expirée ou profil métier absent/inactif | Page et requête directe protégées refusées sans données |
| Collaborateur essayant un accès administrateur/paramétrage par URL/API ou modification de son rôle | Action refusée, aucun changement (même après manipulation UI) |
| Déconnexion puis nouvelle lecture/cache navigation | Retour connexion, aucune donnée servie par endpoint protégé ; pas de réutilisation de contexte d'un autre opérateur |
| Désactivation/révocation d'un personnel avec jeton existant | Plus d'accès aux opérations protégées (état actif relu), autres comptes non affectés, auteur historique préservé |
| Auth/récupération compte fictif | Chemin attendu, échec sans divulgation de l'existence, liens autorisés, pas de fuite de secret ; recette envoi séparée avant usage réel |
| Appel direct Data API par rôle insuffisant, tentative d'écriture en INC-01 | Aucun accès/écriture supplémentaire ; épreuve requise avant validation de l'environnement |

Les transitions métier et CA-10/11/13/15–17/31 restent à tester au moment des fonctionnalités correspondantes : historique pour les deux personnels, configuration gérant seulement, dossier client cloisonné après rapprochement vérifié, aucune réécriture du journal. Pas de preuve runtime, pas de DESIGN READY sur connexion/erreurs.

## 7. Qualification SFIA et suite

Cycle 06, profil Critical : Auth, accès et sécurité structurants. Blocs : options et recommandation login, session et profils, droits métier/règles de refus, impact UI et QA, exploitation ; aucune création réelle d'identité, config Supabase, migration, SMTP, envoi, UX Figma ni code. Aibō a validé C1 ; le principe des profils/contrôles et détails de sécurité sont encore à arbitrer ; Morris conserve ses gates pour acte structurant sur dépôt partagé ; pas de changement méthode ni Studio. AT-04 (environnement/exploitation), stratégie accès/persistance, parcours technique complet PL-01 et contrat visuel de connexion, backlog cycle 05, GO delivery cycle 08 distinct restent nécessaires. R2/R5, UX-02 et trop-perçu restent ouverts. Verdict **C1 VALIDÉE / autres dispositions PROPOSÉES / NEEDS ARBITRATION**. Stop divergence HEAD, changement règle métier, identité réelle, droit non qualifié, élargissement de lot ou preuve insuffisante. Revue via ADR complet, index, journal et diff GitHub ; seul `projects/arena-5/` sur `docs/arena-5`, main/méthode/autres projets protégés, Studio N/A.

Sources projet : [ADR-001](adr-001-socle-technique.md), [conception §5/6](../../02-conception-fonctionnelle/Arena-Five-Conception-fonctionnelle-v0.2.md), [AF](../../03-architecture-fonctionnelle/README.md), [UX](../../04-ux-ui/README.md), [dictionnaire Planning V1.0](../domaines/planning-reservations/donnees-planning.md), [PL-01](../domaines/planning-reservations/ecrans/planning.md), [journal](../../decisions.md). Reprise GitHub HEAD `3acc2cf2c4befc4a22ac039925ac01efb1824d34`, main `c3f8895804ab0df784f16fe27775430e6e675355`, template, routage §6.4, Architecture Standards, Engineering Principles, Repository Blueprint, Decision Engine, Rules and Guardrails, standard ADR candidat consultés. Documentation officielle Supabase consultée le 30/12/2026 : [SSR/Next.js](https://supabase.com/docs/guides/auth/server-side/creating-a-client), [mots de passe](https://supabase.com/docs/guides/auth/passwords), [SMTP](https://supabase.com/docs/guides/auth/auth-smtp), [sessions](https://supabase.com/docs/guides/auth/sessions), [déconnexion](https://supabase.com/docs/guides/auth/signout), [RLS](https://supabase.com/docs/guides/database/postgres/row-level-security). Capacités documentées, pas de preuve de réalisation.

V0.1 : premier jet préservé. V1.0 : première validation explicite de C1, portée limitée au mode de connexion ; autres dispositions proposées, sans exécution.
