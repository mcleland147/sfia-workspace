# Review Pack FULL — ML5 E1 consolidation résiduelle finale

Date : 2026-12-28T10:06:46.680882+01:00
Cycle : C08 Delivery / implémentation
Supports : C09, C10, C12, C15
Profil : Critical
Typologie : EVOL
Branche : fix/next-ml5-consolidation-e1-a
HEAD initial : 1c0641629135a8d28656128e8021746b1fc1f1a2
HEAD final : 6ca65e3488be6197d3e9908b3654869bf13ce6fe
Arbre Git final : 2ed9056ca186c030f0243b03f59075b400ab83fe
Arbre web final : 85e1d0b62b5c5fb711c88eb26fdbdb8ff030355c
Base origin/main : dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de
Branche documentaire E : docs/next-ml5-consolidation-e @ 8a066e8753d11b436259b270c3c1b72313d451d6
Handoff précédent : 26ca9f29bd4c0f246197989d4cd1cbdc7cae01dc

## Verdict proposé

READY FOR INDEPENDENT DEV REVIEW WITH EXPLICIT RESERVES

E1 NOT ACCEPTED. RECETTE UNCHANGED. E1 UX/UI CORRECTIVE LOT NOT STARTED. E2 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Git Truth initial

- Branche fix/next-ml5-consolidation-e1-a
- HEAD 1c0641629135a8d28656128e8021746b1fc1f1a2
- Arbre 5ccc7c601efd9864a5d795c9bd56ef4111fce2f4
- Arbre web ed3e3406b7be7479b50f77e8e20d9eae8ed71938
- origin/main dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de
- Worktree : seulement .tmp-sfia-review/
- Docs blobs f7a81fa53c83166e3216d105611ba3e934c93b2e et 26e93f19ddb775becd60662389f4f128ee1bbbb4

## ENV-01

ENV ROUTING COMPLETE
DEV 127.0.0.1:3100, PostgreSQL 5433, schéma 035
CI PostgreSQL 5436
RECETTE 127.0.0.1:3200 PID 32684 build lBxfx0HHggDQQXJCL34h- inchangé
Candidat DEV livré : build HBPFyXkwxGftUTARvrSBz, digest 7efc6fe95e8995a20d9af5182d5f289df13e0d98dd3ae43f722e35b5f58eebae, source 6ca65e3488be6197d3e9908b3654869bf13ce6fe

## Sources lues

Méthode SFIA v2.6, CKC, gouvernance Next, décisions Nora, conception continuité, as-built E1, delivery-history, dossier E §4.7, handoff précédent 26ca9f29, code compositeur/API/service/tour/restitution.

## Diagnostic

014.b : le compositeur retirait les pièces staged après résolution de onSend, même si la page absorbait une erreur HTTP ou réseau.
014.c : reserveTurnCommand persistait commande et message dans une transaction, puis l'admission des sources se faisait ensuite.
013.a : keepPrimaryWithoutContinuation pouvait conserver la réponse primaire lorsque l'effet terminal était un refus, un échec ou une non-exécution.
F05 : le LIVE précédent n'avait pas démontré l'enrichissement de synthèse.

## Corrections

- Contrat d'admission ADMITTED / REJECTED / UNKNOWN entre compositeur, pages et API.
- Transaction unique : réservation, message, uploads, références. Injection d'échec après réservation. Fournisseur seulement après commit.
- Continuation cognitive dès qu'un fait applicatif existe, avec analyse primaire et lectures attestées.

## Fichiers créés

Aucun nouveau module de production. Tests ajoutés dans les fichiers existants.

## Contenu complet du test navigateur modifié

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

test("F10 keeps the Travail draft and reference when admission is rejected", async ({ page }) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
  const marker = `Projet ack ${newId("mark").slice(-8)}`;
  await updatePreview(session.pilotId, preparation.id, marker, "Admission synthétique");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
  const created = await createProjectCommand({
    pilotId: session.pilotId,
    preparationId: preparation.id,
    expectedCreationRevision: refreshed?.creationRevision ?? 0,
    projectName: marker,
    previewSummary: "Admission synthétique",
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
          name: "note-ack.txt",
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique admission.", "utf8"),
        },
      },
    },
  );
  const staged = (await upload.json()) as { uploadId?: string };
  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
  });
  let sourceId = "";
  for (let i = 0; i < 20; i += 1) {
    const rows = await db
      .select()
      .from(importedSources)
      .where(eq(importedSources.preparationId, preparation.id));
    if (rows[0]?.id) {
      sourceId = rows[0].id;
      break;
    }
    await page.waitForTimeout(250);
  }
  expect(sourceId).toBeTruthy();

  await page.goto(`/projects/${created.projectId}`);
  await expect(page.getByTestId("nora-composer")).toBeVisible({ timeout: 20_000 });
  await page.getByTestId("nav-documents").click();
  await page.getByTestId("library-tab-imported").click();
  await page.getByTestId(`imported-source-card-${sourceId}`).click();
  await page.getByTestId("imported-source-exchange-nora").click();
  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-ack.txt");
  await page.getByTestId("thread-draft").fill("Brouillon à conserver");

  await page.route(`**/api/preparations/${preparation.id}/messages`, async (route) => {
    if (route.request().method() === "POST") {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: "ADMISSION_FAILED", errorCategory: "DEPENDENCY_UNAVAILABLE" }),
      });
      return;
    }
    await route.continue();
  });
  await page.getByTestId("thread-send").click();
  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-ack.txt");
  await expect(page.getByTestId("thread-draft")).toHaveValue("Brouillon à conserver");
});

test("F10 sends a SAS reference alone and confirms admission", async ({ page }) => {
  test.setTimeout(120_000);
  const session = await createSyntheticCiSession();
  const preparation = await openOrCreatePreparation(session.pilotId);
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
          name: "note-sas.txt",
          mimeType: "text/plain",
          buffer: Buffer.from("Note synthetique SAS.", "utf8"),
        },
      },
    },
  );
  const staged = (await upload.json()) as { uploadId?: string };
  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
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
  expect(source?.id).toBeTruthy();

  await page.goto(`/preparations/${preparation.id}`);
  const composer = page.getByRole("main").getByTestId("prep-composer");
  await expect(composer).toBeVisible({ timeout: 20_000 });
  await page.evaluate(
    ({ scope, sourceId, sha }) => {
      sessionStorage.setItem(
        `sfia.composer.imported-refs:v1:${scope}`,
        JSON.stringify([{ sourceId, filename: "note-sas.txt", contentSha256: sha }]),
      );
      window.dispatchEvent(new Event("sfia-reference-imported-source"));
    },
    { scope: preparation.id, sourceId: source!.id, sha: source!.contentSha256 },
  );
  await expect(composer.getByTestId("composer-referenced-sources")).toContainText("note-sas.txt");
  await expect(composer.getByTestId("prep-send")).toBeEnabled();
  const postPromise = page.waitForResponse(
    (response) =>
      response.request().method() === "POST" &&
      response.url().includes(`/api/preparations/${preparation.id}/messages`),
  );
  await composer.getByTestId("prep-send").click();
  const posted = await postPromise;
  expect(posted.ok()).toBe(true);
  const body = (await posted.json()) as {
    admission?: { status?: string; userMessageId?: string | null };
    userMessageId?: string | null;
  };
  expect(body.admission?.status ?? (body.userMessageId ? "ADMITTED" : "")).toBe("ADMITTED");
  await expect(composer.getByTestId("composer-referenced-sources")).toHaveCount(0);
});

```

## Diff complet 1c0641629..HEAD

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
index 8052d0c8d..660ac20f1 100644
--- a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
@@ -3,6 +3,12 @@
 Statut : DOCUMENTED as-built — NO RELEASE. Ne remplace pas le contrat fonctionnel
 `conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md`.
 
+## Consolidation résiduelle finale E1 (28/12/2026)
+
+- Le compositeur ne retire texte, pièces staged et références qu'après une admission `ADMITTED` confirmée par le serveur. Un rejet ou un résultat indéterminé conserve le brouillon, la clé de tour et le payload.
+- La réservation du tour, le message utilisateur, l'admission des pièces nouvelles et le rattachement des références partagent la même transaction. Un échec avant commit ne laisse ni commande, ni message, ni association partielle. L'appel fournisseur commence après ce commit.
+- Dès qu'un fait applicatif existe, Nora restitue à partir de ces faits et de l'analyse déjà produite. Un effet refusé, échoué, partiel ou non exécuté exige cette continuation. La réponse primaire ne masque plus le résultat réel.
+
 ## Consolidation du correctif fonctionnel et cognitif E1 (28/12/2026)
 
 - Le contrat de référence d'une pièce existante exige `expectedSha256`. `contentSha256` reste un alias de compatibilité. Une empreinte absente, invalide ou divergente est refusée. Aucune autre version n'est substituée.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 8690f3860..25f2e3c2d 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,4 +1,8 @@
-## ÉTAT COURANT — 28/12/2026 — consolidation du correctif fonctionnel et cognitif E1
+## ÉTAT COURANT — 28/12/2026 — consolidation résiduelle finale E1
+
+MACRO-LOT E1 NOT ACCEPTED. Admission confirmée côté compositeur, admission atomique tour/message/sources, restitution des effets refusés ou échoués. Schéma 035 inchangé. CI 56/56, navigateur 5/5. LIVE DEV F05 : lecture de la note sur le tour de précision, synthèse du sujet non enrichie, décision préservée. RECETTE inchangée `lBxfx0HHggDQQXJCL34h-`. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 28/12/2026 — consolidation du correctif fonctionnel et cognitif E1
 
 MACRO-LOT E1 NOT ACCEPTED. Consolidation E-ANO-013.a / 014.a / 014.b / 014.c : contrat d'empreinte canonique, cycle de vie de la référence jusqu'à acquittement, rattachement transactionnel, faits machine-readable conservés pour Nora. Schéma 035 inchangé. CI 55/55, build, navigateur 3/3. LIVE DEV projet : lecture attestée de l'annexe synthétique, point ouvert capitalisé avec provenance importée, décision Pilote préservée, réemploi sans relecture. RECETTE inchangée `lBxfx0HHggDQQXJCL34h-`. E2 NOT STARTED. NO RELEASE. NOT ADOPTED.
 
diff --git a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
index 57fd6eed7..2b92197eb 100644
--- a/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
+++ b/projects/sfia-studio-next/web/src/app/api/preparations/[preparationId]/messages/route.ts
@@ -113,6 +113,13 @@ export async function POST(req: Request, ctx: { params: Promise<{ preparationId:
       messages,
       humanDecisionCreated: Boolean(result.humanDecisionCreated),
       pilotageEffect: result.pilotageEffect ?? null,
+      admission: result.userMessageId
+        ? {
+            status: "ADMITTED",
+            userMessageId: result.userMessageId,
+            turnCommandId: result.operationId ?? null,
+          }
+        : { status: "UNKNOWN", userMessageId: null, turnCommandId: null },
       requestId,
     });
   } catch (e) {
diff --git a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
index d6665ae79..8115a0261 100644
--- a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
@@ -11,6 +11,8 @@ import {
   composerTurnIdentity,
   peekReferencedImportedSources,
   referencedImportedSourcesPayload,
+  admissionFromHttpResponse,
+  type ComposerAdmissionResult,
 } from "@/components/figma/imported-source-client";
 import { activityPageQuery, followTurnActivity } from "@/domains/conversation/activity-client";
 import { PersonalSpaceOpenSignal } from "@/components/portfolio/PersonalSpaceOpenSignal";
@@ -475,13 +477,13 @@ export default function PreparationPage() {
     };
   }, [preparationId, surface]);
 
-  async function sendMessage() {
+  async function sendMessage(): Promise<ComposerAdmissionResult> {
     if (
       !draft.trim() &&
       peekPendingImportedUploadIds(preparationId).length === 0 &&
       peekReferencedImportedSources(preparationId).length === 0
     ) {
-      return;
+      return { status: "REJECTED", reason: "empty" };
     }
     setBusy(true);
     setNoraActivity("preparing");
@@ -547,6 +549,7 @@ export default function PreparationPage() {
         setLiveActivityIncomplete(!update.complete || update.freshness === "incomplete");
       },
     });
+    let admission: ComposerAdmissionResult = { status: "UNKNOWN" };
     try {
       const res = await fetch(`/api/preparations/${preparationId}/messages`, {
         method: "POST",
@@ -565,7 +568,13 @@ export default function PreparationPage() {
       } catch {
         j = { errorCategory: "RESPONSE_PARSE_FAILED" };
       }
-      if (res.ok) {
+      admission = admissionFromHttpResponse(res.ok, j as {
+        admission?: { status?: string; userMessageId?: string | null; turnCommandId?: string | null } | null;
+        userMessageId?: string | null;
+        error?: string;
+        errorCategory?: string;
+      });
+      if (admission.status === "ADMITTED") {
         messageTurnKeyRef.current = null;
         setDraft("");
         if (pilotId) {
@@ -636,6 +645,7 @@ export default function PreparationPage() {
       }
       setBusy(false);
     }
+    return admission;
   }
 
   async function saveDoc() {
@@ -1137,7 +1147,7 @@ export default function PreparationPage() {
               setDraft(v);
               persistPrepDraft(v);
             }}
-            onSend={() => void sendMessage()}
+            onSend={() => sendMessage()}
             showResumeBanner={isResumedPrep}
             liveActivityEvents={liveActivityEvents}
             liveActivityHeadline={liveActivityHeadline}
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 5a015f7e6..2c38b9a3e 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -13,6 +13,8 @@ import {
   peekReferencedImportedSources,
   referencedImportedSourcesPayload,
   offerReferencedImportedSource,
+  admissionFromHttpResponse,
+  type ComposerAdmissionResult,
 } from "@/components/figma/imported-source-client";
 import { LibraryTabs } from "@/components/imported-sources/LibraryTabs";
 import { activityPageQuery, followTurnActivity } from "@/domains/conversation/activity-client";
@@ -3319,7 +3321,7 @@ export default function ProjectPage() {
       forceNewCognitiveWork?: boolean;
       cognitiveWorkId?: string | null;
     },
-  ) {
+  ): Promise<ComposerAdmissionResult> {
     // C24 / 12.09 — dossier chip travels with the turn even if draft was replaced.
     const raw = (overrideText ?? draft).trim();
     const text = raw;
@@ -3329,7 +3331,7 @@ export default function ProjectPage() {
         peekReferencedImportedSources(preparationId ?? "").length === 0) ||
       !preparationId
     ) {
-      return;
+      return { status: "REJECTED", reason: "empty" };
     }
     const turnGen = ++documentTurnGenRef.current;
     const focusDocumentAtSend = documentFocusRef.current?.documentId ?? null;
@@ -3455,6 +3457,7 @@ export default function ProjectPage() {
       ];
     });
     let metierConfirmed = false;
+    let admission: ComposerAdmissionResult = { status: "UNKNOWN" };
     try {
       const res = await fetch(`/api/preparations/${preparationId}/messages`, {
         method: "POST",
@@ -3487,6 +3490,16 @@ export default function ProjectPage() {
       } catch {
         j = { errorCategory: "RESPONSE_PARSE_FAILED" };
       }
+      admission = admissionFromHttpResponse(res.ok, j as {
+        admission?: { status?: string; userMessageId?: string | null; turnCommandId?: string | null } | null;
+        userMessageId?: string | null;
+        error?: string;
+        errorCategory?: string;
+      });
+      if (admission.status === "ADMITTED") {
+        clearPendingImportedUploadIds(preparationId);
+        clearReferencedImportedSources(preparationId);
+      }
       if (res.ok && turnGen < lastAppliedTurnGenRef.current) {
         // An older response arrived after a newer turn was painted.
         // Leave the thread, owner results and document state as they are.
@@ -3825,10 +3838,7 @@ export default function ProjectPage() {
             setDraft("");
           }
         }
-        if (shouldClearDraft) {
-          clearPendingImportedUploadIds(preparationId);
-          clearReferencedImportedSources(preparationId);
-        } else if (effectBlocked || (distinctFromUnresolved && serverKind === "INTENTION_EFFET")) {
+        if (effectBlocked || (distinctFromUnresolved && serverKind === "INTENTION_EFFET")) {
           setStatus(
             effectBlocked
               ? `Effet retenu — pending non résolu (${String(j.unresolvedPendingClientTurnKey ?? pendingBefore?.clientTurnKey ?? "A")})`
@@ -3891,12 +3901,12 @@ export default function ProjectPage() {
         if (res.status === 401 || errCat.toUpperCase() === "SESSION_INVALID") {
           setNoraActivity("idle");
           setStatus(SESSION_RECONNECT_STATUS);
-          return;
+          return admission;
         }
         if (res.status === 403 || errCat.toUpperCase() === "ACCESS_DENIED") {
           setNoraActivity("idle");
           setStatus("Accès refusé. La tentative est conservée et n'est pas renvoyée.");
-          return;
+          return admission;
         }
         setNoraActivity("error");
         if (res.status === 409 && errCat.toUpperCase() === "TURN_IN_PROGRESS") {
@@ -3938,6 +3948,7 @@ export default function ProjectPage() {
       }
       setBusy(false);
     }
+    return admission;
   }
 
   if (unavailableKind) {
@@ -4194,7 +4205,7 @@ export default function ProjectPage() {
           dictationEnabled={dictationEnabled}
           dossierAttachment={dossierAttachment}
           onRemoveDossierAttachment={() => setDossierAttachment(null)}
-          onSend={() => void sendMessage()}
+          onSend={() => sendMessage()}
           onReconcile={
             unresolvedPending
               ? () => void reconcilePending(unresolvedPending)
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index 0f8206a3c..0ef037a85 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -43,7 +43,7 @@ export function NoraConversation(props: {
   activity?: "idle" | "preparing" | "error";
   status?: string;
   onDraft: (v: string) => void;
-  onSend: () => void;
+  onSend: () => void | Promise<void | import("@/components/figma/imported-source-client").ComposerAdmissionResult>;
   onReconcile?: () => void;
   aside?: React.ReactNode;
   /** When set, participates in project-travail-stage CSS grid via display:contents. */
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
index 676726fbc..b629ea60c 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
@@ -17,6 +17,7 @@ import {
   readReferencedImportedSources,
   setPendingImportedUploadIds,
   writeReferencedImportedSources,
+  type ComposerAdmissionResult,
   type ComposerImportedUpload,
   type ComposerReferencedImportedSource,
 } from "@/components/figma/imported-source-client";
@@ -25,7 +26,7 @@ export type NoraSharedComposerProps = {
   draft: string;
   onDraft: (value: string) => void;
   busy: boolean;
-  onSend: () => void | Promise<void>;
+  onSend: () => void | Promise<void | ComposerAdmissionResult>;
   variant: "prep" | "travail";
   projectId?: string;
   preparationId?: string;
@@ -167,7 +168,11 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
       stagedUploads.map((item) => item.uploadId!).filter(Boolean),
     );
     try {
-      await props.onSend();
+      const admission = await props.onSend();
+      if (!admission || admission.status !== "ADMITTED") {
+        setReferencedSources(readReferencedImportedSources(scopeKey));
+        return;
+      }
       setUploads((prev) => prev.filter((item) => item.status !== "staged"));
       setReferencedSources(readReferencedImportedSources(scopeKey));
     } catch {
diff --git a/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
index 31d17632c..522cc5fff 100644
--- a/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
@@ -40,7 +40,7 @@ export function PreparationConversation(props: {
   busy: boolean;
   noraActivity: "idle" | "preparing" | "error";
   onDraftChange: (v: string) => void;
-  onSend: () => void;
+  onSend: () => void | Promise<void | import("@/components/figma/imported-source-client").ComposerAdmissionResult>;
   /** Resume banner when preparation is reopened (state 05). */
   showResumeBanner?: boolean;
   footer?: React.ReactNode;
diff --git a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
index 97ebc4801..2f80ef507 100644
--- a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
@@ -32,6 +32,39 @@ export function composerScopeKey(preparationId?: string, projectId?: string) {
   return preparationId || projectId || "composer";
 }
 
+export type ComposerAdmissionStatus = "ADMITTED" | "REJECTED" | "UNKNOWN";
+
+export type ComposerAdmissionResult = {
+  status: ComposerAdmissionStatus;
+  userMessageId?: string | null;
+  turnCommandId?: string | null;
+  reason?: string | null;
+};
+
+export function admissionFromHttpResponse(
+  ok: boolean,
+  body: {
+    admission?: { status?: string; userMessageId?: string | null; turnCommandId?: string | null } | null;
+    userMessageId?: string | null;
+    turnCommandId?: string | null;
+    error?: string;
+    errorCategory?: string;
+  } | null,
+): ComposerAdmissionResult {
+  if (!ok) {
+    return {
+      status: "REJECTED",
+      reason: body?.errorCategory ?? body?.error ?? "admission refusée",
+    };
+  }
+  const userMessageId = body?.admission?.userMessageId ?? body?.userMessageId ?? null;
+  const turnCommandId = body?.admission?.turnCommandId ?? body?.turnCommandId ?? null;
+  if (body?.admission?.status === "ADMITTED" || userMessageId) {
+    return { status: "ADMITTED", userMessageId, turnCommandId };
+  }
+  return { status: "UNKNOWN", reason: "admission non confirmée" };
+}
+
 export type ComposerReferencedImportedSource = {
   sourceId: string;
   filename: string;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
index fd843f385..c4688883b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/mission-continuity.ts
@@ -98,13 +98,28 @@ export function ownerRestitutionStance(input: {
       publicationOutcome === "UNKNOWN" ||
       publicationOutcome === "PARTIAL" ||
       !PUBLICATION_CLOSED.has(publicationOutcome));
+  const SUCCESS = new Set(["AVAILABLE", "APPLIED", "CREATED", "UPDATED", "OK", "SUCCESS", "COMPLETED"]);
+  const effectNeedsVoice = (status: string | null | undefined, attempted: boolean | undefined) => {
+    if (attempted === false && !status) return false;
+    const st = (status ?? "").toUpperCase();
+    if (!st) return Boolean(attempted);
+    return !SUCCESS.has(st);
+  };
+  const knowledgeNeedsVoice = (input.knowledge ?? []).some(
+    (row) => row && effectNeedsVoice(row.status, row.attempted),
+  );
+  const pilotageNeedsVoice = (input.pilotage ?? []).some(
+    (row) => row && effectNeedsVoice(row.status, row.attempted),
+  );
   const continuationStillRequired =
     documentUnsettled ||
     documentIdentityMissing ||
     publicationNeedsVoice ||
     Boolean(input.contractRecorded) ||
     knowledgeOpen ||
-    pilotageOpen;
+    pilotageOpen ||
+    knowledgeNeedsVoice ||
+    pilotageNeedsVoice;
   const hasTerminalOwnerEffect = [...(input.knowledge ?? []), ...(input.pilotage ?? [])].some(
     (row) => row && row.attempted !== false && OWNER_TERMINAL.has((row.status ?? "").toUpperCase()),
   );
@@ -112,7 +127,12 @@ export function ownerRestitutionStance(input: {
     technicalGap,
     continuationStillRequired,
     keepPrimaryWithoutContinuation:
-      primaryComplete && !technicalGap && !continuationStillRequired && hasTerminalOwnerEffect,
+      primaryComplete &&
+      !technicalGap &&
+      !continuationStillRequired &&
+      hasTerminalOwnerEffect &&
+      !knowledgeNeedsVoice &&
+      !pilotageNeedsVoice,
   };
 }
 
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 57c38ce5a..18e7c40c6 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -1861,29 +1861,38 @@ export async function postUserMessageAndNora(
     clientTurnKey,
     content,
     binding: turnBinding,
+    admitInTx: async (tx, current) => {
+      if (!current.userMessageId) return;
+      if (resolvedUploads) {
+        const imported = await import("@/domains/imported-sources/service");
+        await imported.admitImportedSourcesInTurn({
+          pilotId,
+          preparationId,
+          projectId: ctx.project?.id ?? null,
+          messageId: current.userMessageId,
+          uploads: [...resolvedUploads.admitted, ...resolvedUploads.replayable],
+          executor: tx,
+        });
+      }
+      if (resolvedReferences.length > 0) {
+        const binding = await import("@/domains/imported-sources/turn-binding");
+        await binding.linkExistingImportedSourcesToMessage({
+          pilotId,
+          preparationId,
+          projectId: ctx.project?.id ?? null,
+          messageId: current.userMessageId,
+          sources: resolvedReferences,
+          executor: tx,
+        });
+      }
+    },
   });
+  if (resolvedUploads) {
+    const imported = await import("@/domains/imported-sources/service");
+    void imported.drainImportedSourceJobs().catch(() => undefined);
+  }
 
   if (reserved.kind === "replay") {
-    if (resolvedUploads && reserved.userMessageId) {
-      const imported = await import("@/domains/imported-sources/service");
-      await imported.admitImportedSourcesInTurn({
-        pilotId,
-        preparationId,
-        projectId: ctx.project?.id ?? null,
-        messageId: reserved.userMessageId,
-        uploads: [...resolvedUploads.admitted, ...resolvedUploads.replayable],
-      });
-    }
-    if (resolvedReferences.length > 0 && reserved.userMessageId) {
-      const binding = await import("@/domains/imported-sources/turn-binding");
-      await binding.linkExistingImportedSourcesToMessage({
-        pilotId,
-        preparationId,
-        projectId: ctx.project?.id ?? null,
-        messageId: reserved.userMessageId,
-        sources: resolvedReferences,
-      });
-    }
     const hiddenDerived = await withheldDerivedStatements(pilotId, preparationId);
     const restrictedReplay = await dependentSelectionRestricted(pilotId, reserved.resultJson);
     const presentReplay = <T,>(value: T) => {
@@ -2098,26 +2107,8 @@ export async function postUserMessageAndNora(
   // Preparation boundary covers every pre-conductor read, including knowledge
   // access checks. It closes before the conductor so a long cognitive turn
   // does not keep a stale authorization map.
-  if (resolvedUploads && reserved.userMessageId) {
-    const imported = await import("@/domains/imported-sources/service");
-    await imported.admitImportedSourcesInTurn({
-      pilotId,
-      preparationId,
-      projectId: ctx.project?.id ?? null,
-      messageId: reserved.userMessageId,
-      uploads: [...resolvedUploads.admitted, ...resolvedUploads.replayable],
-    });
-  }
-  if (resolvedReferences.length > 0 && reserved.userMessageId) {
-    const binding = await import("@/domains/imported-sources/turn-binding");
-    await binding.linkExistingImportedSourcesToMessage({
-      pilotId,
-      preparationId,
-      projectId: ctx.project?.id ?? null,
-      messageId: reserved.userMessageId,
-      sources: resolvedReferences,
-    });
-  }
+  // Source admission is bound to the reservation transaction above.
+  // Provider work starts only after that admission has committed.
 
   const prepStarted = Date.now();
   const prepCorr = {
@@ -6374,9 +6365,7 @@ export async function postUserMessageAndNora(
     knowledge: knowledgeEffectRecords,
     pilotage: pilotageEffectRecords,
   });
-  if (!ownershipLostBeforeD4 && factsBlock.trim() && restitutionStance.keepPrimaryWithoutContinuation) {
-    assistantBody = (qualification.replyDraft || reply.content || assistantBody).trim() || assistantBody;
-  } else if (!ownershipLostBeforeD4 && factsBlock.trim()) {
+  if (!ownershipLostBeforeD4 && factsBlock.trim()) {
     if (await requireTurnOwnership(reserved.commandId, reserved.ownerToken)) {
       try {
         const workId = cognitiveWorkMeta?.workId ?? null;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
index 58c2dc140..cd0d73cb1 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-command.ts
@@ -147,6 +147,8 @@ export const turnRaceHooks: {
    */
   afterAuthorityBeforeNora?: () => Promise<void>;
   afterGenerateBeforeEffects?: () => Promise<void>;
+  /** Test-only: runs inside the reservation TX after the user message exists, before source admission. */
+  afterReserveBeforeAdmit?: () => Promise<void>;
   beforeD4Effect?: () => Promise<void>;
   beforeTerminalCommit?: () => Promise<void>;
   /**
@@ -379,6 +381,8 @@ export async function reconcileRunningCommand(commandId: string): Promise<{
   });
 }
 
+export type TurnAdmissionTx = Parameters<Parameters<typeof db.transaction>[0]>[0];
+
 export async function reserveTurnCommand(args: {
   conversationId: string;
   ownerPilotId: string;
@@ -386,6 +390,8 @@ export async function reserveTurnCommand(args: {
   content: string;
   /** Structured selection. It participates in the fingerprint and is stored for replay. */
   binding?: string;
+  /** Source admission bound to the same reservation transaction. */
+  admitInTx?: (tx: TurnAdmissionTx, reserved: ReservedTurn | ReplayedTurn) => Promise<void>;
 }): Promise<ReservedTurn | ReplayedTurn> {
   const fp = turnFingerprint(args.content, args.binding);
   const clientTurnKey = args.clientTurnKey.trim();
@@ -466,11 +472,11 @@ export async function reserveTurnCommand(args: {
                 eq(conversationTurnCommands.status, existing.status),
               ),
             );
-          return {
+          const reconciled = {
             kind: "replay" as const,
             commandId: existing.id,
             operationId: existing.operationId,
-            status: "UNKNOWN",
+            status: "UNKNOWN" as const,
             resultJson: existing.resultJson,
             generationId,
             userMessageId: existing.userMessageId,
@@ -478,6 +484,8 @@ export async function reserveTurnCommand(args: {
             clientTurnKey: existing.clientTurnKey,
             reconciled: true,
           };
+          if (args.admitInTx) await args.admitInTx(tx, reconciled);
+          return reconciled;
         }
 
         throw new StudioError("TURN_IN_PROGRESS", "Tour déjà en cours pour cette conversation", {
@@ -485,7 +493,7 @@ export async function reserveTurnCommand(args: {
         });
       }
 
-      return {
+      const replayed = {
         kind: "replay" as const,
         commandId: existing.id,
         operationId: existing.operationId,
@@ -496,6 +504,8 @@ export async function reserveTurnCommand(args: {
         assistantMessageId: existing.assistantMessageId,
         clientTurnKey: existing.clientTurnKey,
       };
+      if (args.admitInTx) await args.admitInTx(tx, replayed);
+      return replayed;
     }
 
     const running = (
@@ -575,7 +585,7 @@ export async function reserveTurnCommand(args: {
       updatedAt: new Date(turnClock.nowMs()),
     });
 
-    return {
+    const reserved = {
       kind: "fresh" as const,
       commandId,
       operationId,
@@ -587,6 +597,11 @@ export async function reserveTurnCommand(args: {
       ordinalAssistant,
       userMessageId,
     };
+    if (turnRaceHooks.afterReserveBeforeAdmit) {
+      await turnRaceHooks.afterReserveBeforeAdmit();
+    }
+    if (args.admitInTx) await args.admitInTx(tx, reserved);
+    return reserved;
   });
 }
 
diff --git a/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts b/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
index b41650803..ffd8805f2 100644
--- a/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/imported-sources/service.ts
@@ -226,16 +226,19 @@ export function uploadBinding(uploadIds: string[], hashes: string[]): string {
   return `imports:${uploadIds.join(",")}:${hashes.join(",")}`;
 }
 
+type AdmissionTx = Parameters<Parameters<typeof db.transaction>[0]>[0];
+
 export async function admitImportedSourcesInTurn(input: {
   pilotId: string;
   preparationId: string;
   projectId: string | null;
   messageId: string;
   uploads: ResolvedUpload[];
+  executor?: AdmissionTx;
 }) {
   const created: string[] = [];
   const uploadIds = input.uploads.map((upload) => upload.id);
-  await db.transaction(async (tx) => {
+  const admit = async (tx: AdmissionTx) => {
     for (const [index, requested] of input.uploads.entries()) {
       const locked = await tx
         .select()
@@ -316,8 +319,15 @@ export async function admitImportedSourcesInTurn(input: {
         .where(and(eq(importedSourceUploads.id, upload.id), eq(importedSourceUploads.status, "STAGED")));
       created.push(sourceId);
     }
-  });
-  void drainImportedSourceJobs().catch(() => undefined);
+  };
+  if (input.executor) {
+    await admit(input.executor);
+  } else {
+    await db.transaction(async (tx) => {
+      await admit(tx);
+    });
+    void drainImportedSourceJobs().catch(() => undefined);
+  }
   return created;
 }
 
diff --git a/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts b/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts
index 1b56c5078..e37bfca3b 100644
--- a/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts
+++ b/projects/sfia-studio-next/web/src/domains/imported-sources/turn-binding.ts
@@ -208,9 +208,10 @@ export async function linkExistingImportedSourcesToMessage(input: {
   projectId?: string | null;
   messageId: string;
   sources: ReferencedImportedSource[];
+  executor?: QueryExecutor;
 }): Promise<void> {
   if (input.sources.length === 0) return;
-  await db.transaction(async (tx) => {
+  const link = async (tx: QueryExecutor) => {
     const fresh = await resolveReferencedImportedSources({
       pilotId: input.pilotId,
       preparationId: input.preparationId,
@@ -244,5 +245,12 @@ export async function linkExistingImportedSourcesToMessage(input: {
       linked.add(source.sourceId);
       ordinal += 1;
     }
+  };
+  if (input.executor) {
+    await link(input.executor);
+    return;
+  }
+  await db.transaction(async (tx) => {
+    await link(tx);
   });
 }
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
index 6b9fc411a..13b19e216 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
@@ -3,12 +3,16 @@ import { eq } from "drizzle-orm";
 import { db } from "@/db/client";
 import {
   humanDecisions,
+  conversationTurnCommands,
   importedSourceMessageLinks,
+  importedSourceUploads,
   importedSources,
   knowledgeAcquis,
+  messages,
   pilots,
   preparations,
 } from "@/db/schema";
+import { turnRaceHooks } from "@/domains/conversation/turn-command";
 import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
 import type { NoraGenerateInput, NoraGenerateResult } from "@/domains/conversation/nora-adapter";
 import { postUserMessageAndNora } from "@/domains/conversation/service";
@@ -604,4 +608,97 @@ describe("E1 functional and cognitive correction", () => {
       }),
     ).rejects.toThrow(/plus disponible|introuvable/i);
   });
+
+  it("F12 rolls back reservation and source admission together, then replays without duplication", async () => {
+    const owner = await pilot("Pilote F12d");
+    const { prep } = await seedProject(owner, "Projet F12d");
+    const sessionId = newId("sess");
+    const staged = await stageImportedUpload({
+      pilotId: owner,
+      preparationId: prep.id,
+      sessionId,
+      filename: "admission-synthetique.txt",
+      bytes: Buffer.from("Admission synthetique.", "utf8"),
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
+    const failKey = newId("turn");
+    let providerCalled = false;
+    turnRaceHooks.afterReserveBeforeAdmit = async () => {
+      throw new Error("INJECTED_ADMISSION_FAILURE");
+    };
+    try {
+      await expect(
+        postUserMessageAndNora(owner, prep.id, "Référence après réservation", {
+          clientTurnKey: failKey,
+          referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
+          generateReply: async (input) => {
+            providerCalled = true;
+            return replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" }));
+          },
+        }),
+      ).rejects.toThrow(/INJECTED_ADMISSION_FAILURE/);
+    } finally {
+      delete turnRaceHooks.afterReserveBeforeAdmit;
+    }
+    expect(providerCalled).toBe(false);
+    const failedCommands = await db
+      .select()
+      .from(conversationTurnCommands)
+      .where(eq(conversationTurnCommands.clientTurnKey, failKey));
+    expect(failedCommands).toHaveLength(0);
+    const failedMessages = await db.select().from(messages).where(eq(messages.content, "Référence après réservation"));
+    expect(failedMessages).toHaveLength(0);
+    const linksAfterFail = await db
+      .select()
+      .from(importedSourceMessageLinks)
+      .where(eq(importedSourceMessageLinks.sourceId, source.id));
+    const linksBeforeReplay = linksAfterFail.length;
+
+    const replayKey = newId("turn");
+    const first = await postUserMessageAndNora(owner, prep.id, "Référence atomique", {
+      clientTurnKey: replayKey,
+      referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
+      generateReply: async (input) =>
+        replyFor(input, qualification({ goal: "Réf", replyDraft: "Référence admise." })),
+    });
+    expect(first.status).toBe("COMPLETE");
+    expect(first.userMessageId).toBeTruthy();
+    const replay = await postUserMessageAndNora(owner, prep.id, "Référence atomique", {
+      clientTurnKey: replayKey,
+      referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
+      generateReply: async (input) =>
+        replyFor(input, qualification({ goal: "Réf", replyDraft: "ne doit pas repartir" })),
+    });
+    expect(replay.idempotentReplay).toBe(true);
+    await expect(
+      postUserMessageAndNora(owner, prep.id, "Contenu incompatible", {
+        clientTurnKey: replayKey,
+        referencedImportedSources: [{ sourceId: source.id, expectedSha256: source.contentSha256 }],
+        generateReply: async (input) =>
+          replyFor(input, qualification({ goal: "x", replyDraft: "ne doit pas partir" })),
+      }),
+    ).rejects.toThrow(/payload|divergent|conflit/i);
+    const links = await db
+      .select()
+      .from(importedSourceMessageLinks)
+      .where(eq(importedSourceMessageLinks.sourceId, source.id));
+    expect(links.length).toBe(linksBeforeReplay + 1);
+    const commands = await db
+      .select()
+      .from(conversationTurnCommands)
+      .where(eq(conversationTurnCommands.clientTurnKey, replayKey));
+    expect(commands).toHaveLength(1);
+    const upload = (
+      await db.select().from(importedSourceUploads).where(eq(importedSourceUploads.id, staged.uploadId))
+    )[0];
+    expect(upload?.status).toBe("CONSUMED");
+  });
 });
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
index 705499690..2f801c297 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
@@ -131,3 +131,160 @@ test("F10 transports the selected source fingerprint through the real composer a
   expect(remaining).toHaveLength(1);
   expect(remaining[0]?.id).toBe(source!.id);
 });
+
+test("F10 keeps the Travail draft and reference when admission is rejected", async ({ page }) => {
+  test.setTimeout(120_000);
+  const session = await createSyntheticCiSession();
+  const preparation = await openOrCreatePreparation(session.pilotId);
+  const marker = `Projet ack ${newId("mark").slice(-8)}`;
+  await updatePreview(session.pilotId, preparation.id, marker, "Admission synthétique");
+  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
+  const created = await createProjectCommand({
+    pilotId: session.pilotId,
+    preparationId: preparation.id,
+    expectedCreationRevision: refreshed?.creationRevision ?? 0,
+    projectName: marker,
+    previewSummary: "Admission synthétique",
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
+          name: "note-ack.txt",
+          mimeType: "text/plain",
+          buffer: Buffer.from("Note synthetique admission.", "utf8"),
+        },
+      },
+    },
+  );
+  const staged = (await upload.json()) as { uploadId?: string };
+  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
+    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
+  });
+  let sourceId = "";
+  for (let i = 0; i < 20; i += 1) {
+    const rows = await db
+      .select()
+      .from(importedSources)
+      .where(eq(importedSources.preparationId, preparation.id));
+    if (rows[0]?.id) {
+      sourceId = rows[0].id;
+      break;
+    }
+    await page.waitForTimeout(250);
+  }
+  expect(sourceId).toBeTruthy();
+
+  await page.goto(`/projects/${created.projectId}`);
+  await expect(page.getByTestId("nora-composer")).toBeVisible({ timeout: 20_000 });
+  await page.getByTestId("nav-documents").click();
+  await page.getByTestId("library-tab-imported").click();
+  await page.getByTestId(`imported-source-card-${sourceId}`).click();
+  await page.getByTestId("imported-source-exchange-nora").click();
+  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-ack.txt");
+  await page.getByTestId("thread-draft").fill("Brouillon à conserver");
+
+  await page.route(`**/api/preparations/${preparation.id}/messages`, async (route) => {
+    if (route.request().method() === "POST") {
+      await route.fulfill({
+        status: 500,
+        contentType: "application/json",
+        body: JSON.stringify({ error: "ADMISSION_FAILED", errorCategory: "DEPENDENCY_UNAVAILABLE" }),
+      });
+      return;
+    }
+    await route.continue();
+  });
+  await page.getByTestId("thread-send").click();
+  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-ack.txt");
+  await expect(page.getByTestId("thread-draft")).toHaveValue("Brouillon à conserver");
+});
+
+test("F10 sends a SAS reference alone and confirms admission", async ({ page }) => {
+  test.setTimeout(120_000);
+  const session = await createSyntheticCiSession();
+  const preparation = await openOrCreatePreparation(session.pilotId);
+  await page.context().addCookies([
+    {
+      name: session.cookieName,
+      value: session.cookieValue,
+      url: "http://127.0.0.1:3310",
+      httpOnly: true,
+      sameSite: "Lax",
+    },
+  ]);
+  const upload = await page.request.post(
+    `/api/preparations/${preparation.id}/imported-sources/uploads`,
+    {
+      multipart: {
+        file: {
+          name: "note-sas.txt",
+          mimeType: "text/plain",
+          buffer: Buffer.from("Note synthetique SAS.", "utf8"),
+        },
+      },
+    },
+  );
+  const staged = (await upload.json()) as { uploadId?: string };
+  await page.request.post(`/api/preparations/${preparation.id}/messages`, {
+    data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
+  });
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
+  expect(source?.id).toBeTruthy();
+
+  await page.goto(`/preparations/${preparation.id}`);
+  const composer = page.getByRole("main").getByTestId("prep-composer");
+  await expect(composer).toBeVisible({ timeout: 20_000 });
+  await page.evaluate(
+    ({ scope, sourceId, sha }) => {
+      sessionStorage.setItem(
+        `sfia.composer.imported-refs:v1:${scope}`,
+        JSON.stringify([{ sourceId, filename: "note-sas.txt", contentSha256: sha }]),
+      );
+      window.dispatchEvent(new Event("sfia-reference-imported-source"));
+    },
+    { scope: preparation.id, sourceId: source!.id, sha: source!.contentSha256 },
+  );
+  await expect(composer.getByTestId("composer-referenced-sources")).toContainText("note-sas.txt");
+  await expect(composer.getByTestId("prep-send")).toBeEnabled();
+  const postPromise = page.waitForResponse(
+    (response) =>
+      response.request().method() === "POST" &&
+      response.url().includes(`/api/preparations/${preparation.id}/messages`),
+  );
+  await composer.getByTestId("prep-send").click();
+  const posted = await postPromise;
+  expect(posted.ok()).toBe(true);
+  const body = (await posted.json()) as {
+    admission?: { status?: string; userMessageId?: string | null };
+    userMessageId?: string | null;
+  };
+  expect(body.admission?.status ?? (body.userMessageId ? "ADMITTED" : "")).toBe("ADMITTED");
+  await expect(composer.getByTestId("composer-referenced-sources")).toHaveCount(0);
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts b/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
index f033c5d08..cb6b965ec 100644
--- a/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/e1-functional-cognitive.test.ts
@@ -4,6 +4,7 @@ import {
   pilotFacingApplicativeFacts,
 } from "@/domains/conversation/mission-continuity";
 import { normalizeReferencedImportedSourceDto } from "@/domains/imported-sources/turn-binding";
+import { admissionFromHttpResponse } from "@/components/figma/imported-source-client";
 import { extractKnowledgeProposals } from "@/domains/conversation/semantic-qualification";
 import { asNoraQualification } from "../helpers/semantic-fixture-envelopes";
 import {
@@ -140,6 +141,14 @@ describe("E1 functional and cognitive correction (DET)", () => {
     ).toThrow(/empreinte/i);
   });
 
+  it("distinguishes confirmed admission, rejection, and an indeterminate result", () => {
+    expect(admissionFromHttpResponse(true, { admission: { status: "ADMITTED", userMessageId: "msg_1" } }).status).toBe(
+      "ADMITTED",
+    );
+    expect(admissionFromHttpResponse(false, { errorCategory: "CONFLICT" }).status).toBe("REJECTED");
+    expect(admissionFromHttpResponse(true, { status: "COMPLETE" } as never).status).toBe("UNKNOWN");
+  });
+
   it("labels an attested imported-source reading by filename", () => {
     const summary = formatSourceActivitySummary({
       kind: "OTHER",
diff --git a/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts b/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
index 0c43f2a5f..165300c48 100644
--- a/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/mission-continuity.test.ts
@@ -69,6 +69,20 @@ describe("mission-continuity helpers", () => {
     expect(stance.continuationStillRequired).toBe(false);
   });
 
+  it("requires continuation when a terminal effect was refused, failed, or not executed", () => {
+    for (const status of ["REJECTED", "FAILED", "NOT_EXECUTED", "PARTIAL", "UNKNOWN"]) {
+      const stance = ownerRestitutionStance({
+        primaryContent: "La décision est enregistrée.",
+        primaryStatus: "COMPLETE",
+        activityMissed: 0,
+        ownershipHeld: true,
+        knowledge: [{ attempted: true, status }],
+      });
+      expect(stance.keepPrimaryWithoutContinuation).toBe(false);
+      expect(stance.continuationStillRequired).toBe(true);
+    }
+  });
+
   it("does not hide a technical gap or an unknown owner result behind the primary reply", () => {
     expect(
       ownerRestitutionStance({

```

## Validations

- DET unitaires ciblés : PASS
- PG CI : 56/56 PASS, dont rollback après injection et rejeu sans doublon
- BROWSER CI : 5/5 PASS
  - transport expectedSha256
  - conservation brouillon/référence Travail après rejet d'admission
  - référence seule SAS avec admission ADMITTED
- LIVE DEV F05 projet proj_b2b836e0-8a2e-400f-971b-d33db85b16ae : voir traces ci-dessous
- REAL GitHub / Cursor : NOT RUN

## Trace LIVE F05

```json
{
  "startedAt": "2026-12-28T09:04:27Z",
  "projectName": "Projet LIVE F05 090427",
  "turns": [
    {
      "kind": "setup",
      "http": 200,
      "status": "COMPLETE",
      "operationId": "op_9ac17053-8543-4f46-afea-65f388b62f68",
      "admission": {
        "status": "ADMITTED",
        "userMessageId": "msg_e252e3dd-3790-4162-8b30-6d6df596435b",
        "turnCommandId": "op_9ac17053-8543-4f46-afea-65f388b62f68"
      },
      "assistant": "La décision est enregistrée : les ateliers du projet se tiennent le mardi."
    },
    {
      "kind": "setup",
      "http": 200,
      "status": "COMPLETE",
      "operationId": "op_653599a2-06a6-4ec5-8ebb-fb9026a0804b",
      "admission": {
        "status": "ADMITTED",
        "userMessageId": "msg_2bc92bed-c5a2-484a-846a-80af51ea7686",
        "turnCommandId": "op_653599a2-06a6-4ec5-8ebb-fb9026a0804b"
      },
      "assistant": "Le sujet « Organisation des ateliers » a bien été consigné dans le Journal avec la synthèse : « Les ateliers se tiennent le mardi. »"
    },
    {
      "kind": "receipt",
      "http": 200,
      "status": "UNKNOWN",
      "admission": {
        "status": "ADMITTED",
        "userMessageId": "msg_f9ef0681-5e97-4c2c-941c-eaf237ec230f",
        "turnCommandId": "op_d1ab9ad1-7968-488c-9fdb-19e5573fa5b9"
      },
      "assistant": "Je ne peux pas déterminer si cette demande poursuit un travail déjà ouvert ou si elle est indépendante. Aucun travail n'a été modifié. Choisissez une poursuite, ou un traitement indépendant."
    },
    {
      "kind": "analysis",
      "http": 200,
      "status": "COMPLETE",
      "operationId": "op_87611689-83e8-4eaa-ac65-831cfc06273c",
      "admission": {
        "status": "ADMITTED",
        "userMessageId": "msg_bacb28f0-e987-4f57-be2c-76fc4cde78a3",
        "turnCommandId": "op_87611689-83e8-4eaa-ac65-831cfc06273c"
      },
      "assistant": "Le Journal indique que **les ateliers se tiennent le mardi**. C’est le seul élément actuellement consigné sur leur organisation : aucun détail n’est enregistré sur l’horaire, le lieu, la fréquence exacte ou les participants. La note interne jointe a bien été reçue, mais je ne l’ai pas consultée pour ce point.",
      "activity": [
        {
          "phase": "nora.context.prepare",
          "summary": "Préparation du contexte du projet",
          "status": "RUNNING"
        },
        {
          "phase": "nora.context.prepare",
          "summary": "Préparation du contexte du projet",
          "status": "COMPLETED"
        },
        {
          "phase": "nora.objective",
          "summary": "Orientation du travail à partir de la demande du Pilote",
          "status": "RUNNING"
        },
        {
          "phase": "nora.attachment.qualify",
          "summary": "Détermination du rattachement du travail",
          "status": "RUNNING"
        },
        {
          "phase": "nora.attachment.qualify",
          "summary": "Détermination du rattachement du travail",
          "status": "COMPLETED"
        },
        {
          "phase": "allocation.admission",
          "summary": "Allocation admise gpt-6-luna",
          "status": "COMPLETED"
        },
        {
          "phase": "nora.operation.engaged",
          "summary": "Vérifier la synthèse et les éléments connus du sujet avant de répondre.",
          "status": "RUNNING"
        },
        {
          "phase": "nora.operation.settled",
          "summary": "Vérifier la synthèse et les éléments connus du sujet avant de répondre.",
          "status": "COMPLETED"
        },
        {
          "phase": "nora.source.d4",
          "summary": "Document consulté — Organisation des ateliers",
          "status": "COMPLETED"
        },
        {
          "phase": "allocation.applied",
          "summary": "Modèle rapporté par le fournisseur gpt-6-luna",
          "status": "COMPLETED"
        },
        {
          "phase": "nora.objective",
          "summary": "Faire le point sur les connaissances actuelles concernant l’organisation des ateliers.",
          "status": "COMPLETED"
        }
      ],
      "knowledgeEffects": null,
      "capitalisation": []
    },
    {
      "kind": "reuse",
      "http": 200,
      "status": "COMPLETE",
      "operationId": "op_d8e6a608-ae92-4966-b53a-17c7f94568d4",
      "assistant": "Selon la note interne, les ateliers du mardi commencent à **9 h 30** et **Camille** en est la personne responsable sur le plan opérationnel. La note indique aussi qu’ils ont lieu dans la **salle Nord**. Le Journal ne consignait que le fait qu’ils se tiennent le mardi; ces précisions viennent de la note interne consultée.",
      "activity": [
        {
          "phase": "nora.context.prepare",
          "summary": "Préparation du contexte du projet",
          "status": "RUNNING"
        },
        {
          "phase": "nora.context.prepare",
          "summary": "Préparation du contexte du projet",
          "status": "COMPLETED"
        },
        {
          "phase": "nora.objective",
          "summary": "Orientation du travail à partir de la demande du Pilote",
          "status": "RUNNING"
        },
        {
          "phase": "nora.attachment.qualify",
          "summary": "Détermination du rattachement du travail",
          "status": "RUNNING"
        },
        {
          "phase": "nora.attachment.qualify",
          "summary": "Détermination du rattachement du travail",
          "status": "COMPLETED"
        },
        {
          "phase": "allocation.admission",
          "summary": "Allocation admise gpt-6-luna",
          "status": "COMPLETED"
        },
        {
          "phase": "nora.operation.engaged",
          "summary": "Vérifier si la note interne précise l’horaire des ateliers et leur responsable.",
          "status": "RUNNING"
        },
        {
          "phase": "nora.source.other",
          "summary": "Pièce lue — note-interne.txt",
          "status": "COMPLETED"
        },
        {
          "phase": "nora.operation.settled",
          "summary": "Vérifier si la note interne précise l’horaire des ateliers et leur responsable.",
          "status": "COMPLETED"
        },
        {
          "phase": "allocation.applied",
          "summary": "Modèle rapporté par le fournisseur gpt-6-luna",
          "status": "COMPLETED"
        },
        {
          "phase": "nora.objective",
          "summary": "Savoir à quelle heure commencent les ateliers et qui en est responsable.",
          "status": "COMPLETED"
        }
      ]
    }
  ],
  "login": {
    "status": 200,
    "ok": true
  },
  "preparationId": "prep_8c7e6701-16cb-4a51-8893-8b8f636f4248",
  "createProject": {
    "status": 201,
    "projectId": "proj_b2b836e0-8a2e-400f-971b-d33db85b16ae",
    "result": "CREATED"
  },
  "qualificationWait": {
    "http": 200,
    "status": "CLARIFICATION"
  },
  "source": {
    "id": "src_8080dcda-cfb7-43da-9888-826f71d2814f",
    "filename": "note-interne.txt",
    "status": "AVAILABLE",
    "coverage": "COMPLETE",
    "sha16": "0fb0fa3001ca5481"
  },
  "journalBefore": {
    "http": 200,
    "subjects": [
      {
        "id": "subj_72fb2fee-2081-4759-9dc5-6b13fc4aee01",
        "title": "Organisation des ateliers",
        "summary": "Les ateliers se tiennent le mardi.",
        "revision": 1
      }
    ],
    "acquis": [],
    "openPoints": [],
    "decisions": [
      {
        "statement": "Les ateliers du projet se tiennent le mardi."
      }
    ]
  },
  "journalAfter": {
    "http": 200,
    "subjects": [
      {
        "id": "subj_72fb2fee-2081-4759-9dc5-6b13fc4aee01",
        "title": "Organisation des ateliers",
        "summary": "Les ateliers se tiennent le mardi.",
        "revision": 1
      }
    ],
    "acquis": [],
    "openPoints": [],
    "decisions": [
      {
        "statement": "Les ateliers du projet se tiennent le mardi."
      }
    ]
  },
  "journalReload": {
    "http": 200,
    "subjects": [
      {
        "id": "subj_72fb2fee-2081-4759-9dc5-6b13fc4aee01",
        "title": "Organisation des ateliers",
        "summary": "Les ateliers se tiennent le mardi.",
        "revision": 1
      }
    ],
    "acquis": [],
    "openPoints": [],
    "decisions": [
      {
        "statement": "Les ateliers du projet se tiennent le mardi."
      }
    ]
  },
  "endedAt": "2026-12-28T09:05:36Z"
}
```

## Matrices

| Ecart | Correction | Preuve | Résultat | Limite |
| --- | --- | --- | --- | --- |
| E-ANO-013.a | continuation dès faits applicatifs | DET | PASS | pas de campagne LIVE refus/échec |
| E-ANO-014.a | préservé | BROWSER/HTTP | PASS | — |
| E-ANO-014.b | ACK explicite, brouillon conservé | BROWSER | PASS | perte de réponse après admission prouvée côté PG rejeu, pas par abort navigateur |
| E-ANO-014.c | transaction unique + injection | PG | PASS | — |
| E-ANO-012 / F05 | qualification LIVE | LIVE | PARTIAL | synthèse non enrichie ; choix cognitif observé |
| E-ANO-016 | invariants backend | PG | PASS | UI hors lot |

F01 PASS PG
F02 PASS LIVE précédent, non rejoué
F03 PASS LIVE F05 tour de précision
F04 PARTIAL : lecture oui, capitalisation non observée sur ce scénario
F05 PARTIAL : synthèse inchangée
F06 NOT OBSERVED sur F05 faute d'effet de connaissance
F07 PASS décision préservée
F08 PASS
F09 PASS DET
F10 PASS BROWSER SAS et Travail
F11 PASS PG
F12 PASS PG injection/rejeu
F13 PASS CI 56/56 + browser 5/5
F14 PASS RECETTE inchangée

## Réserves

- F05 : Nora a jugé le Journal suffisant au premier tour, puis a lu la note au tour de précision, sans enrichir la synthèse. Aucun défaut d'admission ou de projection n'a été démontré.
- Envoi fichier seul : admission ADMITTED, rattachement cognitif UNKNOWN. Incertitude de Nora, pas un défaut d'admission.
- Qualification initiale CLARIFICATION/PROPOSED sans blocage des tours suivants.

## Décisions Morris

Réception DEV du candidat 6ca65e3488be6197d3e9908b3654869bf13ce6fe après revue indépendante. Pas de RECETTE, pas d'UX/UI, pas d'intégration.
