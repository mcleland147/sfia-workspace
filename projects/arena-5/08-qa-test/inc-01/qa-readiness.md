# Arena Five — QA / validation INC-01

[Projet](../../README.md) · [Backlog](../../06-backlog/INC-01.md) · [Delivery](../../08-delivery/INC-01.md) · **V1.0 VALIDÉE — GO QA WITH RESERVES (QA-G3, exercice local)** · 31 décembre 2026 (Europe/Paris) · Cycle 09 · Standard · INC.

## Décision de validation

Aibō a validé les cinq US après sa recette manuelle (« C'est bon, c'est ok, tout fonctionne »), demandé la correction du thème malgré le mode sombre Chrome et confirmé le test de récupération réussi. Après corrections, le pilote a vérifié la bascule Clair/Sombre, la conservation en déconnexion et le comportement de première ouverture ; à la suite du test complémentaire proposé, il confirme : « Ok, c'est bon. C'est validé, j'ai testé, c'est ok. On peut continuer. »

Cette décision vaut validation fonctionnelle locale et GO QA avec les réserves identifiées pour l'exercice fictif, pas une validation de sécurité de production ni autorisation de PR/merge. Le pilote a été informé des limites de la récupération (usage unique strict et séparation des secrets) avant confirmation. Ni identification de compte fictif sensible ni mot de passe n'est publié. Le cycle 09 est clôturé avec réserves. **INC-01 n'est pas formellement intégré/clôturé** au sens de la chaîne SFIA tant que PR readiness, GO PR, merge et QA-G4 ne sont pas réalisés. Aucun auto-GO de développement INC-02.

## État Git et preuves

- [Revue précédente V0.1](https://github.com/mcleland147/sfia-workspace/blob/b5d0e76210748806b218856c98f79eb4754d2f5a/projects/arena-5/08-qa-test/inc-01/qa-readiness.md) : jet et réserves préservés.
- Dépôt technique privé : `Ludo243/arena-five`. Référence initiale avant QA : `c7a5c49248dd9f5bcc2b2cc0974a98a67ed08da5`, candidat première recette `4e37e6a1f11006b359b423ee20569926800d9000`.
- Candidat final `delivery/inc-01` @ `10f57be0dcec60a7966ec927d262b783aff8e569`, ref distante vérifiée ; working tree propre selon Cursor. Main technique inchangé `f2cc520ba746c1eacc2c6e9358d39e9c1964b251` ; comparaison distante : 4 commits d'avance, 0 de retard, fichiers de code et recette uniquement dans ce dépôt. Aucun merge ni PR réalisé.
- [Handoff finalisation cycle 09](https://github.com/Ludo243/arena-five/blob/97b6e53893d0250faece1fb63ef6fd5d97ce8bc9/sfia-review-handoff/latest-chatgpt-review.md), 31 décembre 2026 16:55:11 CET, ref et blob `a087fae7a1f5c0a94b9a0dff77ddcb1a05ee2077` vérifiés. Review pack light, diff complet des 12 fichiers modifiés/créés, contenu relu lors de la revue. Handoff première recette `588c250b4d72aa75d4802d777704c1da2e9e8120` préservé.
- Résultats finaux déclarés : typecheck/lint/build OK ; Vitest 14 passés, Playwright 53 passés, 9 ignorés (mobile, scénarios passés sur desktop), 0 échec. Auth, PostgreSQL, Next.js et Mailpit locaux réellement utilisés avec données métier fictives. ChatGPT a vérifié Git et revu le rapport/diff ; il n'a pas réexécuté ces tests ni inspecté les captures locales.
- Après deuxième build, serveur Next.js redémarré et /connexion HTTP 200 sur localhost et 127.0.0.1 rapporté. Origine de recette recommandée localhost pour sessions et liens. Aucun cloud, SMTP externe, données réelles ou production.

## Couverture des cinq US

| US | Résultat |
|---|---|
| US-01 Connexion | Deux rôles actifs, refus profils absent/inactif, session absente, inscription et accès métier Data API interdits, anti-contournement ; validation manuelle groupée. |
| US-02 Récupération | Mailpit local réel, liens valide/invalide/expiré, changement de mot de passe puis connexion, refus d'accès direct avec session ordinaire et marqueur falsifié ; validation manuelle du flux, retest de non-régression après correction. |
| US-03 Déconnexion | Retour connexion, accès refusé après déconnexion, retour arrière navigateur, deux profils. |
| US-04 Planning | Horaires et état issus de PostgreSQL, trois terrains, D2, minuit, réservation 2 h regroupée et deux contiguës séparées, relecture périodique, aucun faux Libre sur erreur, affichage vide et chargement distincts. |
| US-05 Navigation | Jours, calendrier mois/année, retour aujourd'hui, date invalide, navigation rapide sans résultat obsolète rapportée. |

Le planning reste strictement en lecture seule. Actions métier des futurs lots non opérantes.

## Finalisation UX et Auth

- Le thème suit la préférence exposée par le navigateur lors de la première ouverture sans préférence stockée ; choix manuel Clair/Sombre prioritaire et mémorisé. Vérification du mode forcé Chrome par émulation CDP et observation runtime, pas comparaison exhaustive de pixels ; Aibō confirme les tests manuels et l'issue de la première ouverture.
- Récupération : destination fixe interne, preuve HMAC HttpOnly liée à l'utilisateur et à la session de recovery (claim AMR), expiration 15 min ; effacement lors de la connexion normale, déconnexion et réussite. Refus du marqueur simplement forgé ; unité test destination fixe. Retests Mailpit positifs. Le test E2E destination externe utilise un code invalide ; le test unitaire couvre la destination fixe. Ne pas surinterpréter un cookie supprimé comme preuve de consommation atomique.

## Réserves conservées

- Environnement fictif local, aucun claim de sécurité production, SMTP externe ou exploitation réelle.
- Récupération : pas de registre serveur de nonce consommé ; usage unique strict non prouvé en cas de rejeu de la même session de récupération durant la fenêtre de validité. La signature utilise un secret d'administration existant côté serveur en tant que matériau HMAC (pas pour effectuer une requête métier privilégiée) ; séparation des secrets de signature à améliorer avant tout usage réel. La réserve est explicitement portée à la revue locale ; ne pas étendre le périmètre ni assimiler le test à une preuve d'usage unique strict.
- 9 tests mobile ignorés avec justification desktop ; pas de revue exhaustive des 68 frames, expiration naturelle de session non démontrée ni coupure réseau physique ; erreur SQL contrôlée distincte d'une coupure réelle ; redémarrage du serveur après build.
- **Avant le premier lot d'écriture (INC-02)** : sécuriser le seed/reseed par identité exacte des fixtures (pas le préfixe métier partagé), atomicité et restauration, vérifier cohérence snapshot G07 et transactions des réservations concurrentes (CA-01) ; ni reset destructif ni fausse disponibilité. Qualifier tarif figé, confirmation et identification du client, origine et les conflits conformément aux sources. Pas de nouveau design ni refonte.

## Verdict et prochaine étape

**GO QA WITH RESERVES — QA-G3 validée ; cycle 09 clôturé dans son périmètre local.** Acquis : Aibō a déroulé les cas manuels, signalé une anomalie d'UX, vérifié le parcours de récupération et validé les retests. Aucun niveau SFIA attribué.

PR readiness puis GO explicite PR/merge sur le seul dépôt technique privé (branche dédiée vers son main), QA-G4 après merge et clôture de l'incrément. Approche proportionnée au projet fictif ; aucune autorisation de modifier le dépôt SFIA partagé hors documentation Arena Five. En suivant G02, prochain lot proposé : consultation détaillée des réservations puis création manuelle téléphone/accueil, avec contrat UX/architecture/backlog ciblé avant code. Paiements, annulation/déplacement, blocage et espace client hors de ce prochain périmètre par défaut ; décision Aibō séparée.

Sources : référentiel doc `docs/arena-5` @ `b5d0e76210748806b218856c98f79eb4754d2f5a`, méthode `main` @ `c3f8895804ab0df784f16fe27775430e6e675355` ; template, routage §§6.12–6.14, QA/Test Standard et Incremental Delivery Closure Standard (références pilotes), checklist §12.1/13.1 ; backlog V1.0, UX ciblée, G01–11, handoff final et validation utilisateur. Studio N/A. Publication documentaire consolidée en fin de cycle uniquement.
