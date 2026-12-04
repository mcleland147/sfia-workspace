# SFIA Studio Next — Socle de conduite native — Review Pack Full

- Date : 2026-12-04T02:59:25Z
- Cycle : 8 — Delivery / implémentation
- Profil : Critical
- Typologie : EVOL
- Méthode : SFIA v2.6
- Review pack : full
- Review Handoff Git : required
- Mode : publish-in-cycle
- Push : oui — L3 borné
- Verdict : READY WITH RESERVES

Instruction : avant de répondre à Morris, ChatGPT lit `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`, et confronte ce pack au diff local non commité sur `72509f5a`.

## Résultat

Le chemin nominal ne relance plus Nora parce qu'elle dit CONTINUE, qu'une URL est découverte, ou qu'un travail restant subsiste. Une réponse COMPLETE et suffisante clôt le travail. La réserve de restitution après un soft-stop d'enveloppe reste. Les plafonds 1M, 2M et 120, ainsi que `maxTurns`, ne sont pas relevés.

La délégation Agents as Tools n'est pas activée. Le gate mono-agent n'est pas franchi : les preuves sont déterministes, pas LIVE. Aucun commit produit.

## Git

| Élément | Valeur |
| --- | --- |
| Branche | `fix/next-cognitive-investigation-efficiency` |
| HEAD avant fast-forward | `7391b90ae93b25e12daae7383029458054b1a7f4` |
| HEAD après fast-forward, base de construction | `72509f5a51315a04254708654a8a5f799d8459c3` |
| origin/main | `d0544f44d8d9676dbe04682948f6daf90ec3a6a7` |
| Ancêtre | oui, fast-forward documentaire, arbre web identique `35d997da9a083c39a8d2fe50eff27a2abb09a1d8` |
| État avant modification | seul non suivi : `.tmp-sfia-review/` |
| Commit produit | aucun |
| SDK installé | `@openai/agents` 0.21.0 |

Le serveur DEV PID 6952 sert encore le build `WbRA397NzCIeK0Hi_0fLt`. Il n'a pas été redémarré. RECETTE PID 96312 inchangée. Ce diff n'est donc pas le code servi.

## Préflight

La décision du 04/12 et le contrat d'efficience v2.0 demandent de retirer les reconductions intellectuelles, sans supprimer les protections ni changer `maxTurns`. Le conducteur enchaînait jusqu'à 40 segments d'investigation, puis jusqu'à 12 tours automatiques tant qu'un travail restant ou une question déterminante subsistait. C'est le mécanisme de l'essai Equipéo. La protection d'enveloppe ne s'appliquait qu'entre ces segments. En n'ouvrant plus ces segments, un tour tient dans un Runner et son `maxTurns` actuel (2, 8 ou 8 selon le profil). C'est plus serré, pas une hausse. Le tour suivant relit les ressources cumulées du travail. Aucune calibration nouvelle n'est activée.

## Comportement livré

1. `runNoraCognitiveTurn` fixe `continueWork` à faux. Le Runner a déjà la boucle d'outils. Studio ne relance pas pour une frontière technique, une URL découverte ou `semanticContinueWork`.
2. La boucle automatique `SEGMENT_INVOCATION_LIMIT` (jusqu'à 12 tours, échéance de 1 700 s ou 3 000 s) est retirée.
3. Le conducteur, si un segment demande encore à continuer, n'ouvre un segment de plus que lorsque l'enveloppe fait un soft-stop et que des acquis existent : une restitution, pas une nouvelle investigation. Sinon il s'arrête.
4. L'empreinte de progrès ne décide plus d'une relance.
5. `resolveCognitiveWorkTerminalStatus` : COMPLETE et SUFFICIENT ferment le travail même si des chaînes de travail restant subsistent. Un COMPLETE contredit par une suffisance insuffisante, une question déterminante ouverte ou un périmètre exhaustif non couvert reste ouvert, sans relance.

Luna medium reste le départ. Une proposition de modèle n'ouvre pas une seconde génération dans le même tour. L'admission de continuité reste testée comme fonction, elle n'est plus appliquée par un second segment.

## Diff utile — terminaison

```
const sufficiencyEstablished =
  investigation?.sufficiency === "SUFFICIENT" ||
  qualification?.investigationSufficiency === "SUFFICIENT";
const blockingRemaining =
  necessaryRemaining && !(dispositionComplete && sufficiencyEstablished);
```

`blockingRemaining` remplace `necessaryRemaining` dans `contradictoryComplete` et `keepOpen`.

## Diff utile — tour

`continueWork` devient `false`. Le `while` qui rappelait `runConductorOnce` après `SEGMENT_INVOCATION_LIMIT` est supprimé. Un seul `runConductorOnce` reste.

## Diff utile — conducteur

Après un segment qui voudrait continuer, le conducteur évalue l'enveloppe. Soft-stop avec acquis et place restante : une phase `RESTITUTION_PHASE`, puis un segment. Sinon : arrêt. Le compteur de stagnation et le plafond local qui fabriquait `SEGMENT_INVOCATION_LIMIT` pour enchaîner ne sont plus le chemin nominal.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `web/src/domains/conversation/cognitive-conductor.ts` | arrêt de la reconduction intellectuelle |
| `web/src/domains/conversation/cognitive-conductor-terminal.ts` | clôture si suffisant |
| `web/src/domains/conversation/run-nora-cognitive-turn.ts` | un seul passage conducteur |
| `web/tests/unit/cognitive-conduct-boundaries.test.ts` | l'oracle R01 attend COMPLETE |
| `web/tests/unit/ml5-c16-cognitive-integration.test.ts` | un segment ; admission de continuité appelée à part |
| `web/tests/unit/ml5-luna-first-allocation.test.ts` | le départ reste Luna medium |
| `web/tests/unit/ml5-web-initial-qualification-continuity.test.ts` | pas de seconde génération pour ouvrir une URL |
| `architecture-technique/conducteur-cognitif-et-production-nora.md` | note as-built |
| `construction/delivery-history.md` | entrée locale sans SHA |
| `construction/chantiers-actifs/suivi-realisation-gouvernee-et-resultats-ml5.md` | checkpoint |

`git diff --stat` : 10 fichiers, +106 / −196 après la note de suivi. Aucun fichier créé. `git diff --check` vide.

## Validations

Exécutées, toutes vertes :

- `cognitive-conduct-boundaries`, `ml5-c16-cognitive-integration`, `ml5-c2-c4-restitution-conductor`, `ml5-web-initial-qualification-continuity`, `ml5-a5-cognitive-conductor-terminal`, `ml5-c15-cognitive-conductor`, `consultation-evidence-integration`, `ml5-cognitive-completion-abcd`, `ml5-cognitive-envelope-and-continuity`, `ml5-luna-first-allocation`, `ml5-cognitive-resource-suspend-turn`.

`tsc --noEmit` : 18 erreurs, toutes dans des tests historiques hors de ces fichiers. Aucune dans le conducteur, le tour ou la terminaison.

Non exécutées : `next build`, tests PostgreSQL, navigateur, LIVE. Le binaire servi n'a pas changé.

## Fake / Real

Preuve : déterministe, transport substitué par les tests qui injectent `generateReply` ou `runSegment`. Le SDK 0.21.0 est installé ; ce cycle ne l'a pas réexécuté sur un nouveau scénario d'agent.

Non prouvé : jugement réel, choix d'outils, latence, coût, coupure de transport sur le nouveau code, qualité de la synthèse Equipéo.

Claims autorisés : IMPLEMENTED, DETERMINISTIC PROVEN pour l'arrêt de reconduction et la clôture suffisante. Interdits : READY FOR REAL, BEHAVIOR PROVEN, EFFICIENCY VALIDATED, ADOPTED.

## Gate mono-agent et délégation

Le socle nominal est construit localement et couvert par les tests ci-dessus. Il n'est pas qualifié en LIVE. La capacité 2 n'est pas commencée : pas d'`Agent.asTool`, pas de spécialiste, pas de changement d'egress. Le contrat demande la revue de cette référence avant d'activer la délégation.

## Réserves

- Le code n'est ni commité, ni servi, ni construit par `next build`.
- Une investigation qui dépasse `maxTurns` du profil s'arrête dans le Runner. Les seuils ne sont pas relevés. Si un cas utile ne tient plus, c'est un arbitrage de calibration, pas une hausse faite ici.
- Une disposition CONTINUE laisse le travail ouvert pour un tour ultérieur du Pilote. Ce n'est plus un exécuteur automatique.
- La récupération d'un ACK perdu n'a pas été rejouée au navigateur.
- Les tests d'allocation à deux segments décrivaient l'ancien mécanisme. Ils vérifient maintenant l'admission initiale et, à part, la fonction de continuité.

## Décision Morris

Recevoir ou non cette référence mono-agent. Un GO distinct reste nécessaire pour la délégation, pour un LIVE, et pour le commit produit. Aucune promotion.

## Git Review Index

- base branch : main `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
- HEAD avant : `7391b90ae93b25e12daae7383029458054b1a7f4`
- HEAD après : `72509f5a51315a04254708654a8a5f799d8459c3` plus le diff local non commité
- fichiers modifiés : les 10 chemins ci-dessus
- fichiers créés : aucun
- commits créés : aucun sur la branche produit
- tests : unitaires listés, verts
- décisions Morris requises : réception du socle, puis délégation, LIVE et commit
- review pack : full
- réserves : voir ci-dessus

## Couverture du pack

- réinitialisé : oui
- niveau : full
- stub final : absent
- created files full content : not applicable
- modified sections : les diffs utiles ci-dessus
- synthesis only : no
- review pack verdict : complete

## Verdict

READY WITH RESERVES

Nora conduit dans un seul passage de Runner. Studio ne relance plus l'investigation à sa place. La délégation et la preuve LIVE restent devant.
