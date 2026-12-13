# Review Pack — N07 cycle 2, finalisation ciblée

Date : 13/12/2026, 12:17 CET
Cycle : 8 — Delivery / implémentation
Profil : CRITICAL
Base : bcd5b286fe46c3ed03e3a4aff69e77f53419d0b6
Candidat : d73a2c5eaaa23512e01107cd0f23ab9abe082191
Arbre web : d897c45fb9fa2d57f665d8e1926a82144053c051
Périmètre du pack : uniquement ce qui suit bcd5b286. Aucun pack précédent recopié.

## Git Truth

Repository : mcleland147/sfia-workspace
Worktree : /Users/morris/Projects/sfia-wt-next-governed-realization
Branche : feat/next-realization-bilan
HEAD initial : bcd5b286fe46c3ed03e3a4aff69e77f53419d0b6
Arbre web initial : 2723774bd81ae6a1552e578bad995ecc57706de8
origin/main : 3532536d2a224611e99ea77f83d17d3880c1f7ca
Handoff initial : e80136667d4cd97bd333af5d164d544bcf872d6f
Blob initial : 53257dd20a254aaad0d2ca5fbac1284579d1eeb4
Arbre de travail avant modification : propre, hors .tmp-sfia-review/ vide.
Aucun rebase, amend, merge de main, ni recréation de branche.
Push fast-forward : bcd5b286f..d73a2c5ea sur origin/feat/next-realization-bilan.
SHA local = SHA distant = d73a2c5eaaa23512e01107cd0f23ab9abe082191.

Commits de cette intervention :

- 21cb2a5bc18fd22f92b9d81bd67bc0fd11407ec3 — écriture, reprise, provenance, projection, documentation.
- d73a2c5eaaa23512e01107cd0f23ab9abe082191 — oracle de restauration du droit sur la source complémentaire. Test seul. Le src de 21cb2a5bc est inchangé par ce second commit.

## Sources lues

Méthode et template depuis main@3532536d, gouvernance Next (SEF, roadmap, nommage, environnements, versioning), décisions 03–12 décembre, conception V0.13 non mergée (c7b1e76f, blob 080005b4), as-built du bilan, dossier de réalisation, journal de sources, qualification Studio. Figma : N/A. Aucune modification visuelle.

## Décision Morris

GO limité à la finalisation des quatre écarts bloquants de la revue de bcd5b286. Orientation A conservée. Cycle 3 non ouvert. Pas de migration, pas de second registre, pas de nouveau moteur de droits ni de moteur cognitif, pas de PR, pas de merge, pas de promotion.

## Causes racines

A. writeRealizationBilan comparait l'objet admission fourni par l'appelant à l'empreinte de l'écriture. Il ne relisait pas canonicalBilanOperation dans la transaction. Le helper de test construisait cette admission en mémoire.

B. recoverPersistedBilan, quand la lecture était restreinte, renvoyait not_written / CONTENT_RESTRICTED. L'effet enregistré était présenté comme absent.

C. consulted n'était posé qu'à la création, tronqué à 40 entrées. Complément et rectification ne l'enrichissaient pas. La lecture ne réévaluait que la réalisation cible. Le journal ne couvrait pas l'index, la restriction ni la divergence d'empreinte.

D. projectBilanSurfaces acceptait un dossierFacts facultatif. Aucun service ne résolvait les faits auprès du dossier détenu.

## KEEP / ADAPT / CREATE / RETIRE

KEEP : ligne D8 unique, jeton de tour, empreinte d'admission, idempotence, jugement historique, continuité qui annonce le bilan sans l'injecter, projectBilanSurfaces comme composition interne, ToolSourceJournal, resolveStudioRestitutionAccess, assessRealizationDossier.

ADAPT : l'écriture relit l'admission stockée. La reprise distingue effet et accessibilité. Les sources consultées suivent les trois opérations. La lecture protège un texte qui dépend d'une autre réalisation devenue inaccessible. Le journal couvre les états réellement renvoyés. consultRealizationBilan alimente la composition.

CREATE : aucune table, aucun module. consultRealizationBilan est une fonction du module existant.

RETIRE : l'admission appelante comme autorité d'écriture. Le plafond silencieux de 40 sources. Le résultat not_written lorsqu'un effet existe mais que son texte est retiré.

## Blast radius

domains/proofs/realization-bilan.ts
domains/conversation/service.ts
domains/conversation/realization-bilan-tool.ts
web/tests/integration/realization-bilan.pg.test.ts
Notes as-built des documents réellement touchés.
Non touchés : schema.ts, migrations, SEF, roadmap, ENV-01, versioning, V0.13, UX, RECETTE.

## Tests avant correction

L'écart A–D est celui constaté par la revue sur bcd5b286, au blob publié. Les oracles de ce candidat appellent la signature corrigée : ils ne se compilent pas tels quels sur l'ancienne signature, qui exigeait encore l'objet admission et n'exposait pas consultRealizationBilan. La preuve d'avant est le code publié à bcd5b286 (contrôle de l'objet appelant vers la ligne 350, retour not_written si restricted). La preuve d'après est l'exécution ci-dessous.

## Corrections effectives

Dans la transaction, après assertTurnFenceInTx : lecture de la commande, lecture de canonicalBilanOperation, contrôle du Pilote, du projet et de la conversation, contrôle de la tentative, de l'opération et de l'empreinte. ADMISSION_ABSENT, ADMISSION_DIVERGED ou ADMISSION_SCOPE : aucun effet. L'écriture matérialise l'opération dont l'empreinte est celle stockée.

recoverPersistedBilan charge la ligne avant le contrôle d'accès. Sans correspondance d'opération : not_written, effectRecorded false. Avec correspondance et texte retiré : already_recorded, effectRecorded true, contentRestricted true, pas de corps. Le rejeu conversationnel UNKNOWN transporte ce résultat et ne passe pas le tour à COMPLETE.

Une rectification qui ne change que les références est écrite, avec une ancre propre et la trace précédente. L'ancre historique d'une rectification sans références reste hash(commande|empreinte des cinq textes).

consulted est fusionné à la création, au complément et à la rectification, avec l'ancre d'opération, sans slice(0, 40). Une entrée déjà présente n'est pas dupliquée. consulted null reste null : un bilan ancien n'invente pas de sources et porte la limite CONSULTED_SOURCES_NOT_RECORDED.

Si une source CONSULTED ou PARTIAL vise une autre tentative (realization:{id} ou bilan:{id}) et que resolveStudioRestitutionAccess refuse cette tentative, le texte du bilan est retiré, la ligne reste, le motif est DERIVED_SOURCE_RESTRICTED. Le rétablissement du plan autorisé rend le texte à nouveau lisible. Les pièces du dossier cible, lues par leurs propres droits, restent listées.

read_realization_bilan journalise : absence DISCOVERED, index DISCOVERED, restriction DENIED, divergence CONTRADICTORY, page partielle PARTIAL, page complète CONSULTED. Un refus n'est pas CONSULTED.

consultRealizationBilan({ pilotId, projectId, attemptId }) relit le bilan autorisé et appelle assessRealizationDossier avec le manifeste détenu et le resultJson de la tentative. L'appelant ne fournit pas dossierFacts. Sans manifeste, les listes sont unknown, pas empty. L'analyse vient des cinq textes enregistrés.

## Tests après correction

PostgreSQL isolé, sfia_next_e2e, pas DEV, pas RECETTE.

web/tests/integration/realization-bilan.pg.test.ts : 15 PASS, puis l'oracle de restauration rejoué seul : PASS.

Oracles :

- A1 admission absente : refused / ADMISSION_ABSENT, zéro ligne.
- A2 admission A stockée, écriture B cohérente en mémoire : refused / ADMISSION_DIVERGED, zéro ligne.
- A3 mêmes arguments que l'admission : created, une ligne.
- A4 autre Pilote : refused / ADMISSION_SCOPE.
- A5 perte de propriété avant le verrou : le test existant « refuses a prepared attempt and a lost turn » reste PASS, not_written.
- B2/B3 rejeu UNKNOWN d'une création, puis retrait d'accès : already_recorded, contentRestricted, statut non COMPLETE, une ligne, synthèse absente du résultat.
- B4/B5 complément et rectification sans doublon : tests existants PASS. L'ancienne opération reste dans la trace.
- B6 rectification de références seules : rectified, trace conservée, recommandation inchangée.
- C provenance des trois opérations, restriction d'une autre réalisation, restauration du droit, pièce cible src/kept.ts toujours listée, déclaration cursor_declaration non promue en consultation.
- D consultRealizationBilan sans dossierFacts injecté : contrat, synthèse enregistrée, filesCreated listed, testsDeclared listed, handoff détenu et non consulté, sans manifeste filesCreated unknown.

Régressions directement concernées :

- tests/unit/realization-dossier.test.ts : 18 PASS.
- tests/integration/studio-qualification-rights.pg.test.ts : 2 PASS.
- Suite de bail de restitution ml5-c24-fencing-lease.pg.test.ts : FAIL, claimB.claimed false. Le fichier claimRestitutionPipelineAtomic n'est pas dans le diff depuis bcd5b286. Ce n'est pas une régression de A–D. Non corrigé dans ce mandat.

## Résultats

A — ADMISSION OPPOSABLE : PASS. Chemin : writeRealizationBilan, transaction D8, admission relue.
Limite : l'empreinte égale autorise l'écriture de l'objet appelant, parce qu'il est identique à l'admission stockée.

B — REPRISE ET VÉRITÉ DE L'EFFET : PASS. Chemin : recoverPersistedBilan appelé par le rejeu UNKNOWN de postUserMessageAndNora.
Limite : le cas « admission sans aucune ligne, rejeu conversationnel » passe par la même fonction et rend not_written ; le rejeu conversationnel exécuté est celui d'un effet déjà écrit, puis restreint.

C — PROVENANCE ET DROITS DÉRIVÉS : PASS. Chemin : consulted sur les trois opérations, resolveStudioRestitutionAccess sur la tentative complémentaire, journal du lecteur.
Limite : le contrôle dérivé porte sur les références realization:{tentative} et bilan:{tentative}. Un dépôt Git, un contrat ou un document interne cité sous une autre forme reste une provenance enregistrée. Aucun nouveau résolveur n'a été créé pour ces formes. Un bilan ancien sans consulted n'est pas restreint globalement.

D — PROJECTIONS PROPRIÉTAIRES : PASS. Chemin : consultRealizationBilan, assessRealizationDossier, manifeste détenu.
Limite : les faits viennent du manifeste et du resultJson existants. Une restitution seulement textuelle, sans manifeste, reste utilisable : les listes sont unknown. Aucun composant UX.

## TypeScript

tsc --noEmit sur bcd5b286 et sur le candidat avant le commit de test : 119 diagnostics identiques, 0 ajouté, 0 retiré, 0 erreur sous src/. Le commit de test ne change pas src/. Les erreurs historiques de tests ne sont pas reprises.

## Lint et build

eslint sur les fichiers modifiés : 0 erreur. Trois warnings préexistants dans service.ts (imports inutilisés).
git diff --check : propre.
Build de production isolé, copie hors du répertoire DEV, node_modules lié : BUILD_ID Wbhf9bxup_lfLfWyVIM4e. Ce BUILD_ID n'est pas le processus servi. La première collecte a échoué sans DATABASE_URL ; la seconde a eu l'environnement de lane présent, sans impression du secret. Les warnings de lint du build sont préexistants.

## Fake / Real

DETERMINISTIC PROVEN sur PostgreSQL isolé pour A, B, C, D.
Fournisseur SIM pour le tour scripté et le rejeu. Le Runner Agents SDK n'exécute pas l'outil de bilan.
Nora LIVE : NOT RUN. Navigateur : NOT RUN. CA07 : NOT RUN. RECETTE non modifiée.
DETERMINISTIC PROVEN n'implique pas READY FOR REAL.

## Documentation

Notes courtes ajoutées dans delivery-history, suivi §46, registre §17, dossier de qualification, resultats-et-preuves, conducteur, contrat technique, contexte de Nora. product-version.ts reste 0.0.0-dev. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Quality DEV

Branche feat/next-realization-bilan.
SHA servi par les sources du worktree : d73a2c5eaaa23512e01107cd0f23ab9abe082191.
Processus : next dev --turbopack -p 3100 -H 127.0.0.1, cwd le web du worktree.
next-server PID 68446, parent next dev PID 68442.
URL : http://127.0.0.1:3100
GET /login : 200. Ce n'est pas une preuve du bilan.
Lane DEV. Version 0.0.0-dev. Schéma non migré ; dernier état rapporté 032_human_expression_anchor, non requêté dans ce cycle.
Build isolé : Wbhf9bxup_lfLfWyVIM4e, distinct du processus next dev.
RECETTE : PID 43309, port 3200, GET /login 200, non modifié.
Ancien DEV PID 49025 arrêté avant ce redémarrage. Aucun travail cognitif en cours : seuls npm, next et postcss étaient présents.
Redémarrage contrôlé après le push. Le processus a affiché un avertissement NODE_ENV non standard au démarrage, puis Ready. NODE_ENV du next-server écoutant n'était pas production.

## Garde-fous conservés

Plafond opérationnel D4 : 50 appels. L'enveloppe de test de 120 appels pour la preuve de 490 008 caractères reste une enveloppe de test. Huit pages : garde-fou transitoire. Aucun appel Nora LIVE. Aucun dispatch Cursor métier.

## Verdict du candidat

A PASS. B PASS. C PASS. D PASS.
Aucune régression directe de ces quatre résultats.
Réserves explicites : LIVE, navigateur, CA07, Runner SDK, formes de sources autres que realization: et bilan:, échec préexistant du bail de restitution hors diff.

READY WITH RESERVES

Cycle 3 : NOT OPENED.
N07 : IN PROGRESS, réception non prononcée.
N08 : NOT RUN.
R5 : IN PROGRESS. ML5 : OPEN. R6 : NOT STARTED.
NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Diff intégral depuis bcd5b286

Les lignes de contexte du diff qui n'étaient qu'un espace ont été vidées pour que la publication passe le contrôle d'espaces de fin. Nombre de ces lignes : 23

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index bf95a8a9b..cb877c3a3 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,3 +1,7 @@
+# Note factuelle — 13/12/2026 — admission relue et reprise
+
+L'écriture relit `canonicalBilanOperation` dans la transaction. L'objet passé par l'appelant ne remplace pas cette admission. Un rejeu UNKNOWN ou FAILED retrouve l'effet sans le présenter comme un tour COMPLETE. Si le texte est restreint, l'effet reste `already_recorded` et le contenu n'est pas renvoyé. Une rectification qui ne change que les références est enregistrée avec sa trace.
+
 # Note factuelle — 13/12/2026 — régularisation du bilan

 L'outil capture toujours les cinq textes. Studio les écrit seulement si le tour est encore possédé au moment de la transaction. La réponse indique le résultat réel : enregistré, non modifié, ou non enregistré. Elle ne recolle pas la synthèse comme preuve.
diff --git a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
index 4e1524848..a741c6743 100644
--- a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-travail-avec-nora.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Contrat technique intégré de réalisation : Travail avec Nora

+> As-built DEV 13/12/2026 : Studio relit l'admission durable avant d'écrire. Les sources consultées accompagnent la création, le complément et la rectification. `consultRealizationBilan` résout l'identité, l'analyse enregistrée et les faits du dossier à partir du Pilote, du projet et de la tentative. Voir le suivi §46.
+>
 > As-built DEV 13/12/2026 : Nora capture un bilan en cinq textes. Studio l'enregistre après avoir confirmé la propriété du tour, sans verdict métier préalable. Le même bilan se relit, se complète et se rectifie. Un titre libre de Review Handoff n'est plus un motif d'incomplétude. Voir le suivi §43.
 >
 > As-built DEV 12/12/2026 : la continuation après enregistrement relit le contrat par les lecteurs existants et n'en enregistre pas un autre. Une conversation ordinaire découvre les tentatives du projet avant de lire un résultat. Le manifeste absent n'est plus affiché comme une exigence. Voir le suivi §39. Réception non prononcée.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md b/projects/sfia-studio-next/conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md
index cbfe46c11..427711048 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/contexte-et-conduite-gouvernee-de-nora.md
@@ -1,6 +1,8 @@
 # SFIA Studio Next — Spécification fonctionnelle
 ## Contexte, méthode applicable et conduite gouvernée de Nora

+> As-built DEV 13/12/2026 : une lecture refusée, un index, une absence ou une empreinte divergente sont journalisés sans devenir CONSULTED. Le bilan n'est pas injecté dans le contexte initial.
+>
 > As-built DEV 13/12/2026 : Nora choisit les réalisations, décisions et trajectoires à lire. Studio contrôle l'appartenance au projet, la page et le budget. Une lecture de restitution qui s'arrête laisse une frontière d'empreinte et d'offset. Le bilan n'est pas injecté dans le contexte initial : Nora le découvre puis le lit. Le contexte initial des décisions applicables reste court.

 | Métadonnée | Valeur |
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
index d5b7e19bd..bd7e3a098 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/resultats-et-preuves.md
@@ -1,5 +1,7 @@
 # SFIA Studio Next — Spécification fonctionnelle R2

+> As-built DEV 13/12/2026 : l'écriture du bilan relit l'admission du tour. Un effet enregistré reste identifiable si son texte devient inaccessible. Une source complémentaire perdue protège le texte qui en dépend sans effacer le bilan. La lecture des livrables part des faits détenus. Voir le suivi §46.
+>
 > As-built DEV 13/12/2026 : un bilan Nora unique par tentative est enregistré sans qualification Studio préalable. Il se complète et se rectifie. Le texte courant est le texte corrigé. La trace antérieure reste. Voir le suivi du macro-lot.
 >
 > As-built DEV 12/12/2026 : une conversation ordinaire peut identifier les réalisations du projet et consulter un rapport, un Review Handoff ou une production déjà disponibles. Plusieurs tentatives ne sont pas départagées. Disponible n'est pas conforme, et conforme n'est pas accepté. La qualification de conformité reste N07. Voir le suivi §39.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index f68faab07..476ca1ed8 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -193,6 +193,10 @@ Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'

 La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.

+## 17. Cycle 2 N07 — finalisation ciblée — 13/12/2026
+
+La revue de `bcd5b286` laissait quatre écarts. L'admission transmise par l'appelant n'était pas relue. Une restriction de contenu était rendue comme une absence d'effet. Les sources d'un complément ou d'une rectification n'étaient pas ajoutées, et leurs droits n'étaient pas réévalués. Les projections attendaient encore des faits fournis par l'appelant. Ces quatre points sont repris sur les services existants. CA07 / S6 reste LIVE NOT RUN. Le cycle 3 n'est pas ouvert.
+
 ## 16. Cycle 2 N07 — régularisation finale — 13/12/2026

 L'écriture refuse une production qui ne correspond pas à l'admission du tour. Le rejeu d'un tour UNKNOWN retrouve le bilan déjà commis. Un porteur ancien, avec les marqueurs d'avant `STUDIO_JUDGMENT:ABSENT`, n'est pas un jugement. La lecture d'un handoff détenu dépasse 300 000 caractères par extension de la même pièce. CA07 / S6 reste LIVE NOT RUN.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index fbed07818..d9ec9a022 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -919,6 +919,10 @@ As-built de ce cycle : une conversation ordinaire peut lire une réalisation per

 Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.

+## 46. N07 cycle 2 — finalisation ciblée — 13/12/2026
+
+Quatre écarts de la revue sur `bcd5b286` sont repris sans rouvrir le cycle. L'admission durable est relue dans la transaction d'écriture. La reprise distingue un effet enregistré d'un texte inaccessible. La provenance des trois opérations est conservée, et un droit retiré sur une source complémentaire protège le texte qui en dépend. `consultRealizationBilan` compose l'identité, l'analyse enregistrée et les faits du dossier détenu. Le parcours visuel reste au cycle 3. Réception non prononcée.
+
 ## 45. N07 cycle 2 — régularisation finale — 13/12/2026

 L'admission durable du bilan est l'opération écrite. Le rejeu d'un tour interrompu retrouve le bilan déjà enregistré. La continuité signale le bilan sans le réinjecter. Les sources consultées du tour sont conservées à part des déclarations de Nora. Réception non prononcée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 394211f6a..0fca2dbab 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, finalisation ciblée
+
+L'écriture relit l'admission stockée sur le tour. Une admission absente, divergente ou hors périmètre ne produit pas de bilan. Un effet déjà enregistré reste identifiable lorsque son texte est retiré. Les sources consultées suivent la création, le complément et la rectification. Une source complémentaire devenue inaccessible retire le texte dérivé sans effacer la ligne. La lecture du bilan et de ses livrables part du Pilote, du projet et de la tentative. Version `0.0.0-dev`. NO RELEASE. Réception non prononcée. Cycle 3 non ouvert.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, régularisation finale

 L'écriture du bilan correspond à l'opération admise dans le tour. Un rejeu retrouve l'effet déjà commis sans le réécrire. Un bilan du candidat précédent, porteur des anciens marqueurs, n'est pas lu comme un jugement. Une lecture de handoff dépasse 300 000 caractères par les pages et l'extension existantes. Version `0.0.0-dev`. NO RELEASE. Réception non prononcée.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index cfd19f4ec..1dd9b8085 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, finalisation ciblée, non reçu
+
+Les oracles PostgreSQL du bilan couvrent l'admission relue, la reprise d'un effet dont le texte est retiré, une source complémentaire devenue inaccessible, et la composition des livrables depuis le dossier détenu. Nora LIVE, le navigateur et CA07 restent NOT RUN. Réception non prononcée. Cycle 3 non ouvert.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 2, régularisation finale, non reçu

 Neuf tests PostgreSQL du bilan PASS, dont le rejeu sans réécriture, l'ancien porteur sans jugement, et la lecture d'un Review Handoff au-delà de 300 000 caractères avec extension. Nora LIVE et le navigateur restent NOT RUN. Réception non prononcée.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
index ae6a8b49c..1d2e54e8e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-bilan-tool.ts
@@ -113,6 +113,7 @@ export async function readRealizationBilanPage(input: {
         return chargeReturnedPayload(input.budget, { found: false, reason: read.reason });
       }
       if (read.restricted) {
+        recordToolSource(input.journal, { kind: "REPORT", ref: `bilan:${input.attemptId}`, coverage: "DENIED", notes: read.reason });
         return chargeReturnedPayload(input.budget, {
           found: true,
           restricted: true,
@@ -122,6 +123,7 @@ export async function readRealizationBilanPage(input: {
       }
       const section = input.section ?? "index";
       if (section === "index") {
+        recordToolSource(input.journal, { kind: "REPORT", ref: `bilan:${input.attemptId}`, coverage: "DISCOVERED", notes: "INDEX" });
         return chargeReturnedPayload(input.budget, {
           found: true,
           section: "index",
@@ -143,6 +145,7 @@ export async function readRealizationBilanPage(input: {
       const text = sectionText(read.bilan, section);
       const fingerprint = createHash("sha256").update(text, "utf8").digest("hex");
       if (input.expectedSha256 && input.expectedSha256 !== fingerprint) {
+        recordToolSource(input.journal, { kind: "REPORT", ref: `bilan:${input.attemptId}:${section}`, coverage: "CONTRADICTORY", notes: "BILAN_CHANGED" });
         return chargeReturnedPayload(input.budget, {
           found: true,
           section,
@@ -168,7 +171,9 @@ export async function readRealizationBilanPage(input: {
         }),
       });
       const coverage = page.coverage === "COMPLETE" ? "CONSULTED" : page.coverage === "PARTIAL" ? "PARTIAL" : "DENIED";
-      if (page.coverage !== "DENIED") {
+      if (page.coverage === "DENIED") {
+        recordToolSource(input.journal, { kind: "REPORT", ref: `bilan:${input.attemptId}:${section}`, coverage: "DENIED", notes: "reason" in page ? String(page.reason) : "DENIED" });
+      } else {
         recordToolSource(input.journal, {
           kind: "REPORT",
           ref: `bilan:${input.attemptId}:${section}`,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 7b2ec9aba..b59ef0756 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -955,6 +955,10 @@ export type TurnResult = {
     attemptId: string;
     contentFingerprint: string | null;
     reason: string | null;
+    /** True when the admitted operation has a durable row. Restriction does not clear it. */
+    effectRecorded?: boolean;
+    /** True when that row exists and its text is withheld. */
+    contentRestricted?: boolean;
   } | null;
   /** C17 — cognitive work filiation for continuity / READY. */
   cognitiveWork?: {
@@ -2524,7 +2528,6 @@ export async function postUserMessageAndNora(
         const { writeRealizationBilan } = await import("@/domains/proofs/realization-bilan");
         const consulted = (reply.observedToolSources ?? [])
           .filter((source) => source.coverage === "CONSULTED" || source.coverage === "PARTIAL")
-          .slice(0, 40)
           .map((source) => ({
             ref: source.ref,
             kind: source.kind,
@@ -2536,7 +2539,6 @@ export async function postUserMessageAndNora(
           projectId: ctx.project.id,
           attemptId: bilanAdmission.attemptId,
           write: bilanAdmission.write,
-          admission: bilanAdmission,
           consulted,
           operationAnchor: reserved.commandId,
           turnFence: {
diff --git a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
index 0f8724ed4..518763026 100644
--- a/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
+++ b/projects/sfia-studio-next/web/src/domains/proofs/realization-bilan.ts
@@ -15,7 +15,7 @@ import {
   technicalContracts,
 } from "@/db/schema";
 import { newId } from "@/lib/ids";
-import { assertTurnFenceInTx, type TurnOwnershipFence } from "@/domains/conversation/turn-command";
+import { assertTurnFenceInTx, readCanonicalBilanAdmission, type TurnOwnershipFence } from "@/domains/conversation/turn-command";

 export const BILAN_MARKER = "BILAN_CANONICAL_NO_STUDIO_VERDICT";
 export const BILAN_PREFIX = "nora-realization-bilan/v1\n";
@@ -44,6 +44,7 @@ export type BilanRectification = {
     gaps: string;
     impact: string;
     recommendation: string;
+    references?: BilanReference[] | null;
   };
 };

@@ -83,7 +84,7 @@ export type RealizationBilan = {
   sourceMessageId: string | null;
   producedAt: string | null;
   /** Null when this bilan was stored before consulted sources were kept. An empty array was established and empty. */
-  consulted: Array<{ ref: string; kind: string; coverage: string; versionOrSha: string | null }> | null;
+  consulted: Array<{ ref: string; kind: string; coverage: string; versionOrSha: string | null; operationAnchor?: string | null }> | null;
 };

 export type BilanWrite =
@@ -243,12 +244,13 @@ export async function readRealizationBilan(input: { pilotId: string; projectId:
   if (!view.canonicalBilan) return { found: false as const, reason: "BILAN_ABSENT", qualificationId: row.id };
   const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
   const access = await resolveStudioRestitutionAccess(input);
-  if (!access.contentAuthorized) {
+  const derived = await derivedSourcesRestricted(view.canonicalBilan, input.pilotId, input.projectId, input.attemptId);
+  if (!access.contentAuthorized || derived) {
     return {
       found: true as const,
       restricted: true as const,
       qualificationId: row.id,
-      reason: access.reason,
+      reason: !access.contentAuthorized ? access.reason : "DERIVED_SOURCE_RESTRICTED",
       studioVerdict: view.studioJudgment?.verdict ?? null,
       contentFingerprint: view.canonicalBilan.contentFingerprint,
       stateFingerprint: view.canonicalBilan.stateFingerprint,
@@ -263,51 +265,64 @@ export async function readRealizationBilan(input: { pilotId: string; projectId:
   };
 }

-/** Read-only recovery of an admitted operation. A terminal replay must not write. */
+function operationWasRecorded(bilan: RealizationBilan, admission: BilanAdmission): boolean {
+  const write = admission.write;
+  if (write.operation === "create") return bilan.productionCommandId === admission.commandId;
+  if (write.operation === "complement") {
+    return bilan.complements.some((item) => item.operationAnchor === admission.commandId && item.title === write.title && item.content === write.content);
+  }
+  return bilan.rectifications.some((item) => item.operationAnchor === rectifyOperationAnchor(admission.commandId, write));
+}
+
+/** Read-only recovery of an admitted operation. A terminal replay must not write. Restriction hides the text; it does not erase the effect. */
 export async function recoverPersistedBilan(input: {
   pilotId: string;
   projectId: string;
   admission: BilanAdmission;
 }) {
-  const read = await readRealizationBilan({
-    pilotId: input.pilotId,
-    projectId: input.projectId,
-    attemptId: input.admission.attemptId,
-  });
-  if (!read.found) {
+  const row = (
+    await db
+      .select()
+      .from(realizationQualifications)
+      .where(and(
+        eq(realizationQualifications.attemptId, input.admission.attemptId),
+        eq(realizationQualifications.projectId, input.projectId),
+        eq(realizationQualifications.pilotId, input.pilotId),
+      ))
+      .limit(1)
+  )[0];
+  const bilan = row ? parseBilan(row.noraAnalysisMarkdown) : null;
+  if (!bilan || !operationWasRecorded(bilan, input.admission)) {
     return {
       result: "not_written" as const,
+      effectRecorded: false as const,
+      contentRestricted: false as const,
       attemptId: input.admission.attemptId,
       contentFingerprint: null,
       reason: "ADMITTED_NOT_MATERIALIZED",
     };
   }
-  if (read.restricted || !("bilan" in read)) {
-    return {
-      result: "not_written" as const,
-      attemptId: input.admission.attemptId,
-      contentFingerprint: read.restricted ? read.contentFingerprint : null,
-      reason: "CONTENT_RESTRICTED",
-    };
-  }
-  const bilan = read.bilan;
-  const write = input.admission.write;
-  const recorded =
-    write.operation === "create"
-      ? bilan.productionCommandId === input.admission.commandId
-      : write.operation === "complement"
-        ? bilan.complements.some((item) => item.operationAnchor === input.admission.commandId && item.title === write.title && item.content === write.content)
-        : bilan.rectifications.some((item) => item.operationAnchor === createHash("sha256").update(`${input.admission.commandId}|${bilanFingerprint(write)}`, "utf8").digest("hex").slice(0, 24));
-  if (!recorded) {
+  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
+  const access = await resolveStudioRestitutionAccess({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    attemptId: input.admission.attemptId,
+  });
+  const derived = await derivedSourcesRestricted(bilan, input.pilotId, input.projectId, input.admission.attemptId);
+  if (!access.contentAuthorized || derived) {
     return {
-      result: "not_written" as const,
+      result: "already_recorded" as const,
+      effectRecorded: true as const,
+      contentRestricted: true as const,
       attemptId: input.admission.attemptId,
       contentFingerprint: null,
-      reason: "ADMITTED_NOT_MATERIALIZED",
+      reason: "CONTENT_RESTRICTED",
     };
   }
   return {
     result: "already_recorded" as const,
+    effectRecorded: true as const,
+    contentRestricted: false as const,
     attemptId: input.admission.attemptId,
     contentFingerprint: bilan.contentFingerprint,
     reason: null,
@@ -322,6 +337,54 @@ export type BilanAdmission = {
   write: BilanWrite;
 };

+function rectifyOperationAnchor(commandId: string, write: Extract<BilanWrite, { operation: "rectify" }>): string {
+  const fingerprint = bilanFingerprint(write);
+  const material = write.references === undefined ? fingerprint : `${fingerprint}|${JSON.stringify(write.references)}`;
+  return createHash("sha256").update(`${commandId}|${material}`, "utf8").digest("hex").slice(0, 24);
+}
+
+function appendConsulted(
+  current: RealizationBilan["consulted"],
+  incoming: RealizationBilan["consulted"],
+  operationAnchor: string,
+): RealizationBilan["consulted"] {
+  if (current == null && incoming == null) return null;
+  const prior = current ?? [];
+  const seen = new Set(prior.map((item) => `${item.operationAnchor ?? ""}|${item.ref}|${item.coverage}`));
+  const merged = [...prior];
+  for (const item of incoming ?? []) {
+    const tagged = { ...item, operationAnchor };
+    const key = `${tagged.operationAnchor ?? ""}|${tagged.ref}|${tagged.coverage}`;
+    if (seen.has(key)) continue;
+    seen.add(key);
+    merged.push(tagged);
+  }
+  return merged;
+}
+
+function consultedAttemptId(ref: string): string | null {
+  const match = /^(?:realization|bilan):([^:]+)/.exec(ref.trim());
+  return match?.[1] ?? null;
+}
+
+async function derivedSourcesRestricted(
+  bilan: RealizationBilan,
+  pilotId: string,
+  projectId: string,
+  targetAttemptId: string,
+): Promise<boolean> {
+  if (bilan.consulted == null) return false;
+  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
+  for (const source of bilan.consulted) {
+    if (source.coverage !== "CONSULTED" && source.coverage !== "PARTIAL") continue;
+    const attemptId = consultedAttemptId(source.ref);
+    if (!attemptId || attemptId === targetAttemptId) continue;
+    const access = await resolveStudioRestitutionAccess({ pilotId, projectId, attemptId });
+    if (!access.contentAuthorized) return true;
+  }
+  return false;
+}
+
 export function fingerprintBilanAdmission(input: {
   attemptId: string;
   operation: BilanWrite["operation"];
@@ -339,7 +402,6 @@ export async function writeRealizationBilan(input: {
   projectId: string;
   attemptId: string;
   write: BilanWrite;
-  admission: BilanAdmission;
   turnFence: TurnOwnershipFence;
   operationAnchor?: string | null;
   consulted?: RealizationBilan["consulted"];
@@ -347,15 +409,54 @@ export async function writeRealizationBilan(input: {
   return db.transaction(async (tx) => {
     const owned = await assertTurnFenceInTx(tx, input.turnFence);
     if (!owned) return { result: "not_written" as const, reason: "OWNERSHIP_LOST" };
+    const command = (
+      await tx
+        .select({
+          id: conversationTurnCommands.id,
+          resultJson: conversationTurnCommands.resultJson,
+          conversationId: conversationTurnCommands.conversationId,
+          ownerPilotId: conversationTurnCommands.ownerPilotId,
+        })
+        .from(conversationTurnCommands)
+        .where(eq(conversationTurnCommands.id, input.turnFence.commandId))
+        .limit(1)
+    )[0];
+    const stored = command ? readCanonicalBilanAdmission(command.resultJson) : null;
+    const conversation = command
+      ? (
+          await tx
+            .select({ ownerPilotId: conversations.ownerPilotId, projectId: conversations.projectId })
+            .from(conversations)
+            .where(eq(conversations.id, command.conversationId))
+            .limit(1)
+        )[0]
+      : null;
+    if (!stored || stored.commandId !== input.turnFence.commandId) {
+      return { result: "refused" as const, reason: "ADMISSION_ABSENT" };
+    }
     if (
-      input.admission.commandId !== input.turnFence.commandId ||
-      input.admission.attemptId !== input.attemptId ||
-      input.admission.operation !== input.write.operation ||
-      input.admission.fingerprint !== fingerprintBilanAdmission({
-        attemptId: input.attemptId,
-        operation: input.write.operation,
-        write: input.write,
-      })
+      !conversation ||
+      conversation.ownerPilotId !== input.pilotId ||
+      command?.ownerPilotId !== input.pilotId ||
+      conversation.projectId !== input.projectId
+    ) {
+      return { result: "refused" as const, reason: "ADMISSION_SCOPE" };
+    }
+    const storedFingerprint = fingerprintBilanAdmission({
+      attemptId: stored.attemptId,
+      operation: stored.operation,
+      write: stored.write as BilanWrite,
+    });
+    const callerFingerprint = fingerprintBilanAdmission({
+      attemptId: input.attemptId,
+      operation: input.write.operation,
+      write: input.write,
+    });
+    if (
+      stored.attemptId !== input.attemptId ||
+      stored.operation !== input.write.operation ||
+      stored.fingerprint !== storedFingerprint ||
+      stored.fingerprint !== callerFingerprint
     ) {
       return { result: "refused" as const, reason: "ADMISSION_DIVERGED" };
     }
@@ -438,7 +539,7 @@ export async function writeRealizationBilan(input: {
         productionCommandId: input.turnFence.commandId,
         sourceMessageId: anchor.sourceMessageId,
         producedAt: now,
-        consulted: input.consulted ?? null,
+        consulted: appendConsulted(null, input.consulted ?? null, input.turnFence.commandId),
       };
       bilan.stateFingerprint = bilanStateFingerprint(bilan);
       const encoded = encodeBilan(bilan);
@@ -489,6 +590,7 @@ export async function writeRealizationBilan(input: {
       }
       const next: RealizationBilan = {
         ...current,
+        consulted: appendConsulted(current.consulted, input.consulted ?? null, anchor.anchor),
         complements: [...current.complements, {
           id,
           at: now,
@@ -508,19 +610,21 @@ export async function writeRealizationBilan(input: {
     }

     const fingerprint = bilanFingerprint(input.write);
-    const rectifyAnchor = createHash("sha256")
-      .update(`${input.turnFence.commandId}|${fingerprint}`, "utf8")
-      .digest("hex")
-      .slice(0, 24);
+    const rectifyAnchor = rectifyOperationAnchor(input.turnFence.commandId, input.write);
+    const referencesChanged = input.write.references !== undefined
+      && JSON.stringify(input.write.references) !== JSON.stringify(current.references ?? null);
     if (current.rectifications.some((item) => item.operationAnchor === rectifyAnchor)) {
       return { result: "already_recorded" as const, bilan: current };
     }
     if (!input.write.expectedStateFingerprint || input.write.expectedStateFingerprint !== current.stateFingerprint) {
       return { result: "conflict" as const, reason: "STATE_DIVERGED" };
     }
-    if (fingerprint === current.contentFingerprint) return { result: "already_recorded" as const, bilan: current };
+    if (fingerprint === current.contentFingerprint && !referencesChanged) {
+      return { result: "already_recorded" as const, bilan: current };
+    }
     const next: RealizationBilan = {
       ...current,
+      consulted: appendConsulted(current.consulted, input.consulted ?? null, rectifyAnchor),
       synthesis: input.write.synthesis,
       analysis: input.write.analysis,
       gaps: input.write.gaps,
@@ -540,6 +644,7 @@ export async function writeRealizationBilan(input: {
           gaps: current.gaps,
           impact: current.impact,
           recommendation: current.recommendation,
+          references: current.references,
         },
       }],
     };
@@ -553,6 +658,89 @@ export async function writeRealizationBilan(input: {
   });
 }

+/** Owner read. The caller names the pilot, the project and the attempt. Studio resolves the dossier. */
+export async function consultRealizationBilan(input: { pilotId: string; projectId: string; attemptId: string }) {
+  const read = await readRealizationBilan(input);
+  const { resolveStudioRestitutionAccess } = await import("./studio-qualification");
+  const { assessRealizationDossier } = await import("@/domains/execution/realization-dossier");
+  const access = await resolveStudioRestitutionAccess(input);
+  const attempt = (
+    await db
+      .select({ status: effectAttempts.status, planJson: effectAttempts.planJson, resultJson: effectAttempts.resultJson })
+      .from(effectAttempts)
+      .where(and(
+        eq(effectAttempts.id, input.attemptId),
+        eq(effectAttempts.projectId, input.projectId),
+        eq(effectAttempts.pilotId, input.pilotId),
+      ))
+      .limit(1)
+  )[0];
+  let live: Record<string, unknown> = {};
+  let plan: { contractId?: string; contractVersion?: number; contractFingerprint?: string } = {};
+  try {
+    live = JSON.parse(attempt?.resultJson || "{}") as Record<string, unknown>;
+    plan = JSON.parse(attempt?.planJson || "{}") as typeof plan;
+  } catch {
+    live = {};
+  }
+  const manifest = access.contentAuthorized ? access.handoff?.manifest ?? null : null;
+  const knownManifest = manifest != null;
+  const dossier = attempt
+    ? assessRealizationDossier({
+        attemptId: input.attemptId,
+        status: attempt.status,
+        contractId: plan.contractId ?? null,
+        contractVersion: plan.contractVersion ?? null,
+        contractFingerprint: plan.contractFingerprint ?? null,
+        qualificationPresent: Boolean(read.found && read.studioVerdict),
+        noraAnalysisPresent: read.found,
+        handoffIntegrityHash: access.handoff?.integrityHash ?? null,
+        contentAuthorized: access.contentAuthorized,
+        manifest: knownManifest ? manifest : null,
+        live: live as never,
+      })
+    : null;
+  const bilan = read.found && !read.restricted && "bilan" in read ? read.bilan : null;
+  const surfaces = bilan
+    ? projectBilanSurfaces({
+        bilan,
+        dossierFacts: dossier ? dossier.facts : null,
+      })
+    : null;
+  return {
+    found: read.found,
+    restricted: read.found ? read.restricted || Boolean(bilan && await derivedSourcesRestricted(bilan, input.pilotId, input.projectId, input.attemptId)) : false,
+    reason: "reason" in read ? read.reason ?? null : null,
+    studioVerdict: read.found ? read.studioVerdict : null,
+    identity: {
+      attemptId: input.attemptId,
+      contractId: plan.contractId ?? null,
+      contractVersion: plan.contractVersion ?? null,
+      contractFingerprint: plan.contractFingerprint ?? null,
+      status: attempt?.status ?? null,
+      bilanFingerprint: bilan?.contentFingerprint ?? (read.found ? read.contentFingerprint : null),
+    },
+    analysis: surfaces?.analysis ?? null,
+    deliverables: dossier
+      ? {
+          filesCreated: dossier.filesCreated,
+          filesObserved: dossier.filesObserved,
+          testsDeclared: dossier.testsDeclared,
+          testsCaptured: dossier.testsCaptured,
+          facts: dossier.facts,
+        }
+      : { filesCreated: { state: "unknown" as const, items: [] }, filesObserved: { state: "unknown" as const, items: [] }, testsDeclared: { state: "unknown" as const, items: [] }, testsCaptured: { state: "unknown" as const, items: [] }, facts: [] },
+    sources: {
+      sdkAvailable: access.sdkAuthorized,
+      handoffDetained: Boolean(access.handoff) && access.contentAuthorized,
+      handoffConsulted: Boolean(bilan?.consulted?.some((item) => item.ref.includes(":handoff") && (item.coverage === "CONSULTED" || item.coverage === "PARTIAL"))),
+      consulted: bilan?.consulted ?? null,
+      declaredByNora: bilan?.references ?? null,
+      provenanceLimit: bilan && bilan.consulted == null ? "CONSULTED_SOURCES_NOT_RECORDED" : null,
+    },
+  };
+}
+
 export function projectBilanSurfaces(input: {
   bilan: RealizationBilan;
   dossierFacts?: Array<{ reference: string; source: string; observation: string; proofLevel: string; limit: string | null }> | null;
diff --git a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
index c1f3ebd3b..2e770334c 100644
--- a/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/realization-bilan.pg.test.ts
@@ -24,14 +24,17 @@ import {
 import {
   interpretD8Row,
   projectBilanSurfaces,
+  consultRealizationBilan,
   fingerprintBilanAdmission,
   readRealizationBilan,
+  recoverPersistedBilan,
   writeRealizationBilan,
 } from "@/domains/proofs/realization-bilan";
 import { admitConsultationExtension } from "@/domains/conversation/consultation-budget";
 import { readRecordedRealization } from "@/domains/conversation/realization-discovery-tools";
 import { postUserMessageAndNora } from "@/domains/conversation/service";
 import { registerScriptedRealizationBilan, clearScriptedRealizationBilans, readRealizationBilanPage } from "@/domains/conversation/realization-bilan-tool";
+import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { createProjectCommand } from "@/domains/preparation/create-project";
 import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
 import { turnFingerprint, turnRaceHooks, type TurnOwnershipFence } from "@/domains/conversation/turn-command";
@@ -118,7 +121,7 @@ async function fenceFor(world: { pilotId: string; conversationId: string }): Pro
   return { commandId, ownerToken };
 }

-function recordBilan(input: Omit<Parameters<typeof writeRealizationBilan>[0], "admission">) {
+async function recordBilan(input: Parameters<typeof writeRealizationBilan>[0]) {
   const admission = {
     commandId: input.turnFence.commandId,
     attemptId: input.attemptId,
@@ -130,7 +133,12 @@ function recordBilan(input: Omit<Parameters<typeof writeRealizationBilan>[0], "a
       write: input.write,
     }),
   };
-  return writeRealizationBilan({ ...input, admission });
+  const command = (await db.select().from(conversationTurnCommands).where(eq(conversationTurnCommands.id, input.turnFence.commandId)))[0];
+  const previous = command?.resultJson ? JSON.parse(command.resultJson) as Record<string, unknown> : {};
+  await db.update(conversationTurnCommands).set({
+    resultJson: JSON.stringify({ ...previous, canonicalBilanOperation: admission }),
+  }).where(eq(conversationTurnCommands.id, input.turnFence.commandId));
+  return writeRealizationBilan(input);
 }

 const body = {
@@ -377,15 +385,29 @@ describe("canonical realization bilan", () => {
       turnFence: fence,
     });
     const budget = { remainingChars: 20_000, remainingCalls: 4, grantedChars: 0, grantKeys: [] as string[] };
+    const journal = createToolSourceJournal();
+    const index = await readRealizationBilanPage({
+      pilotId: world.pilotId,
+      projectId: world.projectId,
+      attemptId: world.attemptId,
+      budget,
+      journal,
+      section: "index",
+    });
+    expect(index.section).toBe("index");
+    expect(journal.observedThisTurn.some((item) => item.coverage === "DISCOVERED")).toBe(true);
+    expect(journal.observedThisTurn.some((item) => item.coverage === "CONSULTED")).toBe(false);
     const first = await readRealizationBilanPage({
       pilotId: world.pilotId,
       projectId: world.projectId,
       attemptId: world.attemptId,
       budget,
+      journal,
       section: "analysis",
       maxChars: 4000,
     });
     expect(first.coverage).toBe("PARTIAL");
+    expect(journal.observedThisTurn.some((item) => item.coverage === "PARTIAL")).toBe(true);
     const second = await readRealizationBilanPage({
       pilotId: world.pilotId,
       projectId: world.projectId,
@@ -587,4 +609,279 @@ describe("canonical realization bilan", () => {
     expect(300_000 + (budget.grantedChars ?? 0) - budget.remainingChars).toBeGreaterThan(300_000);
     expect(sha.length).toBe(64);
   });
+
+  it("refuses a write that does not match the admission stored on the turn", async () => {
+    const world = await seed();
+    const fence = await fenceFor(world);
+    const absent = await writeRealizationBilan({
+      ...world,
+      write: { operation: "create", ...body },
+      turnFence: fence,
+    });
+    expect(absent.result).toBe("refused");
+    if (absent.result === "refused") expect(absent.reason).toBe("ADMISSION_ABSENT");
+    const admitted = { operation: "create" as const, ...body };
+    await db.update(conversationTurnCommands).set({
+      resultJson: JSON.stringify({
+        canonicalBilanOperation: {
+          commandId: fence.commandId,
+          attemptId: world.attemptId,
+          operation: "create",
+          write: admitted,
+          fingerprint: fingerprintBilanAdmission({ attemptId: world.attemptId, operation: "create", write: admitted }),
+        },
+      }),
+    }).where(eq(conversationTurnCommands.id, fence.commandId));
+    const divergent = await writeRealizationBilan({
+      ...world,
+      write: { operation: "create", ...body, recommendation: "Autre bilan." },
+      turnFence: fence,
+    });
+    expect(divergent.result).toBe("refused");
+    if (divergent.result === "refused") expect(divergent.reason).toBe("ADMISSION_DIVERGED");
+    const rows = await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, world.attemptId));
+    expect(rows).toHaveLength(0);
+    const matched = await writeRealizationBilan({
+      ...world,
+      write: admitted,
+      turnFence: fence,
+    });
+    expect(matched.result).toBe("created");
+    const otherPilot = newId("pilot");
+    const scoped = await writeRealizationBilan({
+      ...world,
+      pilotId: otherPilot,
+      write: admitted,
+      turnFence: fence,
+    });
+    expect(scoped.result).toBe("refused");
+    if (scoped.result === "refused") expect(scoped.reason).toBe("ADMISSION_SCOPE");
+  });
+
+  it("keeps a recorded effect identifiable when its text is no longer readable", async () => {
+    const world = await seed();
+    const fence = await fenceFor(world);
+    const write = { operation: "create" as const, ...body };
+    const created = await recordBilan({ ...world, write, turnFence: fence });
+    expect(created.result).toBe("created");
+    const admission = {
+      commandId: fence.commandId,
+      attemptId: world.attemptId,
+      operation: "create" as const,
+      write,
+      fingerprint: fingerprintBilanAdmission({ attemptId: world.attemptId, operation: "create", write }),
+    };
+    await db.update(effectAttempts).set({
+      planJson: JSON.stringify({
+        kind: "CURSOR_EXECUTION",
+        effectProviderMode: "LIVE",
+        contractId: world.contractId,
+        contractVersion: 1,
+        contractFingerprint: "c".repeat(64),
+        gitScope: { repositoryFullName: "example/not-linked", required: true },
+      }),
+    }).where(eq(effectAttempts.id, world.attemptId));
+    const recovered = await recoverPersistedBilan({ pilotId: world.pilotId, projectId: world.projectId, admission });
+    expect(recovered.effectRecorded).toBe(true);
+    expect(recovered.result).toBe("already_recorded");
+    expect(recovered.contentRestricted).toBe(true);
+    const read = await readRealizationBilan(world);
+    expect(read.found && read.restricted).toBe(true);
+    if (read.found) expect("bilan" in read).toBe(false);
+  });
+
+  it("restricts bilan text when a consulted complementary realization loses access", async () => {
+    const target = await seed();
+    const otherAttemptId = newId("efx");
+    await db.insert(effectAttempts).values({
+      id: otherAttemptId,
+      pilotId: target.pilotId,
+      projectId: target.projectId,
+      kind: "CURSOR_EXECUTION",
+      status: "COMPLETED",
+      correlationKey: newId("ck"),
+      fingerprint: "e".repeat(16),
+      planJson: JSON.stringify({
+        kind: "CURSOR_EXECUTION",
+        effectProviderMode: "SCRIPTED",
+        contractId: target.contractId,
+        contractVersion: 1,
+        contractFingerprint: "c".repeat(64),
+      }),
+      resultJson: "{}",
+    });
+    const fence = await fenceFor(target);
+    const created = await recordBilan({
+      ...target,
+      write: { operation: "create", ...body, references: [{ label: "Déclaration Cursor", origin: "cursor_declaration", note: null }] },
+      consulted: [{ ref: `realization:${otherAttemptId}:handoff`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: null }],
+      turnFence: fence,
+    });
+    expect(created.result).toBe("created");
+    const open = await readRealizationBilan(target);
+    expect(open.found && !open.restricted).toBe(true);
+    await db.update(effectAttempts).set({
+      planJson: JSON.stringify({
+        kind: "CURSOR_EXECUTION",
+        effectProviderMode: "LIVE",
+        contractId: target.contractId,
+        contractVersion: 1,
+        contractFingerprint: "c".repeat(64),
+        gitScope: { repositoryFullName: "example/not-linked", required: true },
+      }),
+    }).where(eq(effectAttempts.id, otherAttemptId));
+    await db.insert(realizationHandoffs).values({
+      id: newId("rho"),
+      attemptId: target.attemptId,
+      projectId: target.projectId,
+      pilotId: target.pilotId,
+      contractId: target.contractId,
+      contractVersion: 1,
+      contractFingerprint: "c".repeat(64),
+      status: "RECEIVED",
+      reportMarkdown: "Pièce du dossier cible, indépendante de la source retirée.",
+      manifestJson: JSON.stringify({ filesCreated: ["src/kept.ts"] }),
+      integrityHash: "hash-kept",
+    });
+    const closed = await readRealizationBilan(target);
+    expect(closed.found && closed.restricted).toBe(true);
+    if (closed.found) {
+      expect("bilan" in closed).toBe(false);
+      expect(closed.reason).toBe("DERIVED_SOURCE_RESTRICTED");
+    }
+    const rows = await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, target.attemptId));
+    expect(rows).toHaveLength(1);
+    const view = await consultRealizationBilan(target);
+    expect(view.analysis).toBeNull();
+    expect(view.deliverables.filesCreated.items).toContain("src/kept.ts");
+    const convs = await db.select().from(conversations).where(eq(conversations.preparationId, target.preparationId));
+    const conv = convs.find((item) => item.id !== target.conversationId) ?? convs[0]!;
+    const write = { operation: "create" as const, ...body, references: [{ label: "Déclaration Cursor", origin: "cursor_declaration" as const, note: null }] };
+    await db.update(conversationTurnCommands).set({
+      conversationId: conv.id,
+      status: "UNKNOWN",
+      clientTurnKey: "replay-derived",
+      requestFingerprint: turnFingerprint("Reprendre après restriction"),
+      resultJson: JSON.stringify({
+        canonicalBilanOperation: {
+          commandId: fence.commandId,
+          attemptId: target.attemptId,
+          operation: "create",
+          write,
+          fingerprint: fingerprintBilanAdmission({ attemptId: target.attemptId, operation: "create", write }),
+        },
+      }),
+    }).where(eq(conversationTurnCommands.id, fence.commandId));
+    const replay = await postUserMessageAndNora(target.pilotId, target.preparationId, "Reprendre après restriction", {
+      clientTurnKey: "replay-derived",
+    });
+    expect(replay.status).not.toBe("COMPLETE");
+    expect(replay.realizationBilan?.result).toBe("already_recorded");
+    expect(replay.realizationBilan && "contentRestricted" in replay.realizationBilan && replay.realizationBilan.contentRestricted).toBe(true);
+    expect(JSON.stringify(replay.realizationBilan)).not.toContain(body.synthesis);
+    const after = await db.select().from(realizationQualifications).where(eq(realizationQualifications.attemptId, target.attemptId));
+    expect(after).toHaveLength(1);
+    await db.update(effectAttempts).set({
+      planJson: JSON.stringify({
+        kind: "CURSOR_EXECUTION",
+        effectProviderMode: "SCRIPTED",
+        contractId: target.contractId,
+        contractVersion: 1,
+        contractFingerprint: "c".repeat(64),
+      }),
+    }).where(eq(effectAttempts.id, otherAttemptId));
+    const restored = await readRealizationBilan(target);
+    expect(restored.found && !restored.restricted).toBe(true);
+    if (restored.found && !restored.restricted) expect(restored.bilan.synthesis).toBe(body.synthesis);
+  });
+
+  it("composes deliverables from the held dossier without a caller-supplied fact list", async () => {
+    const world = await seed();
+    const fence = await fenceFor(world);
+    await db.insert(realizationHandoffs).values({
+      id: newId("rho"),
+      attemptId: world.attemptId,
+      projectId: world.projectId,
+      pilotId: world.pilotId,
+      contractId: world.contractId,
+      contractVersion: 1,
+      contractFingerprint: "c".repeat(64),
+      status: "RECEIVED",
+      reportMarkdown: "Compte rendu détenu, non lu par Nora.",
+      manifestJson: JSON.stringify({
+        filesCreated: ["src/widget.ts"],
+        testsDeclared: ["widget renders"],
+      }),
+      integrityHash: "hash-dossier",
+    });
+    const created = await recordBilan({
+      ...world,
+      write: { operation: "create", ...body, references: [{ label: "Note non vérifiée", origin: "cursor_declaration", note: null }] },
+      consulted: [{ ref: `realization:${world.attemptId}:sdk`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: "abc" }],
+      turnFence: fence,
+    });
+    expect(created.result).toBe("created");
+    const view = await consultRealizationBilan(world);
+    expect(view.identity.contractId).toBe(world.contractId);
+    expect(view.analysis?.synthesis).toBe(body.synthesis);
+    expect(view.deliverables.filesCreated.state).toBe("listed");
+    expect(view.deliverables.filesCreated.items).toContain("src/widget.ts");
+    expect(view.deliverables.testsDeclared.items).toContain("widget renders");
+    expect(view.sources.handoffDetained).toBe(true);
+    expect(view.sources.handoffConsulted).toBe(false);
+    expect(view.sources.declaredByNora?.[0]?.origin).toBe("cursor_declaration");
+    expect(view.sources.consulted?.some((item) => item.coverage === "CONSULTED")).toBe(true);
+
+    const plain = await seed();
+    const plainFence = await fenceFor(plain);
+    const plainCreated = await recordBilan({ ...plain, write: { operation: "create", ...body }, turnFence: plainFence });
+    expect(plainCreated.result).toBe("created");
+    const withoutManifest = await consultRealizationBilan(plain);
+    expect(withoutManifest.analysis?.synthesis).toBe(body.synthesis);
+    expect(withoutManifest.deliverables.filesCreated.state).toBe("unknown");
+    expect(withoutManifest.deliverables.testsDeclared.state).toBe("unknown");
+    expect(withoutManifest.identity.attemptId).toBe(plain.attemptId);
+  });
+
+  it("records a reference-only rectification and keeps consulted sources on a complement", async () => {
+    const world = await seed();
+    const fence = await fenceFor(world);
+    const created = await recordBilan({
+      ...world,
+      write: { operation: "create", ...body },
+      consulted: [{ ref: `realization:${world.attemptId}:handoff`, kind: "REPORT", coverage: "CONSULTED", versionOrSha: null }],
+      turnFence: fence,
+    });
+    expect(created.result).toBe("created");
+    if (created.result !== "created") return;
+    const complementFence = await fenceFor(world);
+    const complemented = await recordBilan({
+      ...world,
+      write: { operation: "complement", title: "Suite", content: "Un fait ajouté." },
+      consulted: [{ ref: `realization:${world.attemptId}:sdk`, kind: "REPORT", coverage: "PARTIAL", versionOrSha: "sdk" }],
+      turnFence: complementFence,
+    });
+    expect(complemented.result).toBe("complemented");
+    if (complemented.result !== "complemented") return;
+    expect(complemented.bilan.consulted?.map((item) => item.ref)).toEqual([
+      `realization:${world.attemptId}:handoff`,
+      `realization:${world.attemptId}:sdk`,
+    ]);
+    const rectifyFence = await fenceFor(world);
+    const rectified = await recordBilan({
+      ...world,
+      write: {
+        operation: "rectify",
+        ...body,
+        references: [{ label: "Contrat exact", origin: "studio_observation", note: null }],
+        expectedStateFingerprint: complemented.bilan.stateFingerprint,
+      },
+      turnFence: rectifyFence,
+    });
+    expect(rectified.result).toBe("rectified");
+    if (rectified.result !== "rectified") return;
+    expect(rectified.bilan.references?.[0]?.label).toBe("Contrat exact");
+    expect(rectified.bilan.rectifications).toHaveLength(1);
+    expect(rectified.bilan.recommendation).toBe(body.recommendation);
+  });
 });
```
