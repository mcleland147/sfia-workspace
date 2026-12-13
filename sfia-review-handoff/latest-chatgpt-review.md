# SFIA STUDIO NEXT — Review Pack FULL

Date : 2026-12-13 10:40 CET
Cycle : N07 cycle 2 — production et persistance du bilan de réalisation
Type : 8 — Delivery / implémentation
Profil : CRITICAL
Typologie : EVOL / INC
Review Pack : FULL
Review Handoff : required / publish-in-cycle

## 1. Décision Morris et périmètre

Morris a accepté le cycle 1 avec réserves et a ouvert le cycle 2.
Base du cycle : `6c221e8f733711545b0d58c2041d87454b4b8cbf`.
Candidat publié : `c43f7c3a84b16a3c4b77b66b2334c602a7139221`.
Branche : `feat/next-realization-bilan`.
Base main : `3532536d2a224611e99ea77f83d17d3880c1f7ca`.
Arbre web du candidat : `32570685dc515580654ad2a5e8495f02155bc253`.

Le cycle contient deux ensembles. L'ensemble A finalise le socle de consultation. L'ensemble B produit, enregistre et relit le bilan canonique. Le cycle 3, N08, la refonte UX, la migration, la PR, le merge, RECETTE, STABLE et la release sont hors périmètre.

Résultat visé : le Pilote demande à Nora, dans la conversation ordinaire, un bilan d'une réalisation Cursor. Nora identifie la cible, consulte les sources, produit cinq textes. Studio les enregistre sous D8 sans qualification métier préalable. Le même bilan se relit, se complète et se rectifie.

## 2. Git Truth

Remote : `https://github.com/mcleland147/sfia-workspace.git`.
HEAD local et `origin/feat/next-realization-bilan` : `c43f7c3a84b16a3c4b77b66b2334c602a7139221`.
Push fast-forward : `6c221e8f..c43f7c3a`.
`origin/main` : `3532536d2a224611e99ea77f83d17d3880c1f7ca`.
La branche documentaire V0.13 n'a pas été mergée.
Aucun amend, aucun rebase, aucun merge de main.
Arbre de travail après le commit : seul `.tmp-sfia-review/` est non suivi.
Commit : `feat(next): record a canonical realization bilan without a studio verdict`.
20 fichiers, +901 / −59.

URL : https://github.com/mcleland147/sfia-workspace/commit/c43f7c3a84b16a3c4b77b66b2334c602a7139221

## 3. Sources lues et appliquées

Processus : guide de routage et template d'exécution SFIA v2.6, blobs cités par le mandat, non modifiés.
Gouvernance ENV-01 blob `5d5fa3e50b10060bf9161bac5d22e6650819c477` et versioning blob `8bc93e0fafac0f981c446e978a37f5f93d183875`, lus depuis main, non modifiés.
Dossier V0.13 : branche `docs/next-realization-bilan`, commit `c7b1e76f31f733a8503f1a7bf7515109dd8e0bf6`, blob `080005b47a45807fa921ff051931cc6896834a0e`. Non mergé. Sections 4.8, 5.1, 5.2, 5.3, 5.3.5, 5.4 et 6 utilisées comme référence de construction.
Décision du 12/12 sur les restitutions obligatoires : le Review Handoff métier n'est plus incomplet pour un titre libre.
`web/src/db/schema.ts` lu, non modifié. Une ligne `realization_qualifications` par tentative, `attemptId` unique, `verdict` non nullable défaut `INDETERMINATE`, `noraAnalysisMarkdown` nullable.

## 4. ENV-01 et versioning

Verdict : ENV ROUTING COMPLETE.
DEV : `127.0.0.1:3100`, PID `64071`, `next-server` 15.5.29. Ce processus a été démarré sur les sources `6c221e8f`. Il n'a pas été redémarré. Il ne sert pas le candidat `c43f7c3a`.
RECETTE : `127.0.0.1:3200`, PID `43309`, inchangée. SHA servi `fe90fc85`. BUILD servi `CFfpaMBzm6E9HZ0O0Z2fd`.
STABLE : NOT AVAILABLE.
Version technique : `0.0.0-dev`, source `web/src/lib/product-version.ts` préservée.
Version produit : non attribuée. NO RELEASE. NOT ADOPTED.
Schéma : `032_human_expression_anchor`. Aucune migration.
Agents SDK déclaré : `@openai/agents` `^0.21.0` dans le lock Next. Aucun appel fournisseur LIVE.
Build de production isolé du candidat : `4bqgZ75ugCVSnXnEaL8gK`, répertoire `/tmp/sfia-n07-c2-web`. Ce BUILD_ID n'est pas celui du processus `next dev`.
Tests PostgreSQL : base isolée `sfia_next_e2e` via le setup vitest. DEV et RECETTE non ciblées.

Limite : les sources publiées et les sources servies par le PID 64071 sont distinctes jusqu'à un redémarrage DEV contrôlé. Ce redémarrage n'a pas été fait, pour ne pas interrompre la session DEV en cours.

## 5. Gate interne A

A1. Continuation D8 raccordée. PASS, avec la portée suivante.
`readRecordedRealization` note une frontière lorsque la lecture est partielle et que le solde restant est inférieur à 8 000 caractères, ou lorsque l'enveloppe JSON dépasserait la réservation. L'identité est `realization:{attemptId}:{part}` ou `realization:{attemptId}:production:{path}`. L'empreinte est le SHA-256 du contenu lu. L'offset est l'offset de reprise. Deux productions d'une même tentative ne partagent pas cette identité.
L'extension exige une frontière enregistrée, la même empreinte, et l'offset exact. Elle est refusée si le solde peut encore payer la page demandée. La borne de huit pages n'a pas été relevée. Ce n'est pas une politique Morris.

A2. Comptabilisation. PASS sur les chemins corrigés.
`chargeReturnedPayload` ne renvoie plus le payload quand le solde ne peut pas le payer. Il renvoie un refus sans contenu, `charsCharged` 0.
`settleTextConsultation` rembourse le reliquat quand la page ne tient pas, et note la frontière. Il ne consomme plus ce reliquat jusqu'à zéro.
L'index d'une production et l'absence d'un chemin débitent un appel, puis le volume réellement renvoyé. Un solde nul ne livre pas l'index.
Une liste dont la charge est refusée n'est pas journalisée comme découverte.

A3. Provenance. PASS sur le lecteur de réalisation.
La couverture vient du résultat D8 : PARTIAL, CONSULTED ou COMPLETE, NOT_FOUND repris en DISCOVERED, sinon DENIED. Elle ne dépend plus du solde de caractères restant.

A4. Droits, annulation, frontières. PASS sur le code inspecté.
Les spécialistes restent exclus de l'extension, des lecteurs de décisions, de trajectoire et de réalisations, et des outils de bilan. L'empreinte est obligatoire pour poursuivre une source identifiée. Les plafonds 300 000, 64 000, 50 appels D4, 100 appels Git, 32 tours, 1M / 2M tokens, 120 segments, réserve 12k et TEST_BOUNDARY n'ont pas été modifiés.

A5. Tests bloquants du socle. PASS.
`tests/unit/consultation-autonomy.test.ts` : 9 PASS.
`tests/integration/consultation-autonomy.pg.test.ts` : 3 PASS.
La lecture naturelle LIVE au-delà de 300 000 caractères reste NOT RUN.

Gate A : PASS. Passage à l'ensemble B sans nouveau GO.

## 6. Orientation A

Aucune migration. Aucun second stockage. Aucun faux verdict métier.

Le bilan canonique est le JSON préfixé `nora-realization-bilan/v1` dans `noraAnalysisMarkdown`, sur la ligne D8 de la tentative.
Une ligne neuve reçoit `status=RECORDED` et `verdict=INDETERMINATE` parce que la colonne est non nullable. Le marqueur `BILAN_CANONICAL_NO_STUDIO_VERDICT` et la limite `EXPLICIT_ANALYSIS_HOLDER_NO_BUSINESS_VERDICT` disent que cette valeur n'est pas un jugement.
Le lecteur D8 dit « Aucun verdict Studio » seulement si le marqueur est présent et que le verdict est INDETERMINATE.
Si la ligne porte déjà un verdict réel, par exemple CONFORMING, ce verdict reste. Le texte historique est copié dans `historyJson` avant le premier bilan. Le lecteur D8 signale alors que le texte associé est un bilan Nora, lu par son lecteur propre.
Une requalification ne remet pas à null un markdown qui commence par le préfixe du bilan. Elle peut remplacer `limitsJson` : le préfixe reste le signal de lecture du bilan. Le verdict issu d'une vraie requalification redevient un verdict Studio.

KEEP : ligne D8, unicité par tentative, historique, lecteurs de preuves, outil de contrat distinct.
ADAPT : lecture du verdict quand le marqueur est présent ; requalification qui conserve le markdown du bilan ; collecte du handoff sans les 18 titres.
CREATE : `realization-bilan.ts`, `realization-bilan-tool.ts`, test PostgreSQL du bilan.
RETIRE du parcours nominal : l'usage de `handoffHeadingGaps` pour classer le handoff incomplet. La fonction reste pour le test unitaire historique.

## 7. Contrat de production

Outil `submit_realization_bilan`. Il capture les arguments. Il n'écrit pas.
Opérations : `create`, `complement`, `rectify`.
Create et rectify exigent les cinq textes : synthèse, analyse, écarts, impact, recommandation. Aucune taille minimale, aucun titre imposé, aucun score.
Les références sont optionnelles. Chaque référence porte une origine : déclaration Cursor, observation Studio, consultation Nora, contrôle exécuté, preuve détenue, non établi, non applicable. Une liste absente n'est pas une liste vide.
Studio résout le contrat depuis `planJson` de la tentative. Nora ne fournit pas l'identifiant de contrat.
Les spécialistes ne reçoivent ni cet outil, ni `read_realization_bilan`.

## 8. Matérialisation

`generateNoraReply` transporte la dernière capture sur `realizationBilan`.
`service.ts` n'écrit que si le tour est COMPLETE, que la qualification du tour a été déposée, et que `requireTurnOwnership` réussit encore.
La perte de propriété produit `not_written` / `OWNERSHIP_LOST`. Aucune ligne n'est écrite.
Après une création, une rectification ou un rejeu, si le message de Nora ne contient pas la synthèse enregistrée, Studio la place en tête du message. Il n'y a pas de second appel cognitif.
L'outil répond `captured` et `recorded: false`. Il demande à Nora de ne pas annoncer que le bilan est déjà disponible.

Ce raccord est dans le code et passe le typecheck. Il n'a pas été exercé par un tour conversationnel complet. La preuve PostgreSQL appelle `writeRealizationBilan` directement.

## 9. Persistance, compléments, rectifications

Un bilan par tentative.
Même contenu : `already_recorded`.
Autre contenu alors qu'un bilan existe : `conflict`.
Insertion concurrente : `onConflictDoNothing` sur `attemptId`, puis relecture. Même empreinte : déjà enregistré. Empreinte différente : conflit.
Complément : identifiant SHA-256 du titre et du contenu, tronqué à 24 hex. Le même complément ne crée pas un second objet. Il ne change pas les cinq textes.
Rectification : remplace les cinq textes, conserve le texte précédent, la date, l'empreinte précédente et le message source. Pas de version métier V1/V2/V3.
Discussion : aucun outil n'est appelé, donc aucune écriture. Non prouvé par un tour simulé ; prouvé par l'absence d'écriture dans l'outil de lecture.

## 10. Lecture et projections

`read_realization_bilan` relit les cinq textes, les compléments et la trace de rectification sans les corps antérieurs. La lecture débite le budget partagé. Elle n'écrit pas.
La continuation après persistance reçoit le lecteur, pas l'outil de capture.
`projectBilanSurfaces` prépare les trois contrats du cycle 3 :
- analyse : les cinq textes et les compléments ;
- livrables : les compléments, origine `nora_consultation` ;
- sources : les références, avec `established=false` quand Nora n'en a pas fourni.
Aucun rendu visuel. Aucun panneau.

## 11. Handoff métier — RT02

`triple-restitution.ts` ne consulte plus `handoffHeadingGaps`.
Un handoff accessible et cohérent d'identité n'est plus incomplet parce qu'un titre manque, change, ou qu'un manifeste est absent.
Une identité contradictoire, une pièce absente, inaccessible, ou d'une autre tentative reste un refus objectif.
`handoffHeadingGaps` reste dans `restitution-format.ts` pour le test unitaire qui décrit l'ancienne liste. Les contrats historiques ne sont pas réécrits.

## 12. Compatibilité

Une qualification historique n'est pas convertie en bilan.
Le test PostgreSQL insère un avis `CONFORMING` et le texte « Avis Studio antérieur. », puis crée le bilan. Le verdict reste CONFORMING. L'avis est dans `historyJson`. `studioVerdict` relu vaut CONFORMING.
Dette : une requalification ultérieure remplace `limitsJson` et peut retirer le marqueur. Le préfixe du markdown reste. Cette interaction n'a pas de test PostgreSQL dédié. Sortie : un test de requalification sur une ligne qui porte déjà un bilan, avant de retirer le chemin historique. Responsable : prochain cycle qui touche la requalification.

## 13. Tests

Commande :

`unset DATABASE_URL && STUDIO_LANE=DEV STUDIO_ALLOW_SCRIPTED_GITHUB=1 STUDIO_GITHUB_PROVIDER=scripted SFIA_CURSOR_EFFECT_MODE=SCRIPTED SFIA_AUTONOMOUS_NORA_AVIS=0 npx vitest run --no-file-parallelism --testTimeout 30000`

Résultats de ce cycle :

- `consultation-autonomy.test.ts` : 9 PASS
- `consultation-autonomy.pg.test.ts` : 3 PASS
- `realization-bilan.pg.test.ts` : 2 PASS (création, rejeu, refus d'une tentative absente, complément, rejeu du complément, rectification avec texte précédent, projections, verdict historique conservé, conflit)
- `ml5-c4-restitution-format.test.ts` : 8 PASS
- `ml5-c4-triple-restitution.pg.test.ts` : 25 PASS, exécuté après le retrait des titres obligatoires
- lot unitaire associé : `text-read-window`, `contract-read-tools`, `realization-analysis-bilan`, `realization-dossier`, `ml5-c12-d8-evidence-read`, `ml5-cognitive-envelope-and-continuity`, `ml5-provider-emission-frontier`, `cognitive-resource-guard`, `cognitive-mission`, `nora-continuity-finalization` : PASS, total de la vague 118 tests

`npx tsc --noEmit --pretty false` : 0 erreur sous `src/`. 119 erreurs sous `tests/`, même ordre de grandeur que le différentiel déjà qualifié au cycle 1. Aucune correction générale de ces tests.

`npx next build` isolé : succès. BUILD_ID `4bqgZ75ugCVSnXnEaL8gK`.
`git diff --check` sur le commit : propre.

Non exécuté :

- tour conversationnel complet jusqu'à la réponse du Pilote ;
- course réelle de deux écritures simultanées ;
- Nora LIVE ;
- lecture naturelle au-delà de 300 000 caractères ;
- navigateur ;
- relecture des handoffs Procura S4 (`af5c4879`) et S5 (`900750a8`) ;
- redémarrage DEV.

## 14. Matrice AC2

| Critère | Résultat |
|---|---|
| AC2-01 Gate A | PASS |
| AC2-02 Outil typé dans le parcours ordinaire | PASS code. Le tour complet n'est pas joué. |
| AC2-03 Cinq textes, pas un découpage de prose | PASS. L'outil refuse si un texte manque. |
| AC2-04 Persistance sans qualification préalable | PASS PostgreSQL |
| AC2-05 Unicité et contrat de la tentative | PASS. Le contrat vient du plan. Le second contenu entre en conflit. |
| AC2-06 Relecture propriétaire et outil de lecture | PASS service de lecture. Conversation ultérieure non jouée de bout en bout. |
| AC2-07 Complément sans doublon | PASS PostgreSQL |
| AC2-08 Rectification avec trace | PASS PostgreSQL |
| AC2-09 Consultation sans écriture | PASS par construction du lecteur. Pas de tour simulé. |
| AC2-10 Idempotence, reprise, concurrence | Rejeu PASS. Conflit PASS. `onConflictDoNothing` présent. Course non jouée. Perte de propriété codée, non jouée. |
| AC2-11 Droits, hors projet, annulation | Tentative absente refusée. Spécialistes exclus. Annulation du tour non jouée. |
| AC2-12 Historique | PASS sur un verdict CONFORMING préexistant. |
| AC2-13 Projection des origines | PASS sur le contrat de données. |
| AC2-14 Handoff aux titres libres | PASS sur le retrait du contrôle de titres. Pièce S4/S5 non rejouée. |
| AC2-15 Non-régression N05–N06 | PASS sur les suites ciblées exécutées. |
| AC2-16 Contrats pour le cycle 3 | PASS `projectBilanSurfaces`. Pas d'écran. |
| AC2-17 Documentation | PASS as-built court. V0.13 non modifié. |
| AC2-18 Quality DEV et handoff | Candidat poussé et relu. Handoff : voir la publication de ce pack. |

## 15. Fake / Real

Frontières : Agents SDK, fournisseur, PostgreSQL, Git, D3/D8, écriture durable.
DETERMINISTIC PROVEN : persistance, rejeu, complément, rectification, conflit, conservation d'un verdict historique, comptage de consultation, format de handoff.
NOT READY FOR REAL : Nora LIVE n'a pas produit de bilan. La qualité intellectuelle d'une analyse n'est pas prouvée.
S4 et S5 restent des supports humains transférables. Leurs rapports n'ont pas été fabriqués ni rejoués.
CA07 / S6 : LIVE NOT RUN, réserve maintenue.
Preuve humaine proposée, non exécutée : demander à Nora, sur DEV après redémarrage sur `c43f7c3a`, un bilan de S4 puis de S5, le relire, ajouter un complément, rectifier si l'appréciation est fausse. Oracle : une ligne D8, cinq textes, pas de verdict Studio inventé, même identité au second tour. Responsable : Morris, en usage naturel. Environnement : DEV, pas RECETTE.

## 16. Réserves et sortie

1. Le processus DEV PID 64071 sert encore `6c221e8f`. Sortie : redémarrage contrôlé sur `c43f7c3a`, sans toucher au PID RECETTE 43309.
2. Le passage capture puis écriture après propriété n'a pas de test de tour. Sortie : un tour scripté qui perd la propriété avant l'écriture et un tour qui écrit puis relit.
3. La course de deux créations n'est pas jouée. Le code renvoie déjà enregistré ou conflit. Sortie : deux transactions parallèles sur la base isolée.
4. Huit pages restent un garde-fou transitoire. Sortie : seulement si une investigation réelle est bloquée après huit pages distinctes. Pas de nouveau plafond dans ce cycle.
5. Lecture LIVE au-delà de 300 000 caractères : NOT RUN.
6. CA07 / S6 : NOT RUN.
7. S1-OBS-01 / S4-ARB-01 et S4-OBS-02/03 : inchangés, pas d'impact direct démontré sur le bilan.
8. 24-R3 au périmètre du bilan : la synthèse enregistrée est réinjectée dans le message s'il ne la contient pas. L'annonce historique V1/V2 du contrat n'est pas rejouée.
9. RT02 : le contrôle des 18 titres est retiré du classement. La vérification naturelle des pièces S4/S5 reste à faire.
10. Les 119 erreurs TypeScript de tests restent le différentiel préexistant. Sortie : ne pas les traiter hors d'un impact CI.

## 17. Cycle 3

Le cycle 3 peut consommer `readRealizationBilan` et `projectBilanSurfaces` pour Travail, Exécution, Résultats et preuves. Il lui reste le rendu, la navigation, et la preuve d'usage. Il ne doit pas créer un second bilan ni une qualification Studio pour afficher celui-ci.

## 18. Décisions Morris

Aucune décision nouvelle n'est requise pour accepter la revue de ce candidat.
La prochaine décision attendue est la revue indépendante, puis la réception ou les réserves de Morris.
Non demandé : redémarrage DEV, promotion RECETTE, PR, merge, release.

## 19. Verdict

READY WITH RESERVES

Le bilan est réellement écrit et relu sur PostgreSQL isolé, sans qualification métier préalable et sans migration. Les réserves sont les preuves de tour, de course, de Nora LIVE et l'écart entre le commit publié et le processus DEV encore en mémoire.

## 20. Diff du cycle

Commande exacte : `git diff --find-renames 6c221e8f..c43f7c3a`.
Les lignes de contexte vides du diff sont des lignes réduites à vide dans cette copie, afin que le handoff passe le contrôle d'espaces finaux. Le diff Git distant reste la référence applicable.

```
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 68a09b85..b17476e2 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,3 +1,7 @@
+# Note factuelle — 13/12/2026 — bilan canonique
+
+`submit_realization_bilan` enregistre cinq textes libres sur la tentative, dans la ligne D8 existante, sans créer de verdict. Un complément ne change pas la recommandation. Une rectification conserve le texte précédent. La relecture passe par `read_realization_bilan`. Une requalification Studio ne l'efface pas.
+
 # Note factuelle — 13/12/2026 — régularisation de la consultation

 Une extension n'est accordée que si une lecture de cette source s'est arrêtée sur un offset réel et que le solde est à zéro. Huit pages distinctes est un garde-fou anti-boucle, pas un nouveau plafond. Le texte est réduit pour laisser place aux métadonnées. Les spécialistes ne reçoivent ni ces lecteurs ni l'extension. La provenance passe par le journal de sources existant.
diff --git a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
index 4dc8ff89..4e152484 100644
--- a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
@@ -1,6 +1,6 @@
 # SFIA Studio Next — Contrat technique intégré de réalisation : Travail avec Nora

-> As-built DEV 13/12/2026 : Travail peut consulter plusieurs réalisations, une décision entière et la trajectoire, et demander une page de lecture supplémentaire. Le bilan N07 n'est pas encore une pièce persistée. Voir le suivi §42.
+> As-built DEV 13/12/2026 : Nora capture un bilan en cinq textes. Studio l'enregistre après avoir confirmé la propriété du tour, sans verdict métier préalable. Le même bilan se relit, se complète et se rectifie. Un titre libre de Review Handoff n'est plus un motif d'incomplétude. Voir le suivi §43.
 >
 > As-built DEV 12/12/2026 : la continuation après enregistrement relit le contrat par les lecteurs existants et n'en enregistre pas un autre. Une conversation ordinaire découvre les tentatives du projet avant de lire un résultat. Le manifeste absent n'est plus affiché comme une exigence. Voir le suivi §39. Réception non prononcée.
 >
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md b/projects/sfia-studio-next/conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md
index 8520671b..cbfe46c1 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md
@@ -1,7 +1,7 @@
 # SFIA Studio Next — Spécification fonctionnelle
 ## Contexte, méthode applicable et conduite gouvernée de Nora

-> As-built DEV 13/12/2026 : Nora choisit les réalisations, décisions et trajectoires à lire. Studio contrôle l'appartenance au projet, la page et le budget. Une limite de consultation peut être prolongée d'une page, pas relevée comme nouveau plafond. Le contexte initial des décisions applicables reste court.
+> As-built DEV 13/12/2026 : Nora choisit les réalisations, décisions et trajectoires à lire. Studio contrôle l'appartenance au projet, la page et le budget. Une lecture de restitution qui s'arrête laisse une frontière d'empreinte et d'offset. Le bilan n'est pas injecté dans le contexte initial : Nora le découvre puis le lit. Le contexte initial des décisions applicables reste court.

 | Métadonnée | Valeur |
 | --- | --- |
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
index d8e398cf..d5b7e19b 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Spécification fonctionnelle R2

+> As-built DEV 13/12/2026 : un bilan Nora unique par tentative est enregistré sans qualification Studio préalable. Il se complète et se rectifie. Le texte courant est le texte corrigé. La trace antérieure reste. Voir le suivi du macro-lot.
+>
 > As-built DEV 12/12/2026 : une conversation ordinaire peut identifier les réalisations du projet et consulter un rapport, un Review Handoff ou une production déjà disponibles. Plusieurs tentatives ne sont pas départagées. Disponible n'est pas conforme, et conforme n'est pas accepté. La qualification de conformité reste N07. Voir le suivi §39.
 >
 > As-built DEV 12/12/2026 : le rapport original reste consultable sans JSON v1 et sans droit Git. Un fichier identifié mais non consultable ne complète pas le dossier. Le verdict historique n'est pas exposé sans le droit de ses sources. Voir le suivi §35. Le LIVE n'est pas qualifié.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index fb642729..fb33b2f7 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -192,3 +192,7 @@ Les anciennes dettes mineures §8 et les réserves transverses de ML5 restent ou
 Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'une réalisation, d'une décision et d'une trajectoire est ajoutée au parcours ordinaire. Le contrôle formel du handoff métier reste différé au cycle 2. Le bilan canonique n'est pas lu comme une pièce nouvelle : sa persistance n'existe pas encore. CA07 LIVE reste NOT RUN.

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.
+
+## 14. Cycle 2 N07 — bilan canonique — 13/12/2026
+
+Le cycle 2 enregistre le bilan dans la ligne D8 existante, après propriété du tour confirmée. Aucune migration. INDETERMINATE n'est pas présenté comme un verdict lorsque le marqueur de bilan est présent. Un verdict historique réel reste lisible. RT02 : les 18 titres ne classent plus le handoff incomplet ; l'identité, la disponibilité et l'intégrité restent exigées. La relecture naturelle des handoffs S4 et S5 n'est pas rejouée. 24-R3, au périmètre du bilan : le message reprend la synthèse enregistrée, sans second appel. CA07 / S6 reste LIVE NOT RUN. LECT-01 à 04 : la continuation D8 est raccordée ; la lecture naturelle au-delà de 300 000 caractères reste NOT RUN. Réception non prononcée.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index fd4b3f50..c3042db6 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -918,3 +918,7 @@ GO Morris de construction du cycle 1 seulement, sur `feat/next-realization-bilan
 As-built de ce cycle : une conversation ordinaire peut lire une réalisation pertinente sans que le Pilote nomme l'identifiant, consulter une décision entière et la trajectoire retenue ou proposée, et demander une page de consultation supplémentaire. L'enveloppe initiale reste 300 000 caractères. Une extension est la page demandée, au plus 64 000 caractères, refusée si la même page est redemandée. La consommation compte les extensions. Le bilan canonique, sa persistance et son parcours ne sont pas construits. Réception N07 non prononcée. N08 NOT RUN. NO RELEASE.

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.
+
+## 43. N07 cycle 2 — bilan canonique — 13/12/2026
+
+GO Morris après acceptation du cycle 1 avec réserves. Le gate A relie la lecture D8 à l'extension, cesse de déduire CONSULTED du solde, et n'offre plus un index gratuit quand le solde est nul. Le bilan tient dans la ligne D8 existante : cinq textes, compléments, trace de rectification. La colonne verdict n'est pas un jugement lorsque le marqueur de bilan est présent. Aucune migration. Un handoff aux titres libres n'est plus classé incomplet pour ce seul motif. Le parcours visuel reste au cycle 3. Réception non prononcée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index aa708b78..54adbb90 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, bilan canonique
+
+Nora peut enregistrer un bilan par tentative, le compléter et le rectifier, sans verdict Studio. L'extension d'une restitution suit l'empreinte et l'offset réellement lus. Un handoff n'est plus incomplet pour un titre libre. Version `0.0.0-dev`. NO RELEASE. Le SHA est celui du commit de ce lot. Réception non prononcée.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 1, régularisation de la consultation

 L'extension de lecture exige une limite constatée sur la source. La pagination garde l'identité quand le texte et les métadonnées partagent le budget. Les index et les lectures débitent le solde partagé. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. Réception non prononcée.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 282f2475..80858a92 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, bilan canonique, non reçu
+
+Le bilan d'une tentative s'enregistre sans qualification Studio préalable. La colonne verdict reste un contenant technique lorsqu'elle vaut INDETERMINATE et que le marqueur de bilan est présent. Une qualification historique CONFORMING n'est pas convertie ni effacée. L'écriture a lieu après confirmation de la propriété du tour. La preuve PostgreSQL couvre la création, le rejeu, le complément, la rectification, le conflit et la conservation de l'avis antérieur. La mobilisation naturelle LIVE de Nora, y compris au-delà de 300 000 caractères, reste NOT RUN. Réception non prononcée. N08 NOT RUN. NO RELEASE.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 1 régularisé, non reçu

 L'extension de consultation dépend d'une limite de lecture constatée. Les lecteurs de décision, de trajectoire et de réalisation sont éprouvés sur PostgreSQL isolé. La mobilisation naturelle de Nora au-delà de 300 000 caractères reste NOT RUN. Réception non prononcée.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts b/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts
index e8b3a01b..e7ca25fb 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts
@@ -88,14 +88,14 @@ export function admitConsultationExtension(
   if (!Number.isInteger(offset) || offset < 0) {
     return { admitted: false, reason: "EXTENSION_OFFSET_REFUSED" };
   }
-  if (budget.remainingChars > 0) {
-    return { admitted: false, reason: "BUDGET_STILL_AVAILABLE" };
-  }
   const boundary = (budget.readBoundaries ?? []).find((item) => item.sourceRef === sourceRef);
   if (!boundary) return { admitted: false, reason: "SOURCE_NOT_ESTABLISHED" };
-  if (input.fingerprint && input.fingerprint !== boundary.fingerprint) {
+  if (!input.fingerprint || input.fingerprint !== boundary.fingerprint) {
     return { admitted: false, reason: "IDENTITY_MISMATCH" };
   }
+  if (budget.remainingChars >= chars) {
+    return { admitted: false, reason: "BUDGET_STILL_AVAILABLE" };
+  }
   if (offset !== boundary.nextOffset) return { admitted: false, reason: "OFFSET_NOT_ESTABLISHED" };
   const keys = budget.grantKeys ?? [];
   const key = consultationExtensionKey(sourceRef, offset);
@@ -183,9 +183,8 @@ export function settleTextConsultation(input: {
     },
   });
   if (!fitted.ok) {
-    const residueCannotCarryAPage = Boolean(input.budget) && input.budget!.remainingChars === 0;
-    if (!residueCannotCarryAPage) refundConsultationChars(input.budget, hold);
-    if (residueCannotCarryAPage) {
+    refundConsultationChars(input.budget, hold);
+    if (offset < input.content.length) {
       noteConsultationBoundary(input.budget, {
         sourceRef: input.sourceRef,
         fingerprint: input.fingerprint,
@@ -197,14 +196,14 @@ export function settleTextConsultation(input: {
       reason: "CONSULTATION_BUDGET_EXHAUSTED",
       sourceRef: input.sourceRef,
       fingerprint: input.fingerprint,
-      nextCharOffset: residueCannotCarryAPage ? offset : null,
-      charsCharged: residueCannotCarryAPage ? hold : 0,
+      nextCharOffset: offset < input.content.length ? offset : null,
+      charsCharged: 0,
     };
   }
   const unused = Math.max(0, hold - fitted.charsCharged);
   refundConsultationChars(input.budget, unused);
   const next = fitted.payload.nextCharOffset;
-  if (input.budget && input.budget.remainingChars <= 0 && typeof next === "number") {
+  if (input.budget && typeof next === "number" && input.budget.remainingChars < METADATA_SLACK) {
     noteConsultationBoundary(input.budget, {
       sourceRef: input.sourceRef,
       fingerprint: input.fingerprint,
@@ -225,7 +224,6 @@ export function chargeReturnedPayload(
     budget.remainingChars -= size;
     return { ...payload, charsCharged: size };
   }
-  if (budget.remainingChars <= 0) return { ...payload, charsCharged: 0 };
   return {
     coverage: "DENIED",
     reason: "CONSULTATION_BUDGET_EXHAUSTED",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
index 6137d386..32cf893c 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
@@ -23,7 +23,7 @@ export function buildConsultationExtensionTool(
       chars: z.number().int().min(1).max(CONSULTATION_EXTENSION_MAX_CHARS),
       sourceRef: z.string().min(3).max(200),
       offset: z.number().int().min(0),
-      fingerprint: z.string().min(16).max(128).optional(),
+      fingerprint: z.string().min(16).max(128),
     }),
     execute: async (args: { chars: number; sourceRef: string; offset: number; fingerprint?: string }) =>
       admitConsultationExtension(budget, args, { aborted: gate?.aborted?.() === true }),
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 325bb07e..1baad8d2 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -213,6 +213,11 @@ export type NoraGenerateResult = {
    * Prefer this over prose / replyDraft for D7 DRAFT prepare.
    */
   cursorContractProduction?: import("./cursor-contract-production-tool").CursorContractProductionArgs | null;
+  /**
+   * Structured bilan captured this turn. The tool does not write it.
+   * Studio records it only after the turn is still owned.
+   */
+  realizationBilan?: import("./realization-bilan-tool").RealizationBilanJournal["submissions"][number] | null;
   /**
    * C24 — provider usage from Agents SDK when accessible.
    * Null fields = UNAVAILABLE / UNVERIFIED — never invented.
@@ -1248,6 +1253,8 @@ async function runLiveWithToolsInner(
   let missionTurn: { readonly id: string } | null = null;
   const parentSignal: { signal?: AbortSignal } = {};
   const contractProdJournal = createCursorContractProductionJournal();
+  const { latestRealizationBilan } = await import("./realization-bilan-tool");
+  const bilanJournal: import("./realization-bilan-tool").RealizationBilanJournal = { submissions: [] };
   const { formatSourceActivitySummary: formatLiveSourceSummary } = await import(
     "./activity-labels"
   );
@@ -1362,6 +1369,26 @@ async function runLiveWithToolsInner(
       });
       if (consultation.recordContract) {
         tools = [...tools, buildCursorContractProductionTool(contractProdJournal)];
+        const { buildRealizationBilanTool } = await import("./realization-bilan-tool");
+        tools = [
+          ...tools,
+          buildRealizationBilanTool({
+            pilotId: input.toolScope.pilotId,
+            projectId: input.toolScope.projectId,
+            journal: bilanJournal,
+          }),
+        ];
+      }
+      if (consultation.readContract) {
+        const { buildRealizationBilanReadTool } = await import("./realization-bilan-tool");
+        tools = [
+          ...tools,
+          buildRealizationBilanReadTool({
+            pilotId: input.toolScope.pilotId,
+            projectId: input.toolScope.projectId,
+            budget: sharedToolBudget,
+          }),
+        ];
       }
       if (
         consultation.readContract &&
@@ -1477,6 +1504,14 @@ async function runLiveWithToolsInner(
           name.length > 0 &&
           !name.includes("web") &&
           name !== "submit_cursor_contract_production" &&
+          name !== "submit_realization_bilan" &&
+          name !== "request_consultation_extension" &&
+          name !== "list_project_decisions" &&
+          name !== "read_project_decision" &&
+          name !== "read_project_trajectory" &&
+          name !== "list_project_realizations" &&
+          name !== "read_recorded_realization" &&
+          name !== "read_realization_bilan" &&
           name !== "consulter_specialiste_lecture"
         );
       });
@@ -2339,6 +2374,7 @@ async function runLiveWithToolsInner(
     usage: providerUsage,
     qualification,
     cursorContractProduction: submittedProduction,
+    realizationBilan: latestRealizationBilan(bilanJournal),
   };
 }

diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
new file mode 100644
index 00000000..9e367682
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
@@ -0,0 +1,140 @@
+/**
+ * Typed capture of a Nora realization bilan.
+ * The call records arguments. Studio writes the canonical bilan after it still owns the turn.
+ */
+
+import { z } from "zod";
+import { tool } from "@openai/agents";
+import { readRealizationBilan, type BilanOrigin, type BilanWrite } from "@/domains/proofs/realization-bilan";
+
+const ORIGINS = [
+  "cursor_declaration",
+  "studio_observation",
+  "nora_consultation",
+  "executed_check",
+  "held_proof",
+  "not_established",
+  "not_applicable",
+] as const satisfies readonly BilanOrigin[];
+import { chargeReturnedPayload, type ConsultationBudget } from "./consultation-budget";
+
+export type RealizationBilanJournal = {
+  submissions: Array<BilanWrite & { attemptId: string; result?: string }>;
+};
+
+export function latestRealizationBilan(
+  journal: RealizationBilanJournal | null | undefined,
+): RealizationBilanJournal["submissions"][number] | null {
+  if (!journal?.submissions.length) return null;
+  return journal.submissions[journal.submissions.length - 1] ?? null;
+}
+
+export function buildRealizationBilanTool(input: { pilotId: string; projectId: string; journal: RealizationBilanJournal }) {
+  return tool({
+    name: "submit_realization_bilan",
+    description:
+      "Capture the canonical bilan of one realization attempt. Five free texts: synthesis, analysis, gaps, impact, recommendation. operation=create captures the first bilan. operation=complement captures a dated note without changing the recommendation. operation=rectify captures a replacement of the current appreciation. This call does not write. Studio records it after it still owns the turn. Do not tell the pilot that the bilan is already available. Do not use this tool for a contract, a human decision, or a Cursor dispatch. A consultation does not call it.",
+    parameters: z.object({
+      attemptId: z.string().min(3).max(200),
+      operation: z.enum(["create", "complement", "rectify"]),
+      synthesis: z.string().max(20_000).optional(),
+      analysis: z.string().max(80_000).optional(),
+      gaps: z.string().max(20_000).optional(),
+      impact: z.string().max(20_000).optional(),
+      recommendation: z.string().max(20_000).optional(),
+      complementTitle: z.string().max(200).optional(),
+      complementContent: z.string().max(20_000).optional(),
+      sourceMessageId: z.string().max(200).optional(),
+      references: z.array(z.object({
+        label: z.string().min(1).max(300),
+        origin: z.enum(ORIGINS),
+        note: z.string().max(1_000).optional(),
+      })).max(40).optional(),
+    }),
+    execute: async (args) => {
+      const write = toWrite(args);
+      if (!write) return { result: "refused", recorded: false, reason: "BILAN_CONTENT_REQUIRED" };
+      input.journal.submissions.push({ ...write, attemptId: args.attemptId });
+      return {
+        result: "captured",
+        recorded: false,
+        attemptId: args.attemptId,
+        note: "Arguments captured. No bilan was written by this call. Studio records it after it still owns the turn.",
+      };
+    },
+  });
+}
+
+export function buildRealizationBilanReadTool(input: { pilotId: string; projectId: string; budget?: ConsultationBudget }) {
+  return tool({
+    name: "read_realization_bilan",
+    description:
+      "Read the canonical Nora bilan of one attempt, including complements and the rectification trace. Read only. A historical studio qualification is not this bilan. Availability is not conformance.",
+    parameters: z.object({
+      attemptId: z.string().min(3).max(200),
+    }),
+    execute: async (args: { attemptId: string }) => {
+      const read = await readRealizationBilan({
+        pilotId: input.pilotId,
+        projectId: input.projectId,
+        attemptId: args.attemptId,
+      });
+      if (!read.found) return chargeReturnedPayload(input.budget, { found: false, reason: read.reason });
+      return chargeReturnedPayload(input.budget, {
+        found: true,
+        attemptId: read.bilan.attemptId,
+        contractId: read.bilan.contractId,
+        contractVersion: read.bilan.contractVersion,
+        contentFingerprint: read.bilan.contentFingerprint,
+        synthesis: read.bilan.synthesis,
+        analysis: read.bilan.analysis,
+        gaps: read.bilan.gaps,
+        impact: read.bilan.impact,
+        recommendation: read.bilan.recommendation,
+        complements: read.bilan.complements,
+        rectifications: read.bilan.rectifications.map((item) => ({
+          at: item.at,
+          previousFingerprint: item.previousFingerprint,
+        })),
+      });
+    },
+  });
+}
+
+function toWrite(args: {
+  operation: "create" | "complement" | "rectify";
+  synthesis?: string;
+  analysis?: string;
+  gaps?: string;
+  impact?: string;
+  recommendation?: string;
+  complementTitle?: string;
+  complementContent?: string;
+  sourceMessageId?: string;
+  references?: Array<{ label: string; origin: BilanOrigin; note?: string }>;
+}): BilanWrite | null {
+  if (args.operation === "complement") {
+    if (!args.complementTitle?.trim() || !args.complementContent?.trim()) return null;
+    return {
+      operation: "complement",
+      title: args.complementTitle.trim(),
+      content: args.complementContent.trim(),
+      sourceMessageId: args.sourceMessageId ?? null,
+    };
+  }
+  if (!args.synthesis?.trim() || !args.analysis?.trim() || !args.gaps?.trim() || !args.impact?.trim() || !args.recommendation?.trim()) {
+    return null;
+  }
+  return {
+    operation: args.operation,
+    synthesis: args.synthesis.trim(),
+    analysis: args.analysis.trim(),
+    gaps: args.gaps.trim(),
+    impact: args.impact.trim(),
+    recommendation: args.recommendation.trim(),
+    ...(args.references
+      ? { references: args.references.map((item) => ({ label: item.label, origin: item.origin, note: item.note ?? null })) }
+      : {}),
+    ...(args.operation === "rectify" ? { sourceMessageId: args.sourceMessageId ?? null } : {}),
+  } as BilanWrite;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
index eb473be5..54c35611 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
@@ -16,6 +16,7 @@ import {
 import {
   chargeReturnedPayload,
   consumeConsultationCall,
+  noteConsultationBoundary,
   refundConsultationChars,
   reserveConsultationChars,
 } from "./consultation-budget";
@@ -70,16 +71,7 @@ export async function listProjectRealizations(input: {
   const start = Number.isFinite(input.offset) ? Math.max(0, Math.floor(input.offset ?? 0)) : 0;
   const slice = ordered.slice(start, start + PAGE);
   const remaining = Math.max(0, ordered.length - (start + slice.length));
-  for (const item of slice) {
-    recordToolSource(input.journal, {
-      kind: "REPORT",
-      ref: item.attemptId,
-      coverage: "DISCOVERED",
-      versionOrSha: item.plan.contractFingerprint,
-      notes: "tentative listée, résultat non lu",
-    });
-  }
-  return chargeReturnedPayload(input.budget, {
+  const charged = chargeReturnedPayload(input.budget, {
     total: ordered.length,
     offset: start,
     returned: slice.length,
@@ -93,6 +85,18 @@ export async function listProjectRealizations(input: {
         : "Aucune réalisation n'est enregistrée pour ce projet.",
     items: slice.map(realizationDiscoveryItem),
   });
+  if (charged.coverage !== "DENIED") {
+    for (const item of slice) {
+      recordToolSource(input.journal, {
+        kind: "REPORT",
+        ref: item.attemptId,
+        coverage: "DISCOVERED",
+        versionOrSha: item.plan.contractFingerprint,
+        notes: "tentative listée, résultat non lu",
+      });
+    }
+  }
+  return charged;
 }

 async function owned(input: { pilotId: string; projectId: string; attemptId: string }) {
@@ -122,26 +126,33 @@ export async function readRecordedRealization(input: {
   }
   const item = realizationDiscoveryItem(row);
   if (input.part === "production" && !input.path?.trim()) {
-    return {
+    if (!consumeConsultationCall(input.budget)) {
+      return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
+    }
+    return chargeReturnedPayload(input.budget, {
       found: true,
-      ...item,
+      attemptId: item.attemptId,
       coverage: "INDEX" as const,
+      productionPaths: item.productionPaths,
       note: item.productionPaths.length > 1
         ? "Plusieurs productions existent. Indique le chemin à lire. Aucun chemin n'est choisi à ta place."
         : item.productionPaths.length === 0
           ? "Aucune production projet n'est enregistrée pour cette tentative."
           : "Indique ce chemin pour en lire le texte.",
-    };
+      distinction: NOT_CONFORMANCE,
+    });
   }
   if (input.part === "production" && input.path && !item.productionPaths.includes(input.path)) {
-    return {
+    if (!consumeConsultationCall(input.budget)) {
+      return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
+    }
+    return chargeReturnedPayload(input.budget, {
       found: true,
       attemptId: row.attemptId,
       coverage: "NOT_FOUND" as const,
       reason: "PRODUCTION_NOT_ON_ATTEMPT",
-      productionPaths: item.productionPaths,
       distinction: NOT_CONFORMANCE,
-    };
+    });
   }
   if (!consumeConsultationCall(input.budget)) {
     return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
@@ -178,34 +189,79 @@ export async function readRecordedRealization(input: {
         : input.part === "handoff"
           ? await readRealizationHandoffReport(scope, request)
           : await readHeldProduction(scope, input.path!.trim(), request);
+    const readingRecord = reading as {
+      coverage?: string;
+      contentSha256?: string;
+      nextCharOffset?: number | null;
+      charOffset?: number;
+      charsReturned?: number;
+    };
+    const sourceRef = input.part === "production" && input.path
+      ? `realization:${row.attemptId}:production:${input.path}`
+      : `realization:${row.attemptId}:${input.part}`;
     const payload = {
       found: true,
       attemptId: row.attemptId,
       contractId: item.contractId,
       contractVersion: item.contractVersion,
       part: input.part,
+      path: input.path ?? null,
       distinction: NOT_CONFORMANCE,
-      sourceRef: `realization:${row.attemptId}:${input.part}`,
+      sourceRef,
       reading,
     };
     const outer = JSON.stringify(payload).length;
+    if (input.budget && outer > reserved) {
+      refundConsultationChars(input.budget, reserved);
+      if (readingRecord.contentSha256 && typeof readingRecord.charOffset === "number") {
+        noteConsultationBoundary(input.budget, {
+          sourceRef,
+          fingerprint: readingRecord.contentSha256,
+          nextOffset: readingRecord.charOffset,
+        });
+      }
+      return {
+        found: true,
+        attemptId: row.attemptId,
+        coverage: "DENIED" as const,
+        reason: "CONSULTATION_BUDGET_EXHAUSTED",
+        sourceRef,
+        fingerprint: readingRecord.contentSha256 ?? null,
+        nextCharOffset: readingRecord.charOffset ?? null,
+        charsCharged: 0,
+        distinction: NOT_CONFORMANCE,
+      };
+    }
     const refund = Math.max(0, reserved - outer);
     refundConsultationChars(input.budget, refund);
-    if (input.budget && input.budget.remainingChars <= 0) {
-      recordToolSource(input.journal, {
-        kind: "REPORT",
-        ref: row.attemptId,
-        coverage: "PARTIAL",
-        versionOrSha: item.contractFingerprint,
-        notes: `${input.part} lu jusqu'au solde`,
-      });
-    } else {
-      recordToolSource(input.journal, {
-        kind: "REPORT",
-        ref: row.attemptId,
-        coverage: "CONSULTED",
-        versionOrSha: item.contractFingerprint,
-        notes: `${input.part} consulté`,
+    const observed = readingRecord.coverage === "PARTIAL"
+      ? "PARTIAL"
+      : readingRecord.coverage === "CONSULTED" || readingRecord.coverage === "COMPLETE"
+        ? "CONSULTED"
+        : readingRecord.coverage === "NOT_FOUND"
+          ? "DISCOVERED"
+          : "DENIED";
+    recordToolSource(input.journal, {
+      kind: "REPORT",
+      ref: sourceRef,
+      coverage: observed,
+      versionOrSha: readingRecord.contentSha256 ?? item.contractFingerprint,
+      ranges: typeof readingRecord.charOffset === "number" && typeof readingRecord.charsReturned === "number"
+        ? [`c:${readingRecord.charOffset}-${readingRecord.charOffset + readingRecord.charsReturned}`]
+        : undefined,
+      notes: readingRecord.coverage ?? "lecture non établie",
+    });
+    if (
+      input.budget &&
+      observed === "PARTIAL" &&
+      typeof readingRecord.nextCharOffset === "number" &&
+      readingRecord.contentSha256 &&
+      input.budget.remainingChars < 8_000
+    ) {
+      noteConsultationBoundary(input.budget, {
+        sourceRef,
+        fingerprint: readingRecord.contentSha256,
+        nextOffset: readingRecord.nextCharOffset,
       });
     }
     return { ...payload, charsCharged: Math.max(0, reserved - refund) };
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 43de0e02..61821456 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -945,6 +945,16 @@ export type TurnResult = {
     title?: string | null;
     fingerprint?: string | null;
   } | null;
+  /**
+   * Canonical bilan recorded this turn, after ownership was confirmed.
+   * Absent when Nora did not capture one. A refusal is not a business status.
+   */
+  realizationBilan?: {
+    result: "created" | "already_recorded" | "complemented" | "rectified" | "conflict" | "refused" | "not_written";
+    attemptId: string;
+    contentFingerprint: string | null;
+    reason: string | null;
+  } | null;
   /** C17 — cognitive work filiation for continuity / READY. */
   cognitiveWork?: {
     workId: string;
@@ -1898,6 +1908,7 @@ export async function postUserMessageAndNora(
   let reply;
   let preparedContract: TurnResult["preparedContract"] = null;
   let contractPreparation: TurnResult["contractPreparation"] = null;
+  let realizationBilan: TurnResult["realizationBilan"] = null;
   let pendingContractArgs: Record<string, unknown> | null = null;
   let admittedContractFingerprint: string | null = null;
   let admittedContractProduction: import("./cursor-contract-production-tool").CursorContractProductionArgs | null = null;
@@ -2486,6 +2497,58 @@ export async function postUserMessageAndNora(
     }
   }

+  if (stashed.applied && reply.status === "COMPLETE" && reply.realizationBilan && ctx.project?.id) {
+    const captured = reply.realizationBilan;
+    if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
+      try {
+        const { writeRealizationBilan } = await import("@/domains/proofs/realization-bilan");
+        const { attemptId, result: _ignored, ...rest } = captured;
+        void _ignored;
+        const write = rest.operation === "create"
+          ? rest
+          : { ...rest, sourceMessageId: rest.sourceMessageId ?? reserved.userMessageId };
+        const recorded = await writeRealizationBilan({
+          pilotId,
+          projectId: ctx.project.id,
+          attemptId,
+          write,
+        });
+        realizationBilan = {
+          result: recorded.result,
+          attemptId,
+          contentFingerprint: "bilan" in recorded ? recorded.bilan?.contentFingerprint ?? null : null,
+          reason: "reason" in recorded ? recorded.reason ?? null : null,
+        };
+        if (
+          "bilan" in recorded &&
+          recorded.bilan &&
+          (recorded.result === "created" || recorded.result === "rectified" || recorded.result === "already_recorded") &&
+          recorded.bilan.synthesis.trim() &&
+          !reply.content.includes(recorded.bilan.synthesis.trim())
+        ) {
+          reply = {
+            ...reply,
+            content: `${recorded.bilan.synthesis.trim()}\n\n${reply.content}`.trim(),
+          };
+        }
+      } catch (bilanErr) {
+        realizationBilan = {
+          result: "not_written",
+          attemptId: captured.attemptId,
+          contentFingerprint: null,
+          reason: bilanErr instanceof Error ? bilanErr.message.slice(0, 400) : "BILAN_WRITE_FAILED",
+        };
+      }
+    } else {
+      realizationBilan = {
+        result: "not_written",
+        attemptId: captured.attemptId,
+        contentFingerprint: null,
+        reason: "OWNERSHIP_LOST",
+      };
+    }
+  }
+
   if (!stashed.applied) {
     emitObs({
       event_name: "d3.turn.qualification_stash_failed",
@@ -5814,6 +5877,7 @@ export async function postUserMessageAndNora(
     turnCommandId: reserved.commandId,
     preparedContract,
     contractPreparation,
+    realizationBilan,
     cognitiveWork: cognitiveWorkMeta,
     noraMode: reply.mode,
     status: turnStatus === "COMPLETE" ? reply.status : turnStatus,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
index d652d280..cf7a603e 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
@@ -25,7 +25,6 @@ import {
   MANIFEST_MAX_BYTES,
   SDK_REPORT_MAX_BYTES,
   canonicalGitHubRepository,
-  handoffHeadingGaps,
   readHandoffIdentity,
   validateManifestText,
   parseMinimalGitPieces,
@@ -498,8 +497,7 @@ export async function collectTripleRestitution(input: {
               observedAt: new Date().toISOString(),
             });
           } else {
-          const gaps = handoffHeadingGaps(guarded.text);
-          const incomplete = assessment.kind !== "coherent" || gaps.length > 0;
+          const incomplete = assessment.kind !== "coherent";
           handoffMarkdown = guarded.text;
           handoff = state(incomplete ? "format_incomplete" : "accessible", "GIT", {
             mode: gitMode,
@@ -509,7 +507,7 @@ export async function collectTripleRestitution(input: {
             path: parsed.handoffPath,
             contentFingerprint: guarded.fingerprint,
             observedAt: new Date().toISOString(),
-            reason: assessment.reason ?? (gaps.length ? `MISSING_${gaps[0]}` : null),
+            reason: assessment.reason ?? null,
           });
           handoffInsert = {
             markdown: guarded.text,
@@ -828,8 +826,7 @@ export async function collectTripleRestitution(input: {
                     observedAt: new Date().toISOString(),
                   });
                 } else {
-                  const gaps = handoffHeadingGaps(guarded.text);
-                  const incomplete = assessment.kind !== "coherent" || gaps.length > 0;
+                  const incomplete = assessment.kind !== "coherent";
                   handoffMarkdown = guarded.text;
                   handoff = state(incomplete ? "format_incomplete" : "accessible", "GIT", {
                     mode: gitMode,
@@ -839,7 +836,7 @@ export async function collectTripleRestitution(input: {
                     path: handoffPiece.path,
                     contentFingerprint: guarded.fingerprint,
                     observedAt: new Date().toISOString(),
-                    reason: assessment.reason ?? (gaps.length ? `MISSING_${gaps[0]}` : null),
+                    reason: assessment.reason ?? null,
                   });
                   handoffInsert = {
                     markdown: guarded.text,
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
index 6076212b..b463a34c 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/d8-evidence-read.ts
@@ -1426,9 +1426,15 @@ export async function readStudioQualification(scope: D8EvidenceScope, request?:
     }
   })();
   const exposed = access.contentAuthorized;
-  const text = exposed
-    ? `Verdict Studio: ${row.verdict}\nLimites: ${limits.join(" | ")}`
-    : "Qualification enregistrée. Le verdict et les limites dérivées ne sont pas consultables.";
+  const holdsBilan = limits.includes("BILAN_CANONICAL_NO_STUDIO_VERDICT");
+  const technicalHolder = holdsBilan && row.verdict === "INDETERMINATE";
+  const text = !exposed
+    ? "Qualification enregistrée. Le verdict et les limites dérivées ne sont pas consultables."
+    : technicalHolder
+      ? "Aucun verdict Studio. Le bilan Nora, s'il existe, se lit par son lecteur propre."
+      : holdsBilan
+        ? `Verdict Studio: ${row.verdict}\nLe texte associé est un bilan Nora, lu par son lecteur propre.\nLimites: ${limits.join(" | ")}`
+        : `Verdict Studio: ${row.verdict}\nLimites: ${limits.join(" | ")}`;
   if (!exposed) {
     const out = {
       coverage: "FOUND" as const,
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
new file mode 100644
index 00000000..6c49d591
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -0,0 +1,368 @@
+/**
+ * Canonical Nora bilan for one realization attempt.
+ * Stored in the existing D8 row. The technical verdict column is not a Studio judgment.
+ */
+
+import { createHash } from "node:crypto";
+import { and, eq, sql } from "drizzle-orm";
+import { db } from "@/db/client";
+import { effectAttempts, realizationQualifications } from "@/db/schema";
+import { newId } from "@/lib/ids";
+
+export const BILAN_MARKER = "BILAN_CANONICAL_NO_STUDIO_VERDICT";
+export const BILAN_PREFIX = "nora-realization-bilan/v1\n";
+
+export type BilanComplement = {
+  id: string;
+  at: string;
+  title: string;
+  content: string;
+  sourceMessageId: string | null;
+};
+
+export type BilanRectification = {
+  at: string;
+  sourceMessageId: string | null;
+  previousFingerprint: string;
+  previous: {
+    synthesis: string;
+    analysis: string;
+    gaps: string;
+    impact: string;
+    recommendation: string;
+  };
+};
+
+export type BilanOrigin =
+  | "cursor_declaration"
+  | "studio_observation"
+  | "nora_consultation"
+  | "executed_check"
+  | "held_proof"
+  | "not_established"
+  | "not_applicable";
+
+export type BilanReference = {
+  label: string;
+  origin: BilanOrigin;
+  note: string | null;
+};
+
+export type RealizationBilan = {
+  kind: "nora-realization-bilan";
+  attemptId: string;
+  contractId: string | null;
+  contractVersion: number | null;
+  contractFingerprint: string | null;
+  synthesis: string;
+  analysis: string;
+  gaps: string;
+  impact: string;
+  recommendation: string;
+  complements: BilanComplement[];
+  rectifications: BilanRectification[];
+  /** Null means the reference list was not established. An empty array is a stated empty list. */
+  references: BilanReference[] | null;
+  contentFingerprint: string;
+};
+
+export type BilanWrite =
+  | {
+      operation: "create";
+      synthesis: string;
+      analysis: string;
+      gaps: string;
+      impact: string;
+      recommendation: string;
+      references?: BilanReference[] | null;
+    }
+  | { operation: "complement"; title: string; content: string; sourceMessageId?: string | null }
+  | {
+      operation: "rectify";
+      synthesis: string;
+      analysis: string;
+      gaps: string;
+      impact: string;
+      recommendation: string;
+      sourceMessageId?: string | null;
+      references?: BilanReference[] | null;
+    };
+
+export function bilanFingerprint(parts: {
+  synthesis: string;
+  analysis: string;
+  gaps: string;
+  impact: string;
+  recommendation: string;
+}): string {
+  return createHash("sha256")
+    .update(JSON.stringify([parts.synthesis, parts.analysis, parts.gaps, parts.impact, parts.recommendation]), "utf8")
+    .digest("hex");
+}
+
+export function encodeBilan(bilan: RealizationBilan): string {
+  return `${BILAN_PREFIX}${JSON.stringify(bilan)}`;
+}
+
+export function parseBilan(markdown: string | null | undefined): RealizationBilan | null {
+  if (!markdown?.startsWith(BILAN_PREFIX)) return null;
+  try {
+    const parsed = JSON.parse(markdown.slice(BILAN_PREFIX.length)) as RealizationBilan;
+    if (parsed?.kind !== "nora-realization-bilan") return null;
+    return {
+      ...parsed,
+      complements: Array.isArray(parsed.complements) ? parsed.complements : [],
+      rectifications: Array.isArray(parsed.rectifications) ? parsed.rectifications : [],
+      references: Array.isArray(parsed.references) ? parsed.references : null,
+    };
+  } catch {
+    return null;
+  }
+}
+
+export function limitsCarryBilan(limitsJson: string | null | undefined): boolean {
+  try {
+    const parsed = JSON.parse(limitsJson || "[]") as unknown;
+    return Array.isArray(parsed) && parsed.includes(BILAN_MARKER);
+  } catch {
+    return false;
+  }
+}
+
+function planContract(planJson: string): { contractId: string | null; contractVersion: number | null; contractFingerprint: string | null } {
+  try {
+    const plan = JSON.parse(planJson) as { contractId?: string; contractVersion?: number; contractFingerprint?: string };
+    return {
+      contractId: plan.contractId ?? null,
+      contractVersion: typeof plan.contractVersion === "number" ? plan.contractVersion : null,
+      contractFingerprint: plan.contractFingerprint ?? null,
+    };
+  } catch {
+    return { contractId: null, contractVersion: null, contractFingerprint: null };
+  }
+}
+
+export async function readRealizationBilan(input: { pilotId: string; projectId: string; attemptId: string }) {
+  const row = (
+    await db
+      .select()
+      .from(realizationQualifications)
+      .where(and(
+        eq(realizationQualifications.attemptId, input.attemptId),
+        eq(realizationQualifications.projectId, input.projectId),
+        eq(realizationQualifications.pilotId, input.pilotId),
+      ))
+      .limit(1)
+  )[0];
+  if (!row) return { found: false as const, reason: "BILAN_ABSENT" };
+  const bilan = parseBilan(row.noraAnalysisMarkdown);
+  if (!bilan) return { found: false as const, reason: "BILAN_ABSENT", qualificationId: row.id };
+  const technicalHolder = limitsCarryBilan(row.limitsJson) && row.verdict === "INDETERMINATE";
+  return {
+    found: true as const,
+    qualificationId: row.id,
+    bilan,
+    studioVerdict: technicalHolder ? null : row.verdict,
+  };
+}
+
+export async function writeRealizationBilan(input: {
+  pilotId: string;
+  projectId: string;
+  attemptId: string;
+  write: BilanWrite;
+}) {
+  return db.transaction(async (tx) => {
+    const attempt = (
+      await tx
+        .select()
+        .from(effectAttempts)
+        .where(and(
+          eq(effectAttempts.id, input.attemptId),
+          eq(effectAttempts.projectId, input.projectId),
+          eq(effectAttempts.pilotId, input.pilotId),
+        ))
+        .limit(1)
+    )[0];
+    if (!attempt) return { result: "refused" as const, reason: "ATTEMPT_NOT_IN_PROJECT" };
+    const locked = (
+      await tx.execute(sql`select id from realization_qualifications where attempt_id = ${input.attemptId} for update`)
+    );
+    void locked;
+    const row = (
+      await tx
+        .select()
+        .from(realizationQualifications)
+        .where(eq(realizationQualifications.attemptId, input.attemptId))
+        .limit(1)
+    )[0];
+    const contract = planContract(attempt.planJson);
+    const now = new Date().toISOString();
+    const current = row ? parseBilan(row.noraAnalysisMarkdown) : null;
+
+    if (input.write.operation === "create") {
+      const fingerprint = bilanFingerprint(input.write);
+      if (current && current.contentFingerprint === fingerprint) {
+        return { result: "already_recorded" as const, bilan: current };
+      }
+      if (current) return { result: "conflict" as const, reason: "BILAN_ALREADY_PRESENT", bilan: current };
+      const bilan: RealizationBilan = {
+        kind: "nora-realization-bilan",
+        attemptId: input.attemptId,
+        ...contract,
+        synthesis: input.write.synthesis,
+        analysis: input.write.analysis,
+        gaps: input.write.gaps,
+        impact: input.write.impact,
+        recommendation: input.write.recommendation,
+        complements: [],
+        rectifications: [],
+        references: input.write.references ?? null,
+        contentFingerprint: fingerprint,
+      };
+      const encoded = encodeBilan(bilan);
+      if (!row) {
+        const id = newId("rqual");
+        const inserted = await tx.insert(realizationQualifications).values({
+          id,
+          attemptId: input.attemptId,
+          projectId: input.projectId,
+          pilotId: input.pilotId,
+          status: "RECORDED",
+          verdict: "INDETERMINATE",
+          noraAnalysisMarkdown: encoded,
+          noraAnalysisAt: new Date(),
+          limitsJson: JSON.stringify([BILAN_MARKER, "EXPLICIT_ANALYSIS_HOLDER_NO_BUSINESS_VERDICT"]),
+          historyJson: "[]",
+          rubricsJson: "{}",
+        }).onConflictDoNothing({ target: realizationQualifications.attemptId }).returning({ id: realizationQualifications.id });
+        if (inserted.length === 0) {
+          const raced = (await tx.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, input.attemptId)).limit(1))[0];
+          const racedBilan = raced ? parseBilan(raced.noraAnalysisMarkdown) : null;
+          if (racedBilan?.contentFingerprint === fingerprint) return { result: "already_recorded" as const, bilan: racedBilan };
+          if (racedBilan) return { result: "conflict" as const, reason: "BILAN_ALREADY_PRESENT", bilan: racedBilan };
+          return { result: "conflict" as const, reason: "BILAN_ALREADY_PRESENT" };
+        }
+        return { result: "created" as const, bilan };
+      }
+      const history = snapshotHistory(row.historyJson, row.noraAnalysisMarkdown);
+      const limits = mergeMarker(row.limitsJson);
+      await tx.update(realizationQualifications).set({
+        noraAnalysisMarkdown: encoded,
+        noraAnalysisAt: new Date(),
+        limitsJson: JSON.stringify(limits),
+        historyJson: JSON.stringify(history),
+        updatedAt: new Date(),
+      }).where(eq(realizationQualifications.id, row.id));
+      return { result: "created" as const, bilan };
+    }
+
+    if (!current) return { result: "refused" as const, reason: "BILAN_ABSENT" };
+
+    if (input.write.operation === "complement") {
+      const id = createHash("sha256").update(`${current.contentFingerprint}:${input.write.title}:${input.write.content}`, "utf8").digest("hex").slice(0, 24);
+      if (current.complements.some((item) => item.id === id)) {
+        return { result: "already_recorded" as const, bilan: current };
+      }
+      const next: RealizationBilan = {
+        ...current,
+        complements: [...current.complements, {
+          id,
+          at: now,
+          title: input.write.title,
+          content: input.write.content,
+          sourceMessageId: input.write.sourceMessageId ?? null,
+        }],
+      };
+      await tx.update(realizationQualifications).set({
+        noraAnalysisMarkdown: encodeBilan(next),
+        noraAnalysisAt: new Date(),
+        updatedAt: new Date(),
+      }).where(eq(realizationQualifications.id, row!.id));
+      return { result: "complemented" as const, bilan: next };
+    }
+
+    const fingerprint = bilanFingerprint(input.write);
+    if (fingerprint === current.contentFingerprint) return { result: "already_recorded" as const, bilan: current };
+    const next: RealizationBilan = {
+      ...current,
+      synthesis: input.write.synthesis,
+      analysis: input.write.analysis,
+      gaps: input.write.gaps,
+      impact: input.write.impact,
+      recommendation: input.write.recommendation,
+      contentFingerprint: fingerprint,
+      references: input.write.references === undefined ? current.references : input.write.references,
+      rectifications: [...current.rectifications, {
+        at: now,
+        sourceMessageId: input.write.sourceMessageId ?? null,
+        previousFingerprint: current.contentFingerprint,
+        previous: {
+          synthesis: current.synthesis,
+          analysis: current.analysis,
+          gaps: current.gaps,
+          impact: current.impact,
+          recommendation: current.recommendation,
+        },
+      }],
+    };
+    await tx.update(realizationQualifications).set({
+      noraAnalysisMarkdown: encodeBilan(next),
+      noraAnalysisAt: new Date(),
+      updatedAt: new Date(),
+    }).where(eq(realizationQualifications.id, row!.id));
+    return { result: "rectified" as const, bilan: next };
+  });
+}
+
+export function projectBilanSurfaces(bilan: RealizationBilan) {
+  return {
+    analysis: {
+      synthesis: bilan.synthesis,
+      analysis: bilan.analysis,
+      gaps: bilan.gaps,
+      impact: bilan.impact,
+      recommendation: bilan.recommendation,
+      complements: bilan.complements,
+      rectificationCount: bilan.rectifications.length,
+    },
+    deliverables: {
+      facts: bilan.complements.map((item) => ({
+        at: item.at,
+        title: item.title,
+        content: item.content,
+        origin: "nora_consultation" as const,
+      })),
+    },
+    sources: {
+      established: bilan.references !== null,
+      references: bilan.references ?? [],
+    },
+  };
+}
+
+function snapshotHistory(historyJson: string, previousMarkdown: string | null): unknown[] {
+  let history: unknown[] = [];
+  try {
+    const parsed = JSON.parse(historyJson || "[]") as unknown;
+    history = Array.isArray(parsed) ? parsed : [];
+  } catch {
+    history = [];
+  }
+  if (previousMarkdown && !previousMarkdown.startsWith(BILAN_PREFIX)) {
+    history.push({ at: new Date().toISOString(), preservedMarkdown: previousMarkdown });
+  }
+  return history;
+}
+
+function mergeMarker(limitsJson: string): string[] {
+  let limits: string[] = [];
+  try {
+    const parsed = JSON.parse(limitsJson || "[]") as unknown;
+    limits = Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
+  } catch {
+    limits = [];
+  }
+  if (!limits.includes(BILAN_MARKER)) limits.push(BILAN_MARKER);
+  return limits;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
index 85a5f378..8e39b6c6 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/studio-qualification.ts
@@ -774,8 +774,12 @@ export async function commitStudioRequalification(input: {
         status: "REQUALIFIED",
         rubricsJson: JSON.stringify(input.result.rubrics),
         verdict: input.result.verdict,
-        noraAnalysisMarkdown: null,
-        noraAnalysisAt: null,
+        noraAnalysisMarkdown: locked.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")
+          ? locked.noraAnalysisMarkdown
+          : null,
+        noraAnalysisAt: locked.noraAnalysisMarkdown?.startsWith("nora-realization-bilan/v1\n")
+          ? locked.noraAnalysisAt
+          : null,
         limitsJson: JSON.stringify([
           ...input.result.limits,
           `REQUALIFIED_AT:${input.now.toISOString()}`,
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
new file mode 100644
index 00000000..661a371f
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
@@ -0,0 +1,144 @@
+/**
+ * Canonical bilan persistence on the isolated test database.
+ * Not RECETTE and not a live Nora call.
+ */
+import { eq } from "drizzle-orm";
+import { describe, expect, it } from "vitest";
+import { db } from "@/db/client";
+import { effectAttempts, pilots, preparations, realizationQualifications } from "@/db/schema";
+import { projectBilanSurfaces, readRealizationBilan, writeRealizationBilan } from "@/domains/proofs/realization-bilan";
+import { createProjectCommand } from "@/domains/preparation/create-project";
+import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
+import { newId } from "@/lib/ids";
+
+async function seed() {
+  const pilotId = newId("pilot");
+  await db.insert(pilots).values({ id: pilotId, displayName: "Bilan", githubUserId: `gh-${pilotId}` });
+  const prep = await openOrCreatePreparation(pilotId);
+  const name = `Bilan ${newId("nm").slice(-6)}`;
+  await updatePreview(pilotId, prep.id, name, "Projet fictif");
+  const row = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0]!;
+  const created = await createProjectCommand({
+    pilotId,
+    preparationId: prep.id,
+    expectedCreationRevision: row.creationRevision,
+    projectName: name,
+    previewSummary: "Projet fictif",
+    idempotencyKey: newId("idem"),
+  });
+  if (created.status !== "CREATED" || !("projectId" in created)) throw new Error(created.status);
+  const attemptId = newId("efx");
+  await db.insert(effectAttempts).values({
+    id: attemptId,
+    pilotId,
+    projectId: created.projectId,
+    kind: "CURSOR_EXECUTION",
+    status: "COMPLETED",
+    correlationKey: newId("ck"),
+    fingerprint: "f".repeat(16),
+    planJson: JSON.stringify({
+      kind: "CURSOR_EXECUTION",
+      contractId: "tctr_bilan",
+      contractVersion: 2,
+      contractFingerprint: "c".repeat(64),
+    }),
+    resultJson: "{}",
+  });
+  return { pilotId, projectId: created.projectId, attemptId };
+}
+
+const body = {
+  synthesis: "Synthèse courte.",
+  analysis: "Analyse détaillée.",
+  gaps: "Une réserve.",
+  impact: "Impact limité.",
+  recommendation: "Poursuivre.",
+};
+
+describe("canonical realization bilan", () => {
+  it("records once, complements without a duplicate, and rectifies while keeping the previous text", async () => {
+    const world = await seed();
+    const created = await writeRealizationBilan({ ...world, write: { operation: "create", ...body } });
+    expect(created.result).toBe("created");
+    if (created.result !== "created") return;
+    expect(created.bilan.contractId).toBe("tctr_bilan");
+    expect(created.bilan.contractVersion).toBe(2);
+    const replay = await writeRealizationBilan({ ...world, write: { operation: "create", ...body } });
+    expect(replay.result).toBe("already_recorded");
+    const other = await writeRealizationBilan({
+      ...world,
+      attemptId: newId("efx"),
+      write: { operation: "create", ...body },
+    });
+    expect(other.result).toBe("refused");
+    const complement = await writeRealizationBilan({
+      ...world,
+      write: { operation: "complement", title: "Précision", content: "Un fait utile.", sourceMessageId: "msg_1" },
+    });
+    expect(complement.result).toBe("complemented");
+    const again = await writeRealizationBilan({
+      ...world,
+      write: { operation: "complement", title: "Précision", content: "Un fait utile.", sourceMessageId: "msg_1" },
+    });
+    expect(again.result).toBe("already_recorded");
+    const rectified = await writeRealizationBilan({
+      ...world,
+      write: { operation: "rectify", ...body, recommendation: "Corriger la recommandation.", sourceMessageId: "msg_2" },
+    });
+    expect(rectified.result).toBe("rectified");
+    if (rectified.result !== "rectified") return;
+    expect(rectified.bilan.recommendation).toBe("Corriger la recommandation.");
+    expect(rectified.bilan.rectifications[0]?.previous.recommendation).toBe("Poursuivre.");
+    expect(rectified.bilan.complements).toHaveLength(1);
+    const read = await readRealizationBilan(world);
+    expect(read.found).toBe(true);
+    if (!read.found) return;
+    expect(read.studioVerdict).toBeNull();
+    expect(read.bilan.contentFingerprint).toBe(rectified.bilan.contentFingerprint);
+    const surfaces = projectBilanSurfaces(read.bilan);
+    expect(surfaces.analysis.recommendation).toBe("Corriger la recommandation.");
+    expect(surfaces.deliverables.facts).toHaveLength(1);
+    expect(surfaces.deliverables.facts[0]?.origin).toBe("nora_consultation");
+    expect(surfaces.sources.established).toBe(false);
+  });
+
+  it("keeps a historical studio verdict and refuses a second different bilan", async () => {
+    const world = await seed();
+    await db.insert(realizationQualifications).values({
+      id: newId("rqual"),
+      attemptId: world.attemptId,
+      projectId: world.projectId,
+      pilotId: world.pilotId,
+      status: "RECORDED",
+      verdict: "CONFORMING",
+      noraAnalysisMarkdown: "Avis Studio antérieur.",
+      limitsJson: "[]",
+      historyJson: "[]",
+      rubricsJson: "{}",
+    });
+    const created = await writeRealizationBilan({
+      ...world,
+      write: {
+        operation: "create",
+        ...body,
+        references: [{ label: "Rapport SDK", origin: "held_proof", note: null }],
+      },
+    });
+    expect(created.result).toBe("created");
+    const row = (await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId)))[0]!;
+    expect(row.verdict).toBe("CONFORMING");
+    expect(row.historyJson).toContain("Avis Studio antérieur.");
+    const read = await readRealizationBilan(world);
+    expect(read.found).toBe(true);
+    if (!read.found) return;
+    expect(read.studioVerdict).toBe("CONFORMING");
+    const surfaces = projectBilanSurfaces(read.bilan);
+    expect(surfaces.sources.established).toBe(true);
+    expect(surfaces.sources.references[0]?.origin).toBe("held_proof");
+    const conflict = await writeRealizationBilan({
+      ...world,
+      write: { operation: "create", ...body, recommendation: "Autre recommandation." },
+    });
+    expect(conflict.result).toBe("conflict");
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/consultation-autonomy.test.ts b/projects/sfia-studio-next/web/tests/unit/consultation-autonomy.test.ts
index eb9e80bb..520f65a4 100644
--- a/projects/sfia-studio-next/web/tests/unit/consultation-autonomy.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/consultation-autonomy.test.ts
@@ -70,7 +70,8 @@ describe("consultation accounting", () => {
         compose: (view) => ({ found: true, sourceRef: "decision:hdec_1", fingerprint: "b".repeat(64), ...view }),
       });
     }
-    expect(budget.remainingChars).toBe(0);
+    expect(budget.remainingChars).toBeGreaterThan(0);
+    expect(budget.remainingChars).toBeLessThan(1_000);
     expect(typeof page.nextCharOffset).toBe("number");
     expect(admitConsultationExtension(budget, {
       chars: 1_000,
@@ -81,7 +82,13 @@ describe("consultation accounting", () => {
       chars: 1_000,
       sourceRef: "decision:hdec_1",
       offset: 0,
+      fingerprint: "b".repeat(64),
     })).toMatchObject({ admitted: false, reason: "OFFSET_NOT_ESTABLISHED" });
+    expect(admitConsultationExtension(budget, {
+      chars: 1_000,
+      sourceRef: "decision:hdec_1",
+      offset: page.nextCharOffset as number,
+    })).toMatchObject({ admitted: false, reason: "IDENTITY_MISMATCH" });
     expect(admitConsultationExtension(budget, {
       chars: 64_001,
       sourceRef: "decision:hdec_1",
```
