# As-built — réception RECETTE du Journal (05/12/2026)

Morris reçoit en RECETTE `bcb9365d` / `yXK9mZxCEnv10DppuYQrI`. Le parcours observé conserve les documents, le dépliage et la navigation. Le tour Equipéo de refus n'a pas été rejoué. N03 n'est pas reçu.

# As-built — réception fonctionnelle bornée du Journal (05/12/2026)

**DEV ACCEPTED WITH RESERVES — JOURNAL SEMANTIC CONSISTENCY**, réception bornée prononcée par Morris le 05/12/2026 sur `8381029883d8db4973434b32eb27ca1a71ff5426`, build DEV `lES-9GAY23NbNuye9uBQm`. [Handoff livraison DEV](https://github.com/mcleland147/sfia-workspace/blob/be59c0a80fdc2c3427b21f39a75a1a70bb544d0c/sfia-review-handoff/latest-chatgpt-review.md).

Observations : ouverture de la contradiction dans le sous-sujet, continuité, résolution sur message Pilote, correction du scénario et consolidation du parent sur demande ; navigation exacte après envoi validée par Morris. Dernier tour : production LIMITÉE (4 succès, 1 refus), sans annulation du succès de la synthèse. Contradiction absente de la vue ouverte après résolution ; historique DB non confirmé. Pas de migration. Réserves : motif du refus, provenance documentaire par ID et couverture non exercée ; voir dossier de qualification. RECETTE non livrée à ce checkpoint.

# As-built — restitution et navigation (05/12/2026)

Complément du candidat `c572680c`. Le Journal continue d'afficher la relation admise du sous-sujet. La phrase du tour ne présente plus cette relation comme échouée lorsqu'une autre relation, sur un autre sujet, est refusée. Une révision sans provenance établie ne clôt rien. Le lien vers un message exact n'est plus ramené en bas par un envoi antérieur. Pas de migration. Le dépliage des acquis est inchangé.

# As-built — qualification et message exact (05/12/2026)

Complément du candidat `ae6709af`. Le Journal continue d'afficher les relations admises. La lecture approfondie d'un sujet les restitue aussi. Une résolution factuelle exige une source du Pilote ou une révision documentaire qui n'est pas produite par Nora. Le lien « Ouvrir ce message exact » ouvre Travail sur ce message. L'ouverture classique du fil reste en bas. Le dépliage des acquis longs est inchangé. Pas de migration.

# As-built — cycle de vie des relations (05/12/2026)

Complément du candidat `a9e335c3`, même branche. La clôture d'une contradiction est un événement `KNOWLEDGE_RELATION_RESOLVED` seulement si Nora la qualifie FACTUAL et cite une source accessible. Le dépliage des acquis n'est pas rouvert. Pas de migration. N03 bloqué.

# As-built — cohérence sémantique du Journal (05/12/2026)

Les contradictions du Journal ne sont plus calculées par recouvrement de mots. Elles proviennent d'une qualification Nora admise, historisée dans les événements de sujet déjà existants. Une synthèse compatible n'est plus refusée par ce calcul. Un acquis n'est remplacé que si Nora désigne celui qu'il corrige. Le dépliage d'un acquis long n'affiche plus l'extrait et le texte intégral en même temps. Pas de migration. N03 reste bloqué. RECETTE inchangée.

# As-built — hauteur des espaces Documents Nora (05/12/2026)

Morris a constaté en RECETTE Procura que la bibliothèque et la lecture s'arrêtaient avant le bas de l'espace principal. La grille était tenue à 634 px et le corps de lecture à 560 px. Le correctif fait occuper aux panneaux la hauteur restante du shell, avec défilement interne. Les proportions 70/30, les actions et les parcours métier sont inchangés. Figma n'était pas disponible dans cette session. La référence utilisée est le contrat Git de la page 08 et le delta explicite de Morris. Réception visuelle Morris prononcée le 05/12/2026 sur le candidat livré `131f4eac` (RECETTE `XMT3gYy4lti5CIgYu3bWO` rapportée). Réception bornée de la hauteur documentaire ; Figma non consulté, suite Playwright Documents non rejouée, comparaison longue à vérifier. Aucune adoption. [Handoff UX](https://github.com/mcleland147/sfia-workspace/blob/cf13e298e25a2e49098542d340f316bcf83b1941/sfia-review-handoff/latest-chatgpt-review.md).

# As-built — Ensemble 06 / Journal V4 + Bibliothèque Documents

Complément 28/11/2026, base `5b9fcfd0`. Une révision dont le titre contredit le titre canonique est refusée avant scellement (`TITLE_IDENTITY_MISMATCH`). Le titre déjà conservé n'est pas réécrit. Le numéro de révision reste celui attribué par le propriétaire. Les titres historiques, y compris un « V1 » métier, restent affichés tels quels.

# As-built — Ensemble 06 / Journal V4 + Bibliothèque Documents

| Métadonnée | Valeur |
|---|---|
| Date | 20/11/2026 |
| Branche candidate | `sfia/next-ensemble06-journal-docs-recette-20261120` |
| Code commit recetté | `7a13d7deec488bf62881eec11b5658c45c02c5b0` |
| Tree code | `2bb984969be6597b76baddb7a3c724ef8dcf22fa` |
| Tree `web/` | `e61a98f4ba84572386051acd54ba94d4b1aa6c48` |
| Tip local pré-consolidation docs | `aa568cfab37bec1922b2a6886c621dc7d9d37088` |
| RECETTE URL | `http://127.0.0.1:3200` |
| BUILD | `t4pjnrn3wGVHZEjhiw6yH` |
| DB | `sfia_next_recette_ml4` @:5434 · migration **014** préexistante |
| Versioning | **NO RELEASE** / STABLE NOT AVAILABLE |
| UAT | `validation-qualite/ensemble-06-recette-utilisateur-20261120.md` |

## Comportement réellement implémenté

1. **Journal V4** — Sujets et Décisions ; lecture 40/60 ; agrandissement ; deep-link Journal→Travail (message / révision citée) ; projection D6 sans mutation d'autorité.
2. **Bibliothèque Documents** — sélection ≠ ouverture ; lecture seule ; historique Courante/Historique ; comparaison ; ouverture dans Travail 50/50.
3. **Nora / D4** — un seul fil ; focus documentaire ; proposition scellée (`pdoc`/`hauth`) ; confirmation historique explicite ; conservation explicite ; pas de D4 REVISE silencieux ; reload candidat.
4. **Invariants** — pas d'édition manuelle Projet Documents ; pas de publication Git/D9 implicite ; D6 reste autorité des décisions ; isolation pilote/projet.

## Non-couvert / réserves

DOC-TECH-15 NOT RUN · DOC-TECH-16 PARTIAL · Journal R-01…R-11 · Sas KNOWN GAP · F2/responsive non exhaustifs · LIVE/REAL globale NOT PROVEN.

## Références

- As-built Journal historique : `as-built-ensemble-06-journal-20261119.md` (ne pas réécrire).
- Handoff RECETTE : `sfia/review-handoff@3bc3af40` blob `3724604c…`.

## 2026-11-28 — cycle documentaire reproductible (lot 1, DEV local)

Section factuelle du candidat de finalisation. Elle ne remplace pas les preuves historiques ci-dessus. Base `0ae9e1f7aaee3658eb3e9a135523e83a72631b31`. Pas de migration. RECETTE non touchée.

1. Après une conservation `AVAILABLE` qui renvoie l'identifiant de révision, le focus de travail aligne la source et la tête observée sur cette révision, et retire le candidat ainsi que l'autorisation historique. Une sauvegarde sans identifiant, un autre document, ou un statut autre que `AVAILABLE` ne rebasent pas le focus.
2. La visionneuse d'une proposition affiche le corps du candidat, sans identifiant de révision durable, et invalide une lecture D4 encore en vol. Si le corps manque, l'ancienne version n'est pas affichée à la place. Une proposition n'est reconnue que si l'identifiant du candidat, le document et le corps affiché correspondent. Un texte identique porté par une révision durable reste une révision.
3. Le bandeau « version plus récente » ne s'appuie plus sur le seul mode `exact`. Une référence exacte qui est la tête D4 est courante. Une tête inconnue est « non vérifiée ». Une autre version consultée pendant qu'une proposition existe reste distincte, et la proposition peut être réaffichée.
4. Un résultat documentaire tardif ne met à jour que le document encore sélectionné par ce tour. Il ne remplace pas le focus ou la visionneuse d'un autre document, et ne rouvre pas une visionneuse fermée par le Pilote. Les messages, le pilotage et les autres effets du tour restent appliqués. Une restauration de candidat abandonne si le projet, le document, le candidat ou la génération de visionneuse ont changé. Une conservation dont l'identifiant de révision manque, ou dont l'accusé est perdu, ne choisit pas une tête.
5. Une vraie base historique continue d'exiger la confirmation serveur. `BASE_STALE`, le conflit de tête et l'idempotence de conservation ne sont pas assouplis.
6. Le titre métier n'est pas réécrit, et Equipéo n'est pas renommé. Une proposition déjà consommée n'a pas de nouvel état durable : le libellé générique « propositions expirées » des choix non actionnables reste hors de ce lot.
7. Complément du 28 novembre, après le candidat `30d59851`. Une restauration de candidat en erreur ou en exception ne modifie la proposition, le focus et le statut que si elle vise encore le même projet, le même document et le même candidat. Une conservation sans numéro de révision conserve l'identifiant écrit et laisse le numéro inconnu. Une résolution de tête arrivée après une autre sélection, un autre projet ou une fermeture ne remplace pas le contexte le plus récent et n'envoie pas la demande de confirmation historique.
