# E1 — Continuité cognitive as-built (DEV, 2026-11-27)

Statut : DOCUMENTED as-built — NO RELEASE. Ne remplace pas le contrat fonctionnel
`conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md`.

## Convergence E1-D (29/12/2026)

- Une décision `RECORD_DECISION` ou `REVISE_DECISION` admise jusqu'à 2 000 caractères est persistée intégralement. `insertHumanDecision` ne coupe plus l'énoncé officiel à 500 caractères. Un dépassement est refusé.
- Finalisation R01 : les chemins conversationnel et `EXPLICIT_INTERACTION` ne coupent plus l'énoncé officiel à 2 000 caractères. Un dépassement est refusé avant toute écriture.
- Un point ouvert est stocké jusqu'au plafond durable de 2 000 caractères. Le compactage d'affichage n'est plus appliqué à l'écriture.
- Le listing de contexte des sujets joint la synthèse courante. Une révision de synthèse parent doit conserver les éléments encore valides ; Studio ne concatène pas les synthèses.
- Les lectures de ce tour, y compris les pages web réellement ouvertes, sont transmises à la restitution. Une découverte n'est pas une lecture.
- L'aperçu SAS affiche les points D4 encore ouverts lorsque la liste de clarifications D2 est vide.

## Stabilisation E1-C (28/12/2026)

- Un nouveau tour Pilote qui reprend un travail déjà `SUFFICIENT` réévalue l'objectif courant. La suffisance du tour précédent ne place plus ce tour en restitution seule et n'arrête plus la réévaluation bornée après une frontière technique.
- Le premier segment d'un tour conservé garde le fil récent, y compris les identifiants de messages. Le message courant expose son identifiant canonique. Nora n'a pas à le rechercher dans l'historique. Une recherche historique reste possible pour un message antérieur.
- Un acquis ou un point ouvert peut citer l'intent id ou le titre exact d'un SUBJECT co-proposé. Studio résout cette référence vers le sujet créé dans le même lot. Un identifiant inconnu reste refusé.
- Une décision Pilote précise n'est plus refusée au seul motif qu'elle dépasse 500 caractères. Le plafond d'admission et le contrôle propriétaire sont alignés sur 2 000 caractères, sans troncature silencieuse.
- Dès l'envoi, SAS et Travail affichent les cartes compactes de pièces. Le corps du message Pilote ne reçoit plus de texte technique entre crochets. L'ouverture n'est proposée que lorsque l'identifiant durable `src_*` existe.
- La restitution d'activité de capitalisation n'expose plus « D4 ». Les consignes demandent un langage métier, sans filtre lexical de réécriture des réponses.

## Stabilisation E1-B (28/12/2026)

- `replyDraft` reste la restitution Pilote. Une forme déjà admise (`markdown` / `text` / `content`) est rétablie avant la validation LIVE. Une valeur réellement invalide reste inadmissible. Le SDK, l'adaptateur et le conducteur conservent leurs rôles : validation, récupération bornée, puis au plus une réévaluation.
- La réévaluation E1-A posait `continueThis`, mais la boucle exigeait encore `RESOURCE_CHANGE_CONTINUATION`. La continuation canonique ouvre désormais le segment suivant lorsque `continueAfterTechnicalBoundary` demande `reevaluate` ou `continue`. Le checkpoint et l'activité suivent cette décision effective. Il n'y a ni second moteur, ni retry adaptateur, ni hausse de budget.
- Une interruption a une restitution Pilote unique, sans jargon de qualification structurée. Le bandeau d'erreur reste réservé à un échec d'envoi encore sans notice persistée.
- Le compositeur SAS et Travail lit le brouillon contrôlé. Les lectures DOM `data-testid` ne sont plus une source de payload. Le snapshot soumis reste dans le pending jusqu'à l'ACK ; il ne réécrit le brouillon que pour une reprise après échec ou rechargement d'un envoi non acquitté.
- La durée close d'un tour lit l'horodatage terminal persisté `activityClosedAt`. `updatedAt` n'est plus la source nominale.
- Une confirmation de nom sans répétition du nom réutilise le nom déjà projeté lorsque Nora qualifie `proposedProjectNameConfirmed`.
- Les libellés d'activité de capitalisation lisent `proposalKind` persisté. Les résumés historiques restent un repli de présentation.
- `PdfViewer` ne rappelle `getPage` et ne conserve de canvas que pour la page courante et ses voisines. Les pages éloignées gardent une hauteur de réserve.

## Correctif transverse Orion E1 (28/12/2026)

- Les deux interruptions RECETTE Orion sont corrélées à `PROVIDER_SCHEMA_OR_OUTPUT` / `replyDraft` `invalid_type`. La valeur runtime exacte du champ n'est pas récupérable : le SDK a masqué la sortie et aucune empreinte de forme n'était encore persistée. Une forme déjà admise (`markdown` / `text` / `content`) est désormais rétablie avant la validation LIVE. Une qualification réellement invalide reste inadmissible.
- Après une frontière technique, le conducteur ouvre au plus une réévaluation bornée lorsque `continueAfterTechnicalBoundary` le demande. Il n'y a pas de second appel fournisseur automatique dans l'adaptateur.
- La durée affichée d'un tour est l'intervalle admission → commit terminal. Elle ne reprend plus l'horodatage antérieur de `nora.objective`.
- Le compositeur SAS et Travail quitte visuellement le brouillon et les pièces dès l'envoi valide. Le snapshot soumis reste jusqu'à l'ACK. Un échec restaure le payload seulement si aucun nouveau brouillon n'a été saisi. Le fallback Suspense du layout ne recopie plus la page : une copie masquée du sas pouvait envoyer un texte vide alors que le champ visible contenait le message.
- Un nom de projet n'est marqué exprimé que si Nora qualifie `proposedProjectNameConfirmed`. Studio n'infère pas cette confirmation.
- Les messages liés sont attribués d'après le rôle persisté. Les effets de capitalisation d'un même sujet restent distincts (acquis, sujet, point ouvert).
- Le Journal expose le texte complet des points ouverts et n'affiche plus « acte D6 » dans la restitution métier.
- `PdfViewer` fait défiler les pages verticalement, synchronise l'indicateur de page et conserve les commandes existantes. Le rendu reste borné aux pages proches de la page courante.

## Correction extraction isolée et finitions E1 (28/12/2026)

- L'extraction DEV/RECETTE passe par le worker isolé de la lane (`docker exec`), y compris si `SFIA_EXTRACTION_CONTAINER` n'est pas exporté. Le repli HTTP vers `:3410` n'est plus le chemin nominal, car les workers n'ont pas de réseau.
- Une indisponibilité du worker produit `FAILED` / `WORKER_UNAVAILABLE` sans reclasser un TXT, MD ou PDF reconnu en `UNSUPPORTED`. La reprise relit l'original, restaure la classification et réextrait sans dupliquer la source.
- L'intention durable du projet n'est plus initialisée à partir du `goal` conversationnel du tour. Un premier envoi de pièces sans message est un acquittement, pas un blocage de rattachement.
- La restauration du compositeur distingue une liste ou un brouillon volontairement vidés d'une absence d'état courant.
- Les menus occupent une colonne fixe. Le PDF est rendu avec densité d'affichage, ajustement à la largeur utile et commandes internes. L'image conserve ses proportions dans un cadre qui occupe la hauteur utile.

## Finitions ciblées E1 après deuxième revue visuelle (28/12/2026)

- La liste reste à 100 % sans document ouvert, puis 30/70 à l'ouverture, avec fermeture X. Les boutons ⋯ ont une largeur et une hauteur fixes ; le nom long reste flexible.
- Le lecteur PDF réemploie `PdfViewer` (pdfjs déjà présent). Les commandes Zoom − / Zoom + de l'en-tête changent réellement l'échelle du canvas. L'image occupe la hauteur utile, conserve ses proportions, et revient à l'ajustement.
- Les formats sans aperçu réemploient le panneau « Aperçu indisponible » de Sources Git, avec pictogramme, explication et téléchargement de l'original.
- Les glyphes textuels sont remplacés par des pictogrammes SVG. Une référence PDF n'est plus projetée en TEXT. Le filename n'est qu'un fallback de présentation.
- La restauration d'un tour capturé ne remplace plus les pièces déjà présentes dans le compositeur. Le brouillon courant distinct du snapshot soumis est conservé. L'ACK n'efface le brouillon que s'il correspond encore au texte soumis.

## Reprise corrective UX/UI E1 après revue visuelle FAIL (28/12/2026)

- Les onglets de bibliothèque réemploient `journal-tabs` / `journal-tab` et définissent les tokens `--journal-*` dans `.document-library`, hors du seul contexte Journal.
- Sans document ouvert, les sources sont une liste verticale de cartes Studio (`doc-card-list` / `doc-card`) avec pictogramme, nom, type, taille, statut et menu ⋯. Avec document ouvert, la disposition reprend les panneaux Sources Git en grille 30/70, avec fermeture X.
- La visionneuse Markdown/texte lit le contenu original autorisé via `view=consultation`. Les marqueurs cognitifs `[Ligne n]` restent réservés à la lecture Nora. PDF et image conservent l'aperçu de l'original. Office sans capacité locale affiche « Aperçu non disponible ».
- Le menu ⋯ est un overlay fixe, fermé par Escape et clic extérieur, et cible la source de la ligne, indépendamment du document ouvert. La confirmation de suppression nomme cette cible.
- Les pièces du compositeur et du fil utilisent une carte compacte commune : pictogramme, nom, type une seule fois, X seulement avant envoi.
- Une réponse de consultation obsolète est ignorée si la sélection a changé. Les métadonnées de pièces sont persistées pour la reprise. Les branches résiduelles `restitutionPending` reprennent les faits propriétaires lorsqu'une continuation est encore requise.

## Macro-lot correctif E1 UX/UI (28/12/2026)

- Après rechargement, le SAS et Travail restaurent le payload capturé, la clé de tour, les uploads et les références avec leurs empreintes. Un brouillon différent n'est pas substitué au tour soumis. Le rejeu HTTP n'envoie que `sourceId` et `expectedSha256`.
- Si la continuation cognitive échoue alors qu'un effet n'est pas confirmé, le corps visible reprend les faits applicatifs du propriétaire. `restitutionPending` reste vrai et le tour n'est pas COMPLETE. Les faits restent consultables après rechargement via la projection du tour.
- La bibliothèque projet distingue l'état fermé pleine largeur et l'état ouvert liste/visionneuse. PDF, image, Markdown et texte ont un rendu adapté. Word, tableur et présentation affichent « Aperçu non disponible » avec téléchargement de l'original. La suppression durable demande une confirmation. « Échanger avec Nora » revient au Travail, conserve le brouillon et référence la source sans envoi automatique.

## Consolidation technique finale E1 (28/12/2026)

- Le pending de reprise conserve le payload soumis : texte, `clientTurnKey`, uploads, références et empreintes SHA-256, ainsi que les autres paramètres applicatifs du tour. Un pending ancien sans payload capturé n'est jamais rejoué en texte seul.
- La réconciliation Travail et le renvoi préparation réutilisent ce payload. L'API renvoie le `turnCommandId` canonique. Seules les pièces acquittées sont retirées.
- Un refus individuel avant admission conserve les autres pièces valides et le texte. Une pièce attendue disparue, déjà consommée par un autre message, ou un échec après la première association fait échouer toute la transaction. Un rejeu compatible après suppression ne ressuscite pas la source.
- Si la continuation de restitution n'aboutit pas alors qu'un effet n'est pas confirmé, le tour n'est pas présenté comme COMPLETE et `restitutionPending` reste vrai. L'analyse de Nora est conservée.

## Consolidation résiduelle finale E1 (28/12/2026)

- Le compositeur ne retire texte, pièces staged et références qu'après une admission `ADMITTED` confirmée par le serveur. Un rejet ou un résultat indéterminé conserve le brouillon, la clé de tour et le payload.
- La réservation du tour, le message utilisateur, l'admission des pièces nouvelles et le rattachement des références partagent la même transaction. Un échec avant commit ne laisse ni commande, ni message, ni association partielle. L'appel fournisseur commence après ce commit.
- Dès qu'un fait applicatif existe, Nora restitue à partir de ces faits et de l'analyse déjà produite. Un effet refusé, échoué, partiel ou non exécuté exige cette continuation. La réponse primaire ne masque plus le résultat réel.

## Consolidation du correctif fonctionnel et cognitif E1 (28/12/2026)

- Le contrat de référence d'une pièce existante exige `expectedSha256`. `contentSha256` reste un alias de compatibilité. Une empreinte absente, invalide ou divergente est refusée. Aucune autre version n'est substituée.
- Le compositeur peut envoyer une référence seule. Le brouillon et les références restent jusqu'à un acquittement certain. Le retrait d'une référence ne supprime pas la source durable.
- Le rattachement des références au message se fait dans une transaction, avec recontrôle de portée, d'empreinte et de suppression. Un rejeu ne recrée pas de lien et ne réactive pas une source supprimée.
- `applicativeFactsForNora` conserve les faits machine-readable pour Nora et les reprises. La présentation métier destinée au Pilote est distincte. La réponse cognitive déjà complète n'est pas remplacée par une continuation qui perdrait une lecture attestée.
- Un identifiant `src_*` cité dans `sourceEvidence` est admis comme provenance importée seulement si la source a été lue pendant le tour.

## Correctif fonctionnel et cognitif E1 (28/12/2026)

- Un tour sans texte expose à Nora les pièces réellement admises. La réception n'est pas une lecture.
- `sourceImportedSourceIds` relie une capitalisation à une source importée effectivement lue, avec identité, empreinte et couverture. Une affirmation documentaire reste une déclaration rapportée.
- Une pièce déjà présente peut être référencée dans le tour suivant sans nouvel upload. Une source supprimée, étrangère ou d'empreinte divergente est refusée.

Complément ciblé E1 (reliquats ChatGPT E1-REL-01…09) — même Ensemble 1, pas E2.

## Responsabilités

| Domaine | Rôle |
| --- | --- |
| D3 | Qualification, extraction `d4.record_knowledge`, contexte, outils lecture |
| D4 | Sujets, hiérarchie, synthèses, acquis, points ouverts, provenance, merge/split |
| D5 | Trajectoire (propose/retain + forecast), cycles, finalité |
| D6 | Décisions humaines (RECORD/REVISE/REVOKE) — jamais dérivées d'une reco Nora seule |
| Studio | Admission, fence, persistance PG, projections |

## Mécanismes E1

### B.1 Capitalisation

- Gate : `QUALIFIED` + `REQUEST_EFFECT` + `d4.record_knowledge` → `extractKnowledgeProposals`.
- Écriture : `maybeCapitalizeFromExchange` (zéro proposition = zéro mutation).
- Provenance : message USER + message assistant (Nora) constitutifs lorsque fournis.
- Epistemic `established` Nora → D4 refuse FACT sans source indépendante.
- Champs étendus (complément) : `openPointTitle`, `subjectOrganization`, `mergeSourceSubjectId`,
  `relevantOpenPointIds` — extraits depuis la qualification durable, appliqués par D4.

### B.2 Arborescence + réorganisation (E1-REL-01)

- Module : `web/src/domains/knowledge/subject-proposal-batch.ts`
  - `orderSubjectCreatesByDependency` — parents avant enfants ; détection de cycle.
  - `resolveBatchParentRef` — `subj_*` | intent id | titre co-proposé | `lookup_title` DB.
- `precreateBatchSubjects` crée le batch avant le reste.
- Reparent/rename : SUBJECT avec `subjectId` existant + `parentSubjectId` / `subjectTitle`.
- **Complément** : `subjectOrganization=MERGE|SPLIT|DETACH` mobilise les propriétaires
  `mergeSubjects` / `splitSubject` / `reparentSubject(null)` — pas de second moteur métier.
- **E1 final** : `mergeSubjects` réparent les enfants ACTIVE du sujet absorbé vers la cible
  et refuse l'absorption d'un ancêtre dans un descendant (`CYCLE_OR_INVALID_TREE`).
- API Pilote : `POST .../knowledge` action `reparent` (en plus rename/merge/split).
- Nora : guidance adapter — parent+enfant même tour ; merge/split/detach paramétrés.

### Intégrité D4 (E1-REL-02)

- `subjectId` explicite invalide/étranger → **FAILED**, jamais création silencieuse.
- ACQUIS/OPEN_POINT : ref invalide → FAILED (pas d'héritage du `subjectId` de boucle).
- Conflit `subjectId` + `subjectTitle` divergent → `SUBJECT_ID_TITLE_CONFLICT`.
- Titre ambigu (homonymes ACTIVE) → `SUBJECT_TITLE_AMBIGUOUS`.
- Rename échoué → pas de résultat `AVAILABLE` masquant l'échec.
- Fence ownership optionnel sur rename / merge / split / reparent (TX).

### Points ouverts — titre court (E1-REL-04)

- `parameters.openPointTitle` → `provenance.canonicalTitle` (pas de migration schéma).
- `openPointShortTitle(statement, maxLen, { provenanceJson | canonicalTitle })`
  préfère le titre canonique ; fallback éditorial pour données historiques.
- `getOwnedProjectContext` alimente `shortTitle` depuis la provenance.

### B.5 / B.6 Trajectoire (E1-REL-05)

- `applyConversationalAuthority` : PROPOSE/RETAIN sans body objective/orientation client.
- **Complément forecast** : `parameters.forecastSteps` → `DurablePilotageBinding` →
  `ClassifiedCommand.forecastSteps` → persistance `trajectory_revisions.forecast_json`
  (chemin USER_MESSAGE conversationnel).
- **E1 final admission** : USER_MESSAGE refuse tout `body.forecastJson` client ;
  `mutateCommand` n'utilise le body que pour les sourceKind non-USER_MESSAGE.
  Absence de forecast durable ⇒ `null` (pas de complément client).
- **RETAIN_VIS** : RETAIN supersède tous les `PROPOSED` du projet ; projection
  `proposed=null` après retenue ; forecast reporté sur la révision RETAINED.
- OPEN_CYCLE conserve l'objectif contextualisé via `persistableCycleObjective`.

### B.4 / B.8 Projections

- Décisions applicables : `filterApplicableHumanDecisions` — supersede uniquement si
  successeur **APPLICABLE**.
- Documents : `countProjectLibraryDocuments` par identité documentaire (V1+V2 = 1).

### B.7 Réutilisation

- Sélection : `selectRelevantKnowledgeContext` + preferred ids.
- Continuation : `resolveContinuationKnowledgeSnippets` + marqueur d'omit.
- Outils D4 conducteur : `search_project_resources`, `read_project_document_revision`,
  `compare_document_proposal` — info non injectée consultable.

## E2-FINAL / E2-INT (as-built impact — 2026-11-27)

- **Orchestration (historique INT)** : early D4 transitif + vagues batch ; remaining D4 ;
  `crossCap` + `proposalKind` ; FACT→ACQUIS. **Remplacé** par Option B ci-dessous.
- **C02** : union stash∪projections ; projection partielle complétée ; UNKNOWN explicite.
- **FinOps** : conflit d'attribution sur l'histoire complète (pas la fenêtre période) ;
  exclusion projet avant agrégats ; liste/détail cohérents.
- D3 demeure conducteur unique ; D4/D5/D6 propriétaires.

## E2 Option B — conduite uniforme (as-built — 2026-11-27)

- **ARCH-01…05** : D3 unique ; séquencement par dépendances + résultats propriétaires ;
  réutilisation qualification/persistance/fencing/C02 ; pas de nouvel orchestrateur /
  registre / pivot ; qualification limitée aux garanties impactées.
- **Mécanisme** : `qualified-effect-conduction.ts` (planificateur pur) + boucle unique dans
  `conversation/service.ts` sur `d4.record_knowledge` / `d5` / `d6` REQUEST_EFFECT.
- **Vagues** : intents ready (dependsOn satisfaits) → batch D4 cohérent puis D5/D6 séquentiels ;
  réévaluation ; arrêt sans faux succès si aucune progression.
- **Supprimé pour le périmètre intégré** : phases `early_before_pilotage` /
  `d4DepsForPilotage` / `capitalisationRanBeforePilotage` / remaining D4 concurrentes.
- **Préservé** : batches D4 parent/enfant ; autorité HumanDecision ; forecast durable ;
  C02 ; chemins documentaires D4 create/revise, D2, D7 hors boucle intégrée.
- **Preuves DET** : `qualified-effect-conduction` unit ; `e2-unified-intent-conduction.pg`
  (D6→D4→D5, refus+indépendant, batch+pilotage, fraîcheur cross-wave) ; non-régression FINAL/C02/MP09/E1.
- **Réconciliation §18.2 (post-publication `3fe91745`)** :
  - `TurnResult.knowledgeEffects[]` durable (NOT_EXECUTED/SKIPPED/FAILED explicites, motif, pas de mutation fictive) ;
  - réécriture des refs locales intent→`subj_*` entre vagues ; gate `STALE_OR_UNRESOLVED_REF` ;
  - fallback capitalisation parallèle retiré ; absence de projet ≠ ownership lost ;
  - SC3 : deux sujets + `parentSubjectId` exact + non-duplication.
- **E2 résiduel lecture/reprise (GO intégré E2+E3)** :
  - `knowledgeEffects` sur `lookupDurableTurnByClientKey`, replay COMPLETE/UNKNOWN/FAILED,
    unknownPayload post-autorité, `listTurnProjections` — lecture seule, pas de mutation ;
  - restitution métier `knowledge-effect-restitution` (sans `semanticIntentId` en copie primaire) ;
  - SC2 : lookup durable + NOT_EXECUTED dépendant + indépendant réussi + absence de mutation.

## Limites

- Autonomie sémantique LIVE : NON PROUVÉE (E1 = DET + injections).
- Hybrid embedding `derivedUsed=false` : **instruit E2** — défaut config/fixture
  (`SFIA_DERIVED_EMBEDDING_SEARCH` off ou `BACKEND=pg` sans semanticHits), pas régression B.7.
- Pertinence cognitive naturelle merge/split / sélection / finalité : recette utilisateur.
- Navigateur : qualify:start DEV :3100 utilisé pour D.1/D.2/D.5/D.6 (build `zob6mblcG4SSKcii2l54o`) ;
  `next dev` turbopack HTTP 500 historique non réouvert.

## Preuves

- Suite E1 antérieure (58 PASS rapportés) + complément `e1-reliquats-integrity.pg.test.ts`
  + non-régression B.5/B.6/B.7/B.8 — voir Delivery History et Review Pack complément E1.
- E2-FINAL : `e2-final-orchestration-c02` (unit+PG) + `e2-final-finops-attribution.pg` — 16 PASS.
- E2 Option B : `qualified-effect-conduction` unit + `e2-unified-intent-conduction.pg` —
  SC1–SC3 PASS ; C02/MP09/E1 non-régression PASS.

## Consolidation initiale du contexte projet (03/12/2026)

Après la création durable, `processInitialQualification` appelle Nora sur le fil de préparation complet, l'aperçu et le Journal déjà lié. Les messages ne sont ni tronqués ni amputés de leur milieu. Un fil qui dépasse la taille technique d'un appel est découpé en segments de messages entiers. Les seules écritures admises sont les propositions typées existantes, persistées par `maybeCapitalizeFromExchange`, avec `sourceMessageIds` vérifiés contre le fil de la préparation. Sans identifiant autorisé, la provenance reste `nora` et le dit. Le claim n'est pas tenu pendant l'appel. `assertStillOwner` est revérifié avant chaque écriture : une opération qui a perdu sa propriété n'écrit pas et n'est pas confirmée. Le statut `confirmed` exige un mode fournisseur réel, une couverture complète et au moins une écriture durable. Le bref relu dans le Journal est ensuite fourni à la qualification de trajectoire. Un second passage sur une opération déjà terminale ne réécrit pas. Aucune nouvelle table et aucune décision humaine.

Lorsque plusieurs segments sont nécessaires, l'inventaire du Journal est relu après chaque écriture. Une réconciliation finale, absente si le fil tient en un segment, peut encore proposer des corrections. `TurnOwnershipFence` accepte l'opération de qualification et la vérifie par `FOR SHARE` dans la transaction D4, y compris la révision de synthèse. `expectedRevision` conserve une synthèse plus récente. La synthèse n'est plus recomposée automatiquement par juxtaposition des acquis : seule une proposition SUBJECT de Nora la révise. Un point ouvert cité par `revisesOpenPointId` est reformulé et reste ouvert.

En conversation de projet, la présélection du Journal reste une orientation. `read_subject_knowledge` lit un sujet, sa synthèse, ses acquis, ses points ouverts et les messages sources. L'historique autorisé permet de lire au-delà de ces rattachements. L'allowlist de consolidation n'attache ni Git, ni recherche web, ni contrat Cursor : l'absence de `projectId` et le filtrage des outils par l'allowlist empêchent ces rattachements.
