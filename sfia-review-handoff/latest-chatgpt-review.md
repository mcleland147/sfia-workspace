# Review Pack — N07 remédiation UX et diagnostic fonctionnel

Date : 13/12/2026
Cycle : 8 — Delivery
Profil : CRITICAL
Base du pack : 734a701338e572be0dda15041e75774fbde7049f
Candidat : 1622a335c90db9504d951fa900bbc3e9ec1e83f4
Arbre web : 80f61fc01167f11d1d0434eed34b35e51f85b119
Remote : origin/feat/next-realization-bilan, fast-forward vérifié
Main : 3532536d2a224611e99ea77f83d17d3880c1f7ca
Handoff initial : 68918f86fe37091dc00fec3a058295823ca74d03

Avant de répondre à Morris, ChatGPT doit lire le Review Handoff publié sur sfia/review-handoff, fichier sfia-review-handoff/latest-chatgpt-review.md, au SHA exact de cette intervention. ChatGPT doit aussi consulter le candidat RECETTE réellement livré. La revue distingue la qualité UX, le diagnostic de l'incident, le fonctionnement non corrigé, la préservation des protections, et la livraison RECETTE avec les données Procura. Le rapport Cursor ne remplace pas cette lecture. ChatGPT conduit ensuite avec Morris la revue d'architecture de N07.

## Git Truth

Repository mcleland147/sfia-workspace. Branche feat/next-realization-bilan. HEAD local et distant 1622a335c90db9504d951fa900bbc3e9ec1e83f4. Merge-base avec origin/main : 3532536d. Aucun rebase, amend ou merge. Worktree de construction propre hors .tmp-sfia-review/. Ancien worktree RECETTE conservé, détaché à 3592043f2. Nouveau worktree détaché à 1622a335c.

## A — Remédiation UX

Morris a rejeté le runtime de 3592043f2. Le bilan canonique et le bloc historique Dossier en cours ou absent étaient deux branches sœurs : la seconde s'affichait dès qu'une tentative était sélectionnée, même quand la lecture canonique était rendue.

KEEP : arborescence par intervention, trois onglets, lecteurs existants, garde de tentative et de séquence, suivi d'exécution hors actions, protections de restitution.

ADAPT : en-tête métier, liste intitulée Réalisations, pièces visibles sans bilan, handoff INCOMPLETE distingué d'une absence, bandeau Réalisation jointe, libellés d'activité.

RETIRE : empilement canonique/historique, trois encadrés Exécution / Conformité / Analyse Nora sur le parcours nominal, titre Reprendre avec Nora, panneau permanent d'identifiants, action Consulter le bilan qui ouvrait la même destination que Voir les résultats.

CREATE : aucun nouvel écran. Aucun troisième composant de bilan.

Contrat visuel repris du wireframe V0.13 : intervention, titre de réalisation, métadonnée Contrat Vn et état lisible, onglets, synthèse, sections séparées, inventaire seulement s'il y a des faits, pièces consultables. Les exemples Procura du wireframe ne sont pas injectés.

UX-01 PASS structurel : une seule surface nominale.
UX-02 PASS structurel : le compteur compte des réalisations, pas des bilans.
UX-03 PASS structurel : UUID, COMPLETED et finished ne sont plus en premier niveau.
UX-04 PASS structurel : trois onglets distincts.
UX-05 PASS structurel : état sans bilan et action Demander le bilan à Nora, sans envoi automatique.
UX-06 NON PROUVÉ visuellement : la structure du bilan produit est dans le composant. Aucun bilan n'a été rendu dans un navigateur pendant ce lot.
UX-07 PASS structurel : l'inventaire ne dépend pas de l'existence du bilan. Un tableau vide n'est plus rendu.
UX-08 PASS structurel : contrat, rapport SDK et Review Handoff restent listés si le bilan est absent.
UX-09 PASS structurel : absent, restreint, erreur de lecture et handoff incomplet ont des libellés distincts.
UX-10 PASS structurel : les ouvertures réutilisent les lectures existantes.
UX-11 PASS structurel : Travail garde son titre. Le rattachement ne force plus la colonne de contexte.
UX-12 PASS structurel : Voir le contrat, Retour au travail, Demander le bilan à Nora, Voir les résultats. Consulter le bilan en double est retiré.
UX-13 PASS structurel : les six outils observés ont un libellé métier. Le groupe résiduel s'intitule Activité observée.
UX-14 PASS tests : realization-bilan.pg.test.ts, canonical-bilan-selection.test.ts et activity-labels.test.ts, 40 tests, base e2e. Les fonctions d'écriture, d'admission et de restriction ne sont pas modifiées, hors l'ajout du statut de handoff à la projection de lecture.
UX-15 NON PROUVÉ : aucune capture navigateur de ce lot. Playwright 3101 n'a pas été relancé. L'échec antérieur sur deterministic-fixture reste hors périmètre.
UX-16 PASS runtime : RECETTE sert 1622a335c, build LZKSksuVNsDKt43udx1gu, PID 26498, port 3200.

UX IMPLEMENTED — MORRIS VALIDATION PENDING. UX VALIDATED n'est pas déclaré.

## B — Diagnostic fonctionnel

FUNCTIONAL DIAGNOSIS COMPLETE. FUNCTIONAL CORRECTION NOT PERFORMED.

### A. Résumé

PROVEN. Le 13/12/2026, après la livraison 3592043f2, Morris a demandé le bilan de la tentative efx_f0794e2e-6c6b-45eb-b894-858eef5239da, contrat tctr_1ae64eff version 2, projet Procura proj_5b3c6334-f42a-44cd-b157-17e50ca04256. Nora a produit le bilan et le message. La phrase Réponse retirée est un masque de lecture, pas une absence de production.

### B. Chronologie

OBSERVED en lecture seule, sans rejouer le tour.

1. Rattachement : realizationSelection dossier:efx_f0794e2e:::1. mobilizedAttemptIds contient uniquement cette tentative.
2. Demande : message utilisateur msg_cc14498c-8c1b-40fe-a644-4e7e88665c7d, 41 caractères, statut COMPLETE.
3. Tour : tcmd_8d159254-4024-4f06-88fb-a450d6bacdfa, statut COMPLETE, client_turn_key turn-fafa6b1a-7111-4087-9de0-640a1f3f055a, operation op_8383c8e0-cd78-43d5-a96c-842635130be7, generation gen_22e20418-3f3d-4497-8b2f-4203c1e8c63c, request req_e66a6889-2b76-44c0-bbbb-b39b202f4ce9.
4. Message assistant msg_a38ff5ce-7390-44f1-ab2c-b2a11b32dc61, COMPLETE, 1615 caractères, créé 13:16:58.686393+00. Le texte stocké commence par un titre de bilan. Il n'est pas vide.
5. Admission : realizationBilan.result created, reason null, attemptId efx_f0794e2e, contentFingerprint 8dd1e80af92b2c182eae569a584fb9fba64c49e97630e2bdfa32d326600bd66e.
6. Matérialisation : rqual_e67d971b-6a23-4aad-967e-03c062e93ed1, verdict INDETERMINATE, préfixe nora-realization-bilan/v1, 6175 caractères, limites BILAN_CANONICAL_NO_STUDIO_VERDICT, STUDIO_JUDGMENT:ABSENT, EXPLICIT_ANALYSIS_HOLDER_NO_BUSINESS_VERDICT.

### C. Etat du bilan

PROVEN. La ligne existe. Ce n'est pas une absence. Une capture ultérieure sur une autre réalisation ne prouve rien pour efx_f0794e2e.

### D. Etat de la réponse

PROVEN. Le corps est persisté. Le masque vide le contenu à la lecture et pose WITHHELD_DERIVED_RESPONSE. La ligne n'est pas supprimée.

### E. Chemin du masquage

PROVEN par le code de 3592043f2, inchangé sur ce point dans 1622a335c.

withheldAssistantMessageIds appelle recordedBilanRestricted. Celui-ci lit realizationBilan.attemptId puis isCanonicalBilanRestricted. readRealizationBilan calcule derivedSourcesRestricted. Si une source CONSULTED ou PARTIAL est restreinte, la lecture retourne found et restricted. Le message assistant est alors vidé. listTurnProjections retire la référence bilan. Un rejeu COMPLETE passe par le même contrôle.

### F. Sources et contrôles

PROVEN. Le JSON du bilan contient quatre sources, toutes en couverture CONSULTED, kind REPORT :

- d8:read_authorized_contract:tctr_1ae64eff-1826-4447-af1d-fb5d677b4afb, empreinte 0d140e87fefc2630ce33c3144842b294db84235e66f7c1c79e028556918c0d8c
- d8:read_sdk_original_report:efx_f0794e2e-6c6b-45eb-b894-858eef5239da, empreinte 65575dd528029b90bf8ccc30cae6b6fd679daa81007b99c7015f9c58051e5912
- d8:read_realization_handoff_report:rhf_518fac4c-629d-4bd6-b8a9-a7ab903b40b6, empreinte 15324178962981d8b95afe89c39381fc0e6ed474d171ae81c05362462ffa65f5
- d8:read_held_production:procura/approval-eligibility/APPROVAL-REFUSAL-DESIGN.md, SHA 900750a8175a703578b1013754236b80039f26ac

journalD8 enregistre ref = d8:<tool>:<ref>. sourceRefRestricted reconnaît realization, bilan, git-file, git-pdf, git-pr, git-pr-files, git-commit, git-repo, document, contract et technical-contract. Le repli final retourne restreint. Aucune des quatre références n'entre dans une famille reconnue. derivedSourcesRestricted s'arrête donc à la première.

Les outils PARTIELLE vus à l'écran, list_realization_evidence et read_studio_qualification, ne sont pas dans ce tableau CONSULTED. Ils ne sont pas la cause stockée.

Handoff rhf_518fac4c : statut INCOMPLETE, 5611 caractères. OBSERVED. Ce n'est pas une absence. Le lien Git de mcleland147/chantiers360, dépôt de la tentative, est ATTACHED, dépôt ACTIVE, autorisation CONNECTED. OBSERVED. L'appel vivant listProjectGitSources n'a pas été exécuté, pour ne pas risquer un retrait. Le verdict contentAuthorized courant n'est donc pas observé. Il n'est pas nécessaire : les références d8 restreignent la lecture même si le contenu de la tentative est autorisé.

### G. Causes prouvées

La production a réussi. Le bilan est enregistré. Le message est stocké. Le masque vient du repli de sourceRefRestricted sur des références d8: réellement consultées, puis de recordedBilanRestricted et withheldAssistantMessageIds.

### H. Hypothèses restantes

HYPOTHESIS non nécessaire au masque : contentAuthorized pourrait aussi être faux si le contrôle vivant du dépôt retourne not_current. NOT OBSERVED, appel non exécuté.

NOT OBSERVED : admission refusée, erreur de matérialisation, clôture partielle, fencing, épuisement de ressources. Le tour est COMPLETE et le résultat est created.

NOT OBSERVED : une source d'une autre tentative. mobilizedAttemptIds ne contient que efx_f0794e2e.

### I. Ecarts au dossier V0.13

Le dossier attend une restitution lisible quand les pièces de la tentative restent autorisées. Le journal d8 et le contrôle de provenance ne partagent pas le même vocabulaire de références. Une pièce incomplète a été consultée et enregistrée comme CONSULTED, puis le repli la traite comme une source inconnue. Ce n'est pas le contrat de lecture visé. La correction n'est pas faite.

### J. Extraits utiles

sourceRefRestricted, realization-bilan.ts, repli return true après les familles reconnues.
derivedSourcesRestricted ne retient que CONSULTED et PARTIAL.
readRealizationBilan : restricted si le contenu n'est pas autorisé ou si une source dérivée l'est. Le motif serait DERIVED_SOURCE_RESTRICTED quand le contenu est autorisé.
journalD8, d8-evidence-read.ts : préfixe d8:.
withheldAssistantMessageIds, derived-consultation.ts : masque le message entier.

### K. Options non implémentées

1. Résoudre chaque référence d8 vers l'objet déjà contrôlé : contrat, rapport, handoff, fichier. Ne pas autoriser le préfixe en bloc.
2. Journaliser dès l'écriture les familles déjà reconnues, et relire les bilans historiques. Le format d8 resterait dans l'activité.
3. Ne plus faire dépendre la restitution des enveloppes d'outils, seulement des objets. Cela affaiblirait le contrôle ajouté au cycle 2 si une enveloppe pointe une autre tentative.
4. Ne pas masquer toute la réponse quand les seules références inconnues sont les pièces de la tentative cible encore autorisées. Risque de laisser passer une référence d8 qui désigne une autre source privée.

### L. Impacts

L'option 1 conserve le contrôle et explique le motif. Elle exige un mapping exact, pas une regex large. L'option 2 change le journal futur et laisse les lignes déjà écrites masquées tant qu'elles ne sont pas relues. L'option 3 peut rouvrir une fuite que le masque entier devait fermer. L'option 4 dépend d'une preuve que chaque référence d8 reste dans la tentative cible. Ici les quatre le sont, mais la règle doit rester générale.

### M. Recommandation

Recommandation Cursor, non appliquée : option 1, avec relecture des bilans déjà enregistrés, sans liste blanche du préfixe d8:, sans suppression du repli, sans contournement de droit et sans masquage du message d'erreur. Morris arbitre après la revue.

## Livraison RECETTE

URL http://127.0.0.1:3200
SHA 1622a335c90db9504d951fa900bbc3e9ec1e83f4
BUILD_ID LZKSksuVNsDKt43udx1gu
PID 26498
Mode next start, NODE_ENV production, STUDIO_LANE RECETTE
Worktree /Users/morris/Projects/sfia-wt-next-recette-ux-20261213
Ancien worktree conservé /Users/morris/Projects/sfia-wt-next-recette-n07-20261213, build XUY4B3TKHekRUKiJqn0ri, SHA 3592043f2
PostgreSQL 127.0.0.1:5434, base sfia_next_recette_ml4, conteneur sfia-next-recette-pg
Schéma source inchangé par rapport à 3592043f2. Aucune migration exécutée.
Lockfile et product-version.ts inchangés. Version 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE.
DEV PID 68446 toujours en écoute sur 3100. Ses fichiers de construction ont été rechargés par le serveur de développement. Il n'a pas été redémarré. Ses données n'ont pas été modifiées.

Sauvegarde avant bascule, restauration non exécutée :
/Users/morris/.local/share/sfia-studio-next/backups/recette-before-ux-20261213-143859/sfia_next_recette_ml4.dump
2 822 383 octets
SHA-256 6cc85f75ea44fb7f82c6e27ed0c9a4d441123169d8d9a3e17443be245f85ed0d
pg_restore -l : 414 lignes. Le script et la plist ont été copiés dans le même dossier.

Comptages avant et après, identiques : projets 34, messages 1029, tentatives 21, contrats 22, handoffs 8, qualifications 6, décisions 36, liens Git 23.
Les messages msg_cc14498c et msg_a38ff5ce et la qualification rqual_e67d971b sont inchangés.
/login 200. API projet non authentifiée 401.

Rollback runtime : rétablir le script sauvegardé, qui pointe le worktree 3592043f2, puis relancer le LaunchAgent. Aucune restauration destructive de la base n'est prévue.

## Tests

tsc produit : aucune erreur dans src. Les 119 diagnostics historiques de tests ne sont pas repris.
eslint des fichiers touchés : 0 erreur. Les avertissements listés sont antérieurs.
vitest, DATABASE_URL du shell écartée pour ne pas viser 5434 : 40 tests passés sur la base e2e dérivée du port 5433.
Build de production du worktree RECETTE : réussi, BUILD_ID LZKSksuVNsDKt43udx1gu.
Aucune capture navigateur. Aucun appel Nora LIVE. Aucun dispatch.

## Réserves

Le masque reste présent après cette livraison. C'est voulu. Le candidat UX n'est pas une correction de production du bilan.
UX-06 et UX-15 ne sont pas prouvés par une observation visuelle.
Le contrôle vivant du dépôt n'a pas été appelé.
Cycle 3 NOT ACCEPTED. Cycle 4 NOT OPENED. N08 NOT RUN. R5 IN PROGRESS. ML5 OPEN. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

## Verdict

UX IMPLEMENTED — MORRIS VALIDATION PENDING
FUNCTIONAL DIAGNOSIS COMPLETE
FUNCTIONAL CORRECTION NOT PERFORMED
READY WITH RESERVES

## Diff complet depuis 734a7013

Les lignes de contexte du diff qui n'étaient qu'un espace ont été vidées pour le contrôle du publisher. Le compte est indiqué après le diff.

```
diff --git a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
index a741c6743..cdfc5bec9 100644
--- a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique intégré de réalisation : Travail avec Nora

+> As-built 13/12/2026 : Travail reste Travail. Le rattachement d'une réalisation est un bandeau retirable, sans panneau d'identifiants. Le suivi distingue demander le bilan et ouvrir les résultats. Voir le suivi §50.
+>
 > As-built DEV 13/12/2026 : Studio relit l'admission durable avant d'écrire. Les sources consultées accompagnent la création, le complément et la rectification. `consultRealizationBilan` résout l'identité, l'analyse enregistrée et les faits du dossier à partir du Pilote, du projet et de la tentative. Voir le suivi §46.
 >
 > As-built DEV 13/12/2026 : Nora capture un bilan en cinq textes. Studio l'enregistre après avoir confirmé la propriété du tour, sans verdict métier préalable. Le même bilan se relit, se complète et se rectifie. Un titre libre de Review Handoff n'est plus un motif d'incomplétude. Voir le suivi §43.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
index 8c9a4d529..f4be0df77 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Spécification fonctionnelle R2

+> As-built 13/12/2026 : une seule surface de résultats. Les pièces originales restent listées sans bilan. Un handoff incomplet n'est pas une absence. Le masquage d'une réponse dont les sources sont des références `d8:` est diagnostiqué, non corrigé. Voir le suivi §50.
+>
 > As-built DEV 13/12/2026 : Résultats lit le bilan canonique en trois onglets. Une source Git, un document ou un contrat consulté reste soumis à son droit courant. Voir le suivi §47.
 >
 > As-built DEV 13/12/2026 : l'écriture du bilan relit l'admission du tour. Un effet enregistré reste identifiable si son texte devient inaccessible. Une source complémentaire perdue protège le texte qui en dépend sans effacer le bilan. La lecture des livrables part des faits détenus. Voir le suivi §46.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index c0861a358..8d2396c6d 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 20. Remédiation UX N07 — diagnostic du masquage — 13/12/2026
+
+L'UX rejetée sur `3592043f2` est reprise dans la composition des écrans. Le masquage de la réponse de `tcmd_8d159254` n'est pas une absence de bilan : la ligne canonique et le texte assistant sont en base. Les références consultées `d8:` tombent dans le repli restrictif. Cette cause n'est pas corrigée dans ce lot. CA07 reste LIVE NOT RUN.
+
 ## 19. Livraison RECETTE N07 — 13/12/2026

 La revue de `5f239469` laissait deux écarts. Une réponse reformulée n'était protégée que par une correspondance de chaînes. Une pièce ouverte ne portait pas la tentative. Les deux sont repris sur les mécanismes existants. La base RECETTE n'a pas été migrée. CA07 reste LIVE NOT RUN.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index 7c8e4191c..6f5df02ef 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 50. N07 remédiation UX et diagnostic — 13/12/2026
+
+Morris n'a pas validé l'UX du candidat `3592043f2`. Ce lot retire la double surface de résultats, le titre Reprendre avec Nora, les identifiants en premier niveau et les actions dupliquées. Les trois onglets restent. Un handoff INCOMPLETE n'est pas rendu absent. La cause du masquage du tour `tcmd_8d159254` est établie : les quatre sources consultées sont des références `d8:` que le repli de `sourceRefRestricted` traite comme inconnues. Le bilan `rqual_e67d971b` et le message `msg_a38ff5ce` existent. Aucune correction de cette restriction n'est faite. Cycle 4 non ouvert.
+
 ## 49. N07 livré en RECETTE — 13/12/2026

 Morris valide le comportement et l'IHM sur Procura en RECETTE. Le candidat figé est `3592043f2`. La base `sfia_next_recette_ml4` a été sauvegardée avant la bascule. Les comptages de projets, messages, tentatives, contrats, handoffs, qualifications et décisions sont identiques avant et après. La tentative `efx_f0794e2e` reste COMPLETED. Cycle 4 non ouvert. Réception non prononcée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index d90f3ff61..0ed4a20fb 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 remédiation UX, diagnostic sans correction fonctionnelle
+
+Résultats n'empile plus l'ancienne lecture sous le bilan canonique. Les pièces originales restent proposées sans bilan enregistré. Travail garde son titre et un rattachement léger. Le suivi ne propose plus deux actions vers le même objet. L'activité traduit les noms d'outils. Le masquage du tour Procura `tcmd_8d159254` est diagnostiqué et non corrigé. Version `0.0.0-dev`. NO RELEASE. Cycle 3 non reçu. Cycle 4 non ouvert.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 livré en RECETTE pour validation Morris

 RECETTE sert `3592043f2` sur http://127.0.0.1:3200, build `XUY4B3TKHekRUKiJqn0ri`, processus 13069. Les données Procura sont inchangées. Une réponse qui dépend d'un bilan restreint est masquée en entier. Une pièce ouverte reste liée à sa réalisation. La validation fonctionnelle et visuelle reste à Morris. NO RELEASE.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 6674d519c..acd0efbc6 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 remédiation UX, correction fonctionnelle non faite
+
+La composition des résultats, de Travail, du suivi et de l'activité est reprise. Le tour Procura `tcmd_8d159254` a produit le bilan `rqual_e67d971b` ; la réponse `msg_a38ff5ce` est masquée à la lecture parce que ses sources `d8:` sont inconnues du contrôle. Cette restriction n'est pas modifiée. Réception du cycle 3 non prononcée. UX non validée par Morris.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 en RECETTE, validation Morris en attente

 Une paraphrase dépendant d'un bilan dont une source Git est retirée est masquée, y compris au rejeu COMPLETE. La pièce affichée porte la tentative sélectionnée. RECETTE `3592043f2` sert Procura sans nouvelle tentative. Nora LIVE n'a pas été appelée par l'intégrateur.
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 0743ae93f..86c84b41e 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -5,7 +5,6 @@ import { useParams, useRouter, useSearchParams } from "next/navigation";
 import { ProjectChrome } from "@/components/figma/ProjectChrome";
 import { PersonalSpaceOpenSignal } from "@/components/portfolio/PersonalSpaceOpenSignal";
 import { NoraConversation } from "@/components/figma/NoraConversation";
-import { RealizationContextPanel } from "@/components/figma/RealizationContextPanel";
 import { CursorRealizationSurface } from "@/components/figma/CursorRealizationSurface";
 import { TravailViewer, type TravailViewerResource } from "@/components/figma/TravailViewer";
 import { ContractViewer, type ContractViewerModel } from "@/components/figma/ContractViewer";
@@ -3839,8 +3838,8 @@ export default function ProjectPage() {
   }

   const travailLayout =
-    contractViewer || viewer || dossierAttachment?.attemptId
-      ? viewerEnlarged && !contractViewer && !dossierAttachment?.attemptId
+    contractViewer || viewer
+      ? viewerEnlarged && !contractViewer
         ? "enlarged"
         : "split"
       : "normal";
@@ -3917,13 +3916,7 @@ export default function ProjectPage() {
   const travailHero =
     surface !== "travail"
       ? null
-      : dossierAttachment?.attemptId
-        ? {
-            kicker: "ESPACE PROJET  /  REPRENDRE AVEC NORA",
-            title: "Reprendre avec Nora",
-            sub: "Depuis un bilan, revenir au fil avec une référence jointe au message, sans déclenchement automatique.",
-          }
-        : qualificationLockActive
+      : qualificationLockActive
           ? {
               kicker: "ESPACE PROJET  /  TRAVAIL AVEC NORA",
               title: "Nora prépare votre trajectoire",
@@ -4159,8 +4152,6 @@ export default function ProjectPage() {
                     : undefined
                 }
               />
-            ) : dossierAttachment?.attemptId ? (
-              <RealizationContextPanel projectName={projectName} attachment={dossierAttachment} />
             ) : (
             <div className="fig-inspector" data-testid="travail-aside-inspector">
               <p className="fig-kicker">Contexte projet</p>
diff --git a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
index 8d84c6875..961c41dea 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CanonicalBilanReading.tsx
@@ -46,6 +46,7 @@ export type CanonicalBilanReadingData = {
   };
   sources: {
     sdkAvailable: boolean;
+    handoffStatus?: string | null;
     handoffDetained: boolean;
     handoffConsulted: boolean;
     consulted: Array<{ ref: string; coverage: string; versionOrSha?: string | null }> | null;
@@ -54,6 +55,32 @@ export type CanonicalBilanReadingData = {
   };
 };

+function handoffCaption(status: string | null | undefined, detained: boolean): string {
+  if (!detained) return "Absent";
+  if (status === "INCOMPLETE") return "Reçu, incomplet";
+  if (status === "RECEIVED") return "Reçu";
+  return "Détenu";
+}
+
+function consultedLabel(ref: string): string {
+  if (ref.includes("read_authorized_contract")) return "Contrat autorisé";
+  if (ref.includes("read_sdk_original_report")) return "Rapport original";
+  if (ref.includes("read_realization_handoff_report")) return "Review Handoff";
+  if (ref.startsWith("d8:read_held_production:")) return `Production ${ref.slice("d8:read_held_production:".length)}`;
+  if (ref.startsWith("git-file:")) return "Fichier Git";
+  if (ref.startsWith("document:")) return "Document";
+  return "Source consultée";
+}
+
+function readableAttemptStatus(status: string | null | undefined): string | null {
+  if (status === "COMPLETED") return "Terminée";
+  if (status === "FAILED") return "Échouée";
+  if (status === "CANCELLED") return "Annulée";
+  if (status === "PREPARED") return "Préparée";
+  if (status === "DISPATCHED") return "En cours";
+  return null;
+}
+
 function listCaption(list: FactList | undefined, emptyLabel: string): string {
   if (!list || list.state === "unknown") return "Non établi";
   if (list.state === "not_applicable") return "Non applicable";
@@ -84,6 +111,8 @@ export function CanonicalBilanReading(props: {
   onDiscuss?: () => void;
   onOpenContract?: () => void;
   onOpenPiece?: (piece: "sdk" | "handoff") => void;
+  openedOriginal?: string | null;
+  onCloseOriginal?: () => void;
 }) {
   const [tab, setTab] = useState<CanonicalBilanTab>("analyse");
   const reading = props.reading;
@@ -91,10 +120,14 @@ export function CanonicalBilanReading(props: {
   return (
     <div className="fig-realization-bilan" data-testid="canonical-bilan" data-restricted={reading.restricted ? "true" : "false"} data-found={reading.found ? "true" : "false"}>
       <header className="fig-bilan-head">
-        <p className="fig-cv-kicker">
-          {[reading.identity.interventionTitle, reading.identity.contractKey && reading.identity.contractVersion != null ? `${reading.identity.contractKey} · version ${reading.identity.contractVersion}` : reading.identity.contractKey, reading.identity.status].filter(Boolean).join("  /  ")}
-        </p>
+        <p className="fig-cv-kicker">{reading.identity.interventionTitle || "Réalisation"}</p>
         <h2 className="fig-bilan-title">{reading.identity.contractTitle || "Bilan de la réalisation"}</h2>
+        <p className="fig-cv-meta">
+          {[
+            reading.identity.contractVersion != null ? `Contrat V${reading.identity.contractVersion}` : null,
+            readableAttemptStatus(reading.identity.status),
+          ].filter(Boolean).join(" · ")}
+        </p>
         <div className="fig-bilan-nora-actions">
           {props.onOpenContract ? (
             <button type="button" className="fig-cv-link" data-testid="canonical-open-contract" onClick={props.onOpenContract}>Voir le contrat</button>
@@ -113,7 +146,15 @@ export function CanonicalBilanReading(props: {
       </nav>
       {tab === "analyse" ? (
         <div data-testid="canonical-analyse">
-          {!reading.found ? <p data-testid="canonical-absent">Aucun bilan enregistré pour cette réalisation.</p> : null}
+          {!reading.found ? (
+            <div className="fig-canonical-empty" data-testid="canonical-absent">
+              <h3>Aucun bilan produit</h3>
+              <p>Les restitutions de cette réalisation restent consultables dans Sources et preuves.</p>
+              {props.onDiscuss ? (
+                <button type="button" className="fig-cv-link" data-testid="canonical-ask" onClick={props.onDiscuss}>Demander le bilan à Nora</button>
+              ) : null}
+            </div>
+          ) : null}
           {reading.found && reading.restricted ? <p data-testid="canonical-restricted">Le bilan est enregistré. Son texte reste inaccessible.</p> : null}
           {analysis ? (
             <>
@@ -144,42 +185,47 @@ export function CanonicalBilanReading(props: {
       {tab === "livrables" ? (
         <div data-testid="canonical-livrables">
           <h3>Inventaire des livrables</h3>
-          <p data-testid="canonical-files-created">Créés : {listCaption(reading.deliverables.filesCreated, "Aucun fichier créé établi")}</p>
-          <p>Modifiés : {listCaption(reading.deliverables.filesModified, "Aucun fichier modifié établi")}</p>
-          <table className="fig-canonical-table">
-            <thead><tr><th>Référence</th><th>Observation</th><th>Origine</th><th>Limite</th></tr></thead>
-            <tbody>
-              {reading.deliverables.facts.filter((fact) => fact.source === "manifest" || fact.source === "git").map((fact) => (
-                <tr key={`${fact.reference}-${fact.observation}`}><td>{fact.reference}</td><td>{fact.observation}</td><td>{fact.proofLevel}</td><td>{fact.limit ?? ""}</td></tr>
-              ))}
-            </tbody>
-          </table>
+          {reading.deliverables.facts.some((fact) => fact.source === "manifest" || fact.source === "git") ? (
+            <table className="fig-canonical-table">
+              <thead><tr><th>Référence</th><th>Observation</th><th>Origine</th><th>Limite</th></tr></thead>
+              <tbody>
+                {reading.deliverables.facts.filter((fact) => fact.source === "manifest" || fact.source === "git").map((fact) => (
+                  <tr key={`${fact.reference}-${fact.observation}`}><td>{fact.reference}</td><td>{fact.observation}</td><td>{fact.proofLevel}</td><td>{fact.limit ?? ""}</td></tr>
+                ))}
+              </tbody>
+            </table>
+          ) : (
+            <p data-testid="canonical-files-created">Inventaire détaillé non établi. {listCaption(reading.deliverables.filesCreated, "Aucun fichier créé n'est établi.")}</p>
+          )}
           <h3>Tests et vérifications</h3>
-          <p data-testid="canonical-tests-declared">Déclarés : {listCaption(reading.deliverables.testsDeclared, "Aucun test déclaré")}</p>
-          <p data-testid="canonical-tests-captured">Capturés : {listCaption(reading.deliverables.testsCaptured, "Aucun test capturé")}</p>
-          <p>Un test déclaré n est pas un test exécuté.</p>
+          <p data-testid="canonical-tests-declared">Déclarés : {listCaption(reading.deliverables.testsDeclared, "Non établi")}</p>
+          <p data-testid="canonical-tests-captured">Capturés : {listCaption(reading.deliverables.testsCaptured, "Non établi")}</p>
+          <p>Un test déclaré reste distinct d&apos;un test exécuté.</p>
           <h3>Publication Git</h3>
-          <p>{reading.identity.workSha ? `Commit ${reading.identity.workSha}` : "Commit non établi"}</p>
+          <p>{reading.identity.workSha ? `Commit ${reading.identity.workSha}` : "Publication détaillée non établie."}</p>
         </div>
       ) : null}
       {tab === "sources" ? (
         <div data-testid="canonical-sources">
-          {reading.found ? (
-            <>
-              <h3>Restitutions et pièces</h3>
-              <div className="fig-canonical-source"><strong>Contrat</strong><span>{reading.identity.contractKey ? `${reading.identity.contractKey} · version ${reading.identity.contractVersion ?? "?"}` : "Non établi"}</span>{props.onOpenContract ? <button type="button" onClick={props.onOpenContract}>Consulter</button> : null}</div>
-              <div className="fig-canonical-source"><strong>Rapport SDK</strong><span>{reading.sources.sdkAvailable ? "Disponible" : "Non établi"}</span>{reading.sources.sdkAvailable && props.onOpenPiece ? <button type="button" data-testid="canonical-open-sdk" onClick={() => props.onOpenPiece?.("sdk")}>Consulter</button> : null}</div>
-              <div className="fig-canonical-source" data-testid="canonical-handoff"><strong>Review Handoff</strong><span>{reading.sources.handoffDetained ? "Détenu" : "Non détenu"} · {reading.sources.handoffConsulted ? "consulté" : "non consulté"}</span>{reading.sources.handoffDetained && props.onOpenPiece ? <button type="button" data-testid="canonical-open-handoff" onClick={() => props.onOpenPiece?.("handoff")}>Consulter</button> : null}</div>
-              <h3>Sources complémentaires</h3>
-              {reading.sources.provenanceLimit === "CONSULTED_SOURCES_NOT_RECORDED" ? <p>La provenance consultée de ce bilan n est pas établie.</p> : null}
-              {(reading.sources.declaredByNora ?? []).map((item) => (
-                <p key={item.label}>Déclaration · {item.label} · {item.origin}</p>
-              ))}
-              {reading.restricted ? <p>Les sources devenues inaccessibles ne sont pas détaillées.</p> : (reading.sources.consulted ?? []).map((item) => (
-                <p key={`${item.ref}-${item.versionOrSha ?? ""}`}>{item.ref} · {item.coverage}{item.versionOrSha ? ` · ${item.versionOrSha}` : ""}</p>
-              ))}
-            </>
-          ) : <p>Aucune provenance de bilan : aucun bilan n est enregistré.</p>}
+          <h3>Restitutions et pièces</h3>
+          <div className="fig-canonical-source"><strong>Contrat autorisé</strong><span>{reading.identity.contractVersion != null ? `Version ${reading.identity.contractVersion}` : "Version non établie"}</span>{props.onOpenContract ? <button type="button" onClick={props.onOpenContract}>Consulter</button> : null}</div>
+          <div className="fig-canonical-source"><strong>Rapport SDK original</strong><span>{reading.sources.sdkAvailable ? "Disponible" : "Non établi"}</span>{reading.sources.sdkAvailable && props.onOpenPiece ? <button type="button" data-testid="canonical-open-sdk" onClick={() => props.onOpenPiece?.("sdk")}>Consulter</button> : null}</div>
+          <div className="fig-canonical-source" data-testid="canonical-handoff"><strong>Review Handoff</strong><span>{handoffCaption(reading.sources.handoffStatus, reading.sources.handoffDetained)}{reading.sources.handoffConsulted ? " · consulté" : ""}</span>{reading.sources.handoffDetained && props.onOpenPiece ? <button type="button" data-testid="canonical-open-handoff" onClick={() => props.onOpenPiece?.("handoff")}>Consulter</button> : null}</div>
+          {props.openedOriginal ? (
+            <div className="fig-canonical-section" data-testid="canonical-original">
+              <button type="button" className="fig-cv-link" onClick={props.onCloseOriginal}>Fermer la pièce</button>
+              <SafeMarkdown content={props.openedOriginal} />
+            </div>
+          ) : null}
+          <h3>Sources complémentaires</h3>
+          {!reading.found ? <p>Aucune investigation Nora n&apos;est enregistrée pour cette réalisation.</p> : null}
+          {reading.found && reading.sources.provenanceLimit === "CONSULTED_SOURCES_NOT_RECORDED" ? <p>La provenance consultée de ce bilan n&apos;est pas établie.</p> : null}
+          {(reading.sources.declaredByNora ?? []).map((item) => (
+            <p key={item.label}>Déclaration · {item.label} · {item.origin}</p>
+          ))}
+          {reading.restricted ? <p>Les sources devenues inaccessibles ne sont pas détaillées.</p> : (reading.sources.consulted ?? []).map((item) => (
+            <p key={`${item.ref}-${item.versionOrSha ?? ""}`}>{consultedLabel(item.ref)} · {item.coverage === "PARTIAL" ? "partielle" : "consultée"}</p>
+          ))}
         </div>
       ) : null}
     </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 58778fc61..5100bd0cd 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -2210,17 +2210,17 @@ export function CursorRealizationSurface(props: {
             data-testid="realization-attempts"
           >
             <div className="fig-results-bilans-head">
-              <h3>Bilans disponibles</h3>
+              <h3>Réalisations</h3>
               <span className="fig-results-bilans-count" data-testid="bilans-count">
-                {dossierCount} bilan{dossierCount === 1 ? "" : "s"}
+                {dossierCount} réalisation{dossierCount === 1 ? "" : "s"}
               </span>
             </div>
             <p className="fig-results-list-sub">
-              Dossiers disponibles, regroupés par intervention
+              Réalisations du projet, regroupées par intervention
             </p>
             <hr className="fig-results-list-rule" />
             {listedDossiers.length === 0 ? (
-              <p className="muted">Aucun bilan pour ce projet.</p>
+              <p className="muted">Aucune réalisation pour ce projet.</p>
             ) : (
               [...dossierGroups(listedDossiers, contracts).entries()].map(([interventionId, rows]) => (
                 <details
@@ -2245,7 +2245,7 @@ export function CursorRealizationSurface(props: {
                             : interventionTitle.get(interventionId) || "Intervention"}
                         </span>
                         <span className="fig-tree-count">
-                          {rows.length} bilan{rows.length === 1 ? "" : "s"}
+                          {rows.length} réalisation{rows.length === 1 ? "" : "s"}
                         </span>
                       </span>
                     </span>
@@ -2298,8 +2298,6 @@ export function CursorRealizationSurface(props: {
           </section>
           <div className="fig-results-dossier" data-testid="results-dossier">
             {canonicalReading && selectedAttempt && canonicalReading.identity.attemptId === selectedAttempt.attemptId ? (
-              <>
-              {openedPiece && openedPiece.attemptId === selectedAttempt.attemptId ? <pre data-testid="canonical-piece">{openedPiece.text}</pre> : null}
               <CanonicalBilanReading
                 reading={canonicalReading}
                 onOpenContract={() => {
@@ -2347,10 +2345,10 @@ export function CursorRealizationSurface(props: {
                     pieces: null,
                   });
                 }}
+                openedOriginal={openedPiece && openedPiece.attemptId === selectedAttempt.attemptId ? openedPiece.text : null}
+                onCloseOriginal={() => setOpenedPiece(null)}
               />
-              </>
-            ) : null}
-            {bilan && selectedAttempt && !canonicalReading ? (
+            ) : bilan && selectedAttempt ? (
               <RealizationBilan
                 attemptId={selectedAttempt.attemptId}
                 verdict={bilan.verdict}
@@ -2422,56 +2420,16 @@ export function CursorRealizationSurface(props: {
                 className="fig-results-dossier-pending"
                 data-testid="results-dossier-pending"
               >
-                <p className="fig-cv-kicker">
-                  BILAN&nbsp;&nbsp;{selectedAttempt.attemptId.slice(0, 12).toUpperCase()}
-                </p>
-                <h3 className="fig-cv-title">Dossier en cours ou absent</h3>
+                <h3 className="fig-cv-title">{status || "Lecture du bilan"}</h3>
                 <p className="fig-cv-meta">
-                  Aucun bilan consultable pour cette intervention pour le moment.
-                  Une information absente n&apos;est pas une absence d&apos;écart. Lecture seule — aucun
-                  arbitrage requis ici.
+                  {status === "La lecture du bilan a échoué."
+                    ? "Une erreur de lecture n'est pas une absence de bilan."
+                    : "La lecture est en cours."}
                 </p>
-                <div className="fig-bilan-appreciations">
-                  <article className="fig-bilan-appreciation">
-                    <p className="fig-bilan-appreciation-label">EXÉCUTION</p>
-                    <p className="fig-bilan-appreciation-value">
-                      {attemptStatusLabel(selectedAttempt.status)}
-                    </p>
-                  </article>
-                  <article className="fig-bilan-appreciation">
-                    <p className="fig-bilan-appreciation-label">CONFORMITÉ</p>
-                    <p className="fig-bilan-appreciation-value">Non disponible</p>
-                  </article>
-                  <article className="fig-bilan-appreciation">
-                    <p className="fig-bilan-appreciation-label">ANALYSE NORA</p>
-                    <p className="fig-bilan-appreciation-value">Non disponible</p>
-                  </article>
-                </div>
-                <div className="fig-exec-filters" style={{ marginTop: 14 }}>
-                  <button
-                    type="button"
-                    className="btn secondary"
-                    data-testid="results-reprise-nora-pending"
-                    onClick={() => {
-                      props.onDiscussWithNora?.({
-                        attemptId: selectedAttempt.attemptId,
-                        contractId: selectedAttempt.plan.contractId,
-                        handoffId: null,
-                        dossierVersion: null,
-                        verdictD8: selectedAttempt.status,
-                        noraKind: null,
-                        fingerprint: selectedAttempt.fingerprint,
-                        pieces: null,
-                      });
-                    }}
-                  >
-                    Reprendre avec Nora
-                  </button>
-                </div>
               </div>
             ) : (
               <p className="muted" data-testid="results-dossier-empty">
-                Sélectionnez un bilan à gauche pour ouvrir le dossier.
+                Sélectionnez une réalisation à gauche.
               </p>
             )}
           </div>
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
index 0a852f975..40438d39b 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraLiveActivity.tsx
@@ -18,6 +18,16 @@ export type NoraLiveActivityEvent = ActivityLabelInput & {

 const DETAILS_PAGE = 40;

+function activityOperationLabel(title: string): string {
+  if (title.includes("read_authorized_contract")) return "Consultation du contrat autorisé";
+  if (title.includes("read_realization_handoff_report")) return "Lecture du Review Handoff";
+  if (title.includes("read_sdk_original_report")) return "Lecture du rapport original";
+  if (title.includes("list_realization_evidence")) return "Inventaire des éléments de preuve";
+  if (title.includes("read_studio_qualification")) return "Consultation de l'avis Studio historique";
+  if (title.includes("read_held_production")) return "Lecture d'une production Git";
+  return title;
+}
+
 /**
  * Figma 12.01 / 12.10 — hierarchical LIVE activity (AT-01).
  * Level 1: mission headline · Level 2: adaptive groups · Level 3: foldable details.
@@ -207,7 +217,7 @@ export function NoraLiveActivity(props: {
                                     ? "En cours"
                                     : d.coverage}
                         </span>
-                        <span>{d.title}</span>
+                        <span>{activityOperationLabel(d.title)}</span>
                       </li>
                     ))}
                     {remaining > 0 ? (
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
index 6c8707f6a..d344d795f 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
@@ -180,16 +180,11 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
       {props.dossierAttachment?.attemptId ? (
         <div className="fig-dossier-attachment" data-testid="dossier-composer-attachment">
           <div className="fig-dossier-attachment-body">
-            <p className="fig-dossier-attachment-label">Bilan joint</p>
+            <p className="fig-dossier-attachment-label">Réalisation jointe</p>
             <p className="fig-dossier-attachment-meta">
-              {props.dossierAttachment.attemptId}
               {props.dossierAttachment.contractVersion != null
-                ? ` · contrat v${props.dossierAttachment.contractVersion}`
-                : ""}
-              {props.dossierAttachment.dossierVersion != null
-                ? ` · dossier v${props.dossierAttachment.dossierVersion}`
-                : ""}
-              {props.dossierAttachment.verdictD8 ? ` · ${props.dossierAttachment.verdictD8}` : ""}
+                ? `Contrat V${props.dossierAttachment.contractVersion}`
+                : "Référence de réalisation"}
             </p>
           </div>
           <button
diff --git a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
index 0eb4f8fd6..68a347b39 100644
--- a/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/RealizationFollowup.tsx
@@ -321,9 +321,6 @@ export function RealizationFollowup(props: Props) {
             <div className="fig-followup-actions">
               <button type="button" className="fig-followup-button" onClick={props.onContract}>Voir le contrat</button>
               <button type="button" className="fig-followup-button" onClick={props.onWork}>Retour au travail</button>
-              {view.kind === "finished_available" || view.kind === "finished_partial" || view.kind === "stopped" || view.kind === "failed" ? (
-                <button type="button" className="fig-followup-button" data-testid="followup-bilan" onClick={props.onResults}>Consulter le bilan</button>
-              ) : null}
               {props.onAskNora && (view.kind === "finished_available" || view.kind === "finished_partial" || view.kind === "stopped" || view.kind === "failed") ? (
                 <button type="button" className="fig-followup-button" data-testid="followup-ask-bilan" onClick={props.onAskNora}>Demander le bilan à Nora</button>
               ) : null}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
index 2d77f3980..001568044 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/activity-labels.ts
@@ -572,7 +572,7 @@ const GROUP_META: Record<string, { title: string; description: string }> = {
     description: "",
   },
   work: {
-    title: "Travail en cours",
+    title: "Activité observée",
     description: "",
   },
 };
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 872154f78..1aeed3bac 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -897,7 +897,8 @@ export async function consultRealizationBilan(input: { pilotId: string; projectI
       : { filesCreated: { state: "unknown" as const, items: [] }, filesModified: { state: "unknown" as const, items: [] }, filesDeleted: { state: "unknown" as const, items: [] }, filesMoved: { state: "unknown" as const, items: [] }, filesObserved: { state: "unknown" as const, items: [] }, testsDeclared: { state: "unknown" as const, items: [] }, testsCaptured: { state: "unknown" as const, items: [] }, facts: [] },
     sources: {
       sdkAvailable: access.sdkAuthorized,
-      handoffDetained: Boolean(access.handoff) && access.contentAuthorized,
+      handoffStatus: access.handoff?.status ?? null,
+      handoffDetained: Boolean(access.handoff),
       handoffConsulted: handoffPieceConsulted(bilan, input.attemptId),
       consulted: bilan?.consulted ?? null,
       declaredByNora: bilan?.references ?? null,
```

Lignes de diff réduites à vide pour le contrôle d'espaces : 15.
