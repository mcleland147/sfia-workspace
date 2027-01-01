# Arena Five — QA / validation INC-02

[Projet](../../README.md) · [Backlog V1.0](../../06-backlog/INC-02.md) · [Delivery V0.1](../../08-delivery/INC-02.md) · [Campagne manuelle](test-scenarios.md) · **V1.0 VALIDÉE AVEC RÉSERVES — GO QA (QA-G3, exercice local)** · 1er janvier 2027 (Europe/Paris) · Cycle 09 · Standard / INC.

## Décision de recette et portée

Aibō a demandé des cas de test reproductibles avec jeux de données pour toutes les fonctionnalités. Le plan de 40 cas a été publié (jet V0.1, commit `f6ddd56d29fe752717411177bb33a709c56c2fb4`). Il a déclaré « T01 — Test OK », puis : « J'ai globalement testé l'ensemble de l'appli, donc on considère que la recette est terminée et validée. »

Cette décision explicite vaut **acceptation fonctionnelle globale de l'application locale dans le périmètre INC-02**, non affirmation d'une exécution ligne à ligne des 40 scénarios. Un cas, T01, est explicitement OK sur déclaration du pilote ; T02–T40 n'ont pas de résultat individuel communiqué (ni KO ni OK présumé, aucun taux de réussite manuel calculable). Pas de référence réelle ni de capture fournie pour T01 ; conserver le plan pour les futurs retests.

Les preuves techniques de Cursor et la recette manuelle globale sont distinctes. Sur la base du verdict technique proposé et des réserves non bloquantes identifiées, la décision du pilote est enregistrée comme **GO QA WITH RESERVES (QA-G3) pour le candidat local testé**. Cycle 09 clôturé dans ce périmètre. Acceptation globale, sans acceptation individuelle documentée de chaque écart visuel ; toute réserve devenue bloquante ou modification ultérieure du candidat rouvre le contrôle approprié. Aucune autorisation implicite de commit/push technique, PR, fusion, production, ni clôture INC-02.

## État Git et preuve technique

- Doc : `docs/arena-5` @ `f6ddd56d29fe752717411177bb33a709c56c2fb4` avant ce jet. Méthode `main` @ `faa0c1c93047834b6ba301964efa7be4bdc1a65d` en lecture seule ; comparaison depuis `c3f8895804ab0df784f16fe27775430e6e675355` : six commits limités à Studio Next, aucun changement des références de méthode utilisées ni impact sur Arena Five. Studio N/A.
- Dépôt technique privé : main `3e3669eae235b3ae6800fffccb6a86c289942546`, vérifié. Branche locale `delivery/inc-02`, HEAD identique à main, working tree non commité et non staged selon Cursor ; ref distante `delivery/inc-02` non trouvée (404). État local actuel non observé directement. Handoff QA distant [rapport](https://github.com/Ludo243/arena-five/blob/81bb336d6e1972e0b48a98f5b36b26e47c51474b/sfia-review-handoff/latest-chatgpt-review.md), ref `81bb336d6e1972e0b48a98f5b36b26e47c51474b`, blob `0baf88d31bb069ddf97b7b16f1a0e8a5df41dd5d`, horodaté 01/01/2027 17:02 CET. Aucun handoff plus récent à la reprise.
- Review pack full contient les cinq fichiers modifiés dans la passe QA (`lib/blocking.ts`, `lib/actions/gestion.ts`, `components/planning/PlanningPanels.tsx`, `tests/inc02-delivery.test.ts`, `tests/e2e/inc02.spec.ts`). Rapport, données de preuve, sections de contenu et tests nommés vérifiés ; pas d'audit exhaustif du code complet ni de réexécution par ChatGPT.
- Résultats rapportés : 46 Vitest réussis (séquentiel), 65 Playwright réussis / 15 ignorés / 0 échec, lint/typecheck/build OK et serveur relancé avec connexion gérant OK. Total annoncé : 111 tests réussis, 15 ignorés. Non-régression INC-01 rapportée, pas de tests réels externes ni d'usage production.
- Invariants rapportés : empreintes avant/après identiques des 9 réservations historiques, 18 occupations, 3 clients ; tarifs historiques NULL inchangés, 3 blocages seed conservés, aucune donnée de campagne automatisée ni paiements/journal résiduels à l'issue de celle-ci. Cet état décrit la campagne Cursor, non l'état actuel après recette manuelle. Préserver les données de recette de l'utilisateur ; aucun reset/reseed.

## Couverture et résidus précédents

| US | Qualification technique rapportée par Cursor |
|---|---|
| US-06 Détail | actif, annulé, URL directe, refus sans session |
| US-07 Création | tarification serveur, durée et récapitulatif, refus de date invalide et incomplète |
| US-08 Modification | changement de durée, conflit et préservation de l'original, trop-perçu, refus date invalide |
| US-09 Annulation | conséquences affichées, dette séparée, dossier et historique conservés |
| US-10 Blocage | confirmation des impacts et refus de prévisualisation obsolète, même identifiant (horaire ou paiement changé) |
| US-11 Déblocage | détail, libération et non-résurrection |
| US-12 Encaissement | partiel/intégral, surpaiement, preuves idempotence/concurrence dans tests |
| US-13 Remboursement | suivi de la dette, écriture séparée, tests de payeurs distincts |
| US-14 Historique | auteur individuel, événements système, tests d'immutabilité |
| US-15 Notifications | simulation locale, révocation, tests de rappel canonique et replanification, isolation de l'échec simulé |

Rôles, accès refusé, navigation mobile et non-régression INC-01 : couverture ciblée selon le pack. Les trois réserves de sortie delivery demandant correction avant QA sont traitées selon Cursor : empreinte de preview US-10 vérifiée en transaction avant mutation, date invalide US-07/08/10 conservée/refusée côté UI et serveur, nettoyage borné aux identifiants/fixtures de campagne. Tests de non-régression nommés et observations fournis. Aucun échec fonctionnel bloquant constaté dans le rapport final.

## Réserves de sortie

| Réserve | Gravité / traitement |
|---|---|
| Détail mobile en tiroir plein écran plutôt que page, simplifications de tiroirs, densité du planning et format des montants | Mineure selon rapport : pas d'affirmation de fidélité visuelle exhaustive Figma ; format monétaire conforme au contrat français. |
| Historique mobile à 390 px : colonnes Auteur/Détail tronquées | Réserve UX non bloquante selon Cursor (liste et filtres utilisables) ; l'accessibilité réelle de l'information reste à vérifier si besoin ; pas d'affirmation de conformité visuelle forte. |
| 15 Playwright ignorés, couverture mobile partielle | Limite de preuve : certains scénarios prouvent le comportement desktop uniquement (création, URL, modif, blocage, date, refresh, états, recovery) ; aucune couverture exhaustive. |
| Vitest séquentiel à cause de l'empreinte Auth partagée | Environnementale : conserver `--no-file-parallelism` et le protocole d'isolation. |
| Réserves résiduelles INC-01 (recovery notamment) et frontières externes | Conservées ; local fictif seulement. Ni sécurité de production, ni paiement réel, ni délivrabilité SMS/e-mail. R2/R5, acompte distant et espace client hors périmètre. |
| Candidat non commité/non publié | Condition de transition : figer précisément le contenu testé avec contrôle local Cursor, autorisation distincte puis commit/push bornés et vérifier le candidat avant toute PR readiness. Ce n'est pas une anomalie métier et ne constitue pas un GO Git. |

Aucun changement de code ni retest local exécuté par ChatGPT. Les réserves restent visibles ; le pilote a validé globalement la recette, pas signé un résultat individuel par cas ni déclaré la production prête.

## Verdict et prochaine étape

**GO QA WITH RESERVES — QA-G3 validée pour le candidat local, cycle 09 clôturé.** Le candidat technique exact doit encore être figé et contrôlé avant cycle 13 PR readiness. Un changement de code par rapport au candidat testé impose une qualification et des retests proportionnés avant de transférer ce verdict. Après GO distinct : versionnement/publication sur branche privée dédiée, PR readiness, GO création PR, GO fusion, QA-G4 post-merge puis clôture INC-02 et capitalisation. Pas de PR ou merge automatique.

Acquis constaté : le pilote a pratiqué une recette fonctionnelle globale, demandé des jeux de données concrets, déclaré T01 OK puis arbitré la sortie QA. Lacune de preuve : restitution individuelle et captures non fournies ; prochaine pratique = contrôle du candidat et justification des réserves/gates Git. Aucun niveau SFIA attribué.

Sources : template canonique et routage cycle 09, QA/Test Standard / validation checklist, CKC QA/validation pilote (candidate, guidance sans autorité d'exécution), backlog et UX V1.0, rapport de delivery, dernier handoff, plan de recette et déclaration du pilote. Périmètre écrit : documentation Arena Five seule, publication de fin de cycle ; méthode, autres projets, main, données locales, dépôt de code intacts.
