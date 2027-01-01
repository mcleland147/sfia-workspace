# Arena Five — QA-G4 post-merge INC-01

[Projet](../../README.md) · [QA-G3 V1.0](qa-readiness.md) · [Clôture INC-01](../../08-delivery/INC-01-closure-report.md) · **V1.0 VALIDÉE — QA-G4 OK WITH RESERVES** · 1er janvier 2027 (Europe/Paris) · Cycle 14, Standard / INC.

## Décision et preuve

Aibō a autorisé la fusion de la PR technique #1 par « ok go », puis la recette QA-G4 par « ok go ». Après la revue du handoff, ChatGPT a recommandé la clôture avec réserves. Aibō a donné « go » à la demande explicite « GO clôture documentaire et capitalisation de l'INC-01 ? ». Ce GO valide la sortie QA-G4 et la clôture pour le seul exercice local fictif, pas une mise en production ni le prochain incrément.

- [PR technique #1](https://github.com/Ludo243/arena-five/pull/1) : merged, squash merge ; ancien main `f2cc520ba746c1eacc2c6e9358d39e9c1964b251`, candidat `10f57be0dcec60a7966ec927d262b783aff8e569`, nouveau main `3e3669eae235b3ae6800fffccb6a86c289942546` (refs GitHub contrôlées).
- Arbre identique candidat/main : `407f19b0701aa130c169e9a5825365b1a2a11733`. Candidat conservé sur `delivery/inc-01`. Aucun cleanup forcé.
- [Handoff Cycle 14](https://github.com/Ludo243/arena-five/blob/70b003c16b39810d4276530f6549c4cb0c88d85b/sfia-review-handoff/latest-chatgpt-review.md), 2027-01-01 11:50:16 CET, blob `399decbb6c5be7010ae3ff06dec081651710d64f` ; ref distante et contenu relus. Le pack indique une publication initiale antérieure ; le tip vérifié fait foi. Review pack light, mono-cycle, complet ; aucun fichier projet créé/modifié.
- Cursor rapporte le main local mis à jour en fast-forward, HEAD égal à origin/main, working tree propre, branche source conservée ; ChatGPT a vérifié les refs distantes, la PR et l'identité des arbres, pas réexécuté la recette locale.

## Non-régression

| Contrôle | QA-G3 | QA-G4 (Cursor) |
|---|---|---|
| Typecheck, lint, build | OK | OK |
| Vitest | 14 passés | 14 passés |
| Playwright | 53 passés, 9 ignorés, 0 échec | 53 passés, 9 ignorés, 0 échec |
| Services et données | Local fictif | Loopback uniquement ; fixtures initiales et finales : 9 réservations, 3 blocages, 18 occupations ; horaires et droit SELECT rétablis |
| Connexion | Deux rôles validés | Comptes fictifs contrôlés, mot de passe gérant préservé et collaborateur restauré selon Cursor |
| Runtime | Serveur relancé après build | Erreur 500 après build, instance remplacée ; /connexion HTTP 200 sur localhost et 127.0.0.1 rapporté par Cursor et confirmé par le message de reprise |

| US / transverse | Couverture rapportée |
|---|---|
| US-01 Connexion | Gérant/collaborateur, identifiants invalides, profil inactif/absent, accès sans session, Data API fermée, inscription désactivée |
| US-02 Récupération | Mailpit local, lien valide/invalide/expiré, refus session ordinaire et marqueur forgé, destination externe refusée (test négatif à code invalide et destination fixe couverte en unité) |
| US-03 Déconnexion | Deux rôles, accès ensuite refusé, retour arrière |
| US-04 Planning | Trois terrains, horaires, contiguïté, minuit, chargement, erreur sans faux Libre, état vide, lecture seule ; la date de recette détaillée reste le 8 janvier 2027 |
| US-05 Navigation | Jours, calendrier mois/année, retour aujourd'hui, date invalide, navigation rapide |
| Thème | Préférence système initiale, priorité et persistance du choix manuel, Auto Dark émulé |

## Écarts et réserves acceptés

- Environnemental : le 1er janvier 2027, les fixtures du « jour courant » restent au 31 décembre 2026 ; pas de reseed autorisé. Le vendredi 8 janvier 2027 reste seedé. Le test collaborateur « même source » s'appuie sur les libellés, dont la légende : sa preuve est partielle, pas une comparaison indépendante et exhaustive des occupations.
- Environnemental : relance de Next.js après build ; HTTP 200 aux deux origines rapporté. Pas de nouveau code ni de fix.
- Mineures en exercice : 9 scénarios mobile non répétés, couverts desktop ; comparaison visuelle des frames non exhaustive ; expiration naturelle et coupure réseau physique non démontrées.
- Récupération : absence de consommation serveur atomique d'un nonce et séparation du secret HMAC non réalisée. Acceptée uniquement comme risque résiduel du contexte fictif local ; ne pas la qualifier de mineure pour un usage réel. Avant tout usage réel, revoir ces mesures et réaliser une recette sécurité adaptée.
- Avant première écriture métier : isolation exacte et atomicité/rollback des fixtures, cohérence snapshot G07 et transaction/concurrence CA-01 ; hors scope INC-01, gates du prochain lot.

**Verdict : QA-G4 OK WITH RESERVES, sans régression bloquante rapportée.** Pas de claim production ni de nouvelle validation visuelle exhaustive. Documentation consolidée dans la branche d'exercice autorisée, sans PR documentaire sur main partagé.

Sources : référentiel doc précédent `71d1c04efad632cd3af8dd034816eb4f814ff18a`, méthode `c3f8895804ab0df784f16fe27775430e6e675355` — template cycle §6.12, §7 et §9, routage §§5.11/6.12–6.14, QA/Test Standard / D-008, checklist §13/13.1, closure standard et handoff.
