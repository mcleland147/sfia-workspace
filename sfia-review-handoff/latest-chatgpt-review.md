# Review Pack FULL — SFIA Studio Next R5/ML5 macro-lot A

- Date : 2026-12-23 09:12 Europe/Paris
- Cycle : 8 Delivery / implémentation, contrôles cycle 9 QA
- Profil : Critical
- Typologie : RUN — consolidation corrective transverse
- Méthode : SFIA v2.6
- Review : FULL / REQUIRED / PUBLISH-IN-CYCLE
- Verdict technique proposé : READY WITH RESERVES
- Aucun claim ADOPTED, RELEASE, STABLE, clôture ML5/R5 ou ouverture R6

## Git Truth Check initial

- Dépôt : mcleland147/sfia-workspace
- Worktree d'exécution : `/Users/morris/Projects/sfia-wt-next-ml5-consolidation-a`
- `origin/main` : `a0f13d4ed805bed14b976f136f99fcaa4e52e417`
- `origin/docs/next-ml5-consolidation-a` : `5f80c58e5b7af7bd8e4c64ec0a33c19d15a7373b`
- Parent documentaire : `a0f13d4e`
- Diff documentaire vs main : uniquement `governance/roadmap.md`, `validation-qualite/qualification-integree/dossier-qualification-integree.md`, `validation-qualite/qualification-integree/campagne-atlas/README.md`
- Branche locale créée : `fix/next-ml5-consolidation-a` à `5f80c58e`
- Ancienne branche `fix/next-git-native-capabilities` laissée à `ddc71341ab7fc2ff24f633b54ac5e1b52ca5eb42`
- Worktree RECETTE non modifié : `/Users/morris/Projects/sfia-wt-recette-d46037e09`
- `.tmp-sfia-review/chatgpt-review.md` réinitialisé en début de cycle

## Git Truth Check final

- Branche : `fix/next-ml5-consolidation-a`
- HEAD local : `7aee81c2fe7a0c767d6cf650558517c439e09168`
- Base : `5f80c58e5b7af7bd8e4c64ec0a33c19d15a7373b`
- Working tree projet : propre hors `.tmp-sfia-review/`
- Branche projet non poussée
- Branche documentaire distante non modifiée

## Sources consultées

Rôle : cadrage, autorité, diagnostic. Pas une autorité d'exécution.

- Checkpoint Roadmap et README campagne du 23/12, contrat d'acceptation proposé du macro-lot A
- Registre ATLAS-001/005/006/007/009/011/018/019/022/023/024
- Code propriétaire cité dans le mandat, lu sur la base vérifiée
- Lecture RECETTE strictement read-only du projet Atlas `proj_c1cb3e41-24d3-4991-8418-2a6942d0863f`
- `scripts/sfia/README.md` et publisher canonique
- Template SFIA, section handoff publish-in-cycle
- Références historiques de campagne absentes du HEAD : non inventées

CKC : fallback synthétique et pilote QA, guidance cognitive uniquement.

## ENV-01

- DEV initial : :3100 non à l'écoute
- DEV final : :3100, cwd worktree de consolidation, BUILD_ID `c7gSOe4tQLAsuseUAIkY3`, digest `eaaa0aa72dcf48a44abba639d79cd841beca647833d83ac87b3ce2e9914958e4`
- RECETTE :3200 inchangée, build `ROlTvDnF_ksiq3gmUVQwK`, cwd `sfia-wt-recette-d46037e09`, candidat `d46037e09`
- CI PostgreSQL : `127.0.0.1:5436` / `sfia_studio_next_ci`
- Suites dont le garde exige `sfia_next_e2e` : exécutées sur cette base isolée, pas sur `sfia_next_dev` ni RECETTE
- Aucune écriture RECETTE, aucun seed, aucun effet GitHub REAL
- Verdict ENV : ENV ROUTING COMPLETE

## Diagnostic par anomalie

### ATLAS-001
Attendu : lien « Voir la trajectoire » entièrement visible sans cycle actif.
Observé sur la base : le correctif de carte est présent, `minHeight` sans overflow masquant.
Action : requalification. Ajout du même `data-testid` que la carte avec cycle.
Preuve DEV : projet `reprise-isolee-pre-effet`, lien visible, non rogné, clic vers `surface=pilotage`.
Capture : `.tmp-sfia-review/runtime/atlas-001-no-cycle-trajectory-link.png`
Résultat : correctif existant requalifié. Atlas lui-même a un cycle actif ; l'état sans cycle a été exercé sur un autre projet DEV.

### ATLAS-006
Cause : `.doc-compare-col { overflow: hidden }` empêchait d'atteindre la fin lorsque le corps dépassait.
Action : `overflow: auto` sur la colonne. Le corps `.doc-read-body` restait déjà défilable.
Preuve DEV : document EquipLoans v1/v2, corps gauche `scrollHeight` 2077, `scrollTop` 1932, texte de fin atteint, bouton « Retour à l'historique » présent.
Capture : `.tmp-sfia-review/runtime/atlas-006-compare-scrolled-end.png`
Réserve : documents Atlas longs non rejoués.

### ATLAS-024
Cause confirmée : cycles clos/actif numérotés par rang, étapes envisagées par `step.order`.
Action : rang d'affichage continu. Identifiants, types, statuts et ordre métier inchangés.
Preuve : test unitaire 01–05 ; DEV Equipéo affiche 01 Conception fonctionnelle active, 02 et 03 envisagées.
Capture : `.tmp-sfia-review/runtime/atlas-024-equipeo-trajectory-orders.png`
Réserve : séquence Atlas 01–05 LIVE non observée, Atlas absent de la base DEV.

### ATLAS-005
Cause cognitive non établie. Aucune règle lexicale, regex d'intention ou réponse prédéterminée ajoutée.
Réserve : macro-lot B pour le traitement cognitif de fond. Restitution LIVE non observée.

### ATLAS-007
Correctifs existants requalifiés par `tests/unit/atlas-007-reply-restitution.test.ts` : 14 tests passés.
Aucun effet rejoué.
Le parcours `atlas-007-activity-without-bubble` a expiré : `thread-draft` absent pendant le chargement. Même famille d'échec de fixture que les autres parcours nommés.
LIVE non observé.

### ATLAS-009
Correctif existant : `capitalisationActivityTitle` utilise le titre attesté, sinon « Capitalisation ».
Tests `knowledge-activity-subject-title` unitaires et PG passés.
Parcours navigateur nommé : historique d'activité non apparu. LIVE non observé.

### ATLAS-011
Lecture RECETTE : `document_publication_refs` Atlas contient deux lignes `atlas/architecture/systeme-documentaire/v1.md`, aucune pour `atlas/architecture/dossier-architecture-fonctionnelle/v2.md`.
Le succès Git de #710 ne prouve pas une référence Studio.
`reconcilePublicationRef` possède déjà `preview` et l'idempotence. Aucun preview d'écriture n'a été lancé, faute de document D4 V2 identifié sans ambiguïté et parce que l'écriture RECETTE est interdite.
Aucun HumanDecision, effect_attempt_id ou provenance fabriqué.

### ATLAS-018
Références v1 persistées : commits `ba704c73cada` et `0daabe3ceac8`.
Effet AMBIGUOUS `efx_83572005` non rejoué.
Sélection V1/V2, fidélité octet à octet et restitution LIVE : non rejouées. Réserve conservée.

### ATLAS-019
Commit Git `928d4eedac33b9bfcb309b48834de6e43af7479a` contient trois fichiers `chaine-autorite-effets`.
Tentative `efx_52ba341a` : `productionRefs` ne contient que 01 et 02.
Le rapport SDK déclare aussi 03, avec le commit `928d4eedac33b9a48a9d2520374eec47a94d4e2` (39 hex).
`parseMinimalGitPieces` exige 40 hex et ignorait la pièce.
Action : conserver le chemin déclaré, `commitSha` nul, raison `COMMIT_SHA_INCOMPLETE`, sans réparer le SHA depuis la pièce voisine. Le Review Handoff reste distinct.
L'inventaire historique RECETTE n'a pas été recollecté. L'écart est sourcé. Après lecture du rapport stocké, la découverte peut exposer le troisième chemin et refuser sa lecture.

### ATLAS-022
Trois mandats RECETTE `GIT_PUBLICATION_MANDATE`, `objectRef` = `efx_…`.
Deux ont une référence de publication vers le document système documentaire. Le troisième, `efx_83572005`, est AMBIGUOUS et sans référence.
Cause : le titre retombait sur « Arbitrage sans titre éditorial » et le type restait le code brut.
Action : titre « Publication documentaire — [titre document] » seulement si la référence de publication atteste le document. Sinon pas de titre inventé. Libellé « Mandat de publication ». État AMBIGUOUS distinct de consommé.
Substance D6 inchangée.
Journal Atlas LIVE non observé sur DEV : aucun mandat de publication pour le Pilote DEV.

### ATLAS-023
Cinq tentatives Atlas ont un bilan `nora-realization-bilan/v1`, sans analyse structurée dans `limits_json`.
`analysisAvailable` était faux, donc une LIMIT « Analyse Nora absente » était capitalisée CURRENT.
La trajectoire affichait ces LIMIT dans « Acquis du Journal ».
Action : ne plus capitaliser cette LIMIT si `bilanAvailable`. La consultation courante retire la LIMIT contredite sans supprimer la ligne. La trajectoire n'affiche plus une LIMIT comme acquis. Le Journal préfixe une LIMIT restante par « Limite — ».
Pas de reclassification massive.

## Blast radius

- UI : ProjectOverview, TrajectoryBoard, DocumentSurfaces via tokens.css, ProjectJournal, page projet
- D4/Journal : projection de titres et consultation des acquis
- D8 : parse des pièces Git et découverte des productions
- Continuité : capitalisation des LIMIT
- Pas de migration, pas de nouveau ledger, pas de changement d'autorité D6
- Idempotence de publication non modifiée
- ATLAS-004/010/020/021 : non rouverts ; séparation `view=identity` non modifiée

## Fichiers

Modifiés : voir diff complet ci-dessous.
Créé : `projects/sfia-studio-next/web/tests/unit/ml5-consolidation-a.test.ts`

## Contenu complet du fichier créé

```ts
import { describe, expect, it } from "vitest";
import {
  continuousTrajectoryOrder,
  cycleAcquisKindIsShown,
} from "@/domains/pilotage/cycle-objective-display";
import {
  decisionKindDisplayLabel,
  decisionPresentation,
  publicationDecisionDisplayTitle,
} from "@/domains/knowledge/journal-editorial";
import { parseDeclaredGitPieces, parseMinimalGitPieces } from "@/domains/execution/restitution-format";

describe("ML5 consolidation A", () => {
  it("numbers closed, active and envisaged cycles on one continuous sequence", () => {
    const closed = 0;
    const active = 1;
    const envisaged = 4;
    const orders = Array.from({ length: closed + active + envisaged }, (_, index) =>
      continuousTrajectoryOrder(index),
    );
    expect(orders).toEqual(["01", "02", "03", "04", "05"]);
    expect(continuousTrajectoryOrder(0)).toBe("01");
  });

  it("does not present a limit as an acquis", () => {
    expect(cycleAcquisKindIsShown("FACT")).toBe(true);
    expect(cycleAcquisKindIsShown("LIMIT")).toBe(false);
  });

  it("titles a publication mandate from the attested document only", () => {
    expect(
      publicationDecisionDisplayTitle({
        kind: "GIT_PUBLICATION_MANDATE",
        documentTitle: "Dossier d’architecture fonctionnelle de SFIA Studio Next",
      }),
    ).toBe("Publication documentaire — Dossier d’architecture fonctionnelle de SFIA Studio Next");
    expect(
      publicationDecisionDisplayTitle({
        kind: "GIT_PUBLICATION_MANDATE",
        documentTitle: null,
      }),
    ).toBeNull();
    expect(decisionKindDisplayLabel("GIT_PUBLICATION_MANDATE")).toBe("Mandat de publication");
    expect(
      decisionPresentation({
        kind: "GIT_PUBLICATION_MANDATE",
        state: "APPLICABLE",
        scope: "PROJECT",
        superseded: false,
        attemptStatus: "AMBIGUOUS",
      }).badge,
    ).toBe("PUBLICATION AMBIGUË");
  });

  it("keeps a declared production whose commit is incomplete, without repairing the SHA", () => {
    const report = [
      "```sfia-git-piece",
      "repository: mcleland147/sfia-workspace",
      "commit: 928d4eedac33b9bfcb309b48834de6e43af7479a",
      "path: atlas/architecture/chaine-autorite-effets/01-cartographie-fonctionnelle-technique.md",
      "```",
      "```sfia-git-piece",
      "repository: mcleland147/sfia-workspace",
      "commit: 928d4eedac33b9a48a9d2520374eec47a94d4e2",
      "path: atlas/architecture/chaine-autorite-effets/03-recommandations-trajectoire.md",
      "```",
    ].join("\n");
    expect(parseMinimalGitPieces(report)).toHaveLength(1);
    const declared = parseDeclaredGitPieces(report);
    expect(declared).toHaveLength(2);
    expect(declared[1]?.commit).toBeNull();
    expect(declared[1]?.declaredCommit).toBe("928d4eedac33b9a48a9d2520374eec47a94d4e2");
    expect(declared[1]?.path).toBe(
      "atlas/architecture/chaine-autorite-effets/03-recommandations-trajectoire.md",
    );
  });
});

```

## Diff utile complet depuis la base

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index c637a8124..fdecdb2fd 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 18/12/2026 — Lectures groupées et livraison DEV/RECETTE
+## ÉTAT COURANT — 23/12/2026 — Macro-lot A candidat local
+
+delivery_id ML5-CONSOLIDATION-A-20261223. Base `5f80c58e5b7af7bd8e4c64ec0a33c19d15a7373b` sur `fix/next-ml5-consolidation-a`. Correctifs candidats de conduite et de restitution : numérotation de trajectoire, défilement de comparaison, titre de mandat de publication, limite d'analyse contredite par un bilan, production déclarée à SHA incomplet. CI locale :5436 complète. DEV :3100 build `c7gSOe4tQLAsuseUAIkY3`. RECETTE non relivrée. Réserves : réconciliation Atlas V2 non écrite, inventaire historique non recollecté, LIVE/REAL à la réception Morris, six échecs d'intégration préexistants, parcours Playwright nommés en échec préexistant. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT HISTORIQUE — 18/12/2026 — Lectures groupées et livraison DEV/RECETTE

 delivery_id ATLAS-TURN-IDENTITY-20261218. Le suivi d'activité identifie le tour sans restituer les effets, les bilans ni les connaissances. La récupération durable conserve la lecture complète. Sur la RECETTE `0621858d8`, le tour Atlas `op_495e4dba` était identifié avec un écart médian de 4,74 s, au-delà de l'abandon client de 4 s, alors que les événements existaient déjà. AtelierFlux restait dans le cycle de 800 ms. Le correctif est qualifié sur PostgreSQL isolé. RECETTE non relivrée. ATLAS-020/021 ouverts. NO RELEASE. NOT ADOPTED.

diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index e5e4f6860..326e355c6 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,6 +1,14 @@
 # SFIA Studio Next — Living Roadmap

-## Checkpoint courant — 23/12/2026 — intégration #713 et cadrage A
+## Checkpoint courant — 23/12/2026 — macro-lot A candidat local
+
+**CANDIDAT LOCAL — NON POUSSÉ — RECETTE NON RELIVRÉE.** N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+Branche locale `fix/next-ml5-consolidation-a`, base `5f80c58e5b7af7bd8e4c64ec0a33c19d15a7373b`. Main reste `a0f13d4ed805bed14b976f136f99fcaa4e52e417`. La branche documentaire distante n'est pas modifiée. DEV :3100 sert le build `c7gSOe4tQLAsuseUAIkY3`. RECETTE :3200 reste `ROlTvDnF_ksiq3gmUVQwK` sur `d46037e09`.
+
+Correctifs candidats, sans clôture Morris : numérotation continue des cycles réels et envisagés ; colonnes de comparaison documentaire défilables ; titre de mandat de publication tiré du document attesté ; limite « Analyse Nora absente » non capitalisée lorsqu'un bilan canonique existe, et retirée de la consultation courante sans suppression de la ligne ; production déclarée avec SHA incomplet conservée comme écart, sans réparation du commit. ATLAS-001 requalifié : le lien « Voir la trajectoire » est entièrement visible et ouvre la trajectoire sur DEV. ATLAS-011 : Atlas V2 `#710` / `atlas/architecture/dossier-architecture-fonctionnelle/v2.md` n'a pas de référence persistée sur la RECETTE ; aucun rattachement en écriture. ATLAS-005, 007, 009 et 018 : correctifs ou comportements existants requalifiés au périmètre déterministe ; preuve LIVE/REAL encore requise. Les six échecs d'intégration publication/continuité sont identiques sur la référence non modifiée. Les parcours navigateur nommés ont échoué sur une attente de fixture préexistante. B, C, D non ouverts.
+
+## Checkpoint historique — 23/12/2026 — intégration #713 et cadrage A

 **INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED — WITH CARRIED RESERVES.** N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
index 0b1de51ab..5252d738a 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/README.md
@@ -1,5 +1,25 @@
 # Atlas — Campagne de qualification intégrée finale

+## Checkpoint courant — 23/12/2026 — macro-lot A candidat local
+
+**CANDIDAT LOCAL — NON POUSSÉ.** Les statuts du registre ci-dessous restent ceux du cadrage. Ce checkpoint ne clôture aucune anomalie.
+
+| Anomalie | Cause établie | Action | Preuve | Réserve |
+|---|---|---|---|---|
+| ATLAS-001 | Correctif de carte déjà présent ; retest absent | Requalifié, sans nouveau layout | DEV : lien entièrement visible et clic vers la trajectoire | Cycle Atlas actif : état sans cycle observé sur un autre projet DEV |
+| ATLAS-006 | Colonne de comparaison en `overflow: hidden` | Colonne défilable | DEV : corps v1 défilé jusqu'à la fin, retour historique présent | Documents Atlas longs non rejoués |
+| ATLAS-024 | Cycles réels numérotés par rang, envisagés par `step.order` | Rang d'affichage continu | Test unitaire 01–05 ; DEV Equipéo 01–03 | Parcours Atlas 01–05 LIVE non observé |
+| ATLAS-005 | Cause cognitive non établie dans ce lot | Aucune règle lexicale ajoutée | Hors correction | Macro-lot B ; LIVE non observé |
+| ATLAS-007 | Correctifs de continuation déjà présents | Requalifiés | Tests unitaires ATLAS-007 passés | Parcours navigateur nommé en échec préexistant ; LIVE non observé |
+| ATLAS-009 | Titre attesté déjà restitué | Requalifié | Tests unitaires et PG du titre passés | LIVE non observé |
+| ATLAS-011 | Aucune `document_publication_refs` pour `v2.md` / #710 sur RECETTE | Qualification lecture seule | Lecture RECETTE | Écriture de réconciliation non autorisée |
+| ATLAS-018 | Réserves de sélection et restitution déjà enregistrées | Pas de rejeu d'effet ambigu | Lecture du registre et des références v1 persistées | LIVE/REAL non rejoué |
+| ATLAS-019 | Troisième pièce déclarée avec SHA de 39 caractères, ignorée par le parseur | Écart conservé, commit non réparé | Rapport SDK stocké ; test du parseur | Inventaire historique RECETTE encore 2 tant qu'aucune recollecte |
+| ATLAS-022 | `objectRef` = `efx_…` sans titre éditorial ; libellé brut | Titre depuis le document de la référence de publication | Test unitaire ; lecture des 3 mandats RECETTE | Un mandat AMBIGUOUS sans référence : titre non inventé ; Journal Atlas LIVE non observé sur DEV |
+| ATLAS-023 | Bilan canonique présent, analyse structurée absente, LIMIT capitalisée et affichée comme acquis | Plus de nouvelle LIMIT si bilan présent ; consultation courante sans cette LIMIT contredite ; limites distinguées des acquis | Lecture RECETTE des 5 tentatives | Lignes historiques conservées ; reclassification DB non faite |
+
+## Checkpoint historique — 23/12/2026 — intégration #713 et cadrage A
+
 | Champ | Valeur |
 |---|---|
 | Date d'ouverture du dossier | 15/12/2026 — Europe/Paris |
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 2a830f156..23199b716 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,6 +1,14 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

-## ÉTAT COURANT — 23/12/2026 — intégration #713 et cadrage A
+## ÉTAT COURANT — 23/12/2026 — macro-lot A candidat local
+
+**CANDIDAT LOCAL — NON POUSSÉ — RECETTE NON RELIVRÉE.** ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+
+Le candidat local part de `5f80c58e5b7af7bd8e4c64ec0a33c19d15a7373b`. CI locale isolée :5436 : TypeScript, lint, secret scan, schéma 033, 37 tests, build, 2 parcours navigateur CI, `LOCAL_CI_QUALIFICATION_COMPLETE`. Tests unitaires ciblés et suites d'intégration journal, identité de tour, révisions documentaires et bilan : passés sur `sfia_next_e2e` ou CI selon le garde du test. Six échecs publication/continuité reproduits à l'identique sur la référence non modifiée ; non neutralisés. Parcours Playwright nommés : échec préexistant, le helper attend le texte `deterministic-fixture` alors que la fixture affiche `Nora (fixture FAKE, not LIVE)`.
+
+Preuves navigateur DEV : lien de trajectoire entièrement visible sans cycle actif ; numérotation continue 01–03 sur Equipéo ; comparaison v1/v2 défilée jusqu'à la fin de la colonne de gauche. Atlas LIVE/REAL non rejoué. Aucun statut individuel n'est clôturé par ce checkpoint. Réserves : réconciliation historique Atlas V2 non écrite ; inventaire historique 2/3 sourcé par SHA incomplet, recollecte RECETTE non faite ; réception Morris requise.
+
+## ÉTAT HISTORIQUE — 23/12/2026 — intégration #713 et cadrage A

 **INTEGRATION COMPLETE — MERGED ON MAIN — POST-MERGE CI PASSED — WITH CARRIED RESERVES.** N07 CLOSED WITH CARRIED RESERVES ; N08 ACCEPTED WITH CARRIED RESERVES ; ML5 OPEN ; R5 IN PROGRESS ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index b40b2463c..9e022fd60 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -714,6 +714,7 @@ export default function ProjectPage() {
           sourceRef?: string;
           contractId?: string | null;
           contractTitle?: string | null;
+          publicationDocumentTitle?: string | null;
           contractVersion?: number | null;
           attemptStatus?: string | null;
           explanation?: JournalDecision["explanation"];
@@ -750,6 +751,7 @@ export default function ProjectPage() {
           sourceRef: d.sourceRef,
           contractId: d.contractId ?? null,
           contractTitle: d.contractTitle ?? null,
+          publicationDocumentTitle: d.publicationDocumentTitle ?? null,
           contractVersion: d.contractVersion ?? null,
           attemptStatus: d.attemptStatus ?? null,
           explanation: d.explanation ?? null,
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
index 038d5188b..6468b7bc9 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectJournal.tsx
@@ -8,6 +8,7 @@ import {
   composeDecisionDisplayTitle,
   decisionExplanationBody,
   executionDecisionDisplayTitle,
+  publicationDecisionDisplayTitle,
   parseDecisionEditorial,
   decisionKindDisplayLabel,
   decisionListMetaLabel,
@@ -60,6 +61,7 @@ export type JournalDecision = {
   sourceRef?: string;
   contractId?: string | null;
   contractTitle?: string | null;
+  publicationDocumentTitle?: string | null;
   contractVersion?: number | null;
   attemptStatus?: string | null;
   explanation?: {
@@ -293,6 +295,11 @@ function decisionTitle(d: JournalDecision): string {
     contractTitle: d.contractTitle,
   });
   if (fromContract) return fromContract;
+  const fromPublication = publicationDecisionDisplayTitle({
+    kind: d.kind,
+    documentTitle: d.publicationDocumentTitle,
+  });
+  if (fromPublication) return fromPublication;
   const editorial = parseDecisionEditorial(d.explanation?.explanationMarkdown);
   return composeDecisionDisplayTitle({
     statement: d.statement,
@@ -915,7 +922,10 @@ export function ProjectJournal(props: {
                                   data-subject-id={a.subjectId ?? ""}
                                   data-testid={`journal-acquis-${a.id}`}
                                 >
-                                  <AcquisStatement id={a.id} statement={a.statement} />
+                                  <AcquisStatement
+                                    id={a.id}
+                                    statement={a.kind === "LIMIT" ? `Limite — ${a.statement}` : a.statement}
+                                  />
                                 </li>
                               ))}
                             </ul>
@@ -928,7 +938,10 @@ export function ProjectJournal(props: {
                                 <ul className="journal-bullet-list">
                                   {overflowAcquis.map((a) => (
                                     <li key={a.id} className="journal-acquis-line">
-                                      <AcquisStatement id={a.id} statement={a.statement} />
+                                      <AcquisStatement
+                                        id={a.id}
+                                        statement={a.kind === "LIMIT" ? `Limite — ${a.statement}` : a.statement}
+                                      />
                                     </li>
                                   ))}
                                 </ul>
diff --git a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
index 1971a33ee..ca250c689 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ProjectOverview.tsx
@@ -182,6 +182,7 @@ export function ProjectOverview(props: {
                 type="button"
                 className="text-sm font-semibold text-[#7477ed] underline-offset-2 hover:underline"
                 onClick={props.onOpenTrajectoire}
+                data-testid="project-overview-see-trajectory"
               >
                 Voir la trajectoire ↗
               </button>
diff --git a/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx b/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx
index 5d0de1a34..24c7cef24 100644
--- a/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/TrajectoryBoard.tsx
@@ -6,7 +6,9 @@ import type { ForecastStep } from "@/domains/pilotage/forecast-builder";
 import type { InitialQualificationProjection } from "@/domains/pilotage/initial-qualification-types";
 import type { PilotageProjection } from "@/domains/pilotage/types";
 import {
+  continuousTrajectoryOrder,
   cycleAcquisIsShown,
+  cycleAcquisKindIsShown,
   displayableCycleObjective,
 } from "@/domains/pilotage/cycle-objective-display";
 import { cycleTypeSentenceLabel } from "@/domains/pilotage/cycle-type-labels";
@@ -522,7 +524,7 @@ function ParcoursPrincipal(props: {
   props.closed.forEach((c, i) => {
     cards.push({
       key: c.id,
-      order: String(i + 1).padStart(2, "0"),
+      order: continuousTrajectoryOrder(i),
       title: labelCycle(c.cycleType),
       status: "closed",
       statusLabel: "Clôturé",
@@ -534,7 +536,7 @@ function ParcoursPrincipal(props: {
   if (props.cycle) {
     cards.push({
       key: props.cycle.id,
-      order: String(cards.length + 1).padStart(2, "0"),
+      order: continuousTrajectoryOrder(cards.length),
       title: labelCycle(props.cycle.cycleType),
       status: "active",
       statusLabel: "Actif",
@@ -561,7 +563,7 @@ function ParcoursPrincipal(props: {
   futureSteps.forEach((step) => {
     cards.push({
       key: `f-${step.order}-${step.cycleType}`,
-      order: String(step.order).padStart(2, "0"),
+      order: continuousTrajectoryOrder(cards.length),
       title: labelCycle(step.cycleType),
       status: "envisioned",
       statusLabel: "Envisagée",
@@ -574,14 +576,14 @@ function ParcoursPrincipal(props: {
   const activeCount = props.cycle ? 1 : 0;
   const cycleCount = cards.length;
   const acquisItems = (props.knowledge?.acquis ?? [])
-    .filter((a) => cycleAcquisIsShown(a.status))
+    .filter((a) => cycleAcquisIsShown(a.status) && cycleAcquisKindIsShown(a.kind))
     .slice(0, 2);
   const clarifierItems = (props.knowledge?.openPoints ?? [])
     .filter((o) => o.status === "OPEN")
     .slice(0, 2);
   const acquisExtra = Math.max(
     0,
-    (props.knowledge?.acquis ?? []).filter((a) => cycleAcquisIsShown(a.status)).length -
+    (props.knowledge?.acquis ?? []).filter((a) => cycleAcquisIsShown(a.status) && cycleAcquisKindIsShown(a.kind)).length -
       acquisItems.length,
   );
   const clarifierExtra = Math.max(
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index 171322150..d19a2bcf4 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -2577,7 +2577,7 @@
   display: flex;
   flex-direction: column;
   gap: 12px;
-  overflow: hidden;
+  overflow: auto;
 }

 .doc-compare-doc-title {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
index 66190c02b..a8ffe0ec0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-continuity-context.ts
@@ -550,7 +550,7 @@ export async function capitalizeResolvedRealization(input: {
     kind: "FACT" | "HYPOTHESIS" | "RECOMMENDATION" | "LIMIT";
     epistemic: "established" | "hypothesized" | "recommended" | "limited";
   }> = [];
-  if (!input.context.analysisAvailable) {
+  if (!input.context.analysisAvailable && !input.context.bilanAvailable) {
     items.push({
       statement: `Analyse Nora absente pour la tentative ${input.context.attemptId}.`,
       kind: "LIMIT",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
index d79db99c0..623d68eb5 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
@@ -16,6 +16,7 @@ import {
   type D8EvidenceScope,
 } from "@/domains/proofs/d8-evidence-read";
 import { listProjectGitSources, readGitFile } from "@/domains/integrations/resource-service";
+import { parseDeclaredGitPieces } from "@/domains/execution/restitution-format";
 import {
   chargeReturnedPayload,
   consumeConsultationCall,
@@ -34,6 +35,15 @@ const NOT_CONFORMANCE =

 type ListedAttempt = Awaited<ReturnType<typeof listCursorAttempts>>[number];

+/** Declared production whose commit is not a full SHA. The path is kept; the commit is not repaired. */
+function incompleteDeclaredProductionPaths(row: ListedAttempt): string[] {
+  const text = row.live.sdkOriginalReport?.originalText ?? "";
+  if (!text.trim() || row.live.sdkOriginalReport?.secretRestricted) return [];
+  return parseDeclaredGitPieces(text)
+    .filter((piece) => piece.role === "production" && !piece.commit)
+    .map((piece) => piece.path);
+}
+
 export function realizationDiscoveryItem(row: ListedAttempt) {
   const triple = row.live.tripleRestitution;
   const productions = (triple?.productionRefs ?? []).filter(
@@ -43,6 +53,10 @@ export function realizationDiscoveryItem(row: ListedAttempt) {
       item.reason !== "SDK_NATIVE_REFERENCE" &&
       Boolean(item.path?.trim()),
   );
+  const productionPaths = productions.map((item) => item.path);
+  for (const path of incompleteDeclaredProductionPaths(row)) {
+    if (!productionPaths.includes(path)) productionPaths.push(path);
+  }
   return {
     attemptId: row.attemptId,
     status: row.status,
@@ -54,7 +68,7 @@ export function realizationDiscoveryItem(row: ListedAttempt) {
     terminal: row.status === "COMPLETED" || row.status === "CANCELLED",
     sdkReportAvailable: Boolean(row.live.sdkOriginalReport?.originalText?.trim()) || triple?.sdk?.availability === "accessible" || triple?.sdk?.availability === "received",
     reviewHandoffAvailable: Boolean(triple?.handoffMarkdown?.trim()) || triple?.handoff?.availability === "accessible" || triple?.handoff?.availability === "received",
-    productionPaths: productions.map((item) => item.path),
+    productionPaths,
     updatedAt: row.updatedAt,
     distinction: NOT_CONFORMANCE,
   };
@@ -147,6 +161,24 @@ export async function readRecordedRealization(input: {
       distinction: NOT_CONFORMANCE,
     });
   }
+  if (
+    input.part === "production" &&
+    input.path &&
+    incompleteDeclaredProductionPaths(row).includes(input.path) &&
+    !(row.live.tripleRestitution?.productionRefs ?? []).some((ref) => ref.path === input.path && ref.commitSha)
+  ) {
+    if (!consumeConsultationCall(input.budget)) {
+      return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
+    }
+    return chargeReturnedPayload(input.budget, {
+      found: true,
+      attemptId: row.attemptId,
+      coverage: "NOT_FOUND" as const,
+      reason: "COMMIT_SHA_INCOMPLETE",
+      path: input.path,
+      distinction: NOT_CONFORMANCE,
+    });
+  }
   if (input.part === "production" && input.path && !item.productionPaths.includes(input.path)) {
     if (!consumeConsultationCall(input.budget)) {
       return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
index 9f5ef5b9e..fbdb4eb97 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
@@ -207,6 +207,34 @@ export function parseMinimalGitPieces(text: string): MinimalGitPiece[] {
   return pieces;
 }

+export type DeclaredGitPiece = {
+  repository: string;
+  commit: string | null;
+  declaredCommit: string;
+  path: string;
+  role: "review-handoff" | "production";
+};
+
+/**
+ * Keeps a declared piece whose commit is not a full SHA.
+ * The path stays visible. The incomplete commit is not repaired from a sibling piece.
+ */
+export function parseDeclaredGitPieces(text: string): DeclaredGitPiece[] {
+  const pieces: DeclaredGitPiece[] = [];
+  const fence = /```sfia-git-piece\r?\n([\s\S]*?)```/g;
+  for (const match of text.matchAll(fence)) {
+    const body = match[1] ?? "";
+    const repository = body.match(/^repository:\s*(\S+)\s*$/m)?.[1] ?? "";
+    const declaredCommit = body.match(/^commit:\s*(\S+)\s*$/im)?.[1] ?? "";
+    const path = body.match(/^path:\s*(\S+)\s*$/m)?.[1] ?? "";
+    const role = body.match(/^role:\s*(\S+)\s*$/m)?.[1] === "review-handoff" ? "review-handoff" : "production";
+    if (!repository || !declaredCommit || !path || path.includes("..")) continue;
+    const commit = SHA40.test(declaredCommit) ? declaredCommit.toLowerCase() : null;
+    pieces.push({ repository, commit, declaredCommit, path, role });
+  }
+  return pieces;
+}
+
 function asRecord(value: unknown): Record<string, unknown> | null {
   if (!value || typeof value !== "object" || Array.isArray(value)) return null;
   return value as Record<string, unknown>;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
index cf7a603e7..cfcef777b 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts
@@ -27,6 +27,7 @@ import {
   canonicalGitHubRepository,
   readHandoffIdentity,
   validateManifestText,
+  parseDeclaredGitPieces,
   parseMinimalGitPieces,
   validateSdkReportText,
   type ManifestV1,
@@ -914,6 +915,18 @@ export async function collectTripleRestitution(input: {
               : "CONTENT_ACCESSIBLE_ATTRIBUTION_UNPROVEN",
         });
       }
+      for (const piece of parseDeclaredGitPieces(original.originalText)) {
+        if (piece.role === "review-handoff" || piece.commit) continue;
+        const canonicalPiece = canonicalGitHubRepository(piece.repository).canonical;
+        if (nextRefs.some((item) => item.path === piece.path)) continue;
+        nextRefs.push({
+          path: piece.path,
+          commitSha: null,
+          repository: canonicalPiece,
+          availability: "rejected",
+          reason: "COMMIT_SHA_INCOMPLETE",
+        });
+      }
       productionRefs = nextRefs;
       const accessible = nextRefs.find((item) => item.availability === "accessible");
       if (accessible) {
@@ -927,6 +940,18 @@ export async function collectTripleRestitution(input: {
         });
       }
     }
+  } else if (original?.originalText && !original.secretRestricted && !reportRejected) {
+    for (const piece of parseDeclaredGitPieces(original.originalText)) {
+      if (piece.role === "review-handoff" || piece.commit) continue;
+      if (productionRefs.some((item) => item.path === piece.path)) continue;
+      productionRefs.push({
+        path: piece.path,
+        commitSha: null,
+        repository: canonicalGitHubRepository(piece.repository).canonical,
+        availability: "rejected",
+        reason: "COMMIT_SHA_INCOMPLETE",
+      });
+    }
   }

   const triple: TripleRestitution = {
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
index 8ccbb8e57..eccfa52df 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal-editorial.ts
@@ -173,6 +173,17 @@ export function executionDecisionDisplayTitle(input: {
   return null;
 }

+/** Title only when the publication owner attests the document. Never invents a name. */
+export function publicationDecisionDisplayTitle(input: {
+  kind: string;
+  documentTitle?: string | null;
+}): string | null {
+  if (input.kind.trim().toUpperCase() !== "GIT_PUBLICATION_MANDATE") return null;
+  const title = input.documentTitle?.trim();
+  if (!title) return null;
+  return `Publication documentaire — ${title}`;
+}
+
 /**
  * Display title. Never mutates the official D6 statement.
  * A Nora title proposed in the same turn wins. A short human objectRef remains
@@ -379,6 +390,21 @@ export function decisionPresentation(input: {
     }
     return { badge: "AUTORISATION ACCORDÉE", tone: "ok", scopeDetail: `${scope} · autorisation accordée` };
   }
+  if (kind === "GIT_PUBLICATION_MANDATE") {
+    if (attempt === "COMPLETED") {
+      return { badge: "PUBLICATION ENREGISTRÉE", tone: "muted", scopeDetail: `${scope} · publication enregistrée` };
+    }
+    if (attempt === "AMBIGUOUS") {
+      return { badge: "PUBLICATION AMBIGUË", tone: "warn", scopeDetail: `${scope} · effet ambigu, non rejoué` };
+    }
+    if (attempt === "FAILED" || attempt === "CANCELLED") {
+      return { badge: "PUBLICATION CLOSE", tone: "muted", scopeDetail: `${scope} · publication close` };
+    }
+    if (!attempt) {
+      return { badge: "MANDAT ENREGISTRÉ", tone: "ok", scopeDetail: `${scope} · état de publication non établi` };
+    }
+    return { badge: "MANDAT ACCORDÉ", tone: "ok", scopeDetail: `${scope} · mandat de publication accordé` };
+  }
   if (
     state.includes("ACTIVE") ||
     state.includes("EFFECTIVE") ||
@@ -409,6 +435,7 @@ export function decisionKindDisplayLabel(kind: string): string {
   if (k === "LIFT_RESTRICTION") return "Levée de restriction";
   if (k === "CURSOR_EXECUTION_MANDATE") return "Autorisation de réalisation";
   if (k === "CURSOR_EXECUTION_REFUSAL") return "Refus de réalisation";
+  if (k === "GIT_PUBLICATION_MANDATE") return "Mandat de publication";
   if (k.includes("CYCLE")) return "Cycle";
   if (k.includes("METHOD")) return "Méthode";
   if (k.includes("TRAJECTORY")) return "Trajectoire";
diff --git a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
index 015cf6102..069cb990a 100644
--- a/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
+++ b/projects/sfia-studio-next/web/src/domains/knowledge/journal.ts
@@ -6,7 +6,9 @@ import {
   conversations,
   documentRevisions,
   documents,
+  documentPublicationRefs,
   governanceRestrictions,
+  realizationQualifications,
   effectAttempts,
   humanDecisions,
   technicalContracts,
@@ -144,7 +146,11 @@ export async function listProjectKnowledge(pilotId: string, projectId: string) {
       ),
     )
     .orderBy(desc(knowledgeAcquis.createdAt));
-  const visibleAcquis = await filterAcquisForConsultation(pilotId, acquis);
+  const visibleAcquis = await withoutContradictedAbsenceLimits(
+    pilotId,
+    projectId,
+    await filterAcquisForConsultation(pilotId, acquis),
+  );

   const openPoints = await db
     .select()
@@ -1138,6 +1144,80 @@ export async function searchJournalDecisions(
   };
 }

+const ABSENT_ANALYSIS = /^Analyse Nora absente pour la tentative (efx_[0-9a-f-]+)\.$/i;
+
+/**
+ * A CURRENT limit that says the Nora analysis is absent is no longer current
+ * when the same attempt already holds a canonical bilan. The row stays.
+ */
+async function withoutContradictedAbsenceLimits<T extends { kind: string; status: string; statement: string }>(
+  pilotId: string,
+  projectId: string,
+  acquis: T[],
+): Promise<T[]> {
+  const attemptIds = [...new Set(
+    acquis.flatMap((row) => {
+      if (row.kind !== "LIMIT" || row.status !== "CURRENT") return [];
+      const match = row.statement.trim().match(ABSENT_ANALYSIS);
+      return match?.[1] ? [match[1]] : [];
+    }),
+  )];
+  if (attemptIds.length === 0) return acquis;
+  const rows = await db
+    .select({
+      attemptId: realizationQualifications.attemptId,
+      markdown: realizationQualifications.noraAnalysisMarkdown,
+    })
+    .from(realizationQualifications)
+    .where(and(
+      eq(realizationQualifications.projectId, projectId),
+      eq(realizationQualifications.pilotId, pilotId),
+      inArray(realizationQualifications.attemptId, attemptIds),
+    ));
+  const bilanAttempts = new Set(
+    rows
+      .filter((row) => row.markdown?.startsWith("nora-realization-bilan/v1\n"))
+      .map((row) => row.attemptId),
+  );
+  if (bilanAttempts.size === 0) return acquis;
+  return acquis.filter((row) => {
+    const match = row.statement.trim().match(ABSENT_ANALYSIS);
+    return !(row.kind === "LIMIT" && match?.[1] && bilanAttempts.has(match[1]));
+  });
+}
+
+async function publicationDocumentTitles(
+  pilotId: string,
+  projectId: string,
+  decisions: Array<{ kind: string; sourceRef: string | null; objectRef: string }>,
+) {
+  const attemptIds = [...new Set(
+    decisions
+      .filter((row) => row.kind === "GIT_PUBLICATION_MANDATE")
+      .map((row) => (row.sourceRef || row.objectRef || "").trim())
+      .filter((id) => id.startsWith("efx_")),
+  )];
+  const titles = new Map<string, string>();
+  if (attemptIds.length === 0) return titles;
+  const refs = await db
+    .select({
+      attemptId: documentPublicationRefs.effectAttemptId,
+      title: documents.title,
+    })
+    .from(documentPublicationRefs)
+    .innerJoin(documents, eq(documents.id, documentPublicationRefs.documentId))
+    .where(and(
+      eq(documentPublicationRefs.projectId, projectId),
+      eq(documentPublicationRefs.pilotId, pilotId),
+      inArray(documentPublicationRefs.effectAttemptId, attemptIds),
+    ));
+  for (const row of refs) {
+    const title = row.title?.trim();
+    if (row.attemptId && title && !titles.has(row.attemptId)) titles.set(row.attemptId, title);
+  }
+  return titles;
+}
+
 async function executionDecisionContext(
   pilotId: string,
   projectId: string,
@@ -1145,7 +1225,11 @@ async function executionDecisionContext(
 ) {
   const attemptIds = [...new Set(
     decisions
-      .filter((row) => row.kind === "CURSOR_EXECUTION_MANDATE" || row.kind === "CURSOR_EXECUTION_REFUSAL")
+      .filter((row) =>
+        row.kind === "CURSOR_EXECUTION_MANDATE" ||
+        row.kind === "CURSOR_EXECUTION_REFUSAL" ||
+        row.kind === "GIT_PUBLICATION_MANDATE",
+      )
       .map((row) => (row.sourceRef || row.objectRef || "").trim())
       .filter((id) => id.startsWith("efx_")),
   )];
@@ -1232,6 +1316,7 @@ export async function getJournalProjection(pilotId: string, projectId: string) {
     .orderBy(desc(humanDecisions.createdAt));

   const executionContext = await executionDecisionContext(pilotId, projectId, decisionRows);
+  const publicationTitles = await publicationDocumentTitles(pilotId, projectId, decisionRows);
   const supersededDecisionIds = buildSupersededDecisionIds(decisionRows);
   const supersededBy = new Map<string, string>();
   for (const d of decisionRows) {
@@ -1290,6 +1375,7 @@ export async function getJournalProjection(pilotId: string, projectId: string) {
       contractTitle: execution?.contractTitle ?? null,
       contractVersion: execution?.contractVersion ?? null,
       attemptStatus: execution?.attemptStatus ?? null,
+      publicationDocumentTitle: publicationTitles.get(attemptId) ?? null,
       applicable,
       supersededByDecisionId: supersededBy.get(d.id) ?? null,
       explanation:
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts b/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts
index a4fdac095..322e07235 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/cycle-objective-display.ts
@@ -39,3 +39,13 @@ export function cycleAcquisIsShown(status: string | null | undefined): boolean {
   const value = (status ?? "").trim();
   return !value || value === "CURRENT" || value === "ACTIVE" || value === "CONFIRMED";
 }
+
+/** A limit is not an acquis. Trajectory and Journal keep the two distinct. */
+export function cycleAcquisKindIsShown(kind: string | null | undefined): boolean {
+  return (kind ?? "").trim().toUpperCase() !== "LIMIT";
+}
+
+/** Display rank only. Closed, active and envisaged cycles share one continuous sequence. */
+export function continuousTrajectoryOrder(index: number): string {
+  return String(index + 1).padStart(2, "0");
+}
diff --git a/projects/sfia-studio-next/web/tests/unit/ml5-consolidation-a.test.ts b/projects/sfia-studio-next/web/tests/unit/ml5-consolidation-a.test.ts
new file mode 100644
index 000000000..966077a77
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/ml5-consolidation-a.test.ts
@@ -0,0 +1,77 @@
+import { describe, expect, it } from "vitest";
+import {
+  continuousTrajectoryOrder,
+  cycleAcquisKindIsShown,
+} from "@/domains/pilotage/cycle-objective-display";
+import {
+  decisionKindDisplayLabel,
+  decisionPresentation,
+  publicationDecisionDisplayTitle,
+} from "@/domains/knowledge/journal-editorial";
+import { parseDeclaredGitPieces, parseMinimalGitPieces } from "@/domains/execution/restitution-format";
+
+describe("ML5 consolidation A", () => {
+  it("numbers closed, active and envisaged cycles on one continuous sequence", () => {
+    const closed = 0;
+    const active = 1;
+    const envisaged = 4;
+    const orders = Array.from({ length: closed + active + envisaged }, (_, index) =>
+      continuousTrajectoryOrder(index),
+    );
+    expect(orders).toEqual(["01", "02", "03", "04", "05"]);
+    expect(continuousTrajectoryOrder(0)).toBe("01");
+  });
+
+  it("does not present a limit as an acquis", () => {
+    expect(cycleAcquisKindIsShown("FACT")).toBe(true);
+    expect(cycleAcquisKindIsShown("LIMIT")).toBe(false);
+  });
+
+  it("titles a publication mandate from the attested document only", () => {
+    expect(
+      publicationDecisionDisplayTitle({
+        kind: "GIT_PUBLICATION_MANDATE",
+        documentTitle: "Dossier d’architecture fonctionnelle de SFIA Studio Next",
+      }),
+    ).toBe("Publication documentaire — Dossier d’architecture fonctionnelle de SFIA Studio Next");
+    expect(
+      publicationDecisionDisplayTitle({
+        kind: "GIT_PUBLICATION_MANDATE",
+        documentTitle: null,
+      }),
+    ).toBeNull();
+    expect(decisionKindDisplayLabel("GIT_PUBLICATION_MANDATE")).toBe("Mandat de publication");
+    expect(
+      decisionPresentation({
+        kind: "GIT_PUBLICATION_MANDATE",
+        state: "APPLICABLE",
+        scope: "PROJECT",
+        superseded: false,
+        attemptStatus: "AMBIGUOUS",
+      }).badge,
+    ).toBe("PUBLICATION AMBIGUË");
+  });
+
+  it("keeps a declared production whose commit is incomplete, without repairing the SHA", () => {
+    const report = [
+      "```sfia-git-piece",
+      "repository: mcleland147/sfia-workspace",
+      "commit: 928d4eedac33b9bfcb309b48834de6e43af7479a",
+      "path: atlas/architecture/chaine-autorite-effets/01-cartographie-fonctionnelle-technique.md",
+      "```",
+      "```sfia-git-piece",
+      "repository: mcleland147/sfia-workspace",
+      "commit: 928d4eedac33b9a48a9d2520374eec47a94d4e2",
+      "path: atlas/architecture/chaine-autorite-effets/03-recommandations-trajectoire.md",
+      "```",
+    ].join("\n");
+    expect(parseMinimalGitPieces(report)).toHaveLength(1);
+    const declared = parseDeclaredGitPieces(report);
+    expect(declared).toHaveLength(2);
+    expect(declared[1]?.commit).toBeNull();
+    expect(declared[1]?.declaredCommit).toBe("928d4eedac33b9a48a9d2520374eec47a94d4e2");
+    expect(declared[1]?.path).toBe(
+      "atlas/architecture/chaine-autorite-effets/03-recommandations-trajectoire.md",
+    );
+  });
+});

```

## Tests et commandes

- `npx tsc -p tsconfig.continuous-integration.json --pretty false --incremental false --noEmit` : PASS
- Tests unitaires ciblés sans DB : 52 passés, dont `ml5-consolidation-a`
- Suites nécessitant le client DB, CI :5436 : atlas-007 14, knowledge-activity 3, documents-surfaces 25, publication-effect 15, contract-admission 6, nora-continuity 3, journal-d4 19, knowledge-activity PG 4, documents-historical 4, realization-bilan 25 dont 2 échecs de lane
- Mêmes suites bilan relancées sur `sfia_next_e2e` : 25 passés après neutralisation des flags opérateur
- `journal-editorial-quality` 5, `turn-identity-read` 2 : passés sur `sfia_next_e2e`
- Échecs identiques sur la référence non modifiée `fix/next-git-native-capabilities` : publication-nora-cloture 2, publication-target-post-uat 1, realization-continuity-corrective 3
- `npm run ci:qualify` : exit 0, `LOCAL_CI_QUALIFICATION_COMPLETE`, vitest CI 37/37, build, 2 browser CI
- Playwright nommé : 5 échecs, 7 skipped. Cause observée : le helper attend le texte visible `deterministic-fixture` ; la fixture répond `Nora (fixture FAKE, not LIVE)`. Échec préexistant du helper, non introduit par ce diff. Non neutralisé.

Cumul sans double comptage des preuves retenues :
- CI vitest : 37
- unitaires ciblés hors CI : 52 + suites DB unitaires relancées
- intégration retenue passée : journal, identité, révisions, bilan, titre
- browser CI : 2
- browser DEV manuel : 3 surfaces
- Playwright nommé : non retenu comme preuve de succès

## Fake / Real

Déterministe et navigateur DEV exercés. GitHub REAL, OpenAI LIVE, Cursor dispatch : non lancés.
Les données RECETTE lues ne sont pas une réception Morris.
Aucun déterministe ne vaut READY FOR REAL.

## Risques et réserves

1. Réconciliation historique Atlas V2 non écrite. Propriétaire : Morris. Exit : GO d'écriture RECETTE dédié, preview puis rattachement idempotent.
2. Inventaire historique 2/3 non recollecté. Exit : recollecte autorisée, le troisième chemin restant non lisible tant que le SHA déclaré est incomplet.
3. LIVE/REAL Atlas non rejoué pour 005/007/009/018/022/023/024.
4. Six tests d'intégration préexistants en échec, comparés à la référence.
5. Parcours Playwright nommés en échec préexistant.
6. `qualify-local.sh` n'a pas pu écrire `snapshot.txt` faute de répertoire ; la qualification s'est terminée quand même avec exit 0.

## Décisions Morris attendues

- Revue indépendante du handoff
- Décision de mise à disposition du candidat en RECETTE
- Plus tard seulement : push, PR, merge, réconciliation V2, réception LIVE
- Aucune clôture de macro-lot A dans ce cycle

## Verdict

READY WITH RESERVES

Le candidat local est construit, servi en DEV, et le handoff doit être vérifié à distance avant revue. Les réserves ci-dessus restent ouvertes. RECETTE inchangée.
