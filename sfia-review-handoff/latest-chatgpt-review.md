# Review Pack FULL — C4 Triple restitution et consultation

Date et heure : 2026-11-30 13:18 Europe/Paris
Cycle : Cycle 8 — Delivery projet
Profil : Critical
Typologie : INC
Gouvernance SEF : D3
Environnement : DEV SCRIPTED
Review Pack : FULL
Review Handoff : required / publish-in-cycle

## GO Morris

Morris a accepté C3 en DEV avec réserves et a autorisé C4.

Autorisé : construction C4, tests DEV SCRIPTED, commit et push fast-forward sur `sfia/next-ml5-integrated-delivery-20261123`, runtime DEV actualisé, Review Handoff externe.

Non autorisé : Cursor LIVE, Nora LIVE, GitHub métier REAL, C5, lot 3, lot 4, migration, schéma, dépendance, SDK.

## Résultat utilisateur

Après une réalisation terminée confiée à Cursor en SCRIPTED, Studio conserve trois objets distincts :

1. Le rapport SDK original, figé avec son empreinte SHA-256.
2. Le Review Handoff lu au commit déclaré, dans le dépôt autorisé.
3. Les productions observées au `workSha`, même si la branche a ensuite avancé.

Le manifeste est une pièce de collecte. Il n'est pas une quatrième restitution. Un objet manquant ne fabrique pas les autres. Actualiser la collecte relit les pièces manquantes. Elle ne rappelle pas Cursor, ne publie pas, ne qualifie pas D8 et n'appelle pas Nora.

## Git Truth

Dépôt : `mcleland147/sfia-workspace`
Remote : `https://github.com/mcleland147/sfia-workspace.git`
Périmètre : `projects/sfia-studio-next/`
Worktree : `/Users/morris/Projects/sfia-wt-next-ml5-20261123`

Initial, confirmé avant construction :

- Branche : `sfia/next-ml5-integrated-delivery-20261123`
- HEAD : `a33f9d4e70eaff026e951b1bd24c3f79cd1b6df3`
- Tree : `8ab20dfbc590e154fa2a5936f83bc33fa59eb667`
- `origin/main` : `997897fd7cf914771e7d08e8030dc7123fab7d25`
- Branche documentaire, non modifiée : `docs/next-openai-studio-convergence-20261126` à `f9223c898d2726ac9c218fff4082a24f0005be36`
- Review Handoff C3 : `b67ca10f5bc6c692681a25b283e9cca8d34df855`
- Blob C3 : `6961c09a24aed5963f9cd19f8672fd42508bfc0f`

Final, vérifié par `git ls-remote` :

- HEAD : `8f2560b9b2f1d6105c163d28c07e245e1e6a5117`
- Tree : `95415304ee9b84e2536b056dfda21ca02f2e44e7`
- Parent : `2566398d36d972a03d6215d085620860c1d414fb`
- Parent de construction : `a33f9d4e70eaff026e951b1bd24c3f79cd1b6df3`
- `origin/sfia/next-ml5-integrated-delivery-20261123` : `8f2560b9b2f1d6105c163d28c07e245e1e6a5117`

Commits :

- `2566398d` `feat(next): collect the three Cursor restitutions without a new send`
- `8f2560b9` `test(next): prove overlapping collection and revocation keep the SDK report`

Aucune PR ouverte sur la branche produit. CI NOT RUN — BY MANDATE. Ce statut n'est pas un CI PASS. Aucun push de `main`, aucun merge, aucun force-push.

Les fichiers temporaires historiques restent non suivis et ne sont pas dans les commits. Ce pack n'est pas commité sur la branche produit.

## Sources lues

Conception v0.13, commit `f9223c89`, blob `8f89b6adf24b04dcc46f01485ccd49fa34937605`, fichier `construction/convergence-realisation-gouvernee-et-resultats.md`. Sections lues : 5.10, 5.12, 5.13, 5.13.1, 5.13.2, 5.14, 5.15, 5.15.1, 5.16, 5.16.1, A4.1 à A4.14.

Suivi ML5, blob `d98eb48a4b0b8eeec10be0dddc6ec643b4dcc47f`, section 7.7. Cette section porte l'état opérationnel du lot 2. La roadmap générale conserve des checkpoints antérieurs.

Propriétaires à `a33f9d4e` : restitution, handoff, intégrité, obligations, tentative, adaptateur, superviseur, claim, observation, continuité, types, lectures Git, fournisseur SCRIPTED, politique de chemin, surface de réalisation, schéma `effectAttempts` et `realizationHandoffs`.

Le guide de routage `3315bbae` et le modèle d'exécution `f4fdb488` sont les références nommées par le mandat. Ils n'ont pas été relus ligne à ligne dans ce cycle. Les obligations des sections 8 et 9.1 du template ont été appliquées.

Les cadres Figma 12.17 à 12.21 n'ont pas été rouverts par l'outil Figma. Le contrat fonctionnel retenu vient de la conception 5.15 et du mandat : trois lignes sur la surface existante, pas un second bilan. La comparaison graphique exhaustive est reportée en RECETTE.

La branche documentaire n'a pas été modifiée. Faits à reporter après revue : conception 5.13 et suivi 7.7, avec le SHA `8f2560b9`, le build `ErVs8iuDq9Mf7G4Y0zkom` et les réserves de ce pack.

## Représentation retenue

Pas de nouvelle table, pas de migration, pas de second moteur.

- Le rapport SDK original et la projection des trois objets vivent dans `effect_attempts.result_json`, sur `CursorLiveProjection`.
- Le Markdown du Review Handoff, lorsqu'il est lu et qu'il ne contient pas de secret, est inséré une fois dans `realization_handoffs`. L'unicité par tentative est conservée. Une ligne existante n'est pas réécrite.
- Le manifeste et les références de productions restent sur la projection.
- `sdkOriginalReport` est figé à la première réception. Une fusion ultérieure ne le remplace pas.
- Un état fort (`received`, `accessible`, `publication_observed`, `rejected`, `incoherent`, `format_incomplete`) n'est pas remplacé par un état plus faible.
- Le texte déjà lu du handoff et du manifeste n'est pas remplacé pour actualiser un état d'accès.

## Format

`restitution-format.ts` conserve les clés v1 et ajoute la validation stricte.

Rapport SDK : JSON `sfia.cursor.sdk-report` / `v1`. Champs d'identité obligatoires : projet, intervention, contrat, version, empreinte, tentative. Les références Git sont des champs du rapport, pas une extraction depuis une prose.

Review Handoff : Markdown, 18 rubriques existantes. Une rubrique absente laisse le dossier consultable en `format_incomplete`.

Manifeste : JSON `sfia.cursor.collection-manifest` / `v1`. La disponibilité déclarée d'une entrée n'est pas copiée comme observation Studio.

Un texte non JSON reste une restitution reçue, en `format_incomplete`. Aucun parseur n'y cherche une identité ou un SHA.

Vocabulaire unique de disponibilité : `expected`, `not_received`, `received`, `format_incomplete`, `not_observed`, `accessible`, `inaccessible`, `publication_declared`, `publication_observed`, `incoherent`, `rejected`, `collecting`.

Cet état est distinct de l'état Cursor, de l'observation, de la qualification D8/D9, de l'avis Nora et de la décision du Pilote. Trois objets disponibles ne signifient pas conforme.

## Collecte

`collectTripleRestitution` refuse un plan non SCRIPTED et un fournisseur GitHub REAL avant toute lecture. Il ne s'exécute que pour un terminal établi : fin, arrêt confirmé ou échec. `AMBIGUOUS` et `unknown` ne fabriquent pas de rapport.

La corrélation compare les champs exacts : tentative, projet, contrat, version, empreinte, intervention, `sdkRunId` observé, dépôt du mandat. Une divergence rend le rapport `incoherent` et n'ouvre pas de lecture Git.

Le dépôt doit être rattaché, actif et connecté. Un SHA n'est observé que si `readGitCommit` retourne ce SHA. La comparaison `compareGitRefs` est toujours déclarée bornée, sans hunks. Une branche avancée ne remplace pas le `workSha`.

Les chemins URL, absolus ou en traversée sont refusés. Une entrée de manifeste qui pointe vers son propre commit et son propre chemin est `MANIFEST_SELF_REFERENCE`. Une référence native sans commit est `EXTERNAL_ARTEFACT_NOT_CONSULTED`.

Un secret détecté retire le texte consultable et conserve l'empreinte. Le motif utilisé est un motif de détection, pas une valeur secrète.

## Pipeline

Les quatre points de fin existants appellent `collectTripleRestitution` : dispatch déjà terminal, réconciliation SCRIPTED, arrêt confirmé, réconciliation terminale. Le point LIVE appelle la même fonction, qui refuse le mode non SCRIPTED avant un appel fournisseur.

`runAutonomousRestitutionAfterTerminal` reste le chemin historique explicite. La reprise au démarrage ne l'utilise que pour un dossier déjà en `QUALIFYING`, `NORA`, ou déjà qualifié. Les autres terminaux reprennent la collecte C4. Le statut de collecte C4 est `PARTIAL`, afin que le chemin historique puisse encore réclamer un dossier. C4 ne pose ni `QUALIFYING` ni `NORA`.

Le claim et les écritures relisent la ligne verrouillée. Ils ne réécrivent pas `resultJson` depuis un snapshot antérieur. Un owner expiré ou un mauvais jeton est refusé.

## Consultation

La surface de réalisation existante affiche trois lignes : rapport SDK, Review Handoff Git, productions Git. Le texte original et le Markdown lu s'ouvrent en lecture seule. Le bouton Actualiser la collecte appelle `POST .../restitution`. Cette route ne fait que `collectTripleRestitution`. Aucun lien GitHub réel n'est affiché pour une référence SCRIPTED.

## Preuves

Sur `2566398d`, avant le commit de preuve supplémentaire, 13 fichiers et 56 tests ont passé, dont la collecte nominale, le handoff absent, le rapport non JSON, l'identité divergente, le secret non conservé, l'owner expiré, le fournisseur REAL refusé, C21 sans qualification automatique, C22, C24 fencing, C1, obligations, transmission, supervision, observation et lectures Git.

Sur l'arbre devenu `8f2560b9`, les 6 tests du fichier C4 ont passé, y compris :

- deux collectes simultanées : la seconde reçoit `COLLECTION_CLAIM_HELD`, le rapport acquis reste, une seule ligne de handoff, aucune qualification ;
- détachement du dépôt pendant la lecture : le rapport SDK reste reçu, le handoff devient `inaccessible`, son texte n'est pas stocké, aucune qualification.

Compteurs observés sur le parcours nominal : aucune mutation Git supplémentaire pendant la collecte, `dispatchCalls` 0 sur la reprise, `qualificationId` null, `noraCalled` false.

TypeScript : 16 diagnostics historiques, aucun dans les fichiers C4. Les diagnostics sont listés plus bas. Lint ciblé des fichiers C4 : l'avertissement de fonction inutilisée a été retiré avant le commit. Les deux avertissements de hooks de `CursorRealizationSurface` sont antérieurs. `git diff --check` a passé avant chaque commit. Build Next : succès.

Le navigateur a ouvert `http://127.0.0.1:3100/login` et affiché SFIA Studio, « Bienvenue dans Studio ». Le parcours authentifié des trois lignes n'a pas été rejoué dans le navigateur. Cette comparaison reste pour la RECETTE.

## Runtime DEV

- URL : `http://127.0.0.1:3100`
- PID : 36338
- Build : `ErVs8iuDq9Mf7G4Y0zkom`
- Source : `8f2560b9b2f1d6105c163d28c07e245e1e6a5117`
- Répertoire : worktree produit, `projects/sfia-studio-next/web`
- Login : HTTP 200
- Lancement : `SFIA_CURSOR_EFFECT_MODE=SCRIPTED`, `STUDIO_GITHUB_PROVIDER=scripted`, `SFIA_AUTONOMOUS_NORA_AVIS=0`, `SFIA_BOOT_DEFER_NORA=0`
- L'environnement du processus n'est pas lisible par `ps` sur cette machine. Les valeurs ci-dessus sont celles de la commande de lancement, qui prévaut sur `.env.local` pour les clés posées.
- PostgreSQL DEV : 127.0.0.1:5433
- Schéma : 031, inchangé
- SDK : 1.4.2, inchangé
- Version : `0.0.0-dev`
- NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

RECETTE préservée :

- URL : `http://127.0.0.1:3200`
- PID : 68594
- Source : `61976b98be2dfdfb92e9639e2fb10c51caa3276f`
- Build : `jPuqiNPLoh9eKUdBF_ttz`
- PostgreSQL : 127.0.0.1:5434

## Matrices

| Exigence | Statut | Propriétaire | Preuve | Réserve | Sortie |
|---|---|---|---|---|---|
| C4-01 à C4-04 | TENU | `restitution-format`, `sdkOriginalReport` | JSON v1, prose refusée, empreinte, secret non exposé | SDK LIVE non exercé | C5 |
| C4-05 à C4-08 | TENU | `collectTripleRestitution`, lectures D9 | handoff au commit, productions au workSha, dépôt refusé | Comparaison sans hunks | C5 |
| C4-09 à C4-13 | TENU | claim et fusion verrouillée | partiel, reprise, deux collectes, owner expiré, révocation, REAL refusé | Unicité du handoff conservée | — |
| C4-14 | TENU | fin observée appelle la collecte seule | aucune qualification après dispatch C4 | Chemin D8 historique explicite | Lot 3 |
| C4-15 | PARTIEL | trois lignes sur la surface existante | libellés et rapport original | Comparaison graphique en RECETTE | RECETTE |
| C4-16 | TENU | chaîne SCRIPTED C1–C4 | Oui, transmission, fin, trois objets | Préconditions C3 et C5 inchangées | C5 |
| A4.1 à A4.13 | TENU pour la réception SCRIPTED | mêmes propriétaires | tests C4 | Pas une preuve REAL | C5 |
| A4.14 | RACCORDÉ | fonction historique conservée, non déclenchée | C21 explicite sans avis LIVE | D8 et Nora non construits ici | Lots 3 et 4 |

CA-06, CA-09 et CA-10 couvrent la réception SCRIPTED, les disponibilités séparées et la reprise sans nouvel envoi. T-07 et T-08 ne sont pas un dossier D8. T-09 est hors C4. T-03 à T-06 restent SCRIPTED, avec leurs réserves. Les 99 exigences ML5 ne sont pas requalifiées. La conformité ML5 n'est pas déclarée.

## Réserves avant C5

- STOP après engagement d'envoi et avant observation du run.
- Réconciliation des états `unknown` non terminaux.
- Rétention `slice(-0)` lorsque aucune place ne reste.
- Run SCRIPTED tenu en mémoire, non restauré après perte du processus.
- Mandat Git opposable, protections de branches, droits d'écriture Cursor, confinement, idempotence réelle, limites de taille SDK, suppression du repli à l'instruction seule.
- Comparaison Git bornée, sans hunks.
- Comparaison graphique Figma/runtime et parcours navigateur authentifié des trois lignes, en RECETTE.
- Les fins STOP et échec appellent le même collecteur. Les nouvelles preuves C4 exercent la fin naturelle, la concurrence et la révocation. Les fixtures dédiées d'arrêt et d'échec restent à exercer avant un effet LIVE.
- Aucune preuve LIVE ni REAL.

C1, C2 et C3 restent acceptés en DEV avec réserves. C5 n'est pas autorisé. Lot 1 non accepté. Lot 2 en cours. ML5 ouvert. R5 en cours. R6 non commencé.

## Dette TypeScript

16 diagnostics historiques, inchangés, hors fichiers C4 :

- `tests/integration/ml3-composer-dictation-integrated.pg.test.ts(366)` TS2352
- `tests/integration/ml5-documentary-autonomy.pg.test.ts(176)` TS2339
- `tests/integration/ml5-documentary-autonomy.pg.test.ts(177)` TS2339, deux occurrences
- `tests/integration/ml5-web-query-authority.pg.test.ts(56)` TS2339
- `tests/unit/ml3-composer-dictation-session.test.ts(1155,1158,1164)` TS2349
- `tests/unit/ml5-activity-hierarchy.test.ts(69)` TS2322
- `tests/unit/ml5-activity-hierarchy.test.ts(73)` TS2353
- `tests/unit/ml5-http-attempt-finops-correlation.test.ts(78,113,162)` TS2352
- `tests/unit/ml5-pdf-extract.test.ts(35)` TS2345
- `tests/unit/ml5-provider-sdk-agents-tool-loop.integration.test.ts(142)` TS2345
- `tests/unit/ml5-provider-sdk-frontier.integration.test.ts(87)` TS2578

## Verdict

C4 — TRIPLE RESTITUTION AND CONSULTATION IMPLEMENTED — DEV READY FOR CRITICAL REVIEW WITH DOCUMENTED RESERVES

C1 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
C2 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
C3 ACCEPTED IN DEV WITH DOCUMENTED RESERVES.
C4 soumis à revue ChatGPT puis décision Morris.
C5 NON AUTORISÉ.
LOT 1 NOT ACCEPTED.
LOT 2 IN PROGRESS.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

Les espaces en fin de ligne éventuellement présents dans le diff produit ont été retirés de ce pack pour satisfaire `git diff --check` du publisher. Le commit `8f2560b9` reste l'autorité du contenu produit.

## Annexe — fichiers créés et diff des fichiers modifiés

### Fichier créé — `projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/attempts/[attemptId]/restitution/route.ts`

```
import { NextResponse } from "next/server";
import { collectTripleRestitution } from "@/domains/execution/triple-restitution";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";

/** Refresh collection only. No dispatch, no publication, no D8, no Nora. */
export async function POST(
  _req: Request,
  ctx: { params: Promise<{ projectId: string; attemptId: string }> },
) {
  try {
    const session = await requireStudioSession();
    const { projectId, attemptId } = await ctx.params;
    const result = await collectTripleRestitution({
      pilotId: session.pilotId,
      projectId,
      attemptId,
    });
    return NextResponse.json(result);
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
```

### Fichier créé — `projects/sfia-studio-next/web/src/domains/execution/triple-restitution.ts`

```
/**
 * C4 — collect the SDK report, the Git Review Handoff and the Git productions.
 * This is the same restitution owner, limited to reception and consultation.
 * It does not qualify D8 and it does not call Nora.
 */
import { createHash } from "crypto";
import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, realizationHandoffs, technicalContracts } from "@/db/schema";
import { newId } from "@/lib/ids";
import { StudioError } from "@/lib/http-errors";
import { resolveConfiguredEffectProviderMode } from "@/domains/integrations/github-provider";
import { normalizeGitReadPath } from "@/domains/integrations/path-policy";
import {
  compareGitRefs,
  listProjectGitSources,
  readGitCommit,
  readGitFile,
} from "@/domains/integrations/resource-service";
import { mergeAttemptProjection } from "./attempt-observation";
import { claimRestitutionPipelineAtomic } from "./cursor-autonomous-restitution";
import { handoffIntegrityHash } from "./handoff-integrity";
import {
  HANDOFF_MAX_BYTES,
  handoffHeadingGaps,
  validateManifestText,
  validateSdkReportText,
  type ManifestV1,
  type SdkReportV1,
} from "./restitution-format";
import type {
  CursorExecutionPlan,
  CursorLiveProjection,
  RestitutionAvailability,
  RestitutionObjectState,
  SdkOriginalReport,
  TripleRestitution,
} from "./types";

const SECRET_RE =
  /BEGIN PRIVATE KEY|\bsk-[A-Za-z0-9]{20,}\b|(?:api[_-]?key|secret|password)\s*[:=]\s*\S+/i;

export const tripleRestitutionTestHooks: { beforeGitRead: (() => Promise<void> | void) | null } = {
  beforeGitRead: null,
};

function fingerprint(text: string): string {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

function state(
  availability: RestitutionAvailability,
  provenance: string,
  extra: Partial<RestitutionObjectState> = {},
): RestitutionObjectState {
  return { availability, provenance, ...extra };
}

export function sdkOriginalFromAdapterText(input: {
  text: string | null | undefined;
  attemptId: string;
  mode: "SCRIPTED" | "LIVE";
  agentId?: string | null;
  runId?: string | null;
  receivedAt?: string;
}): SdkOriginalReport | null {
  if (!input.text || !input.text.trim()) return null;
  const receivedAt = input.receivedAt ?? new Date().toISOString();
  const contentFingerprint = fingerprint(input.text);
  const base = {
    contentFingerprint,
    receivedAt,
    provenance: "SDK" as const,
    mode: input.mode,
    attemptId: input.attemptId,
    agentId: input.agentId ?? null,
    runId: input.runId ?? null,
    formatExpected: "sfia.cursor.sdk-report/v1" as const,
  };
  if (SECRET_RE.test(input.text)) {
    return {
      ...base,
      originalText: null,
      secretRestricted: true,
      parseStatus: "rejected",
      parseErrors: ["SECRET_RESTRICTED"],
    };
  }
  const parsed = validateSdkReportText(input.text);
  return {
    ...base,
    originalText: input.text,
    parseStatus: parsed.ok
      ? "valid"
      : parsed.kind === "too_large"
        ? "too_large"
        : parsed.kind === "not_json"
          ? "not_json"
          : parsed.kind === "rejected"
            ? "rejected"
            : "incomplete",
    parseErrors: parsed.ok ? [] : parsed.errors,
  };
}

function unsafePath(path: string | null | undefined): string | null {
  if (!path) return null;
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(path)) return "EXTERNAL_URL_REFUSED";
  if (path.includes("..") || path.startsWith("/") || path.includes("\\")) return "UNSAFE_PATH";
  const normalized = normalizeGitReadPath(path);
  if (!normalized.allowed) return normalized.reason;
  return null;
}

function correlate(report: SdkReportV1, expected: {
  attemptId: string;
  projectId: string;
  contractId: string;
  contractVersion: number;
  contractFingerprint: string;
  interventionId: string | null;
  runId: string | null;
  repository: string | null;
}): string | null {
  if (report.attemptId !== expected.attemptId) return "ATTEMPT_MISMATCH";
  if (report.projectId !== expected.projectId) return "PROJECT_MISMATCH";
  if (report.contractId !== expected.contractId) return "CONTRACT_MISMATCH";
  if (report.contractVersion !== expected.contractVersion) return "VERSION_MISMATCH";
  if (report.contractFingerprint !== expected.contractFingerprint) return "FINGERPRINT_MISMATCH";
  if (expected.interventionId && report.interventionId !== expected.interventionId) {
    return "INTERVENTION_MISMATCH";
  }
  if (expected.runId && report.sdkRunId && report.sdkRunId !== expected.runId) {
    return "SDK_IDENTITY_MISMATCH";
  }
  if (expected.repository && report.repository && report.repository !== expected.repository) {
    return "REPOSITORY_MISMATCH";
  }
  return null;
}

function establishedTerminal(status: string, live: CursorLiveProjection): boolean {
  return (
    status === "COMPLETED" ||
    status === "FAILED" ||
    live.terminalStatus === "finished" ||
    live.terminalStatus === "cancelled" ||
    live.terminalStatus === "error"
  );
}

async function readExact(input: {
  pilotId: string;
  projectId: string;
  repositoryId: string;
  commitSha: string;
  path: string;
}): Promise<{ content: string; blobSha: string | null; error: string | null }> {
  try {
    const commit = await readGitCommit({
      pilotId: input.pilotId,
      projectId: input.projectId,
      repositoryId: input.repositoryId,
      ref: input.commitSha,
    });
    if (commit.sha.toLowerCase() !== input.commitSha.toLowerCase()) {
      return { content: "", blobSha: null, error: "COMMIT_SHA_MISMATCH" };
    }
    const file = await readGitFile({
      pilotId: input.pilotId,
      projectId: input.projectId,
      repositoryId: input.repositoryId,
      path: input.path,
      ref: input.commitSha,
    });
    return { content: file.content, blobSha: file.provenance.blobSha ?? null, error: null };
  } catch (error) {
    const message = error instanceof StudioError ? error.message : "GIT_READ_FAILED";
    return { content: "", blobSha: null, error: message.slice(0, 160) };
  }
}

export async function collectTripleRestitution(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<{
  ran: boolean;
  reason: string;
  dispatchCalls: 0;
  qualificationId: null;
  noraCalled: false;
}> {
  const refused = {
    ran: false,
    dispatchCalls: 0 as const,
    qualificationId: null,
    noraCalled: false as const,
  };
  const row = (
    await db
      .select()
      .from(effectAttempts)
      .where(
        and(
          eq(effectAttempts.id, input.attemptId),
          eq(effectAttempts.projectId, input.projectId),
          eq(effectAttempts.pilotId, input.pilotId),
          eq(effectAttempts.kind, "CURSOR_EXECUTION"),
        ),
      )
      .limit(1)
  )[0];
  if (!row) return { ...refused, reason: "ATTEMPT_NOT_FOUND" };
  const live = JSON.parse(row.resultJson || "{}") as CursorLiveProjection;
  if (!establishedTerminal(row.status, live)) return { ...refused, reason: "NOT_TERMINAL" };
  const plan = JSON.parse(row.planJson) as CursorExecutionPlan;
  if (plan.effectProviderMode !== "SCRIPTED" || resolveConfiguredEffectProviderMode() !== "SCRIPTED") {
    return { ...refused, reason: "CURSOR_OR_GITHUB_REAL_FORBIDDEN" };
  }

  const claim = await claimRestitutionPipelineAtomic({ attemptId: row.id });
  if (!claim.claimed || !claim.ownerToken || claim.version == null) {
    return { ...refused, reason: "COLLECTION_CLAIM_HELD" };
  }

  const contract = (
    await db
      .select({
        interventionId: technicalContracts.interventionId,
        version: technicalContracts.version,
      })
      .from(technicalContracts)
      .where(eq(technicalContracts.id, plan.contractId))
      .limit(1)
  )[0];
  const fresh = JSON.parse(
    (
      await db
        .select({ resultJson: effectAttempts.resultJson })
        .from(effectAttempts)
        .where(eq(effectAttempts.id, row.id))
        .limit(1)
    )[0]?.resultJson || "{}",
  ) as CursorLiveProjection;
  const original =
    fresh.sdkOriginalReport ??
    sdkOriginalFromAdapterText({
      text: fresh.reportMarkdown,
      attemptId: row.id,
      mode: "SCRIPTED",
      agentId: fresh.agentId,
      runId: fresh.runId,
    });

  let sdk = state(original ? "received" : "not_received", "SDK", {
    contentFingerprint: original?.contentFingerprint ?? null,
    receivedAt: original?.receivedAt ?? null,
    mode: "SCRIPTED",
    reason: original ? null : "SDK_RESULT_ABSENT",
  });
  let parsed: SdkReportV1 | null = null;
  if (!original) sdk = { ...sdk, availability: "not_received" };
  else if (original.secretRestricted || original.parseStatus === "rejected") {
    sdk = { ...sdk, availability: "rejected", reason: original.parseErrors[0] ?? "REJECTED" };
  } else if (original.parseStatus !== "valid" || !original.originalText) {
    sdk = {
      ...sdk,
      availability: "format_incomplete",
      reason: original.parseErrors[0] ?? original.parseStatus,
    };
  } else {
    const validation = validateSdkReportText(original.originalText);
    if (!validation.ok) {
      sdk = { ...sdk, availability: "format_incomplete", reason: validation.errors[0] ?? "INCOMPLETE" };
    } else {
      const mismatch = correlate(validation.value, {
        attemptId: row.id,
        projectId: row.projectId,
        contractId: plan.contractId,
        contractVersion: plan.contractVersion,
        contractFingerprint: plan.contractFingerprint,
        interventionId: contract?.interventionId ?? null,
        runId: fresh.runId ?? null,
        repository: plan.gitScope?.repositoryFullName ?? null,
      });
      if (mismatch) sdk = { ...sdk, availability: "incoherent", reason: mismatch };
      else parsed = validation.value;
    }
  }

  const prior = fresh.tripleRestitution;
  let handoff = prior?.handoff ?? state("not_received", "GIT", { mode: "SCRIPTED" });
  let productions = prior?.productions ?? state("not_observed", "GIT", { mode: "SCRIPTED", bounded: true });
  let manifestAvailability: RestitutionAvailability = prior?.manifestAvailability ?? "not_received";
  let manifestReason = prior?.manifestReason ?? null;
  let handoffMarkdown = prior?.handoffMarkdown ?? null;
  let manifestText = prior?.manifestText ?? null;
  let productionRefs = prior?.productionRefs ?? [];
  let handoffInsert: {
    markdown: string;
    manifest: ManifestV1 | null;
    status: "RECEIVED" | "INCOMPLETE" | "REJECTED";
  } | null = null;

  if (parsed) {
    const repository = parsed.repository;
    const sources = repository
      ? await listProjectGitSources(input.pilotId, input.projectId)
      : [];
    const source = sources.find((item) => item.fullName === repository);
    if (!repository || !source) {
      handoff = state("rejected", "GIT", {
        mode: "SCRIPTED",
        repository,
        reason: "REPOSITORY_NOT_AUTHORIZED",
      });
      productions = state("rejected", "GIT", {
        mode: "SCRIPTED",
        repository,
        reason: "REPOSITORY_NOT_AUTHORIZED",
        bounded: true,
      });
    } else {
      if (tripleRestitutionTestHooks.beforeGitRead) await tripleRestitutionTestHooks.beforeGitRead();
      const pathReason = unsafePath(parsed.handoffPath);
      if (prior?.handoffMarkdown) {
        handoff = prior.handoff;
        handoffMarkdown = prior.handoffMarkdown;
      } else if (!parsed.handoffCommitSha || !parsed.handoffPath) {
        handoff = state("not_received", "GIT", { mode: "SCRIPTED", repository, reason: "HANDOFF_REF_ABSENT" });
      } else if (pathReason) {
        handoff = state("rejected", "GIT", { mode: "SCRIPTED", repository, reason: pathReason });
      } else {
        const read = await readExact({
          pilotId: input.pilotId,
          projectId: input.projectId,
          repositoryId: source.repositoryId,
          commitSha: parsed.handoffCommitSha,
          path: parsed.handoffPath,
        });
        if (read.error) {
          const missing = /NOT_FOUND|COMMIT_NOT_FOUND|introuvable/i.test(read.error);
          handoff = state(missing ? "not_observed" : "inaccessible", "GIT", {
            mode: "SCRIPTED",
            repository,
            commitSha: parsed.handoffCommitSha,
            path: parsed.handoffPath,
            reason: missing ? "PUBLICATION_DECLARED_NOT_OBSERVED" : read.error,
            observedAt: new Date().toISOString(),
          });
        } else if (SECRET_RE.test(read.content)) {
          handoff = state("rejected", "GIT", {
            mode: "SCRIPTED",
            repository,
            commitSha: parsed.handoffCommitSha,
            path: parsed.handoffPath,
            contentFingerprint: fingerprint(read.content),
            reason: "SECRET_RESTRICTED",
          });
        } else {
          const gaps = handoffHeadingGaps(read.content);
          const tooLarge = new TextEncoder().encode(read.content).length > HANDOFF_MAX_BYTES;
          handoffMarkdown = read.content;
          handoff = state(tooLarge || gaps.length > 0 ? "format_incomplete" : "accessible", "GIT", {
            mode: "SCRIPTED",
            repository,
            commitSha: parsed.handoffCommitSha,
            blobSha: read.blobSha,
            path: parsed.handoffPath,
            contentFingerprint: fingerprint(read.content),
            observedAt: new Date().toISOString(),
            reason: tooLarge ? "HANDOFF_TOO_LARGE" : gaps.length ? `MISSING_${gaps[0]}` : null,
          });
          handoffInsert = {
            markdown: read.content,
            manifest: null,
            status: gaps.length > 0 ? "INCOMPLETE" : "RECEIVED",
          };
        }
      }

      const manifestPathReason = unsafePath(parsed.manifestPath);
      if (prior?.manifestText) {
        manifestText = prior.manifestText;
        manifestAvailability = prior.manifestAvailability ?? "received";
        manifestReason = prior.manifestReason ?? null;
        productionRefs = prior.productionRefs ?? [];
      } else if (!parsed.manifestPath || !parsed.handoffCommitSha) {
        manifestAvailability = "not_received";
        manifestReason = "MANIFEST_REF_ABSENT";
      } else if (manifestPathReason) {
        manifestAvailability = "rejected";
        manifestReason = manifestPathReason;
      } else if (parsed.workSha && parsed.workSha === parsed.handoffCommitSha && parsed.manifestPath === parsed.handoffPath) {
        manifestAvailability = "incoherent";
        manifestReason = "MANIFEST_CIRCULAR_REFERENCE";
      } else {
        const manifestRead = await readExact({
          pilotId: input.pilotId,
          projectId: input.projectId,
          repositoryId: source.repositoryId,
          commitSha: parsed.handoffCommitSha,
          path: parsed.manifestPath,
        });
        if (manifestRead.error) {
          manifestAvailability = /NOT_FOUND|COMMIT_NOT_FOUND/i.test(manifestRead.error)
            ? "not_observed"
            : "inaccessible";
          manifestReason = manifestRead.error;
        } else {
          manifestText = manifestRead.content;
          const manifest = validateManifestText(manifestRead.content);
          if (!manifest.ok) {
            manifestAvailability = "format_incomplete";
            manifestReason = manifest.errors[0] ?? "MANIFEST_INCOMPLETE";
          } else if (manifest.value.entries.some((entry) => entry.attemptId !== row.id)) {
            manifestAvailability = "incoherent";
            manifestReason = "MANIFEST_ATTEMPT_MISMATCH";
          } else {
            manifestAvailability = "received";
            manifestReason = null;
            if (handoffInsert) handoffInsert.manifest = manifest.value;
            productionRefs = [];
            for (const entry of manifest.value.entries) {
              if (entry.path === parsed.manifestPath && entry.commit === parsed.handoffCommitSha) {
                productionRefs.push({
                  path: entry.path ?? "",
                  commitSha: entry.commit,
                  availability: "incoherent",
                  reason: "MANIFEST_SELF_REFERENCE",
                });
                continue;
              }
              if (entry.nativeRef && !entry.commit) {
                productionRefs.push({
                  path: entry.nativeRef,
                  commitSha: null,
                  availability: "not_observed",
                  reason: "EXTERNAL_ARTEFACT_NOT_CONSULTED",
                });
                continue;
              }
              const entryPathReason = unsafePath(entry.path);
              if (!entry.commit || !entry.path || entryPathReason) {
                productionRefs.push({
                  path: entry.path ?? entry.nativeRef ?? "",
                  commitSha: entry.commit,
                  availability: "rejected",
                  reason: entryPathReason ?? "UNADDRESSABLE",
                });
                continue;
              }
              const piece = await readExact({
                pilotId: input.pilotId,
                projectId: input.projectId,
                repositoryId: source.repositoryId,
                commitSha: entry.commit,
                path: entry.path,
              });
              productionRefs.push({
                path: entry.path,
                commitSha: entry.commit,
                availability: piece.error ? "inaccessible" : "accessible",
                reason: piece.error,
              });
            }
          }
        }
      }

      if (
        prior?.productions.availability === "publication_observed" ||
        prior?.productions.availability === "rejected"
      ) {
        productions = prior.productions;
      } else if (!parsed.workSha) {
        productions = state("not_received", "GIT", {
          mode: "SCRIPTED",
          repository,
          bounded: true,
          reason: parsed.absences[0] ?? "WORK_SHA_ABSENT",
        });
      } else {
        try {
          const commit = await readGitCommit({
            pilotId: input.pilotId,
            projectId: input.projectId,
            repositoryId: source.repositoryId,
            ref: parsed.workSha,
          });
          if (parsed.baseSha) {
            await compareGitRefs({
              pilotId: input.pilotId,
              projectId: input.projectId,
              repositoryId: source.repositoryId,
              base: parsed.baseSha,
              head: parsed.workSha,
            });
          }
          productions = state(
            commit.sha.toLowerCase() === parsed.workSha.toLowerCase()
              ? "publication_observed"
              : "not_observed",
            "GIT",
            {
              mode: "SCRIPTED",
              repository,
              commitSha: parsed.workSha,
              observedAt: new Date().toISOString(),
              bounded: true,
              reason: "COMPARE_BOUNDED_WITHOUT_HUNKS",
            },
          );
        } catch {
          productions = state("publication_declared", "GIT", {
            mode: "SCRIPTED",
            repository,
            commitSha: parsed.workSha,
            bounded: true,
            reason: "PUBLICATION_DECLARED_NOT_OBSERVED",
          });
        }
      }
    }
  }

  const triple: TripleRestitution = {
    collectedAt: new Date().toISOString(),
    sdk,
    handoff,
    productions,
    manifestAvailability,
    manifestReason,
    handoffMarkdown,
    manifestText,
    productionRefs,
  };
  const stored = await persistCollectionMerge({
    attemptId: row.id,
    ownerToken: claim.ownerToken,
    expectedVersion: claim.version,
    patch: {
      sdkOriginalReport: original,
      restitutionCollectionMode: "C4",
      restitutionPipelineStatus: "PARTIAL",
      tripleRestitution: triple,
    },
    handoffInsert:
      handoffInsert && plan.contractFingerprint === row.fingerprint
        ? {
            pilotId: input.pilotId,
            projectId: input.projectId,
            contractId: plan.contractId,
            contractVersion: plan.contractVersion,
            contractFingerprint: plan.contractFingerprint,
            markdown: handoffInsert.markdown,
            status: handoffInsert.status,
            manifest: handoffInsert.manifest,
          }
        : null,
  });
  return {
    ran: stored,
    reason: stored ? "COLLECTED" : "OWNERSHIP_LOST",
    dispatchCalls: 0,
    qualificationId: null,
    noraCalled: false,
  };
}

export async function persistCollectionMerge(input: {
  attemptId: string;
  ownerToken: string;
  expectedVersion: number;
  patch: Partial<CursorLiveProjection>;
  handoffInsert?: {
    pilotId: string;
    projectId: string;
    contractId: string;
    contractVersion: number;
    contractFingerprint: string;
    markdown: string;
    status: "RECEIVED" | "INCOMPLETE" | "REJECTED";
    manifest: ManifestV1 | null;
  } | null;
}): Promise<boolean> {
  const leaseExpiresAt = new Date(Date.now() + 120_000).toISOString();
  return db.transaction(async (tx) => {
    const locked = (
      await tx
        .select()
        .from(effectAttempts)
        .where(eq(effectAttempts.id, input.attemptId))
        .for("update")
        .limit(1)
    )[0];
    if (!locked) return false;
    const fresh = JSON.parse(locked.resultJson || "{}") as CursorLiveProjection & {
      restitutionOwnerToken?: string;
      restitutionVersion?: number;
      restitutionLeaseExpiresAt?: string;
    };
    const leaseOpen =
      Boolean(fresh.restitutionLeaseExpiresAt) &&
      new Date(fresh.restitutionLeaseExpiresAt as string).getTime() > Date.now();
    if (
      fresh.restitutionOwnerToken !== input.ownerToken ||
      (fresh.restitutionVersion ?? 0) !== input.expectedVersion ||
      !leaseOpen
    ) {
      return false;
    }
    const merged = {
      ...mergeAttemptProjection(fresh, input.patch),
      restitutionOwnerToken: input.ownerToken,
      restitutionVersion: input.expectedVersion,
      restitutionLeaseExpiresAt: leaseExpiresAt,
    };
    const updated = await tx
      .update(effectAttempts)
      .set({ resultJson: JSON.stringify(merged), updatedAt: new Date() })
      .where(eq(effectAttempts.id, input.attemptId))
      .returning({ id: effectAttempts.id });
    if (!updated[0]) return false;
    if (input.handoffInsert && input.handoffInsert.status !== "REJECTED") {
      const existing = (
        await tx
          .select({ id: realizationHandoffs.id })
          .from(realizationHandoffs)
          .where(eq(realizationHandoffs.attemptId, input.attemptId))
          .limit(1)
      )[0];
      if (!existing) {
        const now = new Date();
        await tx.insert(realizationHandoffs).values({
          id: newId("rhf"),
          attemptId: input.attemptId,
          projectId: input.handoffInsert.projectId,
          pilotId: input.handoffInsert.pilotId,
          contractId: input.handoffInsert.contractId,
          contractVersion: input.handoffInsert.contractVersion,
          contractFingerprint: input.handoffInsert.contractFingerprint,
          status: input.handoffInsert.status,
          reportMarkdown: input.handoffInsert.markdown,
          manifestJson: JSON.stringify(input.handoffInsert.manifest ?? { entries: [] }),
          integrityHash: handoffIntegrityHash({
            attemptId: input.attemptId,
            contractFingerprint: input.handoffInsert.contractFingerprint,
            reportMarkdown: input.handoffInsert.markdown,
            manifest: {},
          }),
          sourceKind: "SCRIPTED",
          limitsJson: JSON.stringify(["C4_GIT_HANDOFF", "NOT_A_D8_QUALIFICATION"]),
          createdAt: now,
          updatedAt: now,
        });
      }
    }
    return true;
  });
}
```

### Fichier créé — `projects/sfia-studio-next/web/tests/integration/ml5-c4-triple-restitution.pg.test.ts`

```
/**
 * C4 — three restitution objects, SCRIPTED Cursor and SCRIPTED Git.
 * Collection does not dispatch again and does not qualify D8 or call Nora.
 */
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, realizationHandoffs, realizationQualifications } from "@/db/schema";
import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
import {
  authorizeCursorExecution,
  dispatchCursorExecution,
  prepareCursorExecution,
} from "@/domains/execution/cursor-attempt-service";
import {
  __resetScriptedCursorRunsForTests,
  __setScriptedResultFactoryForTests,
  readScriptedTransmission,
} from "@/domains/execution/cursor-sdk-adapter";
import { RESTITUTION_HANDOFF_HEADINGS } from "@/domains/execution/restitution-format";
import {
  collectTripleRestitution,
  persistCollectionMerge,
  tripleRestitutionTestHooks,
} from "@/domains/execution/triple-restitution";
import { getTechnicalContract } from "@/domains/execution/technical-contract";
import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
import {
  completeGitHubAuthorization,
  startGitHubAuthorization,
} from "@/domains/integrations/authorization-service";
import {
  attachRepositoryToProject,
  detachProjectLink,
} from "@/domains/integrations/project-link-service";
import { listGitRefs } from "@/domains/integrations/resource-service";
import {
  getScriptedMutationCounts,
  resetScriptedStore,
  scriptedPutTree,
} from "@/domains/integrations/scripted-github-provider";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";
import type { CursorLiveProjection } from "@/domains/execution/types";

function handoffMarkdown(): string {
  return RESTITUTION_HANDOFF_HEADINGS.map((heading) => `## ${heading}\n\nFait scripted.`).join("\n");
}

async function attachedProject() {
  resetScriptedStore();
  const seeded = await seedPilotProjectWithCognitiveFiliation("c4-restitution");
  const sessionId = newId("sid");
  const started = await startGitHubAuthorization(seeded.pilotId, "/settings/integrations", sessionId);
  const status = await completeGitHubAuthorization({
    pilotId: seeded.pilotId,
    state: started.state,
    studioSessionId: sessionId,
  });
  const repo = status.repositories[0]!;
  const attached = await attachRepositoryToProject(seeded.pilotId, seeded.projectId, repo.id);
  const listed = await listGitRefs({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    repositoryId: repo.id,
    refPrefix: repo.defaultBranch ?? "main",
  });
  const base = listed.refs.find((ref) => ref.name === (repo.defaultBranch ?? "main"));
  if (!base?.sha) throw new Error("scripted base missing");
  return { seeded, repo, baseSha: base.sha.toLowerCase(), linkId: attached.linkId };
}

async function readyContract(attached: Awaited<ReturnType<typeof attachedProject>>) {
  const { seeded, repo } = attached;
  const produced = await bridgeNoraTurnToContractPreparation({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    preparationId: seeded.preparationId,
    conversationId: newId("conv"),
    turnCommandId: newId("tcmd"),
    userText: "Publier une note dans le dépôt autorisé",
    workId: seeded.cognitiveWorkId,
    workRevision: seeded.cognitiveRevision,
    qualification: {
      status: "READY",
      intents: [],
      goal: "Publier une note",
      desiredOutcome: "Note consultable",
      replyDraft: "",
    } as never,
    observedSources: [{ kind: "GIT", ref: `${repo.fullName}@main`, coverage: "CONSULTED" }],
    productionInstruction: "Publier une note dans le dépôt autorisé. Instruction technique assez longue.",
    acceptanceCriteria: ["la note est publiée"],
    expectedProofs: ["docs/note.md"],
    mission: "Publier une note dans le dépôt autorisé",
    willDo: "Publier la note",
    expectedResult: "Note consultable",
    attemptPrepare: true,
    realizationOperation: "first",
    gitNeed: "required",
    gitEffect: "mutate",
    repositoryFullName: repo.fullName,
  });
  const contract = await getTechnicalContract({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    contractId: produced.prepared!.contractId,
  });
  await qualifyTechnicalContractReadyServerSide({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    contractId: contract.id,
    preparationId: seeded.preparationId,
  });
  const prepared = await prepareCursorExecution({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    contractId: contract.id,
    correlationKey: newId("corr"),
    workspaceKey: "default",
  });
  await authorizeCursorExecution({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    attemptId: prepared.attemptId,
    statement: "Oui",
    inspectedFingerprint: contract.fingerprint,
    confirmed: true,
  });
  return { seeded, contract, attemptId: prepared.attemptId };
}

async function dispatchedNominal(attached: Awaited<ReturnType<typeof attachedProject>>) {
  const ready = await readyContract(attached);
  const workSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
    "docs/note.md": "note scripted",
  });
  const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
    "docs/handoff.md": handoffMarkdown(),
    "docs/manifest.json": JSON.stringify({
      format: "sfia.cursor.collection-manifest",
      version: "v1",
      entries: [],
    }),
  });
  __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
    JSON.stringify({
      format: "sfia.cursor.sdk-report",
      version: "v1",
      projectId: ready.seeded.projectId,
      interventionId: ready.contract.interventionId,
      contractId: ready.contract.id,
      contractVersion: ready.contract.version,
      contractFingerprint: ready.contract.fingerprint,
      attemptId,
      summary: "Note publiée.",
      done: ["docs/note.md"],
      notDone: [],
      declaredVerdict: "terminé",
      expectedResult: "note",
      testsRun: [],
      testsFailed: [],
      testsNotRun: [],
      blockers: [],
      reserves: [],
      limits: [],
      repository: attached.repo.fullName,
      branchUsed: "qualif/c4",
      workSha,
      handoffCommitSha: handoffSha,
      handoffPath: "docs/handoff.md",
      manifestPath: "docs/manifest.json",
      absences: [],
      sdkRunId: runId,
      baseSha: attached.baseSha,
    }),
  );
  return { ready, workSha, handoffSha };
}

describe("C4 triple restitution", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    process.env.SFIA_AUTONOMOUS_NORA_AVIS = "0";
    process.env.SFIA_CURSOR_WORKSPACE_ROOT = mkdtempSync(join(tmpdir(), "sfia-c4-ws-"));
  });

  afterEach(() => {
    __resetScriptedCursorRunsForTests();
    tripleRestitutionTestHooks.beforeGitRead = null;
    delete process.env.SFIA_CURSOR_SCRIPTED_TERMINAL;
    delete process.env.SFIA_CURSOR_SCRIPTED_PHASED;
  });

  it("collects the three objects after Oui without D8, Nora or a second send", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    const workSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/note.md": "note scripted",
    });
    const handoffSha = scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/handoff.md": handoffMarkdown(),
      "docs/manifest.json": JSON.stringify({
        format: "sfia.cursor.collection-manifest",
        version: "v1",
        entries: [
          {
            kind: "production",
            role: "note",
            attemptId: ready.attemptId,
            repository: attached.repo.fullName,
            branch: "qualif/c4",
            commit: workSha,
            path: "docs/note.md",
            nativeRef: null,
            availability: "published",
            contentFingerprint: null,
            absenceReason: null,
          },
        ],
      }),
    });
    scriptedPutTree(ready.seeded.pilotId, attached.repo.fullName, "qualif/c4", {
      "docs/later.md": "branche avancée",
    });
    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
      JSON.stringify({
        format: "sfia.cursor.sdk-report",
        version: "v1",
        projectId: ready.seeded.projectId,
        interventionId: ready.contract.interventionId,
        contractId: ready.contract.id,
        contractVersion: ready.contract.version,
        contractFingerprint: ready.contract.fingerprint,
        attemptId,
        summary: "Note publiée.",
        done: ["docs/note.md"],
        notDone: [],
        declaredVerdict: "terminé",
        expectedResult: "note",
        testsRun: [],
        testsFailed: [],
        testsNotRun: [],
        blockers: [],
        reserves: [],
        limits: [],
        repository: attached.repo.fullName,
        branchUsed: "qualif/c4",
        workSha,
        handoffCommitSha: handoffSha,
        handoffPath: "docs/handoff.md",
        manifestPath: "docs/manifest.json",
        absences: [],
        sdkRunId: runId,
        baseSha: attached.baseSha,
      }),
    );
    const before = getScriptedMutationCounts(ready.seeded.pilotId, attached.repo.fullName);
    const dispatched = await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(dispatched.status).toBe("COMPLETED");
    expect(readScriptedTransmission(ready.attemptId)).toContain(ready.contract.fingerprint);
    const after = getScriptedMutationCounts(ready.seeded.pilotId, attached.repo.fullName);
    expect(after.putFileContents).toBe(before.putFileContents);
    expect(after.createBranch).toBe(before.createBranch);
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson) as CursorLiveProjection;
    expect(live.sdkOriginalReport?.originalText).toContain(ready.attemptId);
    expect(live.sdkOriginalReport?.contentFingerprint).toMatch(/^[0-9a-f]{64}$/);
    expect(live.tripleRestitution?.sdk.availability).toBe("received");
    expect(live.tripleRestitution?.handoff.availability).toBe("accessible");
    expect(live.tripleRestitution?.handoff.commitSha).toBe(handoffSha);
    expect(live.tripleRestitution?.productions.availability).toBe("publication_observed");
    expect(live.tripleRestitution?.productions.commitSha).toBe(workSha);
    expect(live.tripleRestitution?.productions.bounded).toBe(true);
    expect(live.tripleRestitution?.manifestAvailability).toBe("received");
    const qual = (
      await db
        .select()
        .from(realizationQualifications)
        .where(eq(realizationQualifications.attemptId, ready.attemptId))
        .limit(1)
    )[0];
    expect(qual).toBeFalsy();
    const handoff = (
      await db.select().from(realizationHandoffs).where(eq(realizationHandoffs.attemptId, ready.attemptId)).limit(1)
    )[0];
    expect(handoff?.reportMarkdown).toContain("## Identification");
    const again = await collectTripleRestitution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(again.dispatchCalls).toBe(0);
    expect(again.noraCalled).toBe(false);
    expect(again.qualificationId).toBeNull();
    expect(readScriptedTransmission(ready.attemptId)).toBeTruthy();
  });

  it("keeps the SDK report when the handoff commit is not observed", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    __setScriptedResultFactoryForTests(({ attemptId, runId }) =>
      JSON.stringify({
        format: "sfia.cursor.sdk-report",
        version: "v1",
        projectId: ready.seeded.projectId,
        interventionId: ready.contract.interventionId,
        contractId: ready.contract.id,
        contractVersion: ready.contract.version,
        contractFingerprint: ready.contract.fingerprint,
        attemptId,
        summary: "Publication déclarée.",
        done: [],
        notDone: ["publication"],
        declaredVerdict: "partiel",
        expectedResult: "note",
        testsRun: [],
        testsFailed: [],
        testsNotRun: [],
        blockers: [],
        reserves: [],
        limits: [],
        repository: attached.repo.fullName,
        branchUsed: null,
        workSha: "d".repeat(40),
        handoffCommitSha: "e".repeat(40),
        handoffPath: "docs/handoff.md",
        manifestPath: "docs/manifest.json",
        absences: ["manifeste non publié"],
        sdkRunId: runId,
      }),
    );
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson) as CursorLiveProjection;
    expect(live.tripleRestitution?.sdk.availability).toBe("received");
    expect(live.tripleRestitution?.handoff.availability).toBe("not_observed");
    expect(live.tripleRestitution?.productions.availability).toBe("publication_declared");
    expect(live.sdkOriginalReport?.originalText).toContain("Publication déclarée");
  });

  it("does not read Git from a non-JSON or mismatched report", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const prose = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const proseLive = JSON.parse(prose.resultJson) as CursorLiveProjection;
    expect(proseLive.tripleRestitution?.sdk.availability).toBe("format_incomplete");
    expect(proseLive.tripleRestitution?.handoff.availability).not.toBe("accessible");

    const other = await readyContract(await attachedProject());
    __setScriptedResultFactoryForTests(({ runId }) =>
      JSON.stringify({
        format: "sfia.cursor.sdk-report",
        version: "v1",
        projectId: "prj_other",
        interventionId: ready.contract.interventionId,
        contractId: other.contract.id,
        contractVersion: other.contract.version,
        contractFingerprint: other.contract.fingerprint,
        attemptId: "att_other",
        summary: "autre tentative",
        done: [],
        notDone: [],
        declaredVerdict: "déclaré",
        expectedResult: "x",
        testsRun: [],
        testsFailed: [],
        testsNotRun: [],
        blockers: [],
        reserves: [],
        limits: [],
        repository: "other/repo",
        branchUsed: null,
        workSha: null,
        handoffCommitSha: null,
        handoffPath: "../etc/passwd",
        manifestPath: "https://example.invalid/manifest.json",
        absences: [],
        sdkRunId: runId,
      }),
    );
    await dispatchCursorExecution({
      pilotId: other.seeded.pilotId,
      projectId: other.seeded.projectId,
      attemptId: other.attemptId,
    });
    const mismatched = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, other.attemptId)).limit(1))[0]!
        .resultJson,
    ) as CursorLiveProjection;
    expect(mismatched.tripleRestitution?.sdk.availability).toBe("incoherent");
    expect(mismatched.tripleRestitution?.handoffMarkdown ?? null).toBeNull();
  });

  it("refuses an expired owner and a real provider without a new send", async () => {
    const attached = await attachedProject();
    const ready = await readyContract(attached);
    __setScriptedResultFactoryForTests(() => "api_key=do-not-store-this-token");
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    const row = (
      await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1)
    )[0]!;
    const live = JSON.parse(row.resultJson) as CursorLiveProjection & {
      restitutionOwnerToken?: string;
      restitutionVersion?: number;
    };
    expect(live.sdkOriginalReport?.originalText ?? null).toBeNull();
    expect(live.sdkOriginalReport?.secretRestricted).toBe(true);
    expect(JSON.stringify(live)).not.toContain("do-not-store-this-token");
    const refused = await persistCollectionMerge({
      attemptId: ready.attemptId,
      ownerToken: "rst_expired",
      expectedVersion: live.restitutionVersion ?? 1,
      patch: { lastActivitySummary: "écrasé" },
    });
    expect(refused).toBe(false);
    process.env.STUDIO_GITHUB_PROVIDER = "real";
    const blocked = await collectTripleRestitution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    expect(blocked.reason).toBe("CURSOR_OR_GITHUB_REAL_FORBIDDEN");
    expect(blocked.dispatchCalls).toBe(0);
  });

  it("keeps the acquired report when two collections overlap", async () => {
    const attached = await attachedProject();
    const { ready } = await dispatchedNominal(attached);
    await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    let release!: () => void;
    let entered!: () => void;
    const enteredGate = new Promise<void>((resolve) => {
      entered = resolve;
    });
    const releaseGate = new Promise<void>((resolve) => {
      release = resolve;
    });
    tripleRestitutionTestHooks.beforeGitRead = () => {
      entered();
      return releaseGate;
    };
    const first = collectTripleRestitution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    await enteredGate;
    const second = await collectTripleRestitution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    release();
    const winner = await first;
    expect(winner.ran).toBe(true);
    expect(winner.dispatchCalls).toBe(0);
    expect(second.reason).toBe("COLLECTION_CLAIM_HELD");
    expect(second.dispatchCalls).toBe(0);
    expect(second.noraCalled).toBe(false);
    const live = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!
        .resultJson,
    ) as CursorLiveProjection;
    expect(live.sdkOriginalReport?.originalText).toContain(ready.attemptId);
    expect(live.tripleRestitution?.handoff.availability).toBe("accessible");
    const handoffs = await db
      .select()
      .from(realizationHandoffs)
      .where(eq(realizationHandoffs.attemptId, ready.attemptId));
    expect(handoffs).toHaveLength(1);
    const quals = await db
      .select()
      .from(realizationQualifications)
      .where(eq(realizationQualifications.attemptId, ready.attemptId));
    expect(quals).toHaveLength(0);
  });

  it("keeps the SDK report when the repository is detached during collection", async () => {
    const attached = await attachedProject();
    const { ready } = await dispatchedNominal(attached);
    tripleRestitutionTestHooks.beforeGitRead = async () => {
      await detachProjectLink(ready.seeded.pilotId, ready.seeded.projectId, attached.linkId);
    };
    const dispatched = await dispatchCursorExecution({
      pilotId: ready.seeded.pilotId,
      projectId: ready.seeded.projectId,
      attemptId: ready.attemptId,
    });
    expect(dispatched.status).toBe("COMPLETED");
    const live = JSON.parse(
      (await db.select().from(effectAttempts).where(eq(effectAttempts.id, ready.attemptId)).limit(1))[0]!
        .resultJson,
    ) as CursorLiveProjection;
    expect(live.sdkOriginalReport?.originalText).toContain(ready.attemptId);
    expect(live.tripleRestitution?.handoff.availability).toBe("inaccessible");
    expect(live.tripleRestitution?.handoffMarkdown ?? null).toBeNull();
    const quals = await db
      .select()
      .from(realizationQualifications)
      .where(eq(realizationQualifications.attemptId, ready.attemptId));
    expect(quals).toHaveLength(0);
  });
});
```

### Fichier créé — `projects/sfia-studio-next/web/tests/unit/ml5-c4-restitution-format.test.ts`

```
import { describe, expect, it } from "vitest";
import {
  INVALID_SDK_REPORT_EXAMPLES,
  VALID_SDK_REPORT_EXAMPLE,
  handoffHeadingGaps,
  validateManifestText,
  validateSdkReportText,
} from "@/domains/execution/restitution-format";
import { sdkOriginalFromAdapterText } from "@/domains/execution/triple-restitution";

describe("restitution format v1", () => {
  it("accepts the canonical example and rejects prose, format and missing identity", () => {
    expect(validateSdkReportText(JSON.stringify(VALID_SDK_REPORT_EXAMPLE)).ok).toBe(true);
    const prose = validateSdkReportText(INVALID_SDK_REPORT_EXAMPLES.prose);
    const wrong = validateSdkReportText(INVALID_SDK_REPORT_EXAMPLES.wrongFormat);
    const missing = validateSdkReportText(INVALID_SDK_REPORT_EXAMPLES.missingAttempt);
    expect(prose.ok).toBe(false);
    expect(wrong.ok).toBe(false);
    expect(missing.ok).toBe(false);
    if (!prose.ok) expect(prose.kind).toBe("not_json");
    if (!wrong.ok) expect(wrong.kind).toBe("rejected");
    if (!missing.ok) expect(missing.kind).toBe("incomplete");
  });

  it("does not treat a declared manifest availability as a Studio observation", () => {
    const manifest = validateManifestText(
      JSON.stringify({
        format: "sfia.cursor.collection-manifest",
        version: "v1",
        entries: [
          {
            kind: "production",
            role: "note",
            attemptId: "att_example",
            repository: "acme/docs",
            branch: "qualif/c4",
            commit: "b".repeat(40),
            path: "docs/note.md",
            nativeRef: null,
            availability: "published",
            contentFingerprint: null,
            absenceReason: null,
          },
        ],
      }),
    );
    expect(manifest.ok).toBe(true);
    if (manifest.ok) expect(manifest.value.entries[0]?.availability).toBe("published");
  });

  it("keeps a secret out of the consultable original", () => {
    const frozen = sdkOriginalFromAdapterText({
      text: "api_key=super-secret-value",
      attemptId: "att_example",
      mode: "SCRIPTED",
    });
    expect(frozen?.secretRestricted).toBe(true);
    expect(frozen?.originalText).toBeNull();
    expect(frozen?.contentFingerprint).toMatch(/^[0-9a-f]{64}$/);
    expect(JSON.stringify(frozen)).not.toContain("super-secret-value");
  });

  it("reports a missing handoff heading without inventing it", () => {
    expect(handoffHeadingGaps("## Identification\n")).toContain("Objectif et périmètre autorisé");
  });
});
```

### Diff des fichiers modifiés entre a33f9d4e et 8f2560b9

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
index dcb0dc15..0db76566 100644
--- a/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
+++ b/projects/sfia-studio-next/architecture-technique/qualification-ecarts-cognition-transverse-et-execution-cursor-ml5.md
@@ -1648,3 +1648,7 @@ Le mandat Git de restitution n'est plus nul seulement parce que la branche et le
 ## 18.14.13. C3 — observation durable sans second envoi

 `cursor-live-supervisor` reste le seul observateur. Il démarre pour une tentative SCRIPTED non terminale. `MAX_TICKS` n'interrompt plus la surveillance. Le backoff espace les tentatives après une erreur, sans déclarer la réalisation terminée. `commitProviderCall` décide l'appel sous verrou de ligne. `mergeAttemptProjection` conserve le payload, l'empreinte, la demande STOP, le terminal établi et les transitions déterminantes. Les observations répétitives sont les seules à être bornées. `stopCursorRun` et `observeLiveCursorRun` refusent le mode LIVE avant tout import utile du SDK. Le SDK 1.4.2 expose `Agent.getRun`, `run.status`, `run.cancel` et `run.stream`. Aucun de ces appels n'a été exécuté en LIVE. Un run SCRIPTED tenu en mémoire n'est pas restauré après la perte du processus.
+
+## 18.14.14. C4 — collecte des trois objets sans qualification
+
+`collectTripleRestitution` est le raccordement de collecte du propriétaire existant. Il fige le texte retourné par l'adaptateur, valide le JSON v1 sans extraire d'identité d'un texte libre, puis lit le handoff et les productions par `readGitCommit`, `readGitFile` et `compareGitRefs`. La comparaison reste bornée et sans hunks. Le dépôt doit être celui du contrat et rester rattaché. Un fournisseur GitHub REAL est refusé avant lecture. Le claim et l'écriture repartent de la ligne verrouillée. Le pipeline historique D8/Nora reste appelable explicitement. Il n'est plus déclenché par la fin observée ni par la reprise d'une collecte C4.
diff --git a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
index ba3be6ce..6c547f0e 100644
--- a/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
+++ b/projects/sfia-studio-next/conception-fonctionnelle/preparation-cognitive-et-realisation-technique-gouvernee.md
@@ -803,3 +803,9 @@ Le Pilote inspecte le contrat, confirme Oui, et Studio transmet ce contrat. Le t
 **Constat de construction du 30 novembre 2026, sur la branche produit.**

 Le Pilote retrouve la tentative après avoir quitté l'écran. Studio continue d'observer sans le navigateur. L'état affiché distingue l'autorisation, la transmission, la prise en charge, l'indisponibilité de l'observation, l'arrêt demandé et l'arrêt confirmé. Une fin de run n'est pas une conformité. Une demande d'arrêt est enregistrée avant l'appel, et elle n'efface pas les faits déjà acquis. Réconcilier ne renvoie pas le contrat. Si l'arrêt est enregistré avant que l'appel fournisseur soit engagé, cet appel n'a pas lieu. Une observation réussie rafraîchit la date de dernière observation. Une fin déjà observée n'est pas réécrite par un arrêt tardif.
+
+## 19.12. Complément C4 — trois restitutions consultables
+
+**Constat de construction du 30 novembre 2026, sur la branche produit.**
+
+Après une fin, un arrêt confirmé ou un échec établi, Studio conserve le retour SDK original et son empreinte. Il lit le Review Handoff et les productions au commit indiqué, dans le dépôt autorisé, sans prendre le contenu courant d'une branche. Un objet manquant ne fait pas disparaître les autres. Actualiser la collecte relit les pièces manquantes. Elle ne renvoie pas le contrat, ne publie pas et ne déclenche ni qualification D8 ni avis Nora. Trois objets disponibles ne signifient pas que la réalisation est conforme.
diff --git a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
index fcd06045..00f66449 100644
--- a/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
+++ b/projects/sfia-studio-next/construction/contrat-acceptation-cognition-et-realisation-gouvernee.md
@@ -181,3 +181,7 @@ T-03 est qualifié pour le contrat intégral remis à l'adaptateur SCRIPTED. Il
 ## 9. Fait C3 du 30 novembre 2026

 T-04, T-05 et T-06 sont exercés en SCRIPTED pour la supervision, le STOP et la réconciliation sans nouvel envoi. Le correctif prouve le démarrage du superviseur, plus de 800 ticks, le backoff, la fraîcheur rétablie, le STOP avant l'appel et la fin naturelle concurrente. Ils ne sont pas REAL PROVEN. CA-05, CA-09 et CA-10 couvrent ce parcours de contrôle. La collecte C4 et la qualification LIVE C5 restent hors cycle. La conformité ML5 n'est pas déclarée.
+
+## 10. Fait C4 du 30 novembre 2026
+
+CA-06, CA-09 et CA-10 couvrent la réception SCRIPTED des trois objets, leurs disponibilités séparées et la reprise de collecte sans nouvel envoi. T-07 et T-08 ne sont pas qualifiés comme dossier D8 : la collecte ne certifie pas les déclarations. T-09 reste hors cycle. Les réserves C3 avant tout effet C5 sont inchangées. La conformité ML5 n'est pas déclarée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index e22fc17d..ce00c2de 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,15 @@
+## delivery_id: DELIV-2026-11-30-ML5-C4-TRIPLE-RESTITUTION
+
+- **date_local**: 2026-11-30 (Europe/Paris)
+- **lane**: DEV only — C4, triple restitution et consultation
+- **branch**: `sfia/next-ml5-integrated-delivery-20261123`
+- **HEAD_base**: `a33f9d4e70eaff026e951b1bd24c3f79cd1b6df3`
+- **commit**: `feat(next): collect the three Cursor restitutions without a new send` — SHA exact consigné dans le Review Pack
+- **schema_revision**: inchangé, `031_realization_continuity_operations`. Aucune migration.
+- **runtime**: DEV `127.0.0.1:3100`, build consigné dans le Review Pack. Cursor et GitHub SCRIPTED. RECETTE inchangée.
+- **scope**: rapport SDK original, Review Handoff Git, productions au workSha, reprise de collecte sans dispatch, sans D8 ni Nora
+- **classe**: NO RELEASE · `0.0.0-dev` · CI NOT RUN — BY MANDATE · RECETTE non déployée
+
 ## delivery_id: DELIV-2026-11-29-ML5-REALIZATION-LANGUAGE-UX-DEV

 - **date_local**: 2026-11-29 (Europe/Paris)
diff --git a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
index 62dce3d6..a77969c5 100644
--- a/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
+++ b/projects/sfia-studio-next/construction/ml5-as-built-cursor-realization.md
@@ -219,3 +219,7 @@ Le superviseur démarre après un dispatch SCRIPTED non terminal. Il observe le

 L'issue d'un STOP est décidée sur la ligne verrouillée. Une fin naturelle ou un échec déjà établi n'est pas remplacé. `observationFreshAt` est posé après une observation réussie et l'état redevient courant après une indisponibilité. Les faits de transmission, de prise en charge, d'activité, de blocage déclaré, de fin et d'échec sont enregistrés quand ils existent. Les observations répétitives sont bornées. Les transitions déterminantes ne sont pas retirées pour respecter le plafond de 40. `attemptSituation` n'a plus qu'un propriétaire.

+## C4 — triple restitution
+
+Le retour de l'adaptateur est figé dans `sdkOriginalReport` avant les lectures Git. Un secret détecté retire le texte consultable et conserve l'empreinte. Le JSON v1 est validé strictement. Une prose n'est pas analysée pour en extraire des références. Le Review Handoff est lu au commit déclaré, dans le dépôt autorisé, et n'est pas remplacé ensuite. Les productions sont observées au `workSha`, même si la branche a avancé. La comparaison Git est bornée et sans hunks. La collecte automatique ne qualifie pas D8 et n'appelle pas Nora.
+
diff --git a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
index 0852164e..5c943595 100644
--- a/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
+++ b/projects/sfia-studio-next/construction/ml5-registre-couverture-et-revue-developpement.md
@@ -661,3 +661,18 @@ Les statuts C3-02, C3-03, C3-04, C3-07 et C3-11 ci-dessus sont ceux du correctif
 | B03 | TENU | transaction `FOR UPDATE` | fin naturelle concurrente, observation tardive, snapshot tardif | — | — |
 | B04 | TENU | observations de transmission, prise en charge, activité, fin ; `observationFreshAt` | fraîcheur rétablie ; faits déterminants conservés | Blocage seulement s'il est déclaré par la fixture. | — |
 | B05 | TENU | superviseur réel et adaptateur SCRIPTED | 801 ticks, backoff, récupération, fin | Horloge contrôlée, pas 40 minutes murales. | — |
+
+## 15. C4 — triple restitution, 30 novembre 2026
+
+Les 99 exigences ML5 ne sont pas requalifiées. T-07 et T-08 ne deviennent pas un dossier D8. A4.14 est un raccordement disponible, sans qualification nouvelle.
+
+| Exigence | Statut | Propriétaire | Preuve | Réserve | Sortie |
+|---|---|---|---|---|---|
+| C4-01 à C4-04 | TENU | `restitution-format`, `sdkOriginalReport` | JSON v1, prose refusée, empreinte, secret non exposé | Le SDK LIVE n'a pas produit de JSON natif. | C5 |
+| C4-05 à C4-08 | TENU | `collectTripleRestitution`, lectures D9 | handoff au commit, productions au workSha, dépôt non autorisé refusé | Comparaison sans hunks. Run scripté non restauré après perte du processus. | C5 |
+| C4-09 à C4-13 | TENU | états indépendants, claim et fusion verrouillée | partiel, reprise, deux collectes, owner expiré, révocation, REAL refusé | Pas de nouvelle table. Unicité du handoff conservée. | — |
+| C4-14 | TENU | fin observée appelle la collecte seule | aucune qualification après dispatch C4 | Le pipeline D8 historique reste explicite. | Lot 3 |
+| C4-15 | PARTIEL | trois lignes sur la surface existante | libellés et rapport original | Comparaison graphique en RECETTE. | RECETTE |
+| C4-16 | TENU | chaîne SCRIPTED C1–C4 | Oui, transmission, fin, trois objets | Préconditions C3 et C5 inchangées. Pas de GO C5. | C5 |
+| A4.1 à A4.13 | TENU pour la réception SCRIPTED | mêmes propriétaires | tests C4 | Pas une preuve REAL. | C5 |
+| A4.14 | RACCORDÉ | fonction historique conservée, non déclenchée | C21 explicite sans avis LIVE | Qualification D8 et analyse Nora non construites ici. | Lots 3 et 4 |
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index 907de537..da406460 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -56,6 +56,35 @@ type AttemptRow = {
       observedAt?: string;
       mode?: string;
     }>;
+    sdkOriginalReport?: {
+      originalText?: string | null;
+      contentFingerprint?: string;
+      receivedAt?: string;
+      parseStatus?: string;
+      parseErrors?: string[];
+      secretRestricted?: boolean;
+      mode?: string;
+    } | null;
+    tripleRestitution?: {
+      sdk: { availability: string; reason?: string | null; provenance?: string };
+      handoff: {
+        availability: string;
+        reason?: string | null;
+        commitSha?: string | null;
+        path?: string | null;
+        repository?: string | null;
+        provenance?: string;
+      };
+      productions: {
+        availability: string;
+        reason?: string | null;
+        commitSha?: string | null;
+        repository?: string | null;
+        bounded?: boolean;
+        provenance?: string;
+      };
+      handoffMarkdown?: string | null;
+    } | null;
   };
   plan: {
     contractId: string;
@@ -95,6 +124,24 @@ type ContractRow = {
   createdAt?: string;
 };

+function restitutionAvailabilityLabel(value: string | undefined): string {
+  const labels: Record<string, string> = {
+    expected: "attendu",
+    not_received: "non reçu",
+    received: "reçu",
+    format_incomplete: "format incomplet",
+    not_observed: "non observé",
+    accessible: "accessible",
+    inaccessible: "inaccessible",
+    publication_declared: "publication déclarée",
+    publication_observed: "publication distante observée",
+    incoherent: "incohérent",
+    rejected: "rejeté",
+    collecting: "collecte en cours",
+  };
+  return labels[value ?? ""] ?? "non reçu";
+}
+
 export function CursorRealizationSurface(props: {
   projectId: string;
   projectName?: string | null;
@@ -592,6 +639,19 @@ export function CursorRealizationSurface(props: {
     }
   }

+  async function refreshCollection(attemptId: string) {
+    setBusy(true);
+    try {
+      await fetch(
+        `/api/projects/${props.projectId}/realization/attempts/${attemptId}/restitution`,
+        { method: "POST" },
+      );
+      await reload();
+    } finally {
+      setBusy(false);
+    }
+  }
+
   /** C11 — requalify is an explicit Pilot act, never silent on openBilan. */
   async function confirmRequalify() {
     if (!pendingRequalify?.handoffId) {
@@ -1390,6 +1450,30 @@ export function CursorRealizationSurface(props: {
                           {item.mode ? ` · ${item.mode}` : ""}
                         </li>
                       ))}
+                      <li data-testid="restitution-sdk">
+                        Rapport SDK · {restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.sdk.availability)}
+                        {focusAttempt.live.tripleRestitution?.sdk.reason
+                          ? ` · ${focusAttempt.live.tripleRestitution.sdk.reason}`
+                          : ""}
+                      </li>
+                      <li data-testid="restitution-handoff">
+                        Review Handoff Git · {restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.handoff.availability)}
+                        {focusAttempt.live.tripleRestitution?.handoff.commitSha
+                          ? ` · ${focusAttempt.live.tripleRestitution.handoff.commitSha.slice(0, 12)}`
+                          : ""}
+                        {focusAttempt.live.tripleRestitution?.handoff.path
+                          ? ` · ${focusAttempt.live.tripleRestitution.handoff.path}`
+                          : ""}
+                      </li>
+                      <li data-testid="restitution-productions">
+                        Productions Git · {restitutionAvailabilityLabel(focusAttempt.live.tripleRestitution?.productions.availability)}
+                        {focusAttempt.live.tripleRestitution?.productions.commitSha
+                          ? ` · ${focusAttempt.live.tripleRestitution.productions.commitSha.slice(0, 12)}`
+                          : ""}
+                        {focusAttempt.live.tripleRestitution?.productions.bounded
+                          ? " · comparaison bornée"
+                          : ""}
+                      </li>
                       <li>
                         Dernière activité :{" "}
                         {attemptActivityLabel(
@@ -1405,6 +1489,26 @@ export function CursorRealizationSurface(props: {
                         <li key={l}>{l}</li>
                       ))}
                     </ul>
+                    {focusAttempt.live.sdkOriginalReport?.originalText ? (
+                      <details data-testid="sdk-original-report">
+                        <summary>Rapport SDK original</summary>
+                        <pre>{focusAttempt.live.sdkOriginalReport.originalText}</pre>
+                      </details>
+                    ) : null}
+                    {focusAttempt.live.tripleRestitution?.handoffMarkdown ? (
+                      <details data-testid="git-handoff-report">
+                        <summary>Review Handoff lu au commit</summary>
+                        <pre>{focusAttempt.live.tripleRestitution.handoffMarkdown}</pre>
+                      </details>
+                    ) : null}
+                    <button
+                      type="button"
+                      className="btn secondary"
+                      data-testid={`attempt-refresh-collection-${focusAttempt.attemptId}`}
+                      onClick={() => void refreshCollection(focusAttempt.attemptId)}
+                    >
+                      Actualiser la collecte
+                    </button>
                   </div>
                 ) : (
                   <section className="fig-exec-situation" data-testid="execution-tentatives">
diff --git a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
index fe27b510..4065b4e7 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/attempt-observation.ts
@@ -3,7 +3,7 @@
  * A tick, a heartbeat, or an unqualified delta is not a business activity.
  */

-import type { CursorLiveProjection } from "./types";
+import type { CursorLiveProjection, RestitutionObjectState, TripleRestitution } from "./types";

 export type AttemptObservation = {
   key: string;
@@ -98,10 +98,51 @@ export function mergeAttemptProjection(
     restitutionHandoffId: patch.restitutionHandoffId ?? previous.restitutionHandoffId,
     restitutionQualificationId:
       patch.restitutionQualificationId ?? previous.restitutionQualificationId,
+    restitutionCollectionMode:
+      patch.restitutionCollectionMode ?? previous.restitutionCollectionMode,
+    sdkOriginalReport: previous.sdkOriginalReport ?? patch.sdkOriginalReport,
+    tripleRestitution: mergeTripleRestitution(previous.tripleRestitution, patch.tripleRestitution),
     observations: boundObservations(observations),
   };
 }

+const STRONG_AVAILABILITY = new Set([
+  "received",
+  "accessible",
+  "publication_observed",
+  "rejected",
+  "incoherent",
+  "format_incomplete",
+]);
+
+function mergeObjectState(
+  previous: RestitutionObjectState,
+  patch: RestitutionObjectState,
+): RestitutionObjectState {
+  if (STRONG_AVAILABILITY.has(previous.availability) && !STRONG_AVAILABILITY.has(patch.availability)) {
+    return previous;
+  }
+  return { ...previous, ...patch };
+}
+
+function mergeTripleRestitution(
+  previous: TripleRestitution | null | undefined,
+  patch: TripleRestitution | null | undefined,
+): TripleRestitution | null | undefined {
+  if (!patch) return previous;
+  if (!previous) return patch;
+  return {
+    ...previous,
+    ...patch,
+    sdk: mergeObjectState(previous.sdk, patch.sdk),
+    handoff: mergeObjectState(previous.handoff, patch.handoff),
+    productions: mergeObjectState(previous.productions, patch.productions),
+    handoffMarkdown: previous.handoffMarkdown ?? patch.handoffMarkdown,
+    manifestText: previous.manifestText ?? patch.manifestText,
+    productionRefs: previous.productionRefs?.length ? previous.productionRefs : patch.productionRefs,
+  };
+}
+
 export function attemptSituation(input: {
   status?: string | null;
   mode?: string | null;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
index eca6d57d..ddeb7adb 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
@@ -14,6 +14,7 @@ import {
 import { isClaimActive, readClaim } from "./claim-lease";
 import { continuityTestHooks } from "./realization-continuity";
 import { mergeAttemptProjection, type AttemptObservation } from "./attempt-observation";
+import { sdkOriginalFromAdapterText } from "./triple-restitution";
 import { instructionFingerprint, transmissionFingerprint } from "./technical-contract-fingerprint";
 import { projectCursorTransmission, projectIntegralContract, technicalContractFromRow } from "./technical-contract";
 import { resolveCursorWorkspace } from "./workspace-resolver";
@@ -1306,6 +1307,13 @@ export async function dispatchCursorExecution(input: {
     throw e;
   }

+  const sdkOriginal = sdkOriginalFromAdapterText({
+    text: dispatched.resultText,
+    attemptId: row.id,
+    mode: "SCRIPTED",
+    agentId: dispatched.agentId,
+    runId: dispatched.runId,
+  });
   const nextLive: CursorLiveProjection = {
     sendRequestedAt: dispatched.sendRequestedAt ?? sendRequestedAt,
     ackReceivedAt: dispatched.ackReceivedAt,
@@ -1315,7 +1323,8 @@ export async function dispatchCursorExecution(input: {
     lastActivitySummary: dispatched.lastActivitySummary,
     terminalStatus: dispatched.terminalStatus,
     reportStatus: "EXPECTED",
-    reportMarkdown: dispatched.resultText ?? null,
+    reportMarkdown: sdkOriginal?.secretRestricted ? null : dispatched.resultText ?? null,
+    sdkOriginalReport: sdkOriginal,
     transmissionText,
     transmissionFingerprint: transmissionFp,
     limits: dispatched.limits,
@@ -1394,18 +1403,14 @@ export async function dispatchCursorExecution(input: {
   // C21 — if send already terminal (SCRIPTED finish / LIVE wait), collect autonomously.
   if (terminal) {
     try {
-      const { runAutonomousRestitutionAfterTerminal } = await import(
-        "./cursor-autonomous-restitution"
-      );
-      await runAutonomousRestitutionAfterTerminal({
+      const { collectTripleRestitution } = await import("./triple-restitution");
+      await collectTripleRestitution({
         pilotId: input.pilotId,
         projectId: input.projectId,
         attemptId: row.id,
-        attachNoraCognitive:
-          (process.env.SFIA_AUTONOMOUS_NORA_AVIS || "").trim() === "1",
       });
     } catch {
-      /* restitution must not fail dispatch ACK path */
+      /* collection must not fail the observed terminal */
     }
   }

@@ -1581,6 +1586,18 @@ export async function requestStopCursorExecution(input: {
       .where(eq(effectAttempts.id, row.id));
     return { status: nextStatus, live: next, confirmed, natural: false };
   });
+  if (stored.confirmed) {
+    try {
+      const { collectTripleRestitution } = await import("./triple-restitution");
+      await collectTripleRestitution({
+        pilotId: input.pilotId,
+        projectId: input.projectId,
+        attemptId: row.id,
+      });
+    } catch {
+      /* collection must not hide the confirmed stop */
+    }
+  }
   if (stored.natural) {
     return {
       attemptId: row.id,
@@ -1723,6 +1740,15 @@ export async function reconcileCursorExecution(input: {
           resultJson: JSON.stringify({
             ...nextLive,
             reportMarkdown: advanced.resultText,
+            sdkOriginalReport:
+              nextLive.sdkOriginalReport ??
+              sdkOriginalFromAdapterText({
+                text: advanced.resultText,
+                attemptId: row.id,
+                mode: "SCRIPTED",
+                agentId: nextLive.agentId,
+                runId: nextLive.runId,
+              }),
           }),
           status: "COMPLETED",
           release: true,
@@ -1733,24 +1759,29 @@ export async function reconcileCursorExecution(input: {
           {
             ...nextLive,
             reportMarkdown: advanced.resultText,
+            sdkOriginalReport:
+              nextLive.sdkOriginalReport ??
+              sdkOriginalFromAdapterText({
+                text: advanced.resultText,
+                attemptId: row.id,
+                mode: "SCRIPTED",
+                agentId: nextLive.agentId,
+                runId: nextLive.runId,
+              }),
           },
           { status: "COMPLETED" },
         );
       }
       // C21 — autonomous restitution (handoff→D8→Nora) without manual intermediate POSTs.
       try {
-        const { runAutonomousRestitutionAfterTerminal } = await import(
-          "./cursor-autonomous-restitution"
-        );
-        await runAutonomousRestitutionAfterTerminal({
+        const { collectTripleRestitution } = await import("./triple-restitution");
+        await collectTripleRestitution({
           pilotId: input.pilotId,
           projectId: input.projectId,
           attemptId: row.id,
-          attachNoraCognitive:
-            (process.env.SFIA_AUTONOMOUS_NORA_AVIS || "").trim() === "1",
         });
       } catch {
-        /* restitution must not break reconcile; supervisor will retry */
+        /* collection must not break reconcile */
       }
       return {
         attemptId: row.id,
@@ -1832,18 +1863,14 @@ export async function reconcileCursorExecution(input: {
       }
       // C21 — autonomous restitution after LIVE terminal.
       try {
-        const { runAutonomousRestitutionAfterTerminal } = await import(
-          "./cursor-autonomous-restitution"
-        );
-        await runAutonomousRestitutionAfterTerminal({
+        const { collectTripleRestitution } = await import("./triple-restitution");
+        await collectTripleRestitution({
           pilotId: input.pilotId,
           projectId: input.projectId,
           attemptId: row.id,
-          attachNoraCognitive:
-            (process.env.SFIA_AUTONOMOUS_NORA_AVIS || "").trim() === "1",
         });
       } catch {
-        /* restitution must not break reconcile */
+        /* collection must not break reconcile */
       }
       return {
         attemptId: row.id,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
index cc8bc95b..b28efabb 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-autonomous-restitution.ts
@@ -28,6 +28,7 @@ import {
   qualifyCursorRealization,
   type CriterionEvaluation,
 } from "@/domains/proofs/cursor-qualify";
+import { mergeAttemptProjection } from "./attempt-observation";
 import { readConfinedWorkspaceFile } from "@/domains/proofs/d8-path-confine";
 import {
   staticEvaluateContentAgainstCriterion,
@@ -652,20 +653,6 @@ async function observeLocalGitFactsForAttempt(
   }
 }

-function sqlRestitutionClaimable() {
-  return sql`(
-    ${effectAttempts.resultJson}::jsonb->>'restitutionPipelineStatus' IS NULL
-    OR ${effectAttempts.resultJson}::jsonb->>'restitutionPipelineStatus' IN ('IDLE', 'PARTIAL', 'FAILED')
-    OR (
-      ${effectAttempts.resultJson}::jsonb->>'restitutionPipelineStatus' IN ('COLLECTING', 'QUALIFYING', 'NORA')
-      AND (
-        NULLIF(${effectAttempts.resultJson}::jsonb->>'restitutionLeaseExpiresAt', '') IS NULL
-        OR (${effectAttempts.resultJson}::jsonb->>'restitutionLeaseExpiresAt')::timestamptz <= now()
-      )
-    )
-  )`;
-}
-
 /** Exported for C24 fencing proofs — reclaim after lease expiry. */
 export async function claimRestitutionPipelineAtomic(input: {
   attemptId: string;
@@ -693,46 +680,50 @@ export async function claimRestitutionPipelineAtomic(input: {
   const ownerToken = mintOwnerToken();
   const startedAt = new Date().toISOString();
   const leaseExpiresAt = new Date(Date.now() + RESTITUTION_LEASE_MS).toISOString();
-  const prevVersion = prev.restitutionVersion ?? 0;
-  const nextVersion = prevVersion + 1;
-  const next: LiveWithRestitution = {
-    ...prev,
-    restitutionPipelineStatus: "COLLECTING",
-    restitutionOwnerToken: ownerToken,
-    restitutionStartedAt: startedAt,
-    restitutionLeaseExpiresAt: leaseExpiresAt,
-    restitutionVersion: nextVersion,
-  };
-
-  // CAS on restitutionVersion — concurrent claimants: at most one wins.
-  const updated = await db
-    .update(effectAttempts)
-    .set({
-      resultJson: JSON.stringify(next),
-      updatedAt: new Date(),
-    })
-    .where(
-      and(
-        eq(effectAttempts.id, input.attemptId),
-        sqlRestitutionClaimable(),
-        sql`COALESCE((${effectAttempts.resultJson}::jsonb->>'restitutionVersion')::int, 0) = ${prevVersion}`,
-      ),
-    )
-    .returning({ id: effectAttempts.id, resultJson: effectAttempts.resultJson });
-
-  if (!updated[0]) {
-    return {
-      claimed: false,
-      live: parseLive(current.resultJson),
-      ownerToken: null,
-      version: null,
+  return db.transaction(async (tx) => {
+    const locked = (
+      await tx
+        .select({ resultJson: effectAttempts.resultJson })
+        .from(effectAttempts)
+        .where(eq(effectAttempts.id, input.attemptId))
+        .for("update")
+        .limit(1)
+    )[0];
+    if (!locked) return { claimed: false, live: {}, ownerToken: null, version: null };
+    const prev = parseLive(locked.resultJson);
+    const status = prev.restitutionPipelineStatus;
+    const leaseOpen =
+      Boolean(prev.restitutionLeaseExpiresAt) &&
+      new Date(prev.restitutionLeaseExpiresAt as string).getTime() > Date.now();
+    const busy =
+      (status === "COLLECTING" || status === "QUALIFYING" || status === "NORA") && leaseOpen;
+    if (status === "COMPLETE" || busy) {
+      return { claimed: false, live: prev, ownerToken: null, version: null };
+    }
+    const prevVersion = prev.restitutionVersion ?? 0;
+    const nextVersion = prevVersion + 1;
+    const next = {
+      ...mergeAttemptProjection(prev, {
+        restitutionPipelineStatus: "COLLECTING",
+      }),
+      restitutionOwnerToken: ownerToken,
+      restitutionStartedAt: startedAt,
+      restitutionLeaseExpiresAt: leaseExpiresAt,
+      restitutionVersion: nextVersion,
     };
-  }
-  const live = parseLive(updated[0].resultJson);
-  if (live.restitutionOwnerToken !== ownerToken) {
-    return { claimed: false, live, ownerToken: null, version: null };
-  }
-  return { claimed: true, live, ownerToken, version: nextVersion };
+    const updated = await tx
+      .update(effectAttempts)
+      .set({ resultJson: JSON.stringify(next), updatedAt: new Date() })
+      .where(
+        and(
+          eq(effectAttempts.id, input.attemptId),
+          sql`COALESCE((${effectAttempts.resultJson}::jsonb->>'restitutionVersion')::int, 0) = ${prevVersion}`,
+        ),
+      )
+      .returning({ id: effectAttempts.id, resultJson: effectAttempts.resultJson });
+    if (!updated[0]) return { claimed: false, live: prev, ownerToken: null, version: null };
+    return { claimed: true, live: parseLive(updated[0].resultJson), ownerToken, version: nextVersion };
+  });
 }

 /** Exported for C24 fencing proofs — expired owner must not renew via write. */
@@ -742,35 +733,47 @@ export async function persistPipelineOwned(input: {
   expectedVersion: number;
   live: LiveWithRestitution;
 }): Promise<boolean> {
-  const payload: LiveWithRestitution = {
-    ...input.live,
-    restitutionOwnerToken: input.ownerToken,
-    restitutionVersion: input.expectedVersion,
-    restitutionLeaseExpiresAt: new Date(
-      Date.now() + RESTITUTION_LEASE_MS,
-    ).toISOString(),
-  };
-  // C24 — owner + version + lease required and still valid.
-  // Absent lease does NOT establish authority (refuse NULL / empty).
-  const updated = await db
-    .update(effectAttempts)
-    .set({
-      resultJson: JSON.stringify(payload),
-      updatedAt: new Date(),
-    })
-    .where(
-      and(
-        eq(effectAttempts.id, input.attemptId),
-        sql`${effectAttempts.resultJson}::jsonb->>'restitutionOwnerToken' = ${input.ownerToken}`,
-        sql`COALESCE((${effectAttempts.resultJson}::jsonb->>'restitutionVersion')::int, 0) = ${input.expectedVersion}`,
-        sql`(
-          NULLIF(${effectAttempts.resultJson}::jsonb->>'restitutionLeaseExpiresAt', '') IS NOT NULL
-          AND (${effectAttempts.resultJson}::jsonb->>'restitutionLeaseExpiresAt')::timestamptz > now()
-        )`,
-      ),
-    )
-    .returning({ id: effectAttempts.id });
-  return Boolean(updated[0]);
+  const leaseExpiresAt = new Date(Date.now() + RESTITUTION_LEASE_MS).toISOString();
+  return db.transaction(async (tx) => {
+    const locked = (
+      await tx
+        .select({ resultJson: effectAttempts.resultJson })
+        .from(effectAttempts)
+        .where(eq(effectAttempts.id, input.attemptId))
+        .for("update")
+        .limit(1)
+    )[0];
+    if (!locked) return false;
+    const fresh = parseLive(locked.resultJson);
+    const leaseOpen =
+      Boolean(fresh.restitutionLeaseExpiresAt) &&
+      new Date(fresh.restitutionLeaseExpiresAt as string).getTime() > Date.now();
+    if (
+      fresh.restitutionOwnerToken !== input.ownerToken ||
+      (fresh.restitutionVersion ?? 0) !== input.expectedVersion ||
+      !leaseOpen
+    ) {
+      return false;
+    }
+    const payload = {
+      ...mergeAttemptProjection(fresh, input.live),
+      restitutionOwnerToken: input.ownerToken,
+      restitutionVersion: input.expectedVersion,
+      restitutionLeaseExpiresAt: leaseExpiresAt,
+    };
+    const updated = await tx
+      .update(effectAttempts)
+      .set({ resultJson: JSON.stringify(payload), updatedAt: new Date() })
+      .where(
+        and(
+          eq(effectAttempts.id, input.attemptId),
+          sql`${effectAttempts.resultJson}::jsonb->>'restitutionOwnerToken' = ${input.ownerToken}`,
+          sql`COALESCE((${effectAttempts.resultJson}::jsonb->>'restitutionVersion')::int, 0) = ${input.expectedVersion}`,
+        ),
+      )
+      .returning({ id: effectAttempts.id });
+    return Boolean(updated[0]);
+  });
 }

 /**
@@ -1635,17 +1638,12 @@ export async function resumeIncompleteRestitutions(): Promise<{
       continue;
     }
     if (
-      st === "COLLECTING" ||
       st === "QUALIFYING" ||
       st === "NORA" ||
-      st === "PARTIAL" ||
-      st === "FAILED" ||
-      st == null ||
-      st === "IDLE" ||
-      live.reportStatus === "EXPECTED"
+      live.restitutionQualificationId
     ) {
       try {
-        // Boot resume: collect/qualify without LIVE Nora storms (criteria+avis).
+        // Historical dossiers already in qualification stay on that explicit path.
         const r = await runAutonomousRestitutionAfterTerminal({
           pilotId: row.pilotId,
           projectId: row.projectId,
@@ -1665,6 +1663,21 @@ export async function resumeIncompleteRestitutions(): Promise<{
       } catch {
         /* boot resume must not crash */
       }
+    } else {
+      try {
+        const { collectTripleRestitution } = await import("./triple-restitution");
+        const collected = await collectTripleRestitution({
+          pilotId: row.pilotId,
+          projectId: row.projectId,
+          attemptId: row.id,
+        });
+        if (collected.ran) {
+          resumed += 1;
+          attemptIds.push(row.id);
+        }
+      } catch {
+        /* collection resume must not crash or qualify */
+      }
     }
   }

diff --git a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
index c69abb06..4d666bdb 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
@@ -249,6 +249,7 @@ export function __resetScriptedCursorRunsForTests(): void {
   scriptedRuns.clear();
   scriptedTransmissions.clear();
   scriptedObserveFaultsLeft = null;
+  scriptedResultFactory = null;
 }

 function scriptedHoldCount(): number {
@@ -357,6 +358,20 @@ export function advanceScriptedRunToFinished(attemptId: string): {
   };
 }

+type ScriptedResultFactory = (input: {
+  attemptId: string;
+  instructionFingerprint: string;
+  runId: string;
+  agentId: string;
+}) => string;
+
+let scriptedResultFactory: ScriptedResultFactory | null = null;
+
+/** Test fixture. The product path keeps buildScriptedReport when this is unset. */
+export function __setScriptedResultFactoryForTests(next: ScriptedResultFactory | null): void {
+  scriptedResultFactory = next;
+}
+
 function buildScriptedReport(
   attemptId: string,
   instructionFingerprint: string,
@@ -424,13 +439,23 @@ export async function dispatchCursorRun(
     }
     const agentId = `scripted-agent-${input.attemptId}`;
     const runId = `scripted-run-${input.attemptId}`;
-    const resultText = buildScriptedReport(input.attemptId, input.instructionFingerprint);
+    const resultText = scriptedResultFactory
+      ? scriptedResultFactory({
+          attemptId: input.attemptId,
+          instructionFingerprint: input.instructionFingerprint,
+          runId,
+          agentId,
+        })
+      : buildScriptedReport(input.attemptId, input.instructionFingerprint);
+    const terminalOverride = (process.env.SFIA_CURSOR_SCRIPTED_TERMINAL || "").trim();
+    const scriptedTerminal =
+      terminalOverride === "error" || terminalOverride === "cancelled" ? terminalOverride : "finished";
     const phased =
       isScriptedPhasedMode() || input.waitForTerminal === false;
     scriptedRuns.set(input.idempotencyKey, {
       agentId,
       runId,
-      status: phased ? "running" : "finished",
+      status: phased ? "running" : scriptedTerminal,
       instructionFingerprint: input.instructionFingerprint,
       resultText,
       observationsLeft: phased ? scriptedHoldCount() : 0,
@@ -467,8 +492,8 @@ export async function dispatchCursorRun(
       runObservedAt: sendRequestedAt,
       agentId,
       runId,
-      terminalStatus: "finished",
-      lastActivitySummary: "SCRIPTED_FINISHED",
+        terminalStatus: scriptedTerminal,
+        lastActivitySummary: scriptedTerminal === "finished" ? "SCRIPTED_FINISHED" : "SCRIPTED_TERMINAL",
       resultText,
       limits: ["SCRIPTED_MODE", "NO_REAL_SIDE_EFFECT"],
     };
diff --git a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
index f4d62440..7a276bbc 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/restitution-format.ts
@@ -1,9 +1,13 @@
 /**
  * Technical shape requested with the v1 restitution obligations.
- * The SDK is not shown to guarantee a native JSON response.
- * Parsing and collection belong to a later cycle.
+ * The SDK does not guarantee a native JSON response.
+ * Validation here is syntactic. Correlation and Git observation stay separate.
  */

+export const SDK_REPORT_MAX_BYTES = 256_000;
+export const MANIFEST_MAX_BYTES = 256_000;
+export const HANDOFF_MAX_BYTES = 512_000;
+
 export const RESTITUTION_SDK_REPORT_SHAPE = {
   format: "sfia.cursor.sdk-report",
   version: "v1",
@@ -84,3 +88,267 @@ export function restitutionFormatMarkdown(): string {
     "workSha et handoffCommitSha restent distincts. Le manifeste ne cite pas le SHA du commit qui le contient.",
   ].join("\n");
 }
+
+export type FormatIssueKind =
+  | "not_json"
+  | "not_object"
+  | "too_large"
+  | "incomplete"
+  | "rejected";
+
+export type SdkReportV1 = {
+  format: "sfia.cursor.sdk-report";
+  version: "v1";
+  projectId: string;
+  interventionId: string | null;
+  contractId: string;
+  contractVersion: number;
+  contractFingerprint: string;
+  attemptId: string;
+  summary: string;
+  done: string[];
+  notDone: string[];
+  declaredVerdict: string;
+  expectedResult: string;
+  testsRun: string[];
+  testsFailed: string[];
+  testsNotRun: string[];
+  blockers: string[];
+  reserves: string[];
+  limits: string[];
+  repository: string | null;
+  branchUsed: string | null;
+  workSha: string | null;
+  handoffCommitSha: string | null;
+  handoffPath: string | null;
+  manifestPath: string | null;
+  absences: string[];
+  sdkRunId?: string | null;
+  baseRef?: string | null;
+  baseSha?: string | null;
+};
+
+export type ManifestEntryV1 = {
+  kind: string;
+  role: string;
+  attemptId: string;
+  repository: string | null;
+  branch: string | null;
+  commit: string | null;
+  path: string | null;
+  nativeRef: string | null;
+  availability: string;
+  contentFingerprint: string | null;
+  absenceReason: string | null;
+};
+
+export type ManifestV1 = {
+  format: "sfia.cursor.collection-manifest";
+  version: "v1";
+  entries: ManifestEntryV1[];
+};
+
+export type FormatValidation<T> =
+  | { ok: true; value: T }
+  | { ok: false; kind: FormatIssueKind; errors: string[] };
+
+const SHA40 = /^[0-9a-f]{40}$/i;
+
+function asRecord(value: unknown): Record<string, unknown> | null {
+  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
+  return value as Record<string, unknown>;
+}
+
+function stringOrNull(value: unknown): string | null | undefined {
+  if (value == null) return null;
+  return typeof value === "string" ? value : undefined;
+}
+
+function stringList(value: unknown): string[] | undefined {
+  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) return undefined;
+  return value;
+}
+
+function utf8Size(text: string): number {
+  return new TextEncoder().encode(text).length;
+}
+
+export function validateSdkReportText(text: string): FormatValidation<SdkReportV1> {
+  if (utf8Size(text) > SDK_REPORT_MAX_BYTES) {
+    return { ok: false, kind: "too_large", errors: ["SDK_REPORT_TOO_LARGE"] };
+  }
+  let parsed: unknown;
+  try {
+    parsed = JSON.parse(text);
+  } catch {
+    return { ok: false, kind: "not_json", errors: ["SDK_REPORT_NOT_JSON"] };
+  }
+  const record = asRecord(parsed);
+  if (!record) return { ok: false, kind: "not_object", errors: ["SDK_REPORT_NOT_OBJECT"] };
+  if (record.format !== "sfia.cursor.sdk-report" || record.version !== "v1") {
+    return { ok: false, kind: "rejected", errors: ["SDK_REPORT_FORMAT_REJECTED"] };
+  }
+  const errors: string[] = [];
+  const requiredStrings = [
+    "projectId",
+    "contractId",
+    "contractFingerprint",
+    "attemptId",
+    "summary",
+    "declaredVerdict",
+    "expectedResult",
+  ] as const;
+  for (const key of requiredStrings) {
+    if (typeof record[key] !== "string" || !String(record[key]).trim()) errors.push(`MISSING_${key}`);
+  }
+  if (typeof record.contractVersion !== "number" || !Number.isInteger(record.contractVersion)) {
+    errors.push("MISSING_contractVersion");
+  }
+  if (record.interventionId != null && typeof record.interventionId !== "string") {
+    errors.push("INVALID_interventionId");
+  }
+  for (const key of [
+    "done",
+    "notDone",
+    "testsRun",
+    "testsFailed",
+    "testsNotRun",
+    "blockers",
+    "reserves",
+    "limits",
+    "absences",
+  ] as const) {
+    if (!stringList(record[key])) errors.push(`INVALID_${key}`);
+  }
+  for (const key of [
+    "repository",
+    "branchUsed",
+    "workSha",
+    "handoffCommitSha",
+    "handoffPath",
+    "manifestPath",
+  ] as const) {
+    if (stringOrNull(record[key]) === undefined) errors.push(`INVALID_${key}`);
+  }
+  for (const key of ["sdkRunId", "baseRef", "baseSha"] as const) {
+    if (record[key] !== undefined && stringOrNull(record[key]) === undefined) errors.push(`INVALID_${key}`);
+  }
+  for (const key of ["workSha", "handoffCommitSha", "baseSha"] as const) {
+    const value = stringOrNull(record[key]);
+    if (value && !SHA40.test(value)) errors.push(`INVALID_${key}`);
+  }
+  if (errors.length > 0) return { ok: false, kind: "incomplete", errors };
+  return { ok: true, value: record as unknown as SdkReportV1 };
+}
+
+export function validateManifestText(text: string): FormatValidation<ManifestV1> {
+  if (utf8Size(text) > MANIFEST_MAX_BYTES) {
+    return { ok: false, kind: "too_large", errors: ["MANIFEST_TOO_LARGE"] };
+  }
+  let parsed: unknown;
+  try {
+    parsed = JSON.parse(text);
+  } catch {
+    return { ok: false, kind: "not_json", errors: ["MANIFEST_NOT_JSON"] };
+  }
+  const record = asRecord(parsed);
+  if (!record) return { ok: false, kind: "not_object", errors: ["MANIFEST_NOT_OBJECT"] };
+  if (record.format !== "sfia.cursor.collection-manifest" || record.version !== "v1") {
+    return { ok: false, kind: "rejected", errors: ["MANIFEST_FORMAT_REJECTED"] };
+  }
+  if (!Array.isArray(record.entries)) {
+    return { ok: false, kind: "incomplete", errors: ["MISSING_entries"] };
+  }
+  const entries: ManifestEntryV1[] = [];
+  const errors: string[] = [];
+  record.entries.forEach((item, index) => {
+    const entry = asRecord(item);
+    if (!entry) {
+      errors.push(`INVALID_entry_${index}`);
+      return;
+    }
+    const kind = entry.kind;
+    const role = entry.role;
+    const attemptId = entry.attemptId;
+    const availability = entry.availability;
+    if (typeof kind !== "string" || typeof role !== "string" || typeof attemptId !== "string") {
+      errors.push(`INCOMPLETE_entry_${index}`);
+      return;
+    }
+    if (typeof availability !== "string") {
+      errors.push(`INVALID_availability_${index}`);
+      return;
+    }
+    const nullable = ["repository", "branch", "commit", "path", "nativeRef", "contentFingerprint", "absenceReason"] as const;
+    for (const key of nullable) {
+      if (stringOrNull(entry[key]) === undefined) errors.push(`INVALID_${key}_${index}`);
+    }
+    const commit = stringOrNull(entry.commit);
+    const path = stringOrNull(entry.path);
+    const nativeRef = stringOrNull(entry.nativeRef);
+    if (!(commit && path) && !nativeRef && !stringOrNull(entry.absenceReason)) {
+      errors.push(`UNADDRESSABLE_entry_${index}`);
+    }
+    if (commit && !SHA40.test(commit)) errors.push(`INVALID_commit_${index}`);
+    entries.push({
+      kind,
+      role,
+      attemptId,
+      repository: stringOrNull(entry.repository) ?? null,
+      branch: stringOrNull(entry.branch) ?? null,
+      commit: commit ?? null,
+      path: path ?? null,
+      nativeRef: nativeRef ?? null,
+      availability,
+      contentFingerprint: stringOrNull(entry.contentFingerprint) ?? null,
+      absenceReason: stringOrNull(entry.absenceReason) ?? null,
+    });
+  });
+  if (errors.length > 0) return { ok: false, kind: "incomplete", errors };
+  return {
+    ok: true,
+    value: { format: "sfia.cursor.collection-manifest", version: "v1", entries },
+  };
+}
+
+export function handoffHeadingGaps(markdown: string): string[] {
+  return RESTITUTION_HANDOFF_HEADINGS.filter(
+    (heading) => !new RegExp(`^##\\s+${heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m").test(markdown),
+  );
+}
+
+export const VALID_SDK_REPORT_EXAMPLE: SdkReportV1 = {
+  format: "sfia.cursor.sdk-report",
+  version: "v1",
+  projectId: "prj_example",
+  interventionId: null,
+  contractId: "ctr_example",
+  contractVersion: 1,
+  contractFingerprint: "a".repeat(64),
+  attemptId: "att_example",
+  summary: "Retour scripted.",
+  done: ["lecture"],
+  notDone: [],
+  declaredVerdict: "déclaré terminé",
+  expectedResult: "trois objets",
+  testsRun: [],
+  testsFailed: [],
+  testsNotRun: ["LIVE"],
+  blockers: [],
+  reserves: ["SCRIPTED"],
+  limits: ["pas une conformité"],
+  repository: "local-bare/scripted-restitution",
+  branchUsed: "qualif/restitution",
+  workSha: "b".repeat(40),
+  handoffCommitSha: "c".repeat(40),
+  handoffPath: "restitution/handoff.md",
+  manifestPath: "restitution/manifest.json",
+  absences: [],
+  sdkRunId: "scripted-run-att_example",
+};
+
+export const INVALID_SDK_REPORT_EXAMPLES = {
+  prose: "Rapport libre sans JSON.",
+  wrongFormat: JSON.stringify({ ...VALID_SDK_REPORT_EXAMPLE, format: "other" }),
+  missingAttempt: JSON.stringify({ ...VALID_SDK_REPORT_EXAMPLE, attemptId: "" }),
+};
diff --git a/projects/sfia-studio-next/web/src/domains/execution/types.ts b/projects/sfia-studio-next/web/src/domains/execution/types.ts
index b955ea97..d057526f 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/types.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/types.ts
@@ -160,6 +160,74 @@ export type CursorLiveProjection = {
   observationSuspensionReason?: string | null;
   limits?: string[];
   claim?: unknown;
+  /** Adapter return, frozen at receipt. Never replaced by a workspace file or a Git handoff. */
+  sdkOriginalReport?: SdkOriginalReport | null;
+  /** C4 collection. Distinct from D8 qualification and from Nora's avis. */
+  restitutionCollectionMode?: "C4" | null;
+  tripleRestitution?: TripleRestitution | null;
+};
+
+/** One availability vocabulary for the three restitution objects. */
+export type RestitutionAvailability =
+  | "expected"
+  | "not_received"
+  | "received"
+  | "format_incomplete"
+  | "not_observed"
+  | "accessible"
+  | "inaccessible"
+  | "publication_declared"
+  | "publication_observed"
+  | "incoherent"
+  | "rejected"
+  | "collecting";
+
+export type SdkOriginalReport = {
+  originalText: string | null;
+  contentFingerprint: string;
+  receivedAt: string;
+  provenance: "SDK";
+  mode: "SCRIPTED" | "LIVE";
+  attemptId: string;
+  agentId?: string | null;
+  runId?: string | null;
+  formatExpected: "sfia.cursor.sdk-report/v1";
+  parseStatus: "valid" | "not_json" | "incomplete" | "rejected" | "too_large";
+  parseErrors: string[];
+  secretRestricted?: boolean;
+};
+
+export type RestitutionObjectState = {
+  availability: RestitutionAvailability;
+  provenance: string;
+  reason?: string | null;
+  contentFingerprint?: string | null;
+  receivedAt?: string | null;
+  commitSha?: string | null;
+  blobSha?: string | null;
+  path?: string | null;
+  repository?: string | null;
+  observedAt?: string | null;
+  mode?: "SCRIPTED" | "LIVE" | null;
+  bounded?: boolean;
+};
+
+export type TripleRestitution = {
+  collectedAt?: string | null;
+  sdk: RestitutionObjectState;
+  handoff: RestitutionObjectState;
+  productions: RestitutionObjectState;
+  manifestAvailability?: RestitutionAvailability | null;
+  manifestReason?: string | null;
+  /** First Git markdown actually read. Not replaced on a later refresh. */
+  handoffMarkdown?: string | null;
+  manifestText?: string | null;
+  productionRefs?: Array<{
+    path: string;
+    commitSha: string | null;
+    availability: RestitutionAvailability;
+    reason?: string | null;
+  }>;
 };

 export type PublicationStep = "CREATE_BRANCH" | "PUBLISH_FILE" | "OPEN_PR";
diff --git a/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts b/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
index 62da4401..a6b4a056 100644
--- a/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
+++ b/projects/sfia-studio-next/web/src/domains/integrations/scripted-github-provider.ts
@@ -683,6 +683,14 @@ class ScriptedGitHubProvider implements GitHubProvider {
     const sha = /^[0-9a-f]{40}$/i.test(ref)
       ? ref.toLowerCase()
       : (s.branches[ref.replace(/^refs\/heads\//, "")] ?? s.branches.main ?? "a".repeat(40));
+    if (/^[0-9a-f]{40}$/i.test(ref)) {
+      const knownBranch = Object.values(s.branches).some((value) => value.toLowerCase() === sha);
+      const knownRef = Object.values(s.refs).some((value) => String(value).toLowerCase() === sha);
+      const knownFile = Object.keys(s.files).some((key) => key.toLowerCase().endsWith(`@${sha}`));
+      if (!knownBranch && !knownRef && !knownFile) {
+        throw Object.assign(new Error("COMMIT_NOT_FOUND"), { code: "NOT_FOUND" });
+      }
+    }
     const paths = Object.keys(s.files);
     const files = paths.slice(0, 40).map((filename) => ({
       filename,
@@ -827,6 +835,24 @@ export function scriptedSetPrMarker(
 }

 /** Test helper: seed distinct file content in a specific repo. */
+/** Test fixture: several files at one immutable commit. Does not count as a product mutation. */
+export function scriptedPutTree(
+  pilotId: string,
+  fullName: string,
+  branch: string,
+  files: Record<string, string>,
+) {
+  const s = repoStore(pilotId, fullName);
+  const current = s.branches[branch] ?? s.branches.main;
+  const commitSha = sha(`${current}:${JSON.stringify(files)}`);
+  s.branches[branch] = commitSha;
+  s.refs[`refs/heads/${branch}`] = commitSha;
+  for (const [path, content] of Object.entries(files)) {
+    s.files[`${path}@${commitSha}`] = content;
+  }
+  return commitSha;
+}
+
 export function scriptedPutFile(
   pilotId: string,
   fullName: string,
diff --git a/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts
index 580970a7..6b6598b3 100644
--- a/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/ml5-c21-autonomous-restitution.pg.test.ts
@@ -206,6 +206,24 @@ describe("C21 autonomous restitution (SCRIPTED / PostgreSQL)", () => {
       attemptId: prep.attemptId,
     });
     expect(dispatched.status).toBe("COMPLETED");
+    const qualBeforeHistorical = (
+      await db
+        .select()
+        .from(realizationQualifications)
+        .where(eq(realizationQualifications.attemptId, prep.attemptId))
+        .limit(1)
+    )[0];
+    expect(qualBeforeHistorical).toBeFalsy();
+
+    const { runAutonomousRestitutionAfterTerminal } = await import(
+      "@/domains/execution/cursor-autonomous-restitution"
+    );
+    await runAutonomousRestitutionAfterTerminal({
+      pilotId: seed.pilotId,
+      projectId: seed.projectId,
+      attemptId: prep.attemptId,
+      attachNoraCognitive: false,
+    });

     const handoff = (
       await db
@@ -269,10 +287,18 @@ describe("C21 autonomous restitution (SCRIPTED / PostgreSQL)", () => {
     const { runAutonomousRestitutionAfterTerminal } = await import(
       "@/domains/execution/cursor-autonomous-restitution"
     );
+    const first = await runAutonomousRestitutionAfterTerminal({
+      pilotId: seed.pilotId,
+      projectId: seed.projectId,
+      attemptId: prep.attemptId,
+      attachNoraCognitive: false,
+    });
+    expect(first.ran).toBe(true);
     const again = await runAutonomousRestitutionAfterTerminal({
       pilotId: seed.pilotId,
       projectId: seed.projectId,
       attemptId: prep.attemptId,
+      attachNoraCognitive: false,
     });
     expect(again.ran).toBe(false);
```
