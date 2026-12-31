# Arena Five — Cycle 08 Delivery / implémentation INC-01

[Projet](../README.md) · [Backlog INC-01 V1.0](../06-backlog/INC-01.md) · **V0.1 PROPOSÉE — DELIVERY READY WITH RESERVES (accès à la recette seulement)** · 31 décembre 2026 (Europe/Paris) · Standard · INC · Exercice fictif.

## Périmètre et mandat

Aibō a demandé le développement groupé des cinq US des deux EPICs puis a donné son GO pour versionner le socle technique et engager INC-01. Pas de micro-validation ni de documentation intermédiaire ; publication consolidée de la revue de fin d'exécution. Cursor exécute, ChatGPT contrôle, Aibō valide. Aucune modification du périmètre ni de l'architecture G01–G11. AP-01 : local, fictif, temporaire, sans cloud, service extérieur réel, coût engagé ou mise en production.

## Preuves et état Git

- Dépôt technique privé distinct `Ludo243/arena-five` ; main inchangé `f2cc520ba746c1eacc2c6e9358d39e9c1964b251`.
- Socle cycle 07 versionné et publié sur `setup/cycle-07` à `7fdc6db2deb83402c0b9933884c347aef2f747c1` (ref vérifiée par ChatGPT).
- Branche locale `delivery/inc-01`, HEAD au socle et modifications INC-01 non commitées selon le rapport, branche absente du distant (404). Pas de PR, merge ni publication du code INC-01.
- [Handoff Cycle 08, 31 décembre 2026 04:12–04:13 CET](https://github.com/Ludo243/arena-five/blob/31acfb0ae2745da4036024ccc54fd5e050dd27f8/sfia-review-handoff/latest-chatgpt-review.md) : ref distant vérifié `31acfb0ae2745da4036024ccc54fd5e050dd27f8`, blob `846736e8f508801b53c4d6fc5385955b0d4886e7`. Review pack full, mono-cycle, contenus des fichiers créés et diffs utiles disponibles (lockfile généré long non recopié, justification et taille fournies). Rapport concordant. Les preuves runtime sont rapportées par Cursor, pas réexécutées par ChatGPT ; captures non accessibles à ChatGPT dans ce handoff.
- Application signalée disponible sur localhost, port 3000 ; remplacement du processus Next.js après build et HTTP 200 sur /connexion déclaré. Supabase Auth, PostgreSQL, Mailpit réellement utilisés en local ; données fictives, aucune production.

## Couverture

| US | Implémentation déclarée et revue du code | Preuve / réserve |
|---|---|---|
| US-01 Connexion | Auth SDK SSR, profil actif, deux rôles, inscription désactivée | Tests accès/refus et privilèges SQL déclarés ; vérifier jeton client explicite, session devenue inactive/expirée |
| US-02 Récupération | Mailpit local, confirmation générique, réinitialisation par Auth | Parcours positif et code invalide testés ; expiration réelle, accès direct à l'écran avec session ordinaire et redirection canonique à vérifier |
| US-03 Déconnexion | Auth signOut et retour à connexion | Test gérant ; compléter collaborateur, absence de données après retour/arrière et échec éventuel de déconnexion |
| US-04 Planning | Sept tables métier/support dans schéma arena, rôle SQL lecture seule, plage Europe/Paris, états, regroupement, actualisation | Tests calcul/contraintes, E2E et erreur DB rapportés ; preuves runtime de contiguïté, état vide, chargement, perte du réseau et cohérence de lecture à compléter |
| US-05 Navigation | Jour/calendrier, date invalide, séquence de requêtes | Tests navigation de base ; changement mois/année et réponses concurrentes obsolètes à éprouver |

Tests déclarés : typecheck/lint/build OK, Vitest 13 passés ; Playwright 22 passés, 2 ignorés (récupération et intervalle testés sur desktop seulement) ; inscription publique 422 ; Data API 404/406 ; refus écriture et lecture clients pour rôle runtime ; Mailpit de bout en bout ; erreur SQL sans faux Libre. Validation humaine non effectuée. Contrat Figma extrait et 11 captures runtime listées ; comparaison partielle des 17 états/68 variantes, pas de verdict de fidélité exhaustive.

## Points de recette ciblés issus de la revue du contenu

1. **Auth :** `app/connexion/reinitialiser/page.tsx` et `lib/actions/auth.ts` acceptent toute session Auth valide pour modifier le mot de passe, sans distinction d'un parcours de récupération autorisé ; tester l'accès direct et l'expiration réelle, borner le passage récupération si nécessaire, harmoniser localhost/127.0.0.1 (cookies d'origine), vérifier la déconnexion des deux profils et les accès directs avec jeton client. Ce sont des conditions de recette, pas une preuve d'exploitation malveillante.
2. **Planning :** le test unitaire couvre la distinction entre deux réservations contiguës, mais le jeu runtime Beckham du bootstrap contient 16–17 h et 19–20 h (non contiguës). Vérifier en runtime deux réservations adjacentes, minuit, absence de données, chargement, échec réseau/serveur (la promesse d'actualisation n'a pas de catch côté composant), relecture après focus, navigation rapide, et ne jamais conserver une fausse disponibilité. La lecture SQL utilise trois requêtes parallèles plutôt qu'un snapshot explicitement commun ; vérifier au contract G07, sans sur-architecture ni anticipation des futures écritures concurrentes.
3. **Reproductibilité :** le bootstrap supprime actuellement toutes les occupations et les réservations préfixées AF- puis reconstruit le seed ; opération de fixture locale, à ne pas relancer sur une base d'autres données. Isoler les données seed, rendre la reprise non destructive hors fixture, vérifier la cible localhost/ports avant effet ; pas de reset global. Le guide doit distinguer démarrage normal et réinitialisation de recette.
4. **UX :** valider les parcours et états importants en desktop/mobile clair/sombre contre les frames sources. Ne pas exiger une inspection pixel à pixel de 68 variantes si les composants communs et états sont couverts ; ne pas revendiquer fidélité totale sans preuve.

## Verdict et prochaine étape

**DELIVERY READY WITH RESERVES — candidat à la recette, pas QA READY ni INC-01 validé.** Le rapport d'exécution et le code du handoff sont suffisamment documentés pour entrer en cycle 09, sous réserve de GO. La revue n'autorise ni nouvelle fonctionnalité ni modification architecturale. Recommandation : sécuriser un commit de référence et publier uniquement la branche technique dédiée après GO explicite, puis mener une seule recette groupée des cinq US et corrections nécessaires du lot. Aucun PR, merge, déploiement, nouvelle écriture métier ou cycle suivant engagé. Aucun niveau SFIA attribué ; prochain exercice : Aibō pilote les scénarios, challenge preuves et arbitre les anomalies.

Référentiel : `docs/arena-5` @ `a93165a8b56c9db24a2014213be853a7e868bdf5` et méthode `main` @ `c3f8895804ab0df784f16fe27775430e6e675355` vérifiés avant publication ; template SFIA et guide de routage §6.6/6.12, backlog, UX, G01–11, ADR-002 et handoff. Studio N/A. Publication documentaire seulement dans `projects/arena-5/`.
