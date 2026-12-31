# Arena Five — QA / validation INC-01

[Projet](../../README.md) · [Backlog](../../06-backlog/INC-01.md) · [Delivery](../../08-delivery/INC-01.md) · **V0.1 PROPOSÉE — revue de fin de recette, validation finale en attente** · 31 décembre 2026 (Europe/Paris) · Cycle 09 · Standard · INC · Exercice fictif.

## Périmètre et preuves

GO Aibō (« ok go ») pour versionner le code, réaliser une seule campagne des cinq US et corriger les anomalies dans ce lot. Aucun GO de clôture, PR ou merge. Pas de changement d'architecture ni de fonctionnalité supplémentaire. Local fictif seulement.

- [Handoff Cycle 09](https://github.com/Ludo243/arena-five/blob/588c250b4d72aa75d4802d777704c1da2e9e8120/sfia-review-handoff/latest-chatgpt-review.md), 31 décembre 2026 13:12:46 CET ; branche distante et blob `637114a14cb97482aadb26f12cef90193b6968e4` vérifiés. Pack full, mono-cycle, diff complet des corrections ; fichiers du candidat accessibles dans le dépôt privé.
- Référence avant corrections : `c7a5c49248dd9f5bcc2b2cc0974a98a67ed08da5`, candidat publié sur `delivery/inc-01` à `4e37e6a1f11006b359b423ee20569926800d9000`. Ref et liste des fichiers du commit contrôlées. Main technique inchangé `f2cc520ba746c1eacc2c6e9358d39e9c1964b251`. Aucune PR/merge.
- Typecheck, lint et build OK selon Cursor ; Vitest 13 passés ; Playwright 44 passés, 8 ignorés (scénarios exécutés sur desktop, redondants sur mobile), aucun échec déclaré. Tests exécutés sur les services locaux réels avec données fictives. ChatGPT a contrôlé le handoff et les fichiers Git, n'a pas réexécuté les tests ni vu les captures locales.
- Après build, redémarrage du serveur Next.js ; HTTP 200 sur /connexion avec localhost et 127.0.0.1 rapporté par Cursor et confirmé par le message de l'utilisateur. Origine recommandée pour le parcours complet : localhost (cookies et liens Mailpit), pas de conclusion de parité complète entre les deux origines.

## Couverture et corrections déclarées

| US | Résultat de recette Cursor / contrôle ChatGPT |
|---|---|
| US-01 Connexion | Deux rôles, refus profil invalide, désactivé et session supprimée ; Data API refusée avec anon et JWT gérant ; inscription désactivée. Expiration naturelle de session non démontrée. |
| US-02 Récupération | Mailpit, lien positif, invalide et vieillissement contrôlé du lien ; refus de session ordinaire dans scénario nominal, nouveau mot de passe puis restauration du compte. Marqueur de récupération et redirection à sécuriser (voir ci-dessous). |
| US-03 Déconnexion | Deux rôles, retour arrière sans planning, accès refusé après déconnexion. |
| US-04 Planning | Bords minuit, réservation 2 h regroupée, deux réservations contiguës, vide/chargement/erreur sans faux Libre, rafraîchissement 30 s. Erreur SQL simulée par retrait SELECT puis restauration, pas de coupure réseau réelle. |
| US-05 Navigation | Jours, mois, année, aujourd'hui, date invalide, navigation rapide ; conformité rapportée. |

UX : 17 états desktop clair et variantes pertinentes comparés ; 68 frames non vérifiées pixel par pixel ; correction maintien e-mail après échec et libellé de date long ; captures runtime locales non consultables par ChatGPT. Aucun verdict de fidélité exhaustive.

## Réserves et décision de revue

Le verdict Cursor est **GO QA WITH RESERVES**. Les tests fonctionnels rapportés et la publication du candidat permettent la validation utilisateur locale. Accepter le périmètre fictif, les répétitions mobile ignorées justifiées, le redémarrage après build et l'absence de preuve de production ; conserver les limites UX, expiration réelle de session et coupure réseau clairement tracées.

Revue complémentaire du code au SHA candidat :

1. **Récupération / redirection (à traiter avant clôture définitive).** Le callback accepte un chemin libre commençant par une barre oblique ; la construction d'une URL relative ne garantit pas dans tous les cas une destination interne. Le marqueur de récupération HttpOnly vaut simplement 1, n'est pas signé ni lié à la session récupérée et n'est pas explicitement effacé lors d'une connexion ordinaire ou déconnexion. Le test négatif couvre l'absence de marqueur en session ordinaire, pas son intégrité ni son cycle de vie. Fixer la destination à la route interne prévue ; utiliser une preuve de récupération vérifiée côté serveur liée à la session, expirante et à usage unique ; effacer le marqueur aux transitions appropriées. Retester le parcours nominal et les refus. Ce constat est une anomalie de conformité applicative, pas une preuve de prise de contrôle de compte.
2. **Reproductibilité avant les futurs lots d'écriture.** Le bootstrap normal n'efface plus toutes les occupations ; cependant `db:reseed` identifie les réservations fictives via préfixe AF- (également utilisé par les exemples de référence métier) et n'encapsule pas toutes les suppressions/réinsertions dans une même transaction. Isoler précisément les fixtures et rendre l'opération atomique avant d'introduire des réservations utilisateur ; ne pas relancer reseed sur des données non qualifiées. Le code de lecture utilise BEGIN READ ONLY, qui ne prouve pas à lui seul un snapshot identique entre requêtes ; vérifier l'isolation/cohérence G07 avant les écritures concurrentes. Pas de refonte.

**Verdict proposé ChatGPT : candidat testable — GO QA WITH RESERVES sous réserve de correction ciblée de la récupération avant validation définitive.** Pas de NO-GO à la prise en main manuelle, mais aucune acceptation implicite de l'écart de sécurité. QA-G2 rapporté ; décision QA-G3 par Aibō après correction, revue et validation humaine. Pas de PR, merge, QA-G4, clôture formelle ni INC-02 engagé. Aucun niveau SFIA attribué.

## Validation humaine courte

Ouvrir localhost, se connecter via les deux profils fictifs, vérifier la grille au 8 janvier 2027, naviguer dans le calendrier et basculer thème, se déconnecter ; vérifier également le flux Mailpit. Identifiants de recette conservés hors documentation. La validation porte sur le lot uniquement.

Sources : référentiel documentaire `docs/arena-5` @ `6c48302fe72d79f97d2f7bb8a09b1299ba2a9c44`, méthode `main` @ `c3f8895804ab0df784f16fe27775430e6e675355` ; template, routage §6.12, QA/Test Standard §7/10, checklist et CKC QA candidate, backlog V1.0, UX ciblée, G01–11 et ADR-002. Studio N/A. Publication documentaire de fin d'exécution uniquement, sans publication de secret ni de contenu code privé dans le référentiel documentaire.
