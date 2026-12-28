# Review Pack FULL — ML5 E1 consolidation fonctionnelle et cognitive

Date : 2026-12-28T05:19:13.503726+01:00
Cycle : C08 Delivery / implémentation
Supports : C09, C10
Profil : Critical
Typologie : EVOL
Branche : fix/next-ml5-consolidation-e1-a
HEAD initial : 04af7ac2aab5c52126976fe0af5637adb6b6b615
HEAD final : 1c0641629135a8d28656128e8021746b1fc1f1a2
Arbre Git final : 5ccc7c601efd9864a5d795c9bd56ef4111fce2f4
Arbre web final : ed3e3406b7be7479b50f77e8e20d9eae8ed71938
Base origin/main : dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de
Branche documentaire E : docs/next-ml5-consolidation-e @ 7c56a8220c078cc849a90e02dcf79b59d90a1b69
Handoff précédent : 6448221ed0ca1af9401b44f361c4a97241cca45b

## Verdict proposé

READY FOR INDEPENDENT DEV REVIEW

E1 NOT ACCEPTED. RECETTE UNCHANGED. E1 UX/UI CORRECTIVE LOT NOT STARTED. E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Git Truth initial

- Branche fix/next-ml5-consolidation-e1-a
- HEAD 04af7ac2aab5c52126976fe0af5637adb6b6b615
- Arbre e95b42603baf4d8e4ded68c4601f18b7abfcebd8
- Arbre web 6d4ef59df346373b795862c6162985271b20be8f
- origin/main dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de
- Worktree : seulement .tmp-sfia-review/ non versionné
- Docs blobs f7a81fa53c83166e3216d105611ba3e934c93b2e et 06af9370e85aba9a5dd5fb7456407445cd44a85a

## ENV-01

ENV ROUTING COMPLETE
DEV 127.0.0.1:3100, PostgreSQL 5433, schéma 035
CI PostgreSQL 5436
RECETTE 127.0.0.1:3200 PID 32684 build lBxfx0HHggDQQXJCL34h- inchangé
Candidat DEV livré : build kdpqtepJ2qp32MRsqU3V0, digest 6d0b64ff0074cf60becb6a599eebb993ff11a8ef41c772b00171e3a08ac97834, source 1c0641629135a8d28656128e8021746b1fc1f1a2

## Sources lues

Méthode SFIA v2.6, CKC C08 fallback + C09 QA, gouvernance Next, décisions Nora, conception continuité/connaissance/décisions, as-built E1, delivery-history, dossier E §4.5-4.6/5/7, handoff précédent.

## Diagnostic

A1 : le client envoyait contentSha256, l'API n'acceptait que expectedSha256 optionnel.
A2 : les pages bloquaient une référence seule et consommaient brouillon/références avant ACK.
A3 : résolution et liaison hors transaction commune, sans verrou à l'effet.
A4 : applicativeFactsForNora avait été réduit à des libellés métier, perte des identités/états/raisons.
LIVE 1 : Nora a lu l'annexe et capitalisé un point ouvert, mais la continuation post-effet a remplacé la réponse d'analyse par un déni de lecture.

## Corrections

- DTO canonique expectedSha256, alias contentSha256, empreinte obligatoire.
- Envoi référence seule, conservation jusqu'à ACK, identité de rejeu liée à la sélection.
- Transaction + FOR UPDATE + recontrôle suppression/empreinte/portée.
- Faits machine-readable restaurés ; présentation métier séparée.
- Conservation de la réponse primaire complète ; continuation enrichie si elle reste nécessaire.
- Provenance src_* depuis sourceEvidence si la source a été lue.

## Fichiers créés
### projects/sfia-studio-next/web/src/domains/conversation/applicative-facts-presentation.ts

```
/**
 * Pilot-facing presentation of applicative facts.
 * Machine-readable facts stay in applicativeFactsForNora for Nora and reprises.
 * This helper does not rewrite a LIVE Nora reply.
 */

export type ApplicativeFactsInput = {
  document?: {
    act?: string | null;
    status?: string | null;
    documentId?: string | null;
    revisionId?: string | null;
    revisionNumber?: number | null;
    reason?: string | null;
    idempotentReplay?: boolean | null;
  } | null;
  pilotage?: Array<{
    attempted?: boolean;
    operation?: string | null;
    status?: string | null;
    reason?: string | null;
    reasonCode?: string | null;
    decisionId?: string | null;
    intentClarity?: string | null;
  } | null> | null;
  knowledge?: Array<{
    attempted?: boolean;
    status?: string | null;
    proposalKind?: string | null;
    reason?: string | null;
    ownerRef?: string | null;
  } | null> | null;
  publication?: {
    attempted?: boolean;
    outcome?: string | null;
    reason?: string | null;
    documentTitle?: string | null;
    revisionNumber?: number | null;
    repositoryFullName?: string | null;
    publicationBranch?: string | null;
    targetPath?: string | null;
    commitSha?: string | null;
    prNumber?: number | null;
    attemptId?: string | null;
    decisionId?: string | null;
  } | null;
  publicationRecognizedWithoutAttempt?: boolean;
  contract?: {
    recorded: boolean;
    contractId?: string | null;
    version?: number | null;
    status?: string | null;
    reason?: string | null;
    mandateNote?: string | null;
    fingerprint?: string | null;
  } | null;
  activityMissed?: number;
};

function métierStatus(status: string | null | undefined): string {
  const value = (status ?? "").toUpperCase();
  if (
    value === "AVAILABLE" ||
    value === "APPLIED" ||
    value === "CREATED" ||
    value === "UPDATED" ||
    value === "OK" ||
    value === "SUCCESS" ||
    value === "COMPLETED"
  ) {
    return "enregistré";
  }
  if (value === "PARTIAL") return "partiel";
  if (value === "REJECTED" || value === "FORBIDDEN" || value === "REFUSED_WRITE_DISABLED") return "refusé";
  if (value === "FAILED" || value === "DISPATCH_FAILED") return "échec";
  if (value === "NOT_EXECUTED" || value === "SKIPPED") return "non exécuté";
  if (value === "UNKNOWN") return "à confirmer";
  if (value === "PREPARED_AWAITING_AUTH" || value === "PREPARED") {
    return "préparé, en attente d'autorisation";
  }
  if (value === "DRAFT") return "brouillon";
  return value ? "état constaté" : "état non précisé";
}

function métierReason(reason: string | null | undefined): string | null {
  const text = (reason ?? "").trim();
  if (!text) return null;
  if (/^[A-Z][A-Z0-9_]{2,}(:|$)/.test(text)) return null;
  if (/\b(acq_|subj_|msg_|src_|dec_|doc_|tcmd_|prep_|proj_|efx_|ctr_)[a-z0-9-]+/i.test(text)) return null;
  return text.slice(0, 220);
}

export function pilotFacingApplicativeFacts(input: ApplicativeFactsInput): string {
  const lines: string[] = [];
  const doc = input.document;
  if (doc && (doc.status || doc.act)) {
    const act =
      doc.act === "REVISE" ? "révision documentaire" : doc.act === "CREATE" ? "création documentaire" : "document";
    lines.push(
      [
        `${act} : ${métierStatus(doc.status)}`,
        doc.revisionNumber != null ? `version ${doc.revisionNumber}` : null,
        métierReason(doc.reason),
        doc.idempotentReplay ? "reprise sans nouvel enregistrement" : null,
      ]
        .filter(Boolean)
        .join(" — "),
    );
  }
  for (const effect of input.pilotage ?? []) {
    if (!effect) continue;
    if (!effect.attempted && (effect.status ?? "").toUpperCase() !== "NOT_EXECUTED") continue;
    const operation =
      effect.operation === "RECORD_DECISION" || effect.operation === "REVISE_DECISION"
        ? "décision"
        : effect.operation === "OPEN_CYCLE" ||
            effect.operation === "CLOSE_CYCLE" ||
            effect.operation === "TRANSITION_CYCLE"
          ? "cycle"
          : effect.operation === "RETAIN_TRAJECTORY" || effect.operation === "PROPOSE_TRAJECTORY"
            ? "trajectoire"
            : "pilotage";
    lines.push([`${operation} : ${métierStatus(effect.status)}`, métierReason(effect.reason)].filter(Boolean).join(" — "));
  }
  for (const effect of input.knowledge ?? []) {
    if (!effect) continue;
    const kind = (effect.proposalKind ?? "").toUpperCase();
    const label =
      kind === "OPEN_POINT"
        ? "point ouvert"
        : kind === "SUBJECT"
          ? "sujet"
          : kind === "KNOWLEDGE_RELATION" || kind === "RELATION"
            ? "contradiction"
            : "connaissance";
    lines.push(
      [
        `${label} : ${métierStatus(effect.status)}`,
        métierReason(effect.reason),
        effect.attempted === false ? "non tenté" : null,
      ]
        .filter(Boolean)
        .join(" — "),
    );
  }
  const pub = input.publication;
  if (pub?.attempted) {
    lines.push(
      [
        `publication : ${métierStatus(pub.outcome)}`,
        pub.repositoryFullName ? `dépôt ${pub.repositoryFullName}` : null,
        pub.publicationBranch ? `branche ${pub.publicationBranch}` : null,
        pub.targetPath ? `chemin ${pub.targetPath}` : null,
        pub.prNumber != null ? `demande ${pub.prNumber}` : null,
        pub.revisionNumber != null ? `version ${pub.revisionNumber}` : null,
        pub.documentTitle ? `titre ${pub.documentTitle}` : null,
        métierReason(pub.reason),
      ]
        .filter(Boolean)
        .join(" — "),
    );
  } else if (input.publicationRecognizedWithoutAttempt) {
    lines.push("publication : non tentée");
  }
  if (input.contract) {
    lines.push(
      [
        input.contract.recorded ? "contrat enregistré" : "contrat non enregistré",
        input.contract.version != null ? `version ${input.contract.version}` : null,
        input.contract.status ? métierStatus(input.contract.status) : null,
        métierReason(input.contract.reason),
        input.contract.mandateNote?.trim() || null,
      ]
        .filter(Boolean)
        .join(" — "),
    );
  }
  if ((input.activityMissed ?? 0) > 0) {
    lines.push(`activité : inscription incomplète (${input.activityMissed})`);
  }
  return lines.join("\n");
}

export function pilotFacingApplicativeFactLine(line: string): string {
  const text = line.trim();
  if (!text) return "";
  if (text.startsWith("document ")) {
    const act = /(?:^|\s)act=(\S+)/.exec(text)?.[1];
    const status = /(?:^|\s)status=(\S+)/.exec(text)?.[1];
    const revision = /(?:^|\s)revisionNumber=(\S+)/.exec(text)?.[1];
    const reason = /(?:^|\s)reason=(.+)$/.exec(text)?.[1];
    return pilotFacingApplicativeFacts({
      document: {
        act,
        status,
        revisionNumber: revision ? Number(revision) : null,
        reason: reason ?? null,
        idempotentReplay: /\bidempotentReplay=true\b/.test(text),
      },
    });
  }
  if (text.startsWith("pilotage ")) {
    return pilotFacingApplicativeFacts({
      pilotage: [
        {
          attempted: !/\bstatus=NOT_EXECUTED\b/.test(text),
          operation: /(?:^|\s)operation=(\S+)/.exec(text)?.[1] ?? null,
          status: /(?:^|\s)status=(\S+)/.exec(text)?.[1] ?? null,
          reason: /(?:^|\s)reason=(.+)$/.exec(text)?.[1] ?? null,
        },
      ],
    });
  }
  if (text.startsWith("knowledge ")) {
    return pilotFacingApplicativeFacts({
      knowledge: [
        {
          attempted: !/\battempted=false\b/.test(text),
          proposalKind: /(?:^|\s)kind=(\S+)/.exec(text)?.[1] ?? null,
          status: /(?:^|\s)status=(\S+)/.exec(text)?.[1] ?? null,
          reason: /(?:^|\s)reason=(.+)$/.exec(text)?.[1] ?? null,
        },
      ],
    });
  }
  if (text.startsWith("publication ")) {
    if (/outcome=NOT_ATTEMPTED/.test(text)) {
      return pilotFacingApplicativeFacts({ publicationRecognizedWithoutAttempt: true });
    }
    const pr = /(?:^|\s)prNumber=(\S+)/.exec(text)?.[1];
    const revision = /(?:^|\s)revisionNumber=(\S+)/.exec(text)?.[1];
    return pilotFacingApplicativeFacts({
      publication: {
        attempted: true,
        outcome: /(?:^|\s)outcome=(\S+)/.exec(text)?.[1] ?? null,
        repositoryFullName: /(?:^|\s)repository=(\S+)/.exec(text)?.[1] ?? null,
        publicationBranch: /(?:^|\s)branch=(\S+)/.exec(text)?.[1] ?? null,
        targetPath: /(?:^|\s)path=(\S+)/.exec(text)?.[1] ?? null,
        prNumber: pr ? Number(pr) : null,
        revisionNumber: revision ? Number(revision) : null,
        documentTitle: /(?:^|\s)title=(.+?)(?:\s+reason=|$)/.exec(text)?.[1] ?? null,
        reason: /(?:^|\s)reason=(.+)$/.exec(text)?.[1] ?? null,
      },
    });
  }
  if (text.startsWith("contract ")) {
    const version = /(?:^|\s)version=(\S+)/.exec(text)?.[1];
    return pilotFacingApplicativeFacts({
      contract: {
        recorded: /recorded=true/.test(text),
        version: version ? Number(version) : null,
        status: /(?:^|\s)status=(\S+)/.exec(text)?.[1] ?? null,
        reason: /(?:^|\s)reason=(.+)$/.exec(text)?.[1] ?? null,
        mandateNote: /(?:^|\s)mandateNote=(.+)$/.exec(text)?.[1] ?? null,
      },
    });
  }
  if (text.startsWith("activityInscription ")) {
    const count = /count=(\d+)/.exec(text)?.[1];
    return count ? `activité : inscription incomplète (${count})` : "activité : inscription incomplète";
  }
  return text;
}

```
### projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts

```
import { expect, test } from "@playwright/test";
import { eq } from "drizzle-orm";
import { db } from "../../src/db/client";
import { importedSources, preparations } from "../../src/db/schema";
import { createProjectCommand } from "../../src/domains/preparation/create-project";
import { openOrCreatePreparation, updatePreview } from "../../src/domains/preparation/service";
import { newId } from "../../src/lib/ids";
import { createSyntheticCiSession } from "./synthetic-session";

test("F10 transports the selected source fingerprint through the real composer and API", async ({
  page,
}) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  const marker = `Projet ref ${newId("mark").slice(-8)}`;
  await updatePreview(session.pilotId, preparation.id, marker, "Référence synthétique");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId: session.pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: refreshed?.creationRevision ?? 0,
    projectName: marker,
    previewSummary: "Référence synthétique",
    idempotencyKey: newId("idem"),
  });
  expect(created.status).toBe("CREATED");
  if (created.status !== "CREATED") return;

  await page.context().addCookies([
    {
      name: session.cookieName,
      value: session.cookieValue,
      url: "http://127.0.0.1:3310",
      httpOnly: true,
      sameSite: "Lax",
    },
  ]);

  const upload = await page.request.post(
    `/api/preparations/${preparation.id}/imported-sources/uploads`,
    {
      multipart: {
        file: {
          name: "note-synthetique.txt",
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique de reference.", "utf8"),
        },
      },
    },
  );
  expect(upload.ok()).toBe(true);
  const staged = (await upload.json()) as { uploadId?: string };
  expect(staged.uploadId).toBeTruthy();

  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: {
      content: "",
      clientTurnKey: newId("turn"),
      importedUploadIds: [staged.uploadId],
    },
  });

  let source: { id: string; contentSha256: string } | undefined;
  for (let i = 0; i < 20; i += 1) {
    const rows = await db
      .select()
      .from(importedSources)
      .where(eq(importedSources.preparationId, preparation.id));
    if (rows[0]?.contentSha256) {
      source = { id: rows[0].id, contentSha256: rows[0].contentSha256 };
      break;
    }
    await page.waitForTimeout(250);
  }
  expect(source?.contentSha256).toMatch(/^[a-f0-9]{64}$/);

  await page.goto(`/projects/${created.projectId}`);
  await expect(page.getByTestId("nora-composer")).toBeVisible({ timeout: 20_000 });
  await page.getByTestId("nav-documents").click();
  await page.getByTestId("library-tab-imported").click();
  await page.getByTestId(`imported-source-card-${source!.id}`).click();
  await page.getByTestId("imported-source-exchange-nora").click();
  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-synthetique.txt");
  await expect(page.getByTestId("thread-send")).toBeEnabled();

  const postPromise = page.waitForRequest(
    (request) =>
      request.method() === "POST" &&
      request.url().includes(`/api/preparations/${preparation.id}/messages`),
  );
  await page.getByTestId("thread-send").click();
  const posted = await postPromise;
  const payload = posted.postDataJSON() as {
    content?: string;
    referencedImportedSources?: Array<{
      sourceId?: string;
      expectedSha256?: string;
      contentSha256?: string;
    }>;
    importedUploadIds?: string[];
  };
  expect(payload.content ?? "").toBe("");
  expect(payload.importedUploadIds ?? []).toEqual([]);
  expect(payload.referencedImportedSources).toEqual([
    { sourceId: source!.id, expectedSha256: source!.contentSha256 },
  ]);

  const missing = await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: {
      content: "Lis",
      clientTurnKey: newId("turn"),
      referencedImportedSources: [{ sourceId: source!.id }],
    },
  });
  expect(missing.status()).toBe(400);

  const wrong = await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: {
      content: "Lis",
      clientTurnKey: newId("turn"),
      referencedImportedSources: [{ sourceId: source!.id, expectedSha256: "e".repeat(64) }],
    },
  });
  expect(wrong.status()).toBe(409);

  const remaining = await db
    .select()
    .from(importedSources)
    .where(eq(importedSources.preparationId, preparation.id));
  expect(remaining).toHaveLength(1);
  expect(remaining[0]?.id).toBe(source!.id);
});

```
## Diff complet 04af7ac2a..HEAD

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
index fee9e842c..8052d0c8d 100644
--- a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
@@ -3,11 +3,18 @@
 Statut : DOCUMENTED as-built — NO RELEASE. Ne remplace pas le contrat fonctionnel
 `conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md`.
 
+## Consolidation du correctif fonctionnel et cognitif E1 (28/12/2026)
+
+- Le contrat de référence d'une pièce existante exige `expectedSha256`. `contentSha256` reste un alias de compatibilité. Une empreinte absente, invalide ou divergente est refusée. Aucune autre version n'est substituée.
+- Le compositeur peut envoyer une référence seule. Le brouillon et les références restent jusqu'à un acquittement certain. Le retrait d'une référence ne supprime pas la source durable.
+- Le rattachement des références au message se fait dans une transaction, avec recontrôle de portée, d'empreinte et de suppression. Un rejeu ne recrée pas de lien et ne réactive pas une source supprimée.
+- `applicativeFactsForNora` conserve les faits machine-readable pour Nora et les reprises. La présentation métier destinée au Pilote est distincte. La réponse cognitive déjà complète n'est pas remplacée par une continuation qui perdrait une lecture attestée.
+- Un identifiant `src_*` cité dans `sourceEvidence` est admis comme provenance importée seulement si la source a été lue pendant le tour.
+
 ## Correctif fonctionnel et cognitif E1 (28/12/2026)
 
 - Un tour sans texte expose à Nora les pièces réellement admises. La réception n'est pas une lecture.
 - `sourceImportedSourceIds` relie une capitalisation à une source importée effectivement lue, avec identité, empreinte et couverture. Une affirmation documentaire reste une déclaration rapportée.
-- Les faits applicatifs transmis pour restitution n'exposent plus d'UUID ni de noms de commandes. L'activité conserve la trace propriétaire.
 - Une pièce déjà présente peut être référencée dans le tour suivant sans nouvel upload. Une source supprimée, étrangère ou d'empreinte divergente est refusée.
 
 Complément ciblé E1 (reliquats ChatGPT E1-REL-01…09) — même Ensemble 1, pas E2.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3bd0e5628..8690f3860 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 28/12/2026 — correctif intégré fonctionnel et cognitif E1
+## ÉTAT COURANT — 28/12/2026 — consolidation du correctif fonctionnel et cognitif E1
+
+MACRO-LOT E1 NOT ACCEPTED. Consolidation E-ANO-013.a / 014.a / 014.b / 014.c : contrat d'empreinte canonique, cycle de vie de la référence jusqu'à acquittement, rattachement transactionnel, faits machine-readable conservés pour Nora. Schéma 035 inchangé. CI 55/55, build, navigateur 3/3. LIVE DEV projet : lecture attestée de l'annexe synthétique, point ouvert capitalisé avec provenance importée, décision Pilote préservée, réemploi sans relecture. RECETTE inchangée `lBxfx0HHggDQQXJCL34h-`. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 28/12/2026 — correctif intégré fonctionnel et cognitif E1
 
 MACRO-LOT E1 NOT ACCEPTED. Correctif E-ANO-010 à 014 : acquittement des pièces sans texte, autonomie documentaire, capitalisation durable avec provenance des lectures importées, restitution métier, référence d'une pièce existante. Schéma 035 inchangé. CI 53/53, build, navigateur 2/2. LIVE DEV borné : acquittement sans lecture inventée, puis lecture attestée du brief synthétique. RECETTE inchangée `lBxfx0HHggDQQXJCL34h-`. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.
 
diff --git a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
index df6773d3d..57fd6eed7 100644
--- a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
@@ -1,6 +1,7 @@
 import { NextResponse } from "next/server";
 import { requireStudioSession } from "@/domains/identity/session";
 import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
+import { normalizeReferencedImportedSourceDto } from "@/domains/imported-sources/turn-binding";
 import { runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
 import { studioErrorResponse } from "@/lib/http-errors";
 import { emitObs, newRequestId } from "@/lib/observability";
@@ -45,7 +46,11 @@ export async function POST(req: Request, ctx: { params: Promise<{ preparationId:
         observedQualificationId?: string | null;
       } | null;
       importedUploadIds?: string[];
-      referencedImportedSources?: Array<{ sourceId?: string; expectedSha256?: string | null }>;
+      referencedImportedSources?: Array<{
+        sourceId?: string;
+        expectedSha256?: string | null;
+        contentSha256?: string | null;
+      }>;
       documentFocus?: {
         documentId: string;
         sourceRevisionId: string;
@@ -72,11 +77,8 @@ export async function POST(req: Request, ctx: { params: Promise<{ preparationId:
       : [];
     const referencedImportedSources = Array.isArray(body.referencedImportedSources)
       ? body.referencedImportedSources
-          .filter((row) => row && typeof row.sourceId === "string" && row.sourceId.trim())
-          .map((row) => ({
-            sourceId: row.sourceId!.trim(),
-            expectedSha256: typeof row.expectedSha256 === "string" ? row.expectedSha256 : null,
-          }))
+          .map((row) => normalizeReferencedImportedSourceDto(row))
+          .filter((row): row is { sourceId: string; expectedSha256: string } => Boolean(row))
       : [];
     if (!body.content?.trim() && importedUploadIds.length === 0 && referencedImportedSources.length === 0) {
       return NextResponse.json(
diff --git a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
index 548191ae6..d6665ae79 100644
--- a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
@@ -6,8 +6,11 @@ import { SafeMarkdown } from "@/components/SafeMarkdown";
 import { PreparationConversation } from "@/components/figma/PreparationConversation";
 import {
   peekPendingImportedUploadIds,
-  takePendingImportedUploadIds,
-  takeReferencedImportedSources,
+  clearPendingImportedUploadIds,
+  clearReferencedImportedSources,
+  composerTurnIdentity,
+  peekReferencedImportedSources,
+  referencedImportedSourcesPayload,
 } from "@/components/figma/imported-source-client";
 import { activityPageQuery, followTurnActivity } from "@/domains/conversation/activity-client";
 import { PersonalSpaceOpenSignal } from "@/components/portfolio/PersonalSpaceOpenSignal";
@@ -473,15 +476,28 @@ export default function PreparationPage() {
   }, [preparationId, surface]);
 
   async function sendMessage() {
-    if (!draft.trim() && peekPendingImportedUploadIds(preparationId).length === 0) return;
+    if (
+      !draft.trim() &&
+      peekPendingImportedUploadIds(preparationId).length === 0 &&
+      peekReferencedImportedSources(preparationId).length === 0
+    ) {
+      return;
+    }
     setBusy(true);
     setNoraActivity("preparing");
     setLiveActivityEvents([]);
     setLiveActivityHeadline("Nora prépare une réponse…");
     const text = draft.trim();
-    if (!messageTurnKeyRef.current || messageTurnKeyRef.current.content !== text) {
+    const pendingUploads = peekPendingImportedUploadIds(preparationId);
+    const pendingRefs = peekReferencedImportedSources(preparationId);
+    const turnIdentity = composerTurnIdentity({
+      text,
+      uploadIds: pendingUploads,
+      references: pendingRefs,
+    });
+    if (!messageTurnKeyRef.current || messageTurnKeyRef.current.content !== turnIdentity) {
       messageTurnKeyRef.current = {
-        content: text,
+        content: turnIdentity,
         key:
           typeof crypto !== "undefined" && "randomUUID" in crypto
             ? `turn-${crypto.randomUUID()}`
@@ -489,7 +505,7 @@ export default function PreparationPage() {
       };
     }
     const clientTurnKey = messageTurnKeyRef.current.key;
-    // UAT-02 — message joins the sas thread immediately; composer freed.
+    // UAT-02 — message joins the sas thread immediately; composer stays until ACK.
     const optimisticId = `local:${clientTurnKey}`;
     setMessages((prev) => {
       if (prev.some((m) => m.id === optimisticId)) return prev;
@@ -498,11 +514,6 @@ export default function PreparationPage() {
         { id: optimisticId, role: "user", content: text, status: "PENDING_LOCAL" },
       ];
     });
-    setDraft("");
-    if (pilotId) {
-      clearPrepComposerDraft({ pilotId, preparationId });
-      draftVersionRef.current = 0;
-    }
     let knownTurnCommandId: string | null = null;
     const pollEpoch = ++activityPollEpochRef.current;
     const follower = followTurnActivity({
@@ -544,8 +555,8 @@ export default function PreparationPage() {
           content: text,
           clientTurnKey,
           correlationKey: clientTurnKey,
-          importedUploadIds: takePendingImportedUploadIds(preparationId),
-          referencedImportedSources: takeReferencedImportedSources(preparationId),
+          importedUploadIds: pendingUploads,
+          referencedImportedSources: referencedImportedSourcesPayload(preparationId),
         }),
       });
       let j: Record<string, unknown> = {};
@@ -556,6 +567,13 @@ export default function PreparationPage() {
       }
       if (res.ok) {
         messageTurnKeyRef.current = null;
+        setDraft("");
+        if (pilotId) {
+          clearPrepComposerDraft({ pilotId, preparationId });
+          draftVersionRef.current = 0;
+        }
+        clearPendingImportedUploadIds(preparationId);
+        clearReferencedImportedSources(preparationId);
         setMessages((j.messages as typeof messages) ?? []);
         setNoraActivity("idle");
         setLiveActivityHeadline("");
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index c33c88f76..5a015f7e6 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -7,8 +7,11 @@ import { PersonalSpaceOpenSignal } from "@/components/portfolio/PersonalSpaceOpe
 import { NoraConversation } from "@/components/figma/NoraConversation";
 import {
   peekPendingImportedUploadIds,
-  takePendingImportedUploadIds,
-  takeReferencedImportedSources,
+  clearPendingImportedUploadIds,
+  clearReferencedImportedSources,
+  composerTurnIdentity,
+  peekReferencedImportedSources,
+  referencedImportedSourcesPayload,
   offerReferencedImportedSource,
 } from "@/components/figma/imported-source-client";
 import { LibraryTabs } from "@/components/imported-sources/LibraryTabs";
@@ -3320,7 +3323,14 @@ export default function ProjectPage() {
     // C24 / 12.09 — dossier chip travels with the turn even if draft was replaced.
     const raw = (overrideText ?? draft).trim();
     const text = raw;
-    if ((!text && peekPendingImportedUploadIds(preparationId ?? "").length === 0) || !preparationId) return;
+    if (
+      (!text &&
+        peekPendingImportedUploadIds(preparationId ?? "").length === 0 &&
+        peekReferencedImportedSources(preparationId ?? "").length === 0) ||
+      !preparationId
+    ) {
+      return;
+    }
     const turnGen = ++documentTurnGenRef.current;
     const focusDocumentAtSend = documentFocusRef.current?.documentId ?? null;
     const viewerOpenAtSend = viewerOpenRef.current;
@@ -3354,7 +3364,14 @@ export default function ProjectPage() {
     const attachmentIdentity = dossierAttachment?.attemptId
       ? `|dossier:${dossierAttachment.attemptId}:${dossierAttachment.snapshotRef ?? "current"}`
       : "";
-    const turnIdentity = `${text}${attachmentIdentity}`;
+    const pendingUploads = peekPendingImportedUploadIds(preparationId);
+    const pendingRefs = peekReferencedImportedSources(preparationId);
+    const turnIdentity = composerTurnIdentity({
+      text,
+      uploadIds: pendingUploads,
+      references: pendingRefs,
+      extra: attachmentIdentity,
+    });
     if (!messageTurnKeyRef.current || messageTurnKeyRef.current.content !== turnIdentity) {
       messageTurnKeyRef.current = {
         content: turnIdentity,
@@ -3437,9 +3454,6 @@ export default function ProjectPage() {
         },
       ];
     });
-    if (!fromChoice) {
-      setDraft("");
-    }
     let metierConfirmed = false;
     try {
       const res = await fetch(`/api/preparations/${preparationId}/messages`, {
@@ -3448,8 +3462,8 @@ export default function ProjectPage() {
         body: JSON.stringify({
           content: text,
           clientTurnKey,
-          importedUploadIds: takePendingImportedUploadIds(preparationId),
-          referencedImportedSources: takeReferencedImportedSources(preparationId),
+          importedUploadIds: pendingUploads,
+          referencedImportedSources: referencedImportedSourcesPayload(preparationId),
           unresolvedPendingClientTurnKey: pendingBefore?.clientTurnKey,
           ...(opts?.forceNewCognitiveWork === true ? { forceNewCognitiveWork: true } : {}),
           ...(opts?.cognitiveWorkId ? { cognitiveWorkId: opts.cognitiveWorkId } : {}),
@@ -3810,6 +3824,10 @@ export default function ProjectPage() {
           } else if (!pilotId) {
             setDraft("");
           }
+        }
+        if (shouldClearDraft) {
+          clearPendingImportedUploadIds(preparationId);
+          clearReferencedImportedSources(preparationId);
         } else if (effectBlocked || (distinctFromUnresolved && serverKind === "INTENTION_EFFET")) {
           setStatus(
             effectBlocked
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
index 3c552a600..676726fbc 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
@@ -169,7 +169,7 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
     try {
       await props.onSend();
       setUploads((prev) => prev.filter((item) => item.status !== "staged"));
-      setReferencedSources([]);
+      setReferencedSources(readReferencedImportedSources(scopeKey));
     } catch {
       /* keep staged files and draft after a recoverable send failure */
     }
diff --git a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
index 28d0cc64d..97ebc4801 100644
--- a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
@@ -20,6 +20,10 @@ export function takePendingImportedUploadIds(scope: string): string[] {
   return ids;
 }
 
+export function clearPendingImportedUploadIds(scope: string) {
+  pendingByScope.delete(scope);
+}
+
 export function peekPendingImportedUploadIds(scope: string): string[] {
   return pendingByScope.get(scope) ?? [];
 }
@@ -76,6 +80,40 @@ export function offerReferencedImportedSource(
   writeReferencedImportedSources(scope, [...current, source]);
 }
 
+export function peekReferencedImportedSources(scope: string): ComposerReferencedImportedSource[] {
+  return readReferencedImportedSources(scope);
+}
+
+export function referencedImportedSourcesPayload(scope: string): Array<{
+  sourceId: string;
+  expectedSha256: string;
+}> {
+  return readReferencedImportedSources(scope)
+    .filter((row) => row.sourceId && row.contentSha256)
+    .map((row) => ({
+      sourceId: row.sourceId,
+      expectedSha256: row.contentSha256,
+    }));
+}
+
+export function composerTurnIdentity(input: {
+  text: string;
+  uploadIds: string[];
+  references: Array<{ sourceId: string; contentSha256: string }>;
+  extra?: string;
+}): string {
+  const uploads = [...input.uploadIds].filter(Boolean).sort().join(",");
+  const refs = input.references
+    .map((row) => `${row.sourceId}:${row.contentSha256}`)
+    .sort()
+    .join(",");
+  return `${input.text}|uploads:${uploads}|refs:${refs}${input.extra ?? ""}`;
+}
+
+export function clearReferencedImportedSources(scope: string) {
+  writeReferencedImportedSources(scope, []);
+}
+
 export function takeReferencedImportedSources(scope: string): ComposerReferencedImportedSource[] {
   const sources = readReferencedImportedSources(scope);
   writeReferencedImportedSources(scope, []);
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/applicative-facts-presentation.ts b/projects/sfia-studio-next/web/src/domains/conversation/applicative-facts-presentation.ts
new file mode 100644
index 000000000..45ff22674
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/conversation/applicative-facts-presentation.ts
@@ -0,0 +1,263 @@
+/**
+ * Pilot-facing presentation of applicative facts.
+ * Machine-readable facts stay in applicativeFactsForNora for Nora and reprises.
+ * This helper does not rewrite a LIVE Nora reply.
+ */
+
+export type ApplicativeFactsInput = {
+  document?: {
+    act?: string | null;
+    status?: string | null;
+    documentId?: string | null;
+    revisionId?: string | null;
+    revisionNumber?: number | null;
+    reason?: string | null;
+    idempotentReplay?: boolean | null;
+  } | null;
+  pilotage?: Array<{
+    attempted?: boolean;
+    operation?: string | null;
+    status?: string | null;
+    reason?: string | null;
+    reasonCode?: string | null;
+    decisionId?: string | null;
+    intentClarity?: string | null;
+  } | null> | null;
+  knowledge?: Array<{
+    attempted?: boolean;
+    status?: string | null;
+    proposalKind?: string | null;
+    reason?: string | null;
+    ownerRef?: string | null;
+  } | null> | null;
+  publication?: {
+    attempted?: boolean;
+    outcome?: string | null;
+    reason?: string | null;
+    documentTitle?: string | null;
+    revisionNumber?: number | null;
+    repositoryFullName?: string | null;
+    publicationBranch?: string | null;
+    targetPath?: string | null;
+    commitSha?: string | null;
+    prNumber?: number | null;
+    attemptId?: string | null;
+    decisionId?: string | null;
+  } | null;
+  publicationRecognizedWithoutAttempt?: boolean;
+  contract?: {
+    recorded: boolean;
+    contractId?: string | null;
+    version?: number | null;
+    status?: string | null;
+    reason?: string | null;
+    mandateNote?: string | null;
+    fingerprint?: string | null;
+  } | null;
+  activityMissed?: number;
+};
+
+function métierStatus(status: string | null | undefined): string {
+  const value = (status ?? "").toUpperCase();
+  if (
+    value === "AVAILABLE" ||
+    value === "APPLIED" ||
+    value === "CREATED" ||
+    value === "UPDATED" ||
+    value === "OK" ||
+    value === "SUCCESS" ||
+    value === "COMPLETED"
+  ) {
+    return "enregistré";
+  }
+  if (value === "PARTIAL") return "partiel";
+  if (value === "REJECTED" || value === "FORBIDDEN" || value === "REFUSED_WRITE_DISABLED") return "refusé";
+  if (value === "FAILED" || value === "DISPATCH_FAILED") return "échec";
+  if (value === "NOT_EXECUTED" || value === "SKIPPED") return "non exécuté";
+  if (value === "UNKNOWN") return "à confirmer";
+  if (value === "PREPARED_AWAITING_AUTH" || value === "PREPARED") {
+    return "préparé, en attente d'autorisation";
+  }
+  if (value === "DRAFT") return "brouillon";
+  return value ? "état constaté" : "état non précisé";
+}
+
+function métierReason(reason: string | null | undefined): string | null {
+  const text = (reason ?? "").trim();
+  if (!text) return null;
+  if (/^[A-Z][A-Z0-9_]{2,}(:|$)/.test(text)) return null;
+  if (/\b(acq_|subj_|msg_|src_|dec_|doc_|tcmd_|prep_|proj_|efx_|ctr_)[a-z0-9-]+/i.test(text)) return null;
+  return text.slice(0, 220);
+}
+
+export function pilotFacingApplicativeFacts(input: ApplicativeFactsInput): string {
+  const lines: string[] = [];
+  const doc = input.document;
+  if (doc && (doc.status || doc.act)) {
+    const act =
+      doc.act === "REVISE" ? "révision documentaire" : doc.act === "CREATE" ? "création documentaire" : "document";
+    lines.push(
+      [
+        `${act} : ${métierStatus(doc.status)}`,
+        doc.revisionNumber != null ? `version ${doc.revisionNumber}` : null,
+        métierReason(doc.reason),
+        doc.idempotentReplay ? "reprise sans nouvel enregistrement" : null,
+      ]
+        .filter(Boolean)
+        .join(" — "),
+    );
+  }
+  for (const effect of input.pilotage ?? []) {
+    if (!effect) continue;
+    if (!effect.attempted && (effect.status ?? "").toUpperCase() !== "NOT_EXECUTED") continue;
+    const operation =
+      effect.operation === "RECORD_DECISION" || effect.operation === "REVISE_DECISION"
+        ? "décision"
+        : effect.operation === "OPEN_CYCLE" ||
+            effect.operation === "CLOSE_CYCLE" ||
+            effect.operation === "TRANSITION_CYCLE"
+          ? "cycle"
+          : effect.operation === "RETAIN_TRAJECTORY" || effect.operation === "PROPOSE_TRAJECTORY"
+            ? "trajectoire"
+            : "pilotage";
+    lines.push([`${operation} : ${métierStatus(effect.status)}`, métierReason(effect.reason)].filter(Boolean).join(" — "));
+  }
+  for (const effect of input.knowledge ?? []) {
+    if (!effect) continue;
+    const kind = (effect.proposalKind ?? "").toUpperCase();
+    const label =
+      kind === "OPEN_POINT"
+        ? "point ouvert"
+        : kind === "SUBJECT"
+          ? "sujet"
+          : kind === "KNOWLEDGE_RELATION" || kind === "RELATION"
+            ? "contradiction"
+            : "connaissance";
+    lines.push(
+      [
+        `${label} : ${métierStatus(effect.status)}`,
+        métierReason(effect.reason),
+        effect.attempted === false ? "non tenté" : null,
+      ]
+        .filter(Boolean)
+        .join(" — "),
+    );
+  }
+  const pub = input.publication;
+  if (pub?.attempted) {
+    lines.push(
+      [
+        `publication : ${métierStatus(pub.outcome)}`,
+        pub.repositoryFullName ? `dépôt ${pub.repositoryFullName}` : null,
+        pub.publicationBranch ? `branche ${pub.publicationBranch}` : null,
+        pub.targetPath ? `chemin ${pub.targetPath}` : null,
+        pub.prNumber != null ? `demande ${pub.prNumber}` : null,
+        pub.revisionNumber != null ? `version ${pub.revisionNumber}` : null,
+        pub.documentTitle ? `titre ${pub.documentTitle}` : null,
+        métierReason(pub.reason),
+      ]
+        .filter(Boolean)
+        .join(" — "),
+    );
+  } else if (input.publicationRecognizedWithoutAttempt) {
+    lines.push("publication : non tentée");
+  }
+  if (input.contract) {
+    lines.push(
+      [
+        input.contract.recorded ? "contrat enregistré" : "contrat non enregistré",
+        input.contract.version != null ? `version ${input.contract.version}` : null,
+        input.contract.status ? métierStatus(input.contract.status) : null,
+        métierReason(input.contract.reason),
+        input.contract.mandateNote?.trim() || null,
+      ]
+        .filter(Boolean)
+        .join(" — "),
+    );
+  }
+  if ((input.activityMissed ?? 0) > 0) {
+    lines.push(`activité : inscription incomplète (${input.activityMissed})`);
+  }
+  return lines.join("\n");
+}
+
+export function pilotFacingApplicativeFactLine(line: string): string {
+  const text = line.trim();
+  if (!text) return "";
+  if (text.startsWith("document ")) {
+    const act = /(?:^|\s)act=(\S+)/.exec(text)?.[1];
+    const status = /(?:^|\s)status=(\S+)/.exec(text)?.[1];
+    const revision = /(?:^|\s)revisionNumber=(\S+)/.exec(text)?.[1];
+    const reason = /(?:^|\s)reason=(.+)$/.exec(text)?.[1];
+    return pilotFacingApplicativeFacts({
+      document: {
+        act,
+        status,
+        revisionNumber: revision ? Number(revision) : null,
+        reason: reason ?? null,
+        idempotentReplay: /\bidempotentReplay=true\b/.test(text),
+      },
+    });
+  }
+  if (text.startsWith("pilotage ")) {
+    return pilotFacingApplicativeFacts({
+      pilotage: [
+        {
+          attempted: !/\bstatus=NOT_EXECUTED\b/.test(text),
+          operation: /(?:^|\s)operation=(\S+)/.exec(text)?.[1] ?? null,
+          status: /(?:^|\s)status=(\S+)/.exec(text)?.[1] ?? null,
+          reason: /(?:^|\s)reason=(.+)$/.exec(text)?.[1] ?? null,
+        },
+      ],
+    });
+  }
+  if (text.startsWith("knowledge ")) {
+    return pilotFacingApplicativeFacts({
+      knowledge: [
+        {
+          attempted: !/\battempted=false\b/.test(text),
+          proposalKind: /(?:^|\s)kind=(\S+)/.exec(text)?.[1] ?? null,
+          status: /(?:^|\s)status=(\S+)/.exec(text)?.[1] ?? null,
+          reason: /(?:^|\s)reason=(.+)$/.exec(text)?.[1] ?? null,
+        },
+      ],
+    });
+  }
+  if (text.startsWith("publication ")) {
+    if (/outcome=NOT_ATTEMPTED/.test(text)) {
+      return pilotFacingApplicativeFacts({ publicationRecognizedWithoutAttempt: true });
+    }
+    const pr = /(?:^|\s)prNumber=(\S+)/.exec(text)?.[1];
+    const revision = /(?:^|\s)revisionNumber=(\S+)/.exec(text)?.[1];
+    return pilotFacingApplicativeFacts({
+      publication: {
+        attempted: true,
+        outcome: /(?:^|\s)outcome=(\S+)/.exec(text)?.[1] ?? null,
+        repositoryFullName: /(?:^|\s)repository=(\S+)/.exec(text)?.[1] ?? null,
+        publicationBranch: /(?:^|\s)branch=(\S+)/.exec(text)?.[1] ?? null,
+        targetPath: /(?:^|\s)path=(\S+)/.exec(text)?.[1] ?? null,
+        prNumber: pr ? Number(pr) : null,
+        revisionNumber: revision ? Number(revision) : null,
+        documentTitle: /(?:^|\s)title=(.+?)(?:\s+reason=|$)/.exec(text)?.[1] ?? null,
+        reason: /(?:^|\s)reason=(.+)$/.exec(text)?.[1] ?? null,
+      },
+    });
+  }
+  if (text.startsWith("contract ")) {
+    const version = /(?:^|\s)version=(\S+)/.exec(text)?.[1];
+    return pilotFacingApplicativeFacts({
+      contract: {
+        recorded: /recorded=true/.test(text),
+        version: version ? Number(version) : null,
+        status: /(?:^|\s)status=(\S+)/.exec(text)?.[1] ?? null,
+        reason: /(?:^|\s)reason=(.+)$/.exec(text)?.[1] ?? null,
+        mandateNote: /(?:^|\s)mandateNote=(.+)$/.exec(text)?.[1] ?? null,
+      },
+    });
+  }
+  if (text.startsWith("activityInscription ")) {
+    const count = /count=(\d+)/.exec(text)?.[1];
+    return count ? `activité : inscription incomplète (${count})` : "activité : inscription incomplète";
+  }
+  return text;
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/fixture-semantic-qualify.ts b/projects/sfia-studio-next/web/src/domains/conversation/fixture-semantic-qualify.ts
index 9ad8520ce..7b4b26cbe 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/fixture-semantic-qualify.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/fixture-semantic-qualify.ts
@@ -9,6 +9,7 @@ import {
   type NoraTurnQualification,
   type QualifiedIntentItem,
 } from "./semantic-qualification";
+import { pilotFacingApplicativeFactLine } from "./applicative-facts-presentation";
 
 function fixtureLaneActive(): boolean {
   return (
@@ -2323,7 +2324,9 @@ export function fixtureSemanticQualify(userText: string): NoraTurnQualification
           !line.startsWith("Produis ") &&
           !line.startsWith("N'affirme") &&
           !line.startsWith("Si des étapes"),
-      );
+      )
+      .map((line) => pilotFacingApplicativeFactLine(line))
+      .filter(Boolean);
     return dialogue(
       "Restitution des faits applicatifs",
       ["Nora (fixture FAKE, not LIVE): restitution à partir des faits reçus.", ...factLines].join(
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
index 741f88bf3..fd843f385 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
@@ -440,6 +440,12 @@ export function publicationPreparedFromExistingAttempt(row: {
  * Structured operation results for one cognitive continuation.
  * Key/value lines only — Nora formulates the conversational reply.
  */
+export type { ApplicativeFactsInput } from "./applicative-facts-presentation";
+export {
+  pilotFacingApplicativeFacts,
+  pilotFacingApplicativeFactLine,
+} from "./applicative-facts-presentation";
+
 export function applicativeFactsForNora(input: {
   document?: {
     act?: string | null;
@@ -493,129 +499,101 @@ export function applicativeFactsForNora(input: {
   activityMissed?: number;
 }): string {
   const lines: string[] = [];
-  const métierStatus = (status: string | null | undefined): string => {
-    const value = (status ?? "").toUpperCase();
-    if (
-      value === "AVAILABLE" ||
-      value === "APPLIED" ||
-      value === "CREATED" ||
-      value === "UPDATED" ||
-      value === "OK" ||
-      value === "SUCCESS" ||
-      value === "COMPLETED"
-    ) {
-      return "enregistré";
-    }
-    if (value === "PARTIAL") return "partiel";
-    if (value === "REJECTED" || value === "FORBIDDEN" || value === "REFUSED_WRITE_DISABLED") return "refusé";
-    if (value === "FAILED" || value === "DISPATCH_FAILED") return "échec";
-    if (value === "NOT_EXECUTED" || value === "SKIPPED") return "non exécuté";
-    if (value === "UNKNOWN") return "à confirmer";
-    if (value === "PREPARED_AWAITING_AUTH" || value === "PREPARED") return "préparé, en attente d'autorisation";
-    if (value === "DRAFT") return "brouillon";
-    return value ? "état constaté" : "état non précisé";
-  };
-  const métierReason = (reason: string | null | undefined): string | null => {
-    const text = (reason ?? "").trim();
-    if (!text) return null;
-    if (/^[A-Z][A-Z0-9_]{2,}(:|$)/.test(text)) return null;
-    if (/\b(acq_|subj_|msg_|src_|dec_|doc_|tcmd_|prep_|proj_|efx_|ctr_)[a-z0-9-]+/i.test(text)) return null;
-    return text.slice(0, 220);
-  };
   const doc = input.document;
   if (doc && (doc.status || doc.act)) {
-    const act =
-      doc.act === "REVISE" ? "révision documentaire" : doc.act === "CREATE" ? "création documentaire" : "document";
     lines.push(
       [
-        `${act} : ${métierStatus(doc.status)}`,
-        doc.revisionNumber != null ? `version ${doc.revisionNumber}` : null,
-        métierReason(doc.reason),
-        doc.idempotentReplay ? "reprise sans nouvel enregistrement" : null,
+        "document",
+        doc.act ? `act=${doc.act}` : null,
+        doc.status ? `status=${doc.status}` : null,
+        doc.documentId ? `documentId=${doc.documentId}` : null,
+        doc.revisionId ? `revisionId=${doc.revisionId}` : null,
+        doc.revisionNumber != null ? `revisionNumber=${doc.revisionNumber}` : null,
+        doc.reason ? `reason=${doc.reason}` : null,
+        doc.idempotentReplay ? "idempotentReplay=true" : null,
       ]
         .filter(Boolean)
-        .join(" — "),
+        .join(" "),
     );
   }
   for (const effect of input.pilotage ?? []) {
     if (!effect) continue;
     if (!effect.attempted && (effect.status ?? "").toUpperCase() !== "NOT_EXECUTED") continue;
-    const operation =
-      effect.operation === "RECORD_DECISION" || effect.operation === "REVISE_DECISION"
-        ? "décision"
-        : effect.operation === "OPEN_CYCLE" || effect.operation === "CLOSE_CYCLE" || effect.operation === "TRANSITION_CYCLE"
-          ? "cycle"
-          : effect.operation === "RETAIN_TRAJECTORY" || effect.operation === "PROPOSE_TRAJECTORY"
-            ? "trajectoire"
-            : "pilotage";
     lines.push(
       [
-        `${operation} : ${métierStatus(effect.status)}`,
-        métierReason(effect.reason),
+        "pilotage",
+        effect.operation ? `operation=${effect.operation}` : null,
+        effect.status ? `status=${effect.status}` : null,
+        effect.intentClarity ? `clarity=${effect.intentClarity}` : null,
+        effect.decisionId ? `decisionId=${effect.decisionId}` : null,
+        effect.reasonCode ? `reasonCode=${effect.reasonCode}` : null,
+        effect.reason ? `reason=${effect.reason}` : null,
       ]
         .filter(Boolean)
-        .join(" — "),
+        .join(" "),
     );
   }
   for (const effect of input.knowledge ?? []) {
     if (!effect) continue;
-    const kind = (effect.proposalKind ?? "").toUpperCase();
-    const label =
-      kind === "OPEN_POINT"
-        ? "point ouvert"
-        : kind === "SUBJECT"
-          ? "sujet"
-          : kind === "KNOWLEDGE_RELATION" || kind === "RELATION"
-            ? "contradiction"
-            : "connaissance";
     lines.push(
       [
-        `${label} : ${métierStatus(effect.status)}`,
-        métierReason(effect.reason),
-        effect.attempted === false ? "non tenté" : null,
+        "knowledge",
+        effect.proposalKind ? `kind=${effect.proposalKind}` : null,
+        effect.status ? `status=${effect.status}` : null,
+        effect.ownerRef ? `ownerRef=${effect.ownerRef}` : null,
+        effect.reason ? `reason=${effect.reason}` : null,
+        effect.attempted === false ? "attempted=false" : null,
       ]
         .filter(Boolean)
-        .join(" — "),
+        .join(" "),
     );
   }
   const pub = input.publication;
   if (pub?.attempted) {
     lines.push(
       [
-        `publication : ${métierStatus(pub.outcome)}`,
-        pub.repositoryFullName ? `dépôt ${pub.repositoryFullName}` : null,
-        pub.publicationBranch ? `branche ${pub.publicationBranch}` : null,
-        pub.targetPath ? `chemin ${pub.targetPath}` : null,
-        pub.prNumber != null ? `demande ${pub.prNumber}` : null,
-        pub.revisionNumber != null ? `version ${pub.revisionNumber}` : null,
-        pub.documentTitle ? `titre ${pub.documentTitle}` : null,
-        métierReason(pub.reason),
+        "publication",
+        pub.outcome ? `outcome=${pub.outcome}` : null,
+        pub.attemptId ? `attemptId=${pub.attemptId}` : null,
+        pub.decisionId ? `decisionId=${pub.decisionId}` : null,
+        pub.repositoryFullName ? `repository=${pub.repositoryFullName}` : null,
+        pub.publicationBranch ? `branch=${pub.publicationBranch}` : null,
+        pub.targetPath ? `path=${pub.targetPath}` : null,
+        pub.commitSha ? `commitSha=${pub.commitSha}` : null,
+        pub.prNumber != null ? `prNumber=${pub.prNumber}` : null,
+        pub.revisionNumber != null ? `revisionNumber=${pub.revisionNumber}` : null,
+        pub.documentTitle ? `title=${pub.documentTitle}` : null,
+        pub.reason ? `reason=${pub.reason}` : null,
       ]
         .filter(Boolean)
-        .join(" — "),
+        .join(" "),
     );
   } else if (input.publicationRecognizedWithoutAttempt) {
-    lines.push("publication : non tentée");
+    lines.push("publication outcome=NOT_ATTEMPTED");
   }
   if (input.contract) {
     lines.push(
       [
-        input.contract.recorded ? "contrat enregistré" : "contrat non enregistré",
-        input.contract.version != null ? `version ${input.contract.version}` : null,
-        input.contract.status ? métierStatus(input.contract.status) : null,
-        métierReason(input.contract.reason),
-        input.contract.mandateNote?.trim() || null,
+        "contract",
+        `recorded=${input.contract.recorded ? "true" : "false"}`,
+        input.contract.contractId ? `contractId=${input.contract.contractId}` : null,
+        input.contract.version != null ? `version=${input.contract.version}` : null,
+        input.contract.status ? `status=${input.contract.status}` : null,
+        input.contract.fingerprint ? `fingerprint=${input.contract.fingerprint}` : null,
+        input.contract.reason ? `reason=${input.contract.reason}` : null,
+        input.contract.mandateNote ? `mandateNote=${input.contract.mandateNote}` : null,
       ]
         .filter(Boolean)
-        .join(" — "),
+        .join(" "),
     );
   }
   if ((input.activityMissed ?? 0) > 0) {
-    lines.push(`activité : inscription incomplète (${input.activityMissed})`);
+    lines.push(`activityInscription status=MISSED count=${input.activityMissed}`);
   }
   return lines.join("\n");
 }
 
+
 /**
  * One continuation after the turn's operations. Reuses generateNoraReply.
  * Contract reading is available. Recording another version is not.
@@ -627,6 +605,8 @@ export async function cognitiveContinueFromFacts(input: {
   userText: string;
   factsBlock: string;
   contextSnippets: string[];
+  primaryReply?: string | null;
+  attestedReads?: Array<{ filename: string; coverage?: string | null }>;
   cognitiveWorkId?: string | null;
   segmentIndex?: number | null;
   workResources?: Parameters<typeof generateNoraReply>[0]["workResources"];
@@ -661,9 +641,19 @@ export async function cognitiveContinueFromFacts(input: {
       qualification: unavailableQualification("COGNITIVE_RESOURCES_UNREADABLE"),
     };
   }
+  const primary = (input.primaryReply ?? "").trim();
+  const attested = (input.attestedReads ?? [])
+    .map((row) => `${row.filename}${row.coverage ? ` (${row.coverage})` : ""}`)
+    .filter(Boolean);
   const result = await generateNoraReply({
     userText:
       `${input.userText}\n\n` +
+      (primary
+        ? `Réponse d'analyse déjà produite pendant ce tour — conserve-la, ne la contredis pas et ne prétends pas qu'une lecture attestée n'a pas eu lieu :\n${primary}\n\n`
+        : "") +
+      (attested.length
+        ? `Lectures attestées pendant ce tour : ${attested.join(" ; ")}.\n\n`
+        : "") +
       `${APPLICATIVE_FACTS_MARKER} (non négociables — ne pas les contredire)\n` +
       `${input.factsBlock}\n\n` +
       `Produis une restitution fidèle à ces faits, en langage métier. N'affirme aucun effet absent de cette liste. N'expose aucun identifiant interne, UUID ou nom de commande technique. ` +
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 2fee44dc7..6e07eeec9 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1812,6 +1812,7 @@ async function runLiveWithToolsInner(
     "- Le Journal est un outil de travail. Les extraits initiaux orientent ; ils ne limitent pas la lecture. read_subject_knowledge lit la synthèse, le parent, les enfants, les acquis, les points ouverts et les identifiants des messages sources. read_conversation_messages lit ces messages en entier, par fragments si le message est long. Les messages liés à un sujet ne bornent pas l'enquête : un échange utile peut se trouver ailleurs dans le fil.",
     "- Suffisance : si le contexte ne permet pas encore le travail, poursuis la lecture dans le budget technique. S'il suffit, réponds sans relire tout le projet. Une synthèse antérieure insuffisante pour la question posée n'est pas une connaissance suffisante.",
     "- Quand une lecture révèle un échange utile non rattaché, enrichis le sujet existant (synthèse, acquis ou point ouvert, avec sourceMessageIds) plutôt que de créer un doublon.",
+    "- Les faits applicatifs confirmés sont un contexte machine pour la continuité. Utilise leurs identités, versions, empreintes, états et raisons. Dans la réponse au Pilote, formule le résultat en langage métier. N'affiche un identifiant précis que s'il est pertinent ou demandé. N'affirme jamais un effet non confirmé.",
     "- Ne place aucun diagnostic technique (clientIntentKey, step, capability status, UUID, identifiant interne) dans replyDraft.",
     "- Sas sans projet: si le Pilote demande et autorise un document D4, status=QUALIFIED avec d4.create_document REQUEST_EFFECT + documentProposal ; Studio exécutera l'effet. Ne mets pas UNAVAILABLE pour seule absence de projet ou d'outil d'écriture Nora.",
     "",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
index 3a7b3fe01..f0215a657 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/semantic-qualification.ts
@@ -2189,6 +2189,17 @@ export function normalizeKnowledgeRecordKind(
   return null;
 }
 
+function importedSourceIdsFromIntent(intent: NoraTurnQualification["intents"][number]): string[] | undefined {
+  const ids = [
+    ...(intent.parameters.sourceImportedSourceIds ?? []),
+    ...(intent.sourceEvidence ?? []),
+  ]
+    .map((id) => id.trim())
+    .filter((id) => id.startsWith("src_"));
+  const unique = [...new Set(ids)];
+  return unique.length > 0 ? unique : undefined;
+}
+
 export function extractKnowledgeProposals(
   q: NoraTurnQualification,
 ): KnowledgeCapitalisationProposal[] {
@@ -2232,9 +2243,7 @@ export function extractKnowledgeProposals(
         subjectOrganization: intent.parameters.subjectOrganization,
         mergeSourceSubjectId: intent.parameters.mergeSourceSubjectId?.trim() || undefined,
         sourceMessageIds: intent.parameters.sourceMessageIds?.map((id) => id.trim()).filter(Boolean),
-        sourceImportedSourceIds: intent.parameters.sourceImportedSourceIds
-          ?.map((id) => id.trim())
-          .filter(Boolean),
+        sourceImportedSourceIds: importedSourceIdsFromIntent(intent),
         materialContradiction,
       });
       continue;
@@ -2248,9 +2257,7 @@ export function extractKnowledgeProposals(
       subjectId: intent.parameters.subjectId?.trim() || undefined,
       continuityReason: intent.parameters.continuityReason?.trim() || undefined,
       sourceMessageIds: intent.parameters.sourceMessageIds?.map((id) => id.trim()).filter(Boolean),
-      sourceImportedSourceIds: intent.parameters.sourceImportedSourceIds
-        ?.map((id) => id.trim())
-        .filter(Boolean),
+      sourceImportedSourceIds: importedSourceIdsFromIntent(intent),
       materialContradiction,
     });
   }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index ce5ebf46a..57c38ce5a 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1718,7 +1718,11 @@ export async function postUserMessageAndNora(
       observedQualificationId?: string | null;
     } | null;
     importedUploadIds?: string[];
-    referencedImportedSources?: Array<{ sourceId: string; expectedSha256?: string | null }>;
+    referencedImportedSources?: Array<{
+      sourceId: string;
+      expectedSha256?: string | null;
+      contentSha256?: string | null;
+    }>;
     sessionId?: string;
     /**
      * Test seam for the provider boundary. HTTP routes do not pass it.
@@ -1805,7 +1809,14 @@ export async function postUserMessageAndNora(
   );
 
   const importedUploadIds = [...new Set((opts?.importedUploadIds ?? []).map((id) => id.trim()).filter(Boolean))];
-  const referencedImportedSources = (opts?.referencedImportedSources ?? []).filter((ref) => ref.sourceId?.trim());
+  const referencedImportedSources = (opts?.referencedImportedSources ?? [])
+    .map((ref) => {
+      const sourceId = ref.sourceId?.trim();
+      if (!sourceId) return null;
+      const expectedSha256 = ref.expectedSha256?.trim() || ref.contentSha256?.trim() || null;
+      return { sourceId, expectedSha256 };
+    })
+    .filter((ref): ref is { sourceId: string; expectedSha256: string | null } => Boolean(ref));
   let resolvedUploads: Awaited<ReturnType<typeof import("@/domains/imported-sources/service").resolveUploadsForTurn>> | null =
     null;
   let resolvedReferences: Awaited<
@@ -6363,7 +6374,9 @@ export async function postUserMessageAndNora(
     knowledge: knowledgeEffectRecords,
     pilotage: pilotageEffectRecords,
   });
-  if (!ownershipLostBeforeD4 && factsBlock.trim()) {
+  if (!ownershipLostBeforeD4 && factsBlock.trim() && restitutionStance.keepPrimaryWithoutContinuation) {
+    assistantBody = (qualification.replyDraft || reply.content || assistantBody).trim() || assistantBody;
+  } else if (!ownershipLostBeforeD4 && factsBlock.trim()) {
     if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
       try {
         const workId = cognitiveWorkMeta?.workId ?? null;
@@ -6401,6 +6414,19 @@ export async function postUserMessageAndNora(
           userText: content,
           factsBlock,
           contextSnippets,
+          primaryReply: reply.content || qualification.replyDraft || null,
+          attestedReads: (reply.observedToolSources ?? [])
+            .filter(
+              (source) =>
+                source.executedOperation === "read_imported_source" &&
+                (source.coverage === "CONSULTED" ||
+                  source.coverage === "PARTIAL" ||
+                  source.coverage === "VERIFIED"),
+            )
+            .map((source) => ({
+              filename: source.title ?? source.ref,
+              coverage: source.coverage,
+            })),
           cognitiveWorkId: workId,
           segmentIndex: carriedResources?.segmentCalls ?? null,
           workResources: carriedResources,
diff --git a/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts b/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts
index cf96437da..1b56c5078 100644
--- a/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts
+++ b/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts
@@ -1,6 +1,7 @@
 /**
  * Turn binding for imported sources already admitted in the current preparation.
  * A reference never re-uploads, never copies across projects, and never revives a deleted source.
+ * The canonical transport field is expectedSha256. contentSha256 is accepted only as a compatibility alias.
  */
 import { and, eq, inArray } from "drizzle-orm";
 import { db } from "@/db/client";
@@ -12,6 +13,10 @@ import {
 import { StudioError } from "@/lib/http-errors";
 import { getPreparationContext } from "@/domains/preparation/service";
 
+const SHA256_HEX = /^[a-fA-F0-9]{64}$/;
+
+type QueryExecutor = Pick<typeof db, "select" | "insert">;
+
 export type ReferencedImportedSource = {
   sourceId: string;
   filename: string;
@@ -27,6 +32,39 @@ export type TurnImportedSourceRef = {
   expectedSha256?: string | null;
 };
 
+export type ReferencedImportedSourceDto = {
+  sourceId?: unknown;
+  expectedSha256?: unknown;
+  contentSha256?: unknown;
+};
+
+export function isImportedSourceSha256(value: string | null | undefined): value is string {
+  return Boolean(value && SHA256_HEX.test(value));
+}
+
+/**
+ * Canonical DTO for a referenced source.
+ * expectedSha256 is required. contentSha256 is a compatibility alias used by the previous client.
+ */
+export function normalizeReferencedImportedSourceDto(
+  row: ReferencedImportedSourceDto | null | undefined,
+): TurnImportedSourceRef | null {
+  if (!row || typeof row.sourceId !== "string" || !row.sourceId.trim()) return null;
+  const expected =
+    typeof row.expectedSha256 === "string" && row.expectedSha256.trim()
+      ? row.expectedSha256.trim()
+      : typeof row.contentSha256 === "string" && row.contentSha256.trim()
+        ? row.contentSha256.trim()
+        : "";
+  if (!isImportedSourceSha256(expected)) {
+    throw new StudioError(
+      "INVALID_REQUEST",
+      "L'empreinte de la pièce référencée est absente ou invalide.",
+    );
+  }
+  return { sourceId: row.sourceId.trim(), expectedSha256: expected.toLowerCase() };
+}
+
 function uniqueRefs(refs: TurnImportedSourceRef[]): TurnImportedSourceRef[] {
   const seen = new Set<string>();
   const out: TurnImportedSourceRef[] = [];
@@ -34,10 +72,14 @@ function uniqueRefs(refs: TurnImportedSourceRef[]): TurnImportedSourceRef[] {
     const sourceId = ref.sourceId.trim();
     if (!sourceId || seen.has(sourceId)) continue;
     seen.add(sourceId);
-    out.push({
-      sourceId,
-      expectedSha256: ref.expectedSha256?.trim() || null,
-    });
+    const expectedSha256 = ref.expectedSha256?.trim().toLowerCase() || null;
+    if (!isImportedSourceSha256(expectedSha256)) {
+      throw new StudioError(
+        "INVALID_REQUEST",
+        "L'empreinte de la pièce référencée est absente ou invalide.",
+      );
+    }
+    out.push({ sourceId, expectedSha256 });
   }
   return out;
 }
@@ -104,23 +146,26 @@ export async function resolveReferencedImportedSources(input: {
   preparationId: string;
   projectId?: string | null;
   refs: TurnImportedSourceRef[];
+  executor?: QueryExecutor;
+  lock?: boolean;
 }): Promise<ReferencedImportedSource[]> {
   const refs = uniqueRefs(input.refs);
   if (refs.length === 0) return [];
+  const executor = input.executor ?? db;
   const ctx = await getPreparationContext(input.pilotId, input.preparationId);
   if (!ctx.preparation) throw new StudioError("NOT_FOUND", "Préparation introuvable");
   if (input.projectId && ctx.project?.id && ctx.project.id !== input.projectId) {
     throw new StudioError("ACCESS_DENIED", "Cette source n'appartient pas à ce projet.");
   }
   const ids = refs.map((ref) => ref.sourceId);
-  const deleted = await db
+  const deleted = await executor
     .select({ sourceId: importedSourceDeletions.sourceId })
     .from(importedSourceDeletions)
     .where(inArray(importedSourceDeletions.sourceId, ids));
   if (deleted.length > 0) {
     throw new StudioError("NOT_FOUND", "Cette source n'est plus disponible.");
   }
-  const rows = await db
+  const query = executor
     .select()
     .from(importedSources)
     .where(
@@ -130,6 +175,7 @@ export async function resolveReferencedImportedSources(input: {
         inArray(importedSources.id, ids),
       ),
     );
+  const rows = input.lock ? await query.for("update") : await query;
   const byId = new Map(rows.map((row) => [row.id, row]));
   const resolved: ReferencedImportedSource[] = [];
   for (const ref of refs) {
@@ -140,7 +186,7 @@ export async function resolveReferencedImportedSources(input: {
     if (input.projectId && row.projectId && row.projectId !== input.projectId) {
       throw new StudioError("ACCESS_DENIED", "Cette source n'appartient pas à ce projet.");
     }
-    if (ref.expectedSha256 && ref.expectedSha256 !== row.contentSha256) {
+    if (ref.expectedSha256 !== row.contentSha256.toLowerCase()) {
       throw new StudioError("CONFLICT", "La source a changé. Aucune autre version n'est utilisée.");
     }
     resolved.push({
@@ -164,32 +210,39 @@ export async function linkExistingImportedSourcesToMessage(input: {
   sources: ReferencedImportedSource[];
 }): Promise<void> {
   if (input.sources.length === 0) return;
-  const fresh = await resolveReferencedImportedSources({
-    pilotId: input.pilotId,
-    preparationId: input.preparationId,
-    projectId: input.projectId,
-    refs: input.sources.map((source) => ({
-      sourceId: source.sourceId,
-      expectedSha256: source.contentSha256,
-    })),
-  });
-  const existing = await db
-    .select({
-      sourceId: importedSourceMessageLinks.sourceId,
-      ordinal: importedSourceMessageLinks.ordinal,
-    })
-    .from(importedSourceMessageLinks)
-    .where(eq(importedSourceMessageLinks.messageId, input.messageId));
-  const linked = new Set(existing.map((row) => row.sourceId));
-  let ordinal = existing.reduce((max, row) => Math.max(max, row.ordinal), -1) + 1;
-  for (const source of fresh) {
-    if (linked.has(source.sourceId)) continue;
-    await db.insert(importedSourceMessageLinks).values({
-      messageId: input.messageId,
-      sourceId: source.sourceId,
-      ordinal,
+  await db.transaction(async (tx) => {
+    const fresh = await resolveReferencedImportedSources({
+      pilotId: input.pilotId,
+      preparationId: input.preparationId,
+      projectId: input.projectId,
+      refs: input.sources.map((source) => ({
+        sourceId: source.sourceId,
+        expectedSha256: source.contentSha256,
+      })),
+      executor: tx,
+      lock: true,
     });
-    linked.add(source.sourceId);
-    ordinal += 1;
-  }
+    if (fresh.length !== input.sources.length) {
+      throw new StudioError("CONFLICT", "Le rattachement des pièces n'a pas pu être confirmé.");
+    }
+    const existing = await tx
+      .select({
+        sourceId: importedSourceMessageLinks.sourceId,
+        ordinal: importedSourceMessageLinks.ordinal,
+      })
+      .from(importedSourceMessageLinks)
+      .where(eq(importedSourceMessageLinks.messageId, input.messageId));
+    const linked = new Set(existing.map((row) => row.sourceId));
+    let ordinal = existing.reduce((max, row) => Math.max(max, row.ordinal), -1) + 1;
+    for (const source of fresh) {
+      if (linked.has(source.sourceId)) continue;
+      await tx.insert(importedSourceMessageLinks).values({
+        messageId: input.messageId,
+        sourceId: source.sourceId,
+        ordinal,
+      });
+      linked.add(source.sourceId);
+      ordinal += 1;
+    }
+  });
 }
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
index 6072c4dbb..6b9fc411a 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
@@ -3,6 +3,7 @@ import { eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import {
   humanDecisions,
+  importedSourceMessageLinks,
   importedSources,
   knowledgeAcquis,
   pilots,
@@ -408,7 +409,7 @@ describe("E1 functional and cognitive correction", () => {
     await expect(
       postUserMessageAndNora(other, foreign.id, "Lis cette pièce.", {
         clientTurnKey: newId("turn"),
-        referencedImportedSources: [{ sourceId: source.id }],
+        referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
         generateReply: async (input) =>
           replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
       }),
@@ -432,4 +433,175 @@ describe("E1 functional and cognitive correction", () => {
     ).rejects.toThrow();
     expect(await listImportedSources(owner, prep.id)).toHaveLength(0);
   });
+
+  it("F10 F11 F12 refuse a missing fingerprint, a divergent fingerprint, another project, and a partial multi-ref turn", async () => {
+    const owner = await pilot("Pilote F10b");
+    const { prep, projectId } = await seedProject(owner, "Projet F10b");
+    const otherPrep = await openOrCreatePreparation(owner);
+    await updatePreview(owner, otherPrep.id, "Autre projet F10b", "Second projet du même pilote");
+    const otherRefreshed = (await db.select().from(preparations).where(eq(preparations.id, otherPrep.id)))[0];
+    const otherCreated = await createProjectCommand({
+      pilotId: owner,
+      preparationId: otherPrep.id,
+      expectedCreationRevision: otherRefreshed?.creationRevision ?? 0,
+      projectName: "Autre projet F10b",
+      previewSummary: "Second projet du même pilote",
+      idempotencyKey: newId("idem"),
+    });
+    expect(otherCreated.status).toBe("CREATED");
+    const sessionId = newId("sess");
+    const first = await stageImportedUpload({
+      pilotId: owner,
+      preparationId: prep.id,
+      sessionId,
+      filename: "piece-a.txt",
+      bytes: Buffer.from("Piece A synthetique.", "utf8"),
+    });
+    const second = await stageImportedUpload({
+      pilotId: owner,
+      preparationId: prep.id,
+      sessionId,
+      filename: "piece-b.txt",
+      bytes: Buffer.from("Piece B synthetique.", "utf8"),
+    });
+    await postUserMessageAndNora(owner, prep.id, "", {
+      clientTurnKey: newId("turn"),
+      sessionId,
+      importedUploadIds: [first.uploadId, second.uploadId],
+      generateReply: async (input) =>
+        replyFor(input, qualification({ goal: "Accuser", replyDraft: "Pièces reçues." })),
+    });
+    await drainImportedSourceJobs();
+    const sources = await listImportedSources(owner, prep.id);
+    expect(sources).toHaveLength(2);
+    const [a, b] = sources;
+
+    await expect(
+      postUserMessageAndNora(owner, prep.id, "Lis.", {
+        clientTurnKey: newId("turn"),
+        referencedImportedSources: [{ sourceId: a!.id }],
+        generateReply: async (input) =>
+          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
+      }),
+    ).rejects.toThrow(/empreinte/i);
+
+    await expect(
+      postUserMessageAndNora(owner, prep.id, "Lis.", {
+        clientTurnKey: newId("turn"),
+        referencedImportedSources: [{ sourceId: a!.id, expectedSha256: "c".repeat(64) }],
+        generateReply: async (input) =>
+          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
+      }),
+    ).rejects.toThrow(/changé|version/i);
+
+    await expect(
+      postUserMessageAndNora(owner, otherPrep.id, "Lis.", {
+        clientTurnKey: newId("turn"),
+        referencedImportedSources: [{ sourceId: a!.id, expectedSha256: a!.contentSha256 }],
+        generateReply: async (input) =>
+          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
+      }),
+    ).rejects.toThrow(/disponible|appartient|introuvable/i);
+
+    const beforePartial = await db
+      .select()
+      .from(importedSourceMessageLinks)
+      .where(eq(importedSourceMessageLinks.sourceId, a!.id));
+    await expect(
+      postUserMessageAndNora(owner, prep.id, "Lis les deux.", {
+        clientTurnKey: newId("turn"),
+        referencedImportedSources: [
+          { sourceId: a!.id, expectedSha256: a!.contentSha256 },
+          { sourceId: b!.id, expectedSha256: "d".repeat(64) },
+        ],
+        generateReply: async (input) =>
+          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
+      }),
+    ).rejects.toThrow(/changé|version/i);
+    const afterPartial = await db
+      .select()
+      .from(importedSourceMessageLinks)
+      .where(eq(importedSourceMessageLinks.sourceId, a!.id));
+    expect(afterPartial).toHaveLength(beforePartial.length);
+
+    const replayKey = newId("turn");
+    const firstReplay = await postUserMessageAndNora(owner, prep.id, "Référence seule", {
+      clientTurnKey: replayKey,
+      referencedImportedSources: [{ sourceId: a!.id, expectedSha256: a!.contentSha256 }],
+      generateReply: async (input) =>
+        replyFor(input, qualification({ goal: "Réf", replyDraft: "Référence reçue." })),
+    });
+    expect(firstReplay.status).toBe("COMPLETE");
+    const secondReplay = await postUserMessageAndNora(owner, prep.id, "Référence seule", {
+      clientTurnKey: replayKey,
+      referencedImportedSources: [{ sourceId: a!.id, expectedSha256: a!.contentSha256 }],
+      generateReply: async (input) =>
+        replyFor(input, qualification({ goal: "Réf", replyDraft: "ne doit pas repartir" })),
+    });
+    expect(secondReplay.idempotentReplay).toBe(true);
+    const links = await db
+      .select()
+      .from(importedSourceMessageLinks)
+      .where(eq(importedSourceMessageLinks.sourceId, a!.id));
+    const linkedMessages = new Set(links.map((row) => row.messageId));
+    expect(linkedMessages.size).toBe(links.length);
+
+    await deleteImportedSource(owner, prep.id, a!.id);
+    await expect(
+      postUserMessageAndNora(owner, prep.id, "Référence seule", {
+        clientTurnKey: replayKey,
+        referencedImportedSources: [{ sourceId: a!.id, expectedSha256: a!.contentSha256 }],
+        generateReply: async (input) =>
+          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
+      }),
+    ).rejects.toThrow(/plus disponible|introuvable|conflit|payload/i);
+    expect(projectId).toBeTruthy();
+  });
+
+  it("F12 does not revive a source deleted while a reference turn is in flight", async () => {
+    const owner = await pilot("Pilote F12c");
+    const { prep } = await seedProject(owner, "Projet F12c");
+    const sessionId = newId("sess");
+    const staged = await stageImportedUpload({
+      pilotId: owner,
+      preparationId: prep.id,
+      sessionId,
+      filename: "course-synthetique.txt",
+      bytes: Buffer.from("Course synthetique.", "utf8"),
+    });
+    await postUserMessageAndNora(owner, prep.id, "", {
+      clientTurnKey: newId("turn"),
+      sessionId,
+      importedUploadIds: [staged.uploadId],
+      generateReply: async (input) =>
+        replyFor(input, qualification({ goal: "Accuser", replyDraft: "Pièce reçue." })),
+    });
+    await drainImportedSourceJobs();
+    const source = (await listImportedSources(owner, prep.id))[0]!;
+    const turn = postUserMessageAndNora(owner, prep.id, "Référence concurrente", {
+      clientTurnKey: newId("turn"),
+      referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
+      generateReply: async (input) =>
+        replyFor(input, qualification({ goal: "Réf", replyDraft: "Référence traitée." })),
+    });
+    const deletion = deleteImportedSource(owner, prep.id, source.id);
+    const settled = await Promise.allSettled([turn, deletion]);
+    expect(settled[1]?.status).toBe("fulfilled");
+    expect(await listImportedSources(owner, prep.id)).toHaveLength(0);
+    await expect(
+      readImportedSourceText({
+        pilotId: owner,
+        preparationId: prep.id,
+        sourceId: source.id,
+      }),
+    ).rejects.toThrow();
+    await expect(
+      postUserMessageAndNora(owner, prep.id, "Relis.", {
+        clientTurnKey: newId("turn"),
+        referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
+        generateReply: async (input) =>
+          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
+      }),
+    ).rejects.toThrow(/plus disponible|introuvable/i);
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
new file mode 100644
index 000000000..705499690
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
@@ -0,0 +1,133 @@
+import { expect, test } from "@playwright/test";
+import { eq } from "drizzle-orm";
+import { db } from "../../src/db/client";
+import { importedSources, preparations } from "../../src/db/schema";
+import { createProjectCommand } from "../../src/domains/preparation/create-project";
+import { openOrCreatePreparation, updatePreview } from "../../src/domains/preparation/service";
+import { newId } from "../../src/lib/ids";
+import { createSyntheticCiSession } from "./synthetic-session";
+
+test("F10 transports the selected source fingerprint through the real composer and API", async ({
+  page,
+}) => {
+  test.setTimeout(120_000);
+  const session = await createSyntheticCiSession();
+  const preparation = await openOrCreatePreparation(session.pilotId);
+  const marker = `Projet ref ${newId("mark").slice(-8)}`;
+  await updatePreview(session.pilotId, preparation.id, marker, "Référence synthétique");
+  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
+  const created = await createProjectCommand({
+    pilotId: session.pilotId,
+    preparationId: preparation.id,
+    expectedCreationRevision: refreshed?.creationRevision ?? 0,
+    projectName: marker,
+    previewSummary: "Référence synthétique",
+    idempotencyKey: newId("idem"),
+  });
+  expect(created.status).toBe("CREATED");
+  if (created.status !== "CREATED") return;
+
+  await page.context().addCookies([
+    {
+      name: session.cookieName,
+      value: session.cookieValue,
+      url: "http://127.0.0.1:3310",
+      httpOnly: true,
+      sameSite: "Lax",
+    },
+  ]);
+
+  const upload = await page.request.post(
+    `/api/preparations/${preparation.id}/imported-sources/uploads`,
+    {
+      multipart: {
+        file: {
+          name: "note-synthetique.txt",
+          mimeType: "text/plain",
+          buffer: Buffer.from("Note synthetique de reference.", "utf8"),
+        },
+      },
+    },
+  );
+  expect(upload.ok()).toBe(true);
+  const staged = (await upload.json()) as { uploadId?: string };
+  expect(staged.uploadId).toBeTruthy();
+
+  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
+    data: {
+      content: "",
+      clientTurnKey: newId("turn"),
+      importedUploadIds: [staged.uploadId],
+    },
+  });
+
+  let source: { id: string; contentSha256: string } | undefined;
+  for (let i = 0; i < 20; i += 1) {
+    const rows = await db
+      .select()
+      .from(importedSources)
+      .where(eq(importedSources.preparationId, preparation.id));
+    if (rows[0]?.contentSha256) {
+      source = { id: rows[0].id, contentSha256: rows[0].contentSha256 };
+      break;
+    }
+    await page.waitForTimeout(250);
+  }
+  expect(source?.contentSha256).toMatch(/^[a-f0-9]{64}$/);
+
+  await page.goto(`/projects/${created.projectId}`);
+  await expect(page.getByTestId("nora-composer")).toBeVisible({ timeout: 20_000 });
+  await page.getByTestId("nav-documents").click();
+  await page.getByTestId("library-tab-imported").click();
+  await page.getByTestId(`imported-source-card-${source!.id}`).click();
+  await page.getByTestId("imported-source-exchange-nora").click();
+  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-synthetique.txt");
+  await expect(page.getByTestId("thread-send")).toBeEnabled();
+
+  const postPromise = page.waitForRequest(
+    (request) =>
+      request.method() === "POST" &&
+      request.url().includes(`/api/preparations/${preparation.id}/messages`),
+  );
+  await page.getByTestId("thread-send").click();
+  const posted = await postPromise;
+  const payload = posted.postDataJSON() as {
+    content?: string;
+    referencedImportedSources?: Array<{
+      sourceId?: string;
+      expectedSha256?: string;
+      contentSha256?: string;
+    }>;
+    importedUploadIds?: string[];
+  };
+  expect(payload.content ?? "").toBe("");
+  expect(payload.importedUploadIds ?? []).toEqual([]);
+  expect(payload.referencedImportedSources).toEqual([
+    { sourceId: source!.id, expectedSha256: source!.contentSha256 },
+  ]);
+
+  const missing = await page.request.post(`/api/preparations/${preparation.id}/messages`, {
+    data: {
+      content: "Lis",
+      clientTurnKey: newId("turn"),
+      referencedImportedSources: [{ sourceId: source!.id }],
+    },
+  });
+  expect(missing.status()).toBe(400);
+
+  const wrong = await page.request.post(`/api/preparations/${preparation.id}/messages`, {
+    data: {
+      content: "Lis",
+      clientTurnKey: newId("turn"),
+      referencedImportedSources: [{ sourceId: source!.id, expectedSha256: "e".repeat(64) }],
+    },
+  });
+  expect(wrong.status()).toBe(409);
+
+  const remaining = await db
+    .select()
+    .from(importedSources)
+    .where(eq(importedSources.preparationId, preparation.id));
+  expect(remaining).toHaveLength(1);
+  expect(remaining[0]?.id).toBe(source!.id);
+});
diff --git a/projects/sfia-studio-next/web/tests/integration/publication-target-post-uat.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/publication-target-post-uat.pg.test.ts
index 4e890cfb8..de5d4cd22 100644
--- a/projects/sfia-studio-next/web/tests/integration/publication-target-post-uat.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/publication-target-post-uat.pg.test.ts
@@ -220,7 +220,7 @@ describe("POST-UAT publication target + WRITE-off (PG / SCRIPTED)", () => {
         reason: "GitHub FORBIDDEN/UNAUTHORIZED (401)",
       },
     });
-    expect(narrative).toContain("publication : échec");
+    expect(narrative).toContain("outcome=DISPATCH_FAILED");
     expect(narrative).not.toMatch(/Je publie|a été publié/);
 
     // Restore SCRIPTED for other suites in-process
diff --git a/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts b/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
index 2890eee5c..f033c5d08 100644
--- a/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
@@ -1,5 +1,9 @@
 import { describe, expect, it } from "vitest";
-import { applicativeFactsForNora } from "@/domains/conversation/mission-continuity";
+import {
+  applicativeFactsForNora,
+  pilotFacingApplicativeFacts,
+} from "@/domains/conversation/mission-continuity";
+import { normalizeReferencedImportedSourceDto } from "@/domains/imported-sources/turn-binding";
 import { extractKnowledgeProposals } from "@/domains/conversation/semantic-qualification";
 import { asNoraQualification } from "../helpers/semantic-fixture-envelopes";
 import {
@@ -61,8 +65,33 @@ describe("E1 functional and cognitive correction (DET)", () => {
     expect(proposals[0]?.sourceImportedSourceIds).toEqual(["src_note_synthetique"]);
   });
 
-  it("keeps applicative facts free of internal identifiers", () => {
-    const facts = applicativeFactsForNora({
+  it("accepts an imported-source id cited in sourceEvidence when the parameter is absent", () => {
+    const q = asNoraQualification({
+      status: "QUALIFIED",
+      goal: "Capitaliser l'écart",
+      replyDraft: "L'annexe propose un autre canal.",
+      intents: [
+        {
+          id: "k2",
+          capabilityId: "d4.record_knowledge",
+          mode: "REQUEST_EFFECT",
+          summary: "Écart de canal",
+          parameters: {
+            knowledgeKind: "OPEN_POINT",
+            knowledgeStatement: "L'annexe propose un canal distinct de l'orientation en vigueur.",
+            epistemic: "limited",
+          },
+          constraints: [],
+          dependsOn: [],
+          sourceEvidence: ["src_annexe_synthetique"],
+        },
+      ],
+    });
+    expect(extractKnowledgeProposals(q)[0]?.sourceImportedSourceIds).toEqual(["src_annexe_synthetique"]);
+  });
+
+  it("keeps machine facts for Nora and métier presentation for the Pilot", () => {
+    const input = {
       knowledge: [
         {
           attempted: true,
@@ -81,10 +110,34 @@ describe("E1 functional and cognitive correction (DET)", () => {
           reasonCode: "OK",
         },
       ],
-    });
-    expect(facts).toContain("connaissance : enregistré");
-    expect(facts).toContain("décision : enregistré");
-    expect(facts).not.toMatch(/acq_secret|dec_secret|ownerRef|decisionId|RECORD_DECISION/);
+    };
+    const facts = applicativeFactsForNora(input);
+    expect(facts).toContain("ownerRef=acq_secret");
+    expect(facts).toContain("decisionId=dec_secret");
+    expect(facts).toContain("operation=RECORD_DECISION");
+    const presented = pilotFacingApplicativeFacts(input);
+    expect(presented).toContain("connaissance : enregistré");
+    expect(presented).toContain("décision : enregistré");
+    expect(presented).not.toMatch(/acq_secret|dec_secret|ownerRef|decisionId|RECORD_DECISION/);
+  });
+
+  it("requires a canonical fingerprint and accepts the previous client alias", () => {
+    expect(
+      normalizeReferencedImportedSourceDto({
+        sourceId: "src_1",
+        expectedSha256: "a".repeat(64),
+      }),
+    ).toEqual({ sourceId: "src_1", expectedSha256: "a".repeat(64) });
+    expect(
+      normalizeReferencedImportedSourceDto({
+        sourceId: "src_1",
+        contentSha256: "b".repeat(64),
+      }),
+    ).toEqual({ sourceId: "src_1", expectedSha256: "b".repeat(64) });
+    expect(() => normalizeReferencedImportedSourceDto({ sourceId: "src_1" })).toThrow(/empreinte/i);
+    expect(() =>
+      normalizeReferencedImportedSourceDto({ sourceId: "src_1", expectedSha256: "not-a-hash" }),
+    ).toThrow(/empreinte/i);
   });
 
   it("labels an attested imported-source reading by filename", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/editorial-restitution-markdown.test.ts b/projects/sfia-studio-next/web/tests/unit/editorial-restitution-markdown.test.ts
index 359f92469..d6c8e169a 100644
--- a/projects/sfia-studio-next/web/tests/unit/editorial-restitution-markdown.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/editorial-restitution-markdown.test.ts
@@ -1,6 +1,6 @@
 import { describe, expect, it } from "vitest";
 import { renderSafeMarkdownHtml } from "@/components/SafeMarkdown";
-import { applicativeFactsForNora } from "@/domains/conversation/mission-continuity";
+import { applicativeFactsForNora, pilotFacingApplicativeFacts } from "@/domains/conversation/mission-continuity";
 import { projectActivityLabel } from "@/domains/conversation/activity-labels";
 
 describe("ordered lists stay one list across blank lines", () => {
@@ -44,11 +44,29 @@ describe("decision facts returned to Nora", () => {
         },
       ],
     });
-    expect(text).toContain("décision : enregistré");
-    expect(text).toContain("pilotage : refusé");
-    expect(text).toContain("Confirmation explicite requise.");
-    expect(text).not.toContain("dec_1");
-    expect(text).not.toContain("RECORD_DECISION");
+    expect(text).toContain("decisionId=dec_1");
+    expect(text).toContain("operation=RECORD_DECISION");
+    const presented = pilotFacingApplicativeFacts({
+      pilotage: [
+        {
+          attempted: true,
+          operation: "RECORD_DECISION",
+          status: "APPLIED",
+          decisionId: "dec_1",
+        },
+        {
+          attempted: true,
+          operation: "LIFT_RESTRICTION",
+          status: "REJECTED",
+          reason: "Confirmation explicite requise.",
+        },
+      ],
+    });
+    expect(presented).toContain("décision : enregistré");
+    expect(presented).toContain("pilotage : refusé");
+    expect(presented).toContain("Confirmation explicite requise.");
+    expect(presented).not.toContain("dec_1");
+    expect(presented).not.toContain("RECORD_DECISION");
     expect(text).not.toMatch(/J'ai enregistré|Résultat applicatif/);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/human-decision-formalization.test.ts b/projects/sfia-studio-next/web/tests/unit/human-decision-formalization.test.ts
index aa9072b04..196bb7a23 100644
--- a/projects/sfia-studio-next/web/tests/unit/human-decision-formalization.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/human-decision-formalization.test.ts
@@ -10,7 +10,7 @@ import {
   projectStudioEffects,
   validateNoraTurnQualification,
 } from "@/domains/conversation/semantic-qualification";
-import { applicativeFactsForNora } from "@/domains/conversation/mission-continuity";
+import { applicativeFactsForNora, pilotFacingApplicativeFacts } from "@/domains/conversation/mission-continuity";
 import {
   createToolSourceJournal,
   partitionTurnSources,
@@ -309,10 +309,30 @@ describe("human decision formalization", () => {
         },
       ],
     });
-    expect(text).toContain("décision : non exécuté");
-    expect(text).toContain("décision : enregistré");
-    expect(text).not.toContain("PILOTAGE_OPERATION_REQUIRED");
-    expect(text).not.toContain("dec_ok");
+    expect(text).toContain("status=NOT_EXECUTED");
+    expect(text).toContain("decisionId=dec_ok");
+    expect(text).toContain("reasonCode=PILOTAGE_OPERATION_REQUIRED");
+    const presented = pilotFacingApplicativeFacts({
+      pilotage: [
+        {
+          attempted: false,
+          operation: "RECORD_DECISION",
+          status: "NOT_EXECUTED",
+          reasonCode: "PILOTAGE_OPERATION_REQUIRED",
+          reason: "PILOTAGE_OPERATION_REQUIRED:decision-validation-dsi",
+        },
+        {
+          attempted: true,
+          operation: "RECORD_DECISION",
+          status: "APPLIED",
+          decisionId: "dec_ok",
+        },
+      ],
+    });
+    expect(presented).toContain("décision : non exécuté");
+    expect(presented).toContain("décision : enregistré");
+    expect(presented).not.toContain("PILOTAGE_OPERATION_REQUIRED");
+    expect(presented).not.toContain("dec_ok");
     expect(text).not.toMatch(/bien été enregistrée|Je prépare/);
   });
 });
diff --git a/projects/sfia-studio-next/web/tests/unit/knowledge-effect-restitution.test.ts b/projects/sfia-studio-next/web/tests/unit/knowledge-effect-restitution.test.ts
index c7854709e..a781337cd 100644
--- a/projects/sfia-studio-next/web/tests/unit/knowledge-effect-restitution.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/knowledge-effect-restitution.test.ts
@@ -3,7 +3,7 @@ import {
   knowledgeEffectActivityFacts,
   knowledgeEffectFactLines,
 } from "@/domains/conversation/knowledge-effect-restitution";
-import { applicativeFactsForNora } from "@/domains/conversation/mission-continuity";
+import { applicativeFactsForNora, pilotFacingApplicativeFacts } from "@/domains/conversation/mission-continuity";
 import type { TurnKnowledgeEffect } from "@/domains/conversation/pilotage-effect-aggregate";
 
 function ke(
@@ -46,10 +46,21 @@ describe("knowledge-effect-restitution (E3 D.3)", () => {
         }),
       ],
     });
-    expect(out).toContain("connaissance : enregistré");
-    expect(out).toContain("point ouvert : à confirmer");
-    expect(out).not.toContain("acq_1");
-    expect(out).not.toContain("ownerRef");
+    expect(out).toContain("ownerRef=acq_1");
+    expect(out).toContain("status=UNKNOWN");
+    const presented = pilotFacingApplicativeFacts({
+      knowledge: [
+        ke({ status: "AVAILABLE", ownerRef: "acq_1", proposalKind: "ACQUIS" }),
+        ke({
+          status: "UNKNOWN",
+          proposalKind: "OPEN_POINT",
+        }),
+      ],
+    });
+    expect(presented).toContain("connaissance : enregistré");
+    expect(presented).toContain("point ouvert : à confirmer");
+    expect(presented).not.toContain("acq_1");
+    expect(presented).not.toContain("ownerRef");
     expect(out).not.toContain("Voici ce que je retiens.");
     expect(out).not.toMatch(/Résultat Studio|Je transmets/);
     const activity = knowledgeEffectActivityFacts([
diff --git a/projects/sfia-studio-next/web/tests/unit/mission-continuity-owner-alignment.test.ts b/projects/sfia-studio-next/web/tests/unit/mission-continuity-owner-alignment.test.ts
index 736ab5228..be39f9b5a 100644
--- a/projects/sfia-studio-next/web/tests/unit/mission-continuity-owner-alignment.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/mission-continuity-owner-alignment.test.ts
@@ -3,6 +3,7 @@ import { qualifyObservedToolSettlement } from "@/domains/conversation/activity-p
 import {
   alignMissionProjectionWithOwnerStatus,
   applicativeFactsForNora,
+  pilotFacingApplicativeFacts,
   type MissionProjection,
 } from "@/domains/conversation/mission-continuity";
 
@@ -44,15 +45,30 @@ describe("publication facts and tool settlement", () => {
         reason: "Préparation enregistrée — dispatch non commencé",
       },
     });
-    expect(facts).toContain("publication : préparé, en attente d'autorisation");
-    expect(facts).toContain("docs/atlas-documentation");
-    expect(facts).not.toContain("efx_new");
-    expect(facts).not.toContain("NOT_ATTEMPTED");
+    expect(facts).toContain("outcome=PREPARED_AWAITING_AUTH");
+    expect(facts).toContain("branch=docs/atlas-documentation");
+    expect(facts).toContain("attemptId=efx_new");
+    const presented = pilotFacingApplicativeFacts({
+      publication: {
+        attempted: true,
+        outcome: "PREPARED_AWAITING_AUTH",
+        attemptId: "efx_new",
+        publicationBranch: "docs/atlas-documentation",
+        reason: "Préparation enregistrée — dispatch non commencé",
+      },
+    });
+    expect(presented).toContain("publication : préparé, en attente d'autorisation");
+    expect(presented).toContain("docs/atlas-documentation");
+    expect(presented).not.toContain("efx_new");
+    expect(presented).not.toContain("NOT_ATTEMPTED");
   });
 
   it("keeps NOT_ATTEMPTED only when no publication view exists", () => {
     const facts = applicativeFactsForNora({ publicationRecognizedWithoutAttempt: true });
-    expect(facts).toContain("publication : non tentée");
+    expect(facts).toContain("publication outcome=NOT_ATTEMPTED");
+    expect(pilotFacingApplicativeFacts({ publicationRecognizedWithoutAttempt: true })).toContain(
+      "publication : non tentée",
+    );
   });
 
   it("settles a successful prepare without calling it unknown or published", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts b/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
index 1877cde47..0c43f2a5f 100644
--- a/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
@@ -5,6 +5,7 @@ import {
   isNoraMissionPublicationKey,
   missionCorrelationKeys,
   ownerRestitutionStance,
+  pilotFacingApplicativeFacts,
 } from "@/domains/conversation/mission-continuity";
 
 describe("mission-continuity helpers", () => {
@@ -30,14 +31,29 @@ describe("mission-continuity helpers", () => {
       publication: { attempted: true, outcome: "REFUSED_WRITE_DISABLED", attemptId: "efx_1" },
       contract: { recorded: true, contractId: "ctr_1", version: 2, status: "DRAFT" },
     });
-    expect(facts).toContain("création documentaire : enregistré");
-    expect(facts).toContain("version 1");
-    expect(facts).toContain("publication : refusé");
-    expect(facts).toContain("version 2");
-    expect(facts).not.toContain("doc_1");
-    expect(facts).not.toContain("efx_1");
-    expect(facts).not.toContain("ctr_1");
+    expect(facts).toContain("documentId=doc_1");
+    expect(facts).toContain("revisionNumber=1");
+    expect(facts).toContain("outcome=REFUSED_WRITE_DISABLED");
+    expect(facts).toContain("attemptId=efx_1");
+    expect(facts).toContain("contractId=ctr_1");
+    expect(facts).toContain("version=2");
     expect(facts).not.toMatch(/Résultat applicatif|J'ai |### Restitution/);
+    const presented = pilotFacingApplicativeFacts({
+      document: {
+        act: "CREATE",
+        status: "AVAILABLE",
+        documentId: "doc_1",
+        revisionId: "rev_1",
+        revisionNumber: 1,
+      },
+      publication: { attempted: true, outcome: "REFUSED_WRITE_DISABLED", attemptId: "efx_1" },
+      contract: { recorded: true, contractId: "ctr_1", version: 2, status: "DRAFT" },
+    });
+    expect(presented).toContain("création documentaire : enregistré");
+    expect(presented).toContain("publication : refusé");
+    expect(presented).not.toContain("doc_1");
+    expect(presented).not.toContain("efx_1");
+    expect(presented).not.toContain("ctr_1");
   });
 
   it("keeps a usable primary reply when knowledge effects are terminal and inscribed", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/publication-effect-view.test.ts b/projects/sfia-studio-next/web/tests/unit/publication-effect-view.test.ts
index 99d454165..9c14593cb 100644
--- a/projects/sfia-studio-next/web/tests/unit/publication-effect-view.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/publication-effect-view.test.ts
@@ -3,7 +3,7 @@ import {
   buildPublicationEffectViewFromOwnerPayload,
   formatPublicationOwnerFactsSnippets,
 } from "@/domains/conversation/publication-effect-view";
-import { applicativeFactsForNora } from "@/domains/conversation/mission-continuity";
+import { applicativeFactsForNora, pilotFacingApplicativeFacts } from "@/domains/conversation/mission-continuity";
 
 describe("publication-effect-view owner hydration", () => {
   it("hydrates PR#19 owner payload into complete COMPLETED view", () => {
@@ -37,10 +37,13 @@ describe("publication-effect-view owner hydration", () => {
     expect(view.baseBranch).toBe("main");
 
     const text = applicativeFactsForNora({ publication: view });
-    expect(text).toContain("branche sfia/pub-3ab1e0c2eb6b7499");
-    expect(text).toContain("demande 19");
-    expect(text).toContain("publication : enregistré");
-    expect(text).not.toMatch(/a été publié|Aucune fusion/);
+    expect(text).toContain("branch=sfia/pub-3ab1e0c2eb6b7499");
+    expect(text).toContain("prNumber=19");
+    const presented = pilotFacingApplicativeFacts({ publication: view });
+    expect(presented).toContain("branche sfia/pub-3ab1e0c2eb6b7499");
+    expect(presented).toContain("demande 19");
+    expect(presented).toContain("publication : enregistré");
+    expect(presented).not.toMatch(/a été publié|Aucune fusion/);
   });
 
   it("formats owner snippets without claiming merge from PR_OPEN", () => {

```
## Validations

- DET unitaires ciblés : PASS
- PG CI : 55/55 PASS
- BROWSER CI : 3/3 PASS, dont F10 transport réel expectedSha256, hash manquant 400, hash divergent 409
- LIVE DEV projet proj_56db8076-c8e2-4965-81cd-282c8cc95420 :
  - décision Pilote enregistrée et préservée
  - sujet Canal commercial créé
  - annexe-q3.txt AVAILABLE COMPLETE, lue pendant l'analyse
  - réponse d'analyse cite canal direct, 14 mars, 180000 euros, sans traiter la proposition comme décision
  - point ouvert capitalisé, provenance importedSources src_5db46dd7... sha 6432a724... coverage CONSULTED
  - tour de réemploi sans nouvelle lecture, jalon et tension restitués
- F01 non-régression PG PASS
- REAL GitHub / Cursor : NOT RUN, hors mandat

## Matrice

| Ecart | Correction | Preuve | Résultat | Limite |
| --- | --- | --- | --- | --- |
| E-ANO-010 | inchangé, non-régression | PG F01 | PASS | — |
| E-ANO-011 | lecture si besoin, réemploi | LIVE | PASS | reçu fichier seul parfois UNKNOWN pour rattachement de travail |
| E-ANO-012 | capitalisation naturelle + provenance | LIVE | PASS | synthèse du sujet non enrichie ; Nora a choisi un point ouvert |
| E-ANO-013.a | faits machine + présentation distincte + conservation de l'analyse | DET + LIVE | PASS | — |
| E-ANO-014.a | DTO et empreinte au transport réel | BROWSER/HTTP/PG | PASS | — |
| E-ANO-014.b | référence seule, ACK, rejeu | code + browser send enabled | PASS | parcours SAS référence seule non rejoué en navigateur |
| E-ANO-014.c | transaction, rejeu, suppression concurrente | PG | PASS | — |
| E-ANO-016 | invariants backend suppression | PG | PASS | UI suppression hors lot |

## Oracles F01-F14

F01 PASS PG
F02 PASS LIVE réemploi sans relecture
F03 PASS LIVE lecture attestée
F04 PASS LIVE capitalisation naturelle
F05 PARTIAL : point ouvert oui, enrichissement de synthèse du sujet non observé
F06 PASS provenance source/SHA/couverture
F07 PASS décision préservée
F08 PASS proposition non promue en décision
F09 PASS faits machine + restitution métier LIVE
F10 PASS browser/HTTP/PG
F11 PASS PG/HTTP
F12 PASS PG
F13 PASS CI 55/55 + browser 3/3
F14 PASS RECETTE inchangée

## Réserves

- Envoi fichier seul après un travail ouvert : rattachement UNKNOWN observé ; la pièce est néanmoins admise.
- Enrichissement de la synthèse du sujet non observé ; le point ouvert a été le choix sémantique de Nora.
- Qualification initiale CLARIFICATION sur le projet LIVE, sans bloquer les tours suivants.

## Décisions Morris

Réception DEV du candidat 1c0641629 après revue indépendante. Pas de RECETTE, pas d'UX/UI, pas d'intégration.
