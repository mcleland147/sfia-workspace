# Review Pack FULL — ML5 E1 macro-lot correctif UX/UI

Date : 2026-12-28T11:29:37+01:00
Cycle : C08 Delivery / implémentation
Supports : C09, C10, C12, C15
Profil : Critical
Typologie : EVOL
Branche : fix/next-ml5-consolidation-e1-a
HEAD initial : 96bb2561134b3c495fd9ddb41c5246d95ba1fa42
HEAD final : ee40a198992427085f6dafd2a398f08f777ef544
Commit code livré : 27287599c144ea0687671778034f62ceb56686b0
Arbre Git code : 765a35ed9335f2b9331f72dd4a4984cb3eba97dd
Arbre web servi : bae79e330c9365cafebe9f440771d232fb9845a3
Base origin/main : dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de
Branche documentaire E : docs/next-ml5-consolidation-e @ f50f00963e781ef22833758d3eedcd533e831573
Handoff précédent : c621cd3b7c38cd830eee4230523cba293b4619ba
Blob handoff précédent : 6556f9c1b3ff8c5adcc216c87056b5da9fc4159c

## Verdict proposé

READY FOR INDEPENDENT REVIEW AND MORRIS INTEGRATED RECETTE

DEV DELIVERED.
RECETTE DELIVERED.
MORRIS VISUAL RECETTE REVIEW PENDING.
E1 INTEGRATED QUALIFICATION PENDING.
E1 NOT ACCEPTED.
E2 NOT STARTED.
ML5 OPEN.
R5 IN PROGRESS.
R6 NOT STARTED.
NO RELEASE.
STABLE NOT AVAILABLE.
NOT ADOPTED.

## Git Truth initial

- Worktree /Users/morris/Projects/sfia-wt-next-ml5-e1-a
- Branche fix/next-ml5-consolidation-e1-a
- HEAD 96bb2561134b3c495fd9ddb41c5246d95ba1fa42
- Arbre 998ddb58840895d0a0efa4d1300c3d084ebb3440
- Arbre web 82fd9f420a10be12ab811cc1450d5993e682d424
- origin/main dddf3fcbb2ebdbae1dbd47c40752554afd5ad3de
- Worktree propre hors .tmp-sfia-review/
- Fetch effectué, identités distantes alignées

## Sources lues

- method/sfia-fast-track et template SFIA v2.6
- governance/SEF.md, roadmap, ENV-01 blob 5d5fa3e50b10060bf9161bac5d22e6650819c477, product-versioning blob 8bc93e0fafac0f981c446e978a37f5f93d183875
- architecture-technique/e1-continuite-cognitive-as-built.md
- construction/delivery-history.md
- docs/next-ml5-consolidation-e @ f50f0096 : dossier-architecture.md blob f7a81fa53c83166e3216d105611ba3e934c93b2e, suivi-travaux.md blob 1e0d24a2f3e7f0bcc42e76248c470306ccc128d3, §§4.5.2, 4.5.3, 4.8, 5.1, NEXT
- Review Handoff précédent c621cd3b blob 6556f9c1
- Code candidat : LibraryTabs, ImportedSourcesLibrary, NoraSharedComposer, NoraConversation, PreparationConversation, pages SAS/Travail, imported-source-client, thread-recovery, imported-sources service/turn-binding, conversation service/turn-command, preview/original routes

## Diagnostic résiduel

### E-ANO-014.b
Le candidat précédent capturait le payload, mais le SAS ne restaurait pas après rechargement la clé et le payload soumis. Le brouillon pouvait revenir vide. Travail restaurait la clé avec une identité incomplète (`pending.content` au lieu de l'identité composite). Correction : restauration locale du pending capturé, conservation de `clientTurnKey`, uploads, références et empreintes, distinction rejeu / nouvelle intention, rejeu HTTP limité à `sourceId` + `expectedSha256`.

### E-ANO-013.a
Lorsque la continuation échouait, le tour pouvait rester UNKNOWN avec `restitutionPending`, tout en conservant le corps primaire contradictoire. Correction : si l'effet n'est pas confirmé et que la continuation est requise, le corps visible reprend `pilotFacingApplicativeFacts`. La projection expose `applicativeFacts` pour le rechargement. Pas de regex sémantique.

### E-ANO-014.c
Architecture d'admission non rouverte. Oracles PG précédents conservés.

## Contrat visuel produit avant code

# Contrat visuel synthétique — E1 UX/UI documentaire

Produit avant le code UX. Aucune nouvelle maquette Figma. Réutilise le design system existant (`journal-tabs`, `doc-workspace-7030`, `fig-imported-uploads`, tokens Journal).

## Structure
- Bibliothèque projet : onglets Documents Nora / Sources importées, même grammaire que le Journal.
- État fermé : liste/grille pleine largeur.
- État ouvert : liste ~30 % à gauche, visionneuse ~70 % à droite.
- Compositeur SAS/Travail : chips communes pour uploads et références.
- Fil : pièces envoyées consultables.

## Composants réutilisés
- `LibraryTabs`, `ImportedSourcesLibrary`, `NoraSharedComposer`, `NoraConversation`, `PreparationConversation`, `SafeMarkdown`.

## Layout
- Onglets avec soulignement actif Journal.
- Fermeture X, défilements indépendants, sélection visible.
- Responsive : sous 700 px, liste puis lecteur empilés.

## Typographie et tokens
- `--journal-ink`, `--journal-muted`, `--journal-accent`, `--journal-line`.
- Cartes `doc-card-list`.

## États
- Vide : « Aucune source importée. »
- Chargement : statut de pièce.
- Erreur / aperçu indisponible : « Aperçu non disponible » + téléchargement.
- Suppression : confirmation, annulation.

## Interactions
- Ouvrir, télécharger, échanger avec Nora, supprimer.
- Échanger : retour Travail, brouillon conservé, référence `sourceId` + `expectedSha256`, pas d'envoi auto.
- Retrait compositeur ≠ suppression durable.

## Écarts connus
- Pas d'aperçu Office fidèle : état honnête.
- Revue visuelle Morris en RECETTE encore pending.


## Changements réalisés

- Restauration SAS/Travail du tour documentaire après rechargement
- Restitution visible des faits applicatifs si continuation indisponible
- Bibliothèque projet : onglets Journal, liste pleine largeur, split 30/70, fermeture X
- Visionneuse PDF/image/Markdown/texte, fallback Office « Aperçu non disponible »
- Actions ouvrir, télécharger, échanger avec Nora, supprimer avec confirmation
- Chips compositeur et fil harmonisés

## Fichiers créés

Aucun fichier de production créé. Contrat visuel local : `.tmp-sfia-review/visual-contract.md`.

## Contenu complet — ImportedSourcesLibrary.tsx

```tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { SafeMarkdown } from "@/components/SafeMarkdown";

type SourceItem = {
  id: string;
  originalFilename: string;
  detectedFamily: string;
  detectedMediaType: string;
  byteSize: number;
  userStatusLabel: string;
  status: string;
  createdAt: string;
  contentSha256?: string;
};

function familyLabel(family: string) {
  if (family === "IMAGE") return "Image";
  if (family === "PDF") return "PDF";
  if (family === "TEXT") return "Texte";
  if (family === "WORD") return "Document";
  if (family === "SPREADSHEET") return "Tableur";
  if (family === "PRESENTATION") return "Présentation";
  return "Document";
}

function familyGlyph(family: string) {
  if (family === "PDF") return "PDF";
  if (family === "WORD") return "DOC";
  if (family === "SPREADSHEET") return "XLS";
  if (family === "PRESENTATION") return "PPT";
  if (family === "IMAGE") return "IMG";
  if (family === "TEXT") return "TXT";
  return "FIC";
}

function isMarkdown(source: SourceItem) {
  return (
    source.detectedMediaType.includes("markdown") ||
    source.originalFilename.toLowerCase().endsWith(".md")
  );
}

function isTextLike(source: SourceItem) {
  return (
    source.detectedFamily === "TEXT" ||
    source.detectedMediaType.startsWith("text/") ||
    isMarkdown(source)
  );
}

function canPreviewOriginal(source: SourceItem) {
  return source.detectedMediaType.startsWith("image/") || source.detectedMediaType === "application/pdf";
}

export function ImportedSourcesLibrary(props: {
  preparationId: string;
  initialSourceId?: string | null;
  onExchangeWithNora?: (source: {
    sourceId: string;
    filename: string;
    contentSha256: string;
  }) => void;
}) {
  const [sources, setSources] = useState<SourceItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<string>("");
  const [detailError, setDetailError] = useState<string>("");
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [menuId, setMenuId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [loading, setLoading] = useState(true);
  const selected = sources.find((s) => s.id === selectedId) ?? null;
  const open = Boolean(selected);

  async function reload() {
    const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources`);
    if (!res.ok) {
      setLoading(false);
      return;
    }
    const body = (await res.json()) as { sources: SourceItem[] };
    setSources(body.sources ?? []);
    setLoading(false);
  }

  useEffect(() => {
    void reload();
    const timer = setInterval(() => void reload(), 4000);
    return () => clearInterval(timer);
  }, [props.preparationId]);

  useEffect(() => {
    if (props.initialSourceId) void openSource(props.initialSourceId);
  }, [props.initialSourceId]);

  async function openSource(id: string) {
    setSelectedId(id);
    setMenuId(null);
    setZoom(1);
    setDetail("");
    setDetailError("");
    const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources/${id}`);
    if (!res.ok) {
      setDetailError("Cette source n'est plus disponible.");
      return;
    }
    const body = (await res.json()) as {
      source?: SourceItem;
      detail?: { page?: { excerpt?: string; text?: string }; message?: string };
    };
    if (body.source?.id && body.source.id !== id) {
      setDetailError("La source affichée ne correspond pas à la sélection.");
      return;
    }
    setDetail(
      body.detail?.page?.text ||
        body.detail?.page?.excerpt ||
        body.detail?.message ||
        "",
    );
  }

  function closeViewer() {
    setSelectedId(null);
    setDetail("");
    setDetailError("");
    setConfirmId(null);
    setMenuId(null);
    setZoom(1);
  }

  async function retrySource(id: string) {
    await fetch(`/api/preparations/${props.preparationId}/imported-sources/${id}`, { method: "POST" });
    await reload();
    await openSource(id);
  }

  async function removeSource(id: string) {
    const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setConfirmId(null);
      if (selectedId === id) closeViewer();
      await reload();
    }
  }

  const preview = useMemo(() => {
    if (!selected) return null;
    if (detailError) {
      return <p data-testid="imported-source-unavailable">{detailError}</p>;
    }
    if (canPreviewOriginal(selected)) {
      if (selected.detectedMediaType.startsWith("image/")) {
        return (
          <img
            data-testid="imported-source-image"
            alt={selected.originalFilename}
            src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
            style={{ maxWidth: "100%", height: "auto", transform: `scale(${zoom})`, transformOrigin: "top left" }}
          />
        );
      }
      return (
        <iframe
          data-testid="imported-source-pdf"
          title={`Aperçu ${selected.originalFilename}`}
          src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
          style={{ width: "100%", minHeight: 480, border: 0, transform: `scale(${zoom})`, transformOrigin: "top left" }}
        />
      );
    }
    if (isMarkdown(selected) && detail) {
      return (
        <div data-testid="imported-source-markdown">
          <SafeMarkdown content={detail} />
        </div>
      );
    }
    if (isTextLike(selected) && detail) {
      return (
        <pre data-testid="imported-source-text" style={{ whiteSpace: "pre-wrap", overflowX: "auto" }}>
          {detail}
        </pre>
      );
    }
    return (
      <p data-testid="imported-source-preview-unavailable">
        Aperçu non disponible
      </p>
    );
  }, [detail, detailError, props.preparationId, selected, zoom]);

  return (
    <div
      className={`imported-library${open ? " is-open" : " is-closed"}`}
      data-testid="imported-sources-library"
      data-open={open ? "1" : "0"}
    >
      <div className="imported-library-list" data-testid="imported-sources-list">
        {loading ? <p>Chargement des sources…</p> : null}
        {!loading && sources.length === 0 ? (
          <p data-testid="imported-sources-empty">Aucune source importée.</p>
        ) : (
          sources.map((source) => (
            <div
              key={source.id}
              className={`imported-library-card${selectedId === source.id ? " is-selected" : ""}`}
            >
              <button
                type="button"
                className="doc-card-list"
                data-testid={`imported-source-card-${source.id}`}
                aria-pressed={selectedId === source.id}
                onClick={() => void openSource(source.id)}
              >
                <span aria-label={source.detectedFamily}>{familyGlyph(source.detectedFamily)}</span>
                <span>{source.originalFilename}</span>
                <span>{familyLabel(source.detectedFamily)}</span>
                <span>{source.userStatusLabel}</span>
              </button>
              <button
                type="button"
                data-testid={`imported-source-menu-${source.id}`}
                aria-label={`Actions ${source.originalFilename}`}
                onClick={() => setMenuId((cur) => (cur === source.id ? null : source.id))}
              >
                ⋯
              </button>
              {menuId === source.id ? (
                <div className="imported-library-menu" data-testid={`imported-source-actions-${source.id}`}>
                  <button type="button" onClick={() => void openSource(source.id)}>
                    Ouvrir
                  </button>
                  <a href={`/api/preparations/${props.preparationId}/imported-sources/${source.id}/original`}>
                    Télécharger l&apos;original
                  </a>
                  {props.onExchangeWithNora ? (
                    <button
                      type="button"
                      data-testid="imported-source-exchange-nora"
                      onClick={() =>
                        props.onExchangeWithNora?.({
                          sourceId: source.id,
                          filename: source.originalFilename,
                          contentSha256: source.contentSha256 ?? "",
                        })
                      }
                    >
                      Échanger avec Nora
                    </button>
                  ) : null}
                  <button
                    type="button"
                    data-testid="imported-source-delete"
                    onClick={() => setConfirmId(source.id)}
                  >
                    Supprimer
                  </button>
                </div>
              ) : null}
            </div>
          ))
        )}
      </div>
      {open && selected ? (
        <section className="imported-library-viewer" data-testid="imported-source-detail">
          <header className="imported-library-viewer-bar">
            <h2>{selected.originalFilename}</h2>
            <p>
              {familyLabel(selected.detectedFamily)} · {selected.userStatusLabel}
            </p>
            <div className="imported-library-viewer-tools">
              {canPreviewOriginal(selected) ? (
                <>
                  <button type="button" onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}>
                    Zoom −
                  </button>
                  <button type="button" onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}>
                    Zoom +
                  </button>
                </>
              ) : null}
              <a href={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/original`}>
                Télécharger l&apos;original
              </a>
              {props.onExchangeWithNora ? (
                <button
                  type="button"
                  data-testid="imported-source-exchange-nora"
                  onClick={() =>
                    props.onExchangeWithNora?.({
                      sourceId: selected.id,
                      filename: selected.originalFilename,
                      contentSha256: selected.contentSha256 ?? "",
                    })
                  }
                >
                  Échanger avec Nora
                </button>
              ) : null}
              <button
                type="button"
                data-testid="imported-source-close"
                aria-label="Fermer la visionneuse"
                onClick={closeViewer}
              >
                X
              </button>
            </div>
          </header>
          <div className="imported-library-viewer-body">{preview}</div>
          {selected.status === "FAILED" ? (
            <button type="button" data-testid="imported-source-retry" onClick={() => void retrySource(selected.id)}>
              Reprendre l&apos;extraction
            </button>
          ) : null}
          {confirmId === selected.id ? (
            <div data-testid="imported-source-delete-confirm">
              <p>
                Cette suppression est définitive. Le fichier ne pourra plus être lu, téléchargé ni réutilisé.
                Les documents Nora, sujets et décisions déjà produits restent inchangés.
              </p>
              <button type="button" onClick={() => void removeSource(selected.id)}>
                Supprimer définitivement
              </button>
              <button type="button" onClick={() => setConfirmId(null)}>
                Annuler
              </button>
            </div>
          ) : (
            <button type="button" data-testid="imported-source-delete" onClick={() => setConfirmId(selected.id)}>
              Supprimer
            </button>
          )}
        </section>
      ) : null}
      {confirmId && !open ? (
        <div data-testid="imported-source-delete-confirm">
          <p>
            Cette suppression est définitive. Le fichier ne pourra plus être lu, téléchargé ni réutilisé.
            Les documents Nora, sujets et décisions déjà produits restent inchangés.
          </p>
          <button type="button" onClick={() => void removeSource(confirmId)}>
            Supprimer définitivement
          </button>
          <button type="button" onClick={() => setConfirmId(null)}>
            Annuler
          </button>
        </div>
      ) : null}
    </div>
  );
}

```

## Diff utile du commit code 27287599c

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
index 84943ee9a..a1df2acab 100644
--- a/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
+++ b/projects/sfia-studio-next/architecture-technique/e1-continuite-cognitive-as-built.md
@@ -3,6 +3,12 @@
 Statut : DOCUMENTED as-built — NO RELEASE. Ne remplace pas le contrat fonctionnel
 `conception-fonctionnelle/continuite-cognitive-et-fonctionnelle-du-projet.md`.

+## Macro-lot correctif E1 UX/UI (28/12/2026)
+
+- Après rechargement, le SAS et Travail restaurent le payload capturé, la clé de tour, les uploads et les références avec leurs empreintes. Un brouillon différent n'est pas substitué au tour soumis. Le rejeu HTTP n'envoie que `sourceId` et `expectedSha256`.
+- Si la continuation cognitive échoue alors qu'un effet n'est pas confirmé, le corps visible reprend les faits applicatifs du propriétaire. `restitutionPending` reste vrai et le tour n'est pas COMPLETE. Les faits restent consultables après rechargement via la projection du tour.
+- La bibliothèque projet distingue l'état fermé pleine largeur et l'état ouvert liste/visionneuse. PDF, image, Markdown et texte ont un rendu adapté. Word, tableur et présentation affichent « Aperçu non disponible » avec téléchargement de l'original. La suppression durable demande une confirmation. « Échanger avec Nora » revient au Travail, conserve le brouillon et référence la source sans envoi automatique.
+
 ## Consolidation technique finale E1 (28/12/2026)

 - Le pending de reprise conserve le payload soumis : texte, `clientTurnKey`, uploads, références et empreintes SHA-256, ainsi que les autres paramètres applicatifs du tour. Un pending ancien sans payload capturé n'est jamais rejoué en texte seul.
diff --git a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
index 182f80b06..854d8d862 100644
--- a/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/preparations/[preparationId]/page.tsx
@@ -12,6 +12,7 @@ import {
   peekReferencedImportedSources,
   admissionFromHttpResponse,
   prepPendingStorageKey,
+  restorePendingComposerPayload,
   type ComposerAdmissionResult,
 } from "@/components/figma/imported-source-client";
 import { type ThreadPendingTurn } from "@/domains/pilotage/thread-recovery";
@@ -403,7 +404,32 @@ export default function PreparationPage() {
         pilotId: sessionPilotId,
         preparationId,
       });
-      if (record?.text && record.pilotId === sessionPilotId) {
+      let restoredPending: ThreadPendingTurn | null = null;
+      try {
+        const rawPending = sessionStorage.getItem(prepPendingStorageKey(preparationId));
+        restoredPending = rawPending ? (JSON.parse(rawPending) as ThreadPendingTurn) : null;
+      } catch {
+        restoredPending = null;
+      }
+      if (restoredPending?.payloadCaptured === true) {
+        setDraft(restoredPending.content);
+        restorePendingComposerPayload(preparationId, restoredPending);
+        messageTurnKeyRef.current = {
+          content:
+            restoredPending.turnIdentity ||
+            composerTurnIdentity({
+              text: restoredPending.content,
+              uploadIds: restoredPending.importedUploadIds ?? [],
+              references: (restoredPending.referencedImportedSources ?? []).map((row) => ({
+                sourceId: row.sourceId,
+                contentSha256: row.expectedSha256,
+              })),
+            }),
+          key: restoredPending.clientTurnKey,
+        };
+        window.dispatchEvent(new Event("sfia-restore-composer-payload"));
+        window.dispatchEvent(new Event("sfia-reference-imported-source"));
+      } else if (record?.text && record.pilotId === sessionPilotId) {
         setDraft(record.text);
         draftVersionRef.current = record.version;
       } else {
@@ -411,8 +437,19 @@ export default function PreparationPage() {
         draftVersionRef.current = 0;
       }
     } else {
-      setDraft("");
-      draftVersionRef.current = 0;
+      try {
+        const rawPending = sessionStorage.getItem(prepPendingStorageKey(preparationId));
+        const restoredPending = rawPending ? (JSON.parse(rawPending) as ThreadPendingTurn) : null;
+        if (restoredPending?.payloadCaptured === true) {
+          setDraft(restoredPending.content);
+        } else {
+          setDraft("");
+          draftVersionRef.current = 0;
+        }
+      } catch {
+        setDraft("");
+        draftVersionRef.current = 0;
+      }
     }
     setMessages(j.messages ?? []);
     setDocs(j.documents ?? []);
@@ -456,6 +493,34 @@ export default function PreparationPage() {
     // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [preparationId]);

+  useEffect(() => {
+    try {
+      const rawPending = sessionStorage.getItem(prepPendingStorageKey(preparationId));
+      if (!rawPending) return;
+      const restoredPending = JSON.parse(rawPending) as ThreadPendingTurn;
+      if (restoredPending.payloadCaptured !== true) return;
+      setDraft(restoredPending.content);
+      restorePendingComposerPayload(preparationId, restoredPending);
+      messageTurnKeyRef.current = {
+        content:
+          restoredPending.turnIdentity ||
+          composerTurnIdentity({
+            text: restoredPending.content,
+            uploadIds: restoredPending.importedUploadIds ?? [],
+            references: (restoredPending.referencedImportedSources ?? []).map((row) => ({
+              sourceId: row.sourceId,
+              contentSha256: row.expectedSha256,
+            })),
+          }),
+        key: restoredPending.clientTurnKey,
+      };
+      window.dispatchEvent(new Event("sfia-restore-composer-payload"));
+      window.dispatchEvent(new Event("sfia-reference-imported-source"));
+    } catch {
+      /* pending restore is local; durable truth stays on the server */
+    }
+  }, [preparationId]);
+
   useEffect(() => {
     if (surface !== "travail") return;
     let cancelled = false;
@@ -492,7 +557,7 @@ export default function PreparationPage() {
           if (pendingRefs.length === 0 && (stored.referencedImportedSources?.length ?? 0) > 0) {
             pendingRefs = (stored.referencedImportedSources ?? []).map((row) => ({
               sourceId: row.sourceId,
-              filename: row.sourceId,
+              filename: row.filename || row.sourceId,
               contentSha256: row.expectedSha256,
             }));
           }
@@ -512,12 +577,43 @@ export default function PreparationPage() {
     setNoraActivity("preparing");
     setLiveActivityEvents([]);
     setLiveActivityHeadline("Nora prépare une réponse…");
-    const text = draft.trim();
-    const turnIdentity = composerTurnIdentity({
+    let text = draft.trim();
+    let turnIdentity = composerTurnIdentity({
       text,
       uploadIds: pendingUploads,
       references: pendingRefs,
     });
+    try {
+      const rawPending = sessionStorage.getItem(prepPendingStorageKey(preparationId));
+      if (rawPending) {
+        const stored = JSON.parse(rawPending) as ThreadPendingTurn;
+        if (stored.payloadCaptured === true) {
+          const storedIdentity =
+            stored.turnIdentity ||
+            composerTurnIdentity({
+              text: stored.content,
+              uploadIds: stored.importedUploadIds ?? [],
+              references: (stored.referencedImportedSources ?? []).map((row) => ({
+                sourceId: row.sourceId,
+                contentSha256: row.expectedSha256,
+              })),
+            });
+          if (storedIdentity === turnIdentity) {
+            text = stored.content;
+            pendingUploads = stored.importedUploadIds ?? pendingUploads;
+            pendingRefs = (stored.referencedImportedSources ?? []).map((row) => ({
+              sourceId: row.sourceId,
+              filename: row.filename || row.sourceId,
+              contentSha256: row.expectedSha256,
+            }));
+            turnIdentity = storedIdentity;
+            messageTurnKeyRef.current = { content: storedIdentity, key: stored.clientTurnKey };
+          }
+        }
+      }
+    } catch {
+      /* replay uses the live composer payload only when no captured pending exists */
+    }
     if (!messageTurnKeyRef.current || messageTurnKeyRef.current.content !== turnIdentity) {
       messageTurnKeyRef.current = {
         content: turnIdentity,
@@ -531,17 +627,23 @@ export default function PreparationPage() {
     const submittedUploads = [...pendingUploads];
     const submittedRefs = pendingRefs
       .filter((row) => row.sourceId && row.contentSha256)
-      .map((row) => ({ sourceId: row.sourceId, expectedSha256: row.contentSha256 }));
+      .map((row) => ({
+        sourceId: row.sourceId,
+        expectedSha256: row.contentSha256,
+        filename: row.filename,
+      }));
     const rememberPrepPending = () => {
       const pending: ThreadPendingTurn = {
         content: text,
         clientTurnKey,
         clientCommandKey: clientTurnKey,
         payloadCaptured: true,
+        turnIdentity,
         importedUploadIds: submittedUploads,
         referencedImportedSources: submittedRefs,
       };
       sessionStorage.setItem(prepPendingStorageKey(preparationId), JSON.stringify(pending));
+      persistPrepDraft(text);
     };
     // UAT-02 — message joins the sas thread immediately; composer stays until ACK.
     const optimisticId = `local:${clientTurnKey}`;
@@ -596,7 +698,10 @@ export default function PreparationPage() {
           clientTurnKey,
           correlationKey: clientTurnKey,
           importedUploadIds: submittedUploads,
-          referencedImportedSources: submittedRefs,
+          referencedImportedSources: submittedRefs.map((row) => ({
+            sourceId: row.sourceId,
+            expectedSha256: row.expectedSha256,
+          })),
         }),
       });
       let j: Record<string, unknown> = {};
diff --git a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
index 9a4a59f4f..b0097324b 100644
--- a/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
+++ b/projects/sfia-studio-next/web/src/app/projects/[projectId]/page.tsx
@@ -14,6 +14,7 @@ import {
   referencedImportedSourcesPayload,
   offerReferencedImportedSource,
   admissionFromHttpResponse,
+  restorePendingComposerPayload,
   type ComposerAdmissionResult,
 } from "@/components/figma/imported-source-client";
 import { LibraryTabs } from "@/components/imported-sources/LibraryTabs";
@@ -2833,8 +2834,24 @@ export default function ProjectPage() {
       const pending = readPending();
       if (pending) {
         setUnresolvedPending(pending);
+        const pendingPrepId = (j.preparation?.id as string | undefined) ?? null;
+        if (pending.payloadCaptured === true && pendingPrepId) {
+          restorePendingComposerPayload(pendingPrepId, pending);
+          setDraft(pending.content);
+          window.dispatchEvent(new Event("sfia-restore-composer-payload"));
+          window.dispatchEvent(new Event("sfia-reference-imported-source"));
+        }
         messageTurnKeyRef.current = {
-          content: pending.content,
+          content:
+            pending.turnIdentity ||
+            composerTurnIdentity({
+              text: pending.content,
+              uploadIds: pending.importedUploadIds ?? [],
+              references: (pending.referencedImportedSources ?? []).map((row) => ({
+                sourceId: row.sourceId,
+                contentSha256: row.expectedSha256,
+              })),
+            }),
           key: pending.clientTurnKey,
         };
         setPilotageStatus("Reprise en attente · tentative conservée");
@@ -3415,8 +3432,13 @@ export default function ProjectPage() {
       clientCommandKey,
       ...pendingMeta,
       payloadCaptured: true,
+      turnIdentity,
       importedUploadIds: submittedUploads,
-      referencedImportedSources: submittedRefs,
+      referencedImportedSources: peekReferencedImportedSources(preparationId).map((row) => ({
+        sourceId: row.sourceId,
+        expectedSha256: row.contentSha256,
+        filename: row.filename,
+      })),
       unresolvedPendingClientTurnKey: pendingBefore?.clientTurnKey ?? null,
       forceNewCognitiveWork: opts?.forceNewCognitiveWork === true,
       cognitiveWorkId: opts?.cognitiveWorkId ?? null,
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index 0ef037a85..159e13bce 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -297,6 +297,7 @@ export function NoraConversation(props: {
                         >
                           {source.filename}
                         </a>
+                        <span>{source.family === "IMAGE" ? "Image" : "Document"}</span>
                         <span>{source.userStatusLabel}</span>
                       </li>
                     ))}
@@ -386,9 +387,18 @@ export function NoraConversation(props: {
               ) : null}
               {proj?.restitutionPending ? (
                 <div className="fig-alert" role="status" data-testid="nora-restitution-pending">
-                  {proj.contractPreparation?.recorded
-                    ? `Contrat enregistré${proj.contractPreparation.version != null ? `, version ${proj.contractPreparation.version}` : ""}${proj.contractPreparation.title ? ` — ${proj.contractPreparation.title}` : ""}. La réponse de Nora n'a pas intégré ce résultat.`
-                    : "La restitution de Nora n'a pas intégré le résultat de l'opération. Vous pouvez reprendre votre échange."}
+                  <p>Restitution incomplète. Les faits applicatifs ci-dessous font autorité.</p>
+                  {proj.applicativeFacts ? (
+                    <pre className="whitespace-pre-wrap" data-testid="nora-applicative-facts">
+                      {proj.applicativeFacts}
+                    </pre>
+                  ) : proj.contractPreparation?.recorded ? (
+                    <p>
+                      {`Contrat enregistré${proj.contractPreparation.version != null ? `, version ${proj.contractPreparation.version}` : ""}${proj.contractPreparation.title ? ` — ${proj.contractPreparation.title}` : ""}.`}
+                    </p>
+                  ) : (
+                    <p>Le résultat réel de l&apos;opération n&apos;a pas pu être reformulé par Nora.</p>
+                  )}
                 </div>
               ) : null}
               </Fragment>
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
index b629ea60c..1f74f3dc3 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
@@ -14,6 +14,8 @@ import {
 } from "@/components/figma/ComposerDictationControl";
 import {
   composerScopeKey,
+  persistComposerUploads,
+  readComposerUploads,
   readReferencedImportedSources,
   setPendingImportedUploadIds,
   writeReferencedImportedSources,
@@ -59,7 +61,9 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
   const [imeComposing, setImeComposing] = useState(false);
   const [dictationActive, setDictationActive] = useState(false);
   const [dictationErrorSlot, setDictationErrorSlot] = useState<HTMLDivElement | null>(null);
-  const [uploads, setUploads] = useState<ComposerImportedUpload[]>([]);
+  const [uploads, setUploads] = useState<ComposerImportedUpload[]>(() =>
+    readComposerUploads(composerScopeKey(props.preparationId, props.projectId)),
+  );
   const [referencedSources, setReferencedSources] = useState<ComposerReferencedImportedSource[]>([]);
   const fileInputRef = useRef<HTMLInputElement | null>(null);
   const scopeKey = composerScopeKey(props.preparationId, props.projectId);
@@ -86,12 +90,23 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
   }, [props.draft]);

   useEffect(() => {
-    const sync = () => setReferencedSources(readReferencedImportedSources(scopeKey));
+    const sync = () => {
+      setReferencedSources(readReferencedImportedSources(scopeKey));
+      setUploads(readComposerUploads(scopeKey));
+    };
     sync();
     window.addEventListener("sfia-reference-imported-source", sync);
-    return () => window.removeEventListener("sfia-reference-imported-source", sync);
+    window.addEventListener("sfia-restore-composer-payload", sync);
+    return () => {
+      window.removeEventListener("sfia-reference-imported-source", sync);
+      window.removeEventListener("sfia-restore-composer-payload", sync);
+    };
   }, [scopeKey]);

+  useEffect(() => {
+    persistComposerUploads(scopeKey, uploads);
+  }, [scopeKey, uploads]);
+
   const placeholder =
     props.placeholder ??
     (props.variant === "prep"
@@ -171,9 +186,14 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
       const admission = await props.onSend();
       if (!admission || admission.status !== "ADMITTED") {
         setReferencedSources(readReferencedImportedSources(scopeKey));
+        setUploads(readComposerUploads(scopeKey));
         return;
       }
-      setUploads((prev) => prev.filter((item) => item.status !== "staged"));
+      setUploads((prev) => {
+        const next = prev.filter((item) => item.status !== "staged");
+        persistComposerUploads(scopeKey, next);
+        return next;
+      });
       setReferencedSources(readReferencedImportedSources(scopeKey));
     } catch {
       /* keep staged files and draft after a recoverable send failure */
@@ -311,7 +331,7 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
           {referencedSources.map((item) => (
             <li key={item.sourceId} data-status="referenced">
               <span>{item.filename}</span>
-              <span>Pièce existante</span>
+              <span>Document · pièce existante</span>
               <button
                 type="button"
                 onClick={() => {
@@ -321,7 +341,7 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
                 }}
                 aria-label={`Retirer ${item.filename}`}
               >
-                Retirer
+                ×
               </button>
             </li>
           ))}
@@ -332,13 +352,23 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
           {uploads.map((item) => (
             <li key={item.localId} data-status={item.status}>
               <span>{item.filename}</span>
-              <span>{item.status === "uploading" ? "Envoi…" : item.message || item.family || item.status}</span>
+              <span>
+                {item.family === "IMAGE" ? "Image" : "Document"}
+                {" · "}
+                {item.status === "uploading"
+                  ? "Envoi…"
+                  : item.status === "refused"
+                    ? item.message || "Refusé"
+                    : item.status === "error"
+                      ? item.message || "Échec"
+                      : item.message || item.family || "Prêt"}
+              </span>
               <button
                 type="button"
                 onClick={() => void removeUpload(item)}
                 aria-label={`Retirer ${item.filename}`}
               >
-                Retirer
+                ×
               </button>
             </li>
           ))}
diff --git a/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
index 522cc5fff..aa7d847b3 100644
--- a/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/PreparationConversation.tsx
@@ -141,7 +141,13 @@ export function PreparationConversation(props: {
                   <ul className="fig-imported-uploads" data-testid="thread-imported-sources">
                     {m.importedSources.map((source) => (
                       <li key={source.sourceId}>
-                        <span>{source.filename}</span>
+                        <a
+                          href={`?importedSource=${encodeURIComponent(source.sourceId)}`}
+                          data-source-id={source.sourceId}
+                        >
+                          {source.filename}
+                        </a>
+                        <span>{source.family === "IMAGE" ? "Image" : "Document"}</span>
                         <span>{source.userStatusLabel}</span>
                       </li>
                     ))}
diff --git a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
index 839ae0680..290099ddc 100644
--- a/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
+++ b/projects/sfia-studio-next/web/src/components/figma/imported-source-client.ts
@@ -72,6 +72,73 @@ export function composerScopeKey(preparationId?: string, projectId?: string) {
   return preparationId || projectId || "composer";
 }

+function composerUploadStorageKey(scope: string) {
+  return `sfia.composer.imported-upload-items:v1:${scope}`;
+}
+
+export function persistComposerUploads(scope: string, uploads: ComposerImportedUpload[]) {
+  if (typeof sessionStorage === "undefined") return;
+  const kept = uploads.filter((item) => item.status === "staged" || item.status === "refused" || item.status === "error");
+  if (kept.length === 0) sessionStorage.removeItem(composerUploadStorageKey(scope));
+  else sessionStorage.setItem(composerUploadStorageKey(scope), JSON.stringify(kept));
+}
+
+export function readComposerUploads(scope: string): ComposerImportedUpload[] {
+  if (typeof sessionStorage === "undefined") return [];
+  try {
+    const raw = sessionStorage.getItem(composerUploadStorageKey(scope));
+    if (!raw) return [];
+    const parsed = JSON.parse(raw) as ComposerImportedUpload[];
+    if (!Array.isArray(parsed)) return [];
+    return parsed.filter((row) => row && typeof row.localId === "string" && typeof row.filename === "string");
+  } catch {
+    return [];
+  }
+}
+
+export function restorePendingComposerPayload(
+  scope: string,
+  pending: {
+    importedUploadIds?: string[];
+    importedUploads?: Array<{ uploadId: string; filename: string; family?: string; byteSize?: number }>;
+    referencedImportedSources?: Array<{ sourceId: string; expectedSha256: string; filename?: string }>;
+  },
+) {
+  const uploadIds = pending.importedUploadIds ?? [];
+  if (uploadIds.length > 0) setPendingImportedUploadIds(scope, uploadIds);
+  const items =
+    pending.importedUploads && pending.importedUploads.length > 0
+      ? pending.importedUploads.map((row) => ({
+          localId: row.uploadId,
+          uploadId: row.uploadId,
+          filename: row.filename,
+          byteSize: row.byteSize ?? 0,
+          family: row.family,
+          status: "staged" as const,
+        }))
+      : uploadIds.map((uploadId) => ({
+          localId: uploadId,
+          uploadId,
+          filename: uploadId,
+          byteSize: 0,
+          status: "staged" as const,
+        }));
+  if (items.length > 0) persistComposerUploads(scope, items);
+  if ((pending.referencedImportedSources?.length ?? 0) > 0) {
+    writeReferencedImportedSources(
+      scope,
+      (pending.referencedImportedSources ?? []).map((row) => {
+        const existing = readReferencedImportedSources(scope).find((item) => item.sourceId === row.sourceId);
+        return {
+          sourceId: row.sourceId,
+          filename: row.filename || existing?.filename || row.sourceId,
+          contentSha256: row.expectedSha256,
+        };
+      }),
+    );
+  }
+}
+
 export type ComposerAdmissionStatus = "ADMITTED" | "REJECTED" | "UNKNOWN";

 export type ComposerAdmissionResult = {
diff --git a/projects/sfia-studio-next/web/src/components/figma/tokens.css b/projects/sfia-studio-next/web/src/components/figma/tokens.css
index b8c95c580..9f2bcd1ea 100644
--- a/projects/sfia-studio-next/web/src/components/figma/tokens.css
+++ b/projects/sfia-studio-next/web/src/components/figma/tokens.css
@@ -9186,3 +9186,70 @@ button.fig-travail-composer-plus {
   color: inherit;
   cursor: pointer;
 }
+
+.imported-library {
+  display: grid;
+  gap: 16px;
+  min-height: 0;
+  flex: 1 1 auto;
+}
+.imported-library.is-closed {
+  grid-template-columns: minmax(0, 1fr);
+}
+.imported-library.is-open {
+  grid-template-columns: minmax(220px, 30%) minmax(0, 70%);
+}
+.imported-library-list,
+.imported-library-viewer,
+.imported-library-viewer-body {
+  min-height: 0;
+  overflow: auto;
+}
+.imported-library-list {
+  display: grid;
+  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
+  gap: 12px;
+  align-content: start;
+}
+.imported-library.is-open .imported-library-list {
+  grid-template-columns: minmax(0, 1fr);
+}
+.imported-library-card {
+  position: relative;
+  display: flex;
+  gap: 8px;
+  align-items: stretch;
+}
+.imported-library-card.is-selected .doc-card-list {
+  outline: 2px solid var(--journal-accent, #7477ed);
+}
+.imported-library-menu {
+  position: absolute;
+  right: 0;
+  top: 100%;
+  z-index: 3;
+  display: flex;
+  flex-direction: column;
+  gap: 6px;
+  padding: 8px;
+  background: #151c2b;
+  border: 1px solid #29334b;
+  border-radius: 8px;
+}
+.imported-library-viewer-bar {
+  display: flex;
+  flex-wrap: wrap;
+  gap: 8px;
+  align-items: center;
+  justify-content: space-between;
+}
+.imported-library-viewer-tools {
+  display: flex;
+  flex-wrap: wrap;
+  gap: 8px;
+}
+@media (max-width: 700px) {
+  .imported-library.is-open {
+    grid-template-columns: minmax(0, 1fr);
+  }
+}
diff --git a/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx b/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
index 4813ed49d..0ec6f273f 100644
--- a/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
+++ b/projects/sfia-studio-next/web/src/components/imported-sources/ImportedSourcesLibrary.tsx
@@ -1,6 +1,7 @@
 "use client";

-import { useEffect, useState } from "react";
+import { useEffect, useMemo, useState } from "react";
+import { SafeMarkdown } from "@/components/SafeMarkdown";

 type SourceItem = {
   id: string;
@@ -14,6 +15,16 @@ type SourceItem = {
   contentSha256?: string;
 };

+function familyLabel(family: string) {
+  if (family === "IMAGE") return "Image";
+  if (family === "PDF") return "PDF";
+  if (family === "TEXT") return "Texte";
+  if (family === "WORD") return "Document";
+  if (family === "SPREADSHEET") return "Tableur";
+  if (family === "PRESENTATION") return "Présentation";
+  return "Document";
+}
+
 function familyGlyph(family: string) {
   if (family === "PDF") return "PDF";
   if (family === "WORD") return "DOC";
@@ -24,6 +35,25 @@ function familyGlyph(family: string) {
   return "FIC";
 }

+function isMarkdown(source: SourceItem) {
+  return (
+    source.detectedMediaType.includes("markdown") ||
+    source.originalFilename.toLowerCase().endsWith(".md")
+  );
+}
+
+function isTextLike(source: SourceItem) {
+  return (
+    source.detectedFamily === "TEXT" ||
+    source.detectedMediaType.startsWith("text/") ||
+    isMarkdown(source)
+  );
+}
+
+function canPreviewOriginal(source: SourceItem) {
+  return source.detectedMediaType.startsWith("image/") || source.detectedMediaType === "application/pdf";
+}
+
 export function ImportedSourcesLibrary(props: {
   preparationId: string;
   initialSourceId?: string | null;
@@ -36,14 +66,23 @@ export function ImportedSourcesLibrary(props: {
   const [sources, setSources] = useState<SourceItem[]>([]);
   const [selectedId, setSelectedId] = useState<string | null>(null);
   const [detail, setDetail] = useState<string>("");
+  const [detailError, setDetailError] = useState<string>("");
   const [confirmId, setConfirmId] = useState<string | null>(null);
+  const [menuId, setMenuId] = useState<string | null>(null);
+  const [zoom, setZoom] = useState(1);
+  const [loading, setLoading] = useState(true);
   const selected = sources.find((s) => s.id === selectedId) ?? null;
+  const open = Boolean(selected);

   async function reload() {
     const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources`);
-    if (!res.ok) return;
+    if (!res.ok) {
+      setLoading(false);
+      return;
+    }
     const body = (await res.json()) as { sources: SourceItem[] };
     setSources(body.sources ?? []);
+    setLoading(false);
   }

   useEffect(() => {
@@ -58,22 +97,40 @@ export function ImportedSourcesLibrary(props: {

   async function openSource(id: string) {
     setSelectedId(id);
+    setMenuId(null);
+    setZoom(1);
+    setDetail("");
+    setDetailError("");
     const res = await fetch(`/api/preparations/${props.preparationId}/imported-sources/${id}`);
     if (!res.ok) {
-      setDetail("Source introuvable.");
+      setDetailError("Cette source n'est plus disponible.");
       return;
     }
     const body = (await res.json()) as {
+      source?: SourceItem;
       detail?: { page?: { excerpt?: string; text?: string }; message?: string };
     };
+    if (body.source?.id && body.source.id !== id) {
+      setDetailError("La source affichée ne correspond pas à la sélection.");
+      return;
+    }
     setDetail(
-      body.detail?.page?.excerpt ||
-        body.detail?.page?.text ||
+      body.detail?.page?.text ||
+        body.detail?.page?.excerpt ||
         body.detail?.message ||
-        "Aucun contenu exploitable pour le moment.",
+        "",
     );
   }

+  function closeViewer() {
+    setSelectedId(null);
+    setDetail("");
+    setDetailError("");
+    setConfirmId(null);
+    setMenuId(null);
+    setZoom(1);
+  }
+
   async function retrySource(id: string) {
     await fetch(`/api/preparations/${props.preparationId}/imported-sources/${id}`, { method: "POST" });
     await reload();
@@ -86,94 +143,215 @@ export function ImportedSourcesLibrary(props: {
     });
     if (res.ok) {
       setConfirmId(null);
-      setSelectedId(null);
-      setDetail("");
+      if (selectedId === id) closeViewer();
       await reload();
     }
   }

+  const preview = useMemo(() => {
+    if (!selected) return null;
+    if (detailError) {
+      return <p data-testid="imported-source-unavailable">{detailError}</p>;
+    }
+    if (canPreviewOriginal(selected)) {
+      if (selected.detectedMediaType.startsWith("image/")) {
+        return (
+          <img
+            data-testid="imported-source-image"
+            alt={selected.originalFilename}
+            src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
+            style={{ maxWidth: "100%", height: "auto", transform: `scale(${zoom})`, transformOrigin: "top left" }}
+          />
+        );
+      }
+      return (
+        <iframe
+          data-testid="imported-source-pdf"
+          title={`Aperçu ${selected.originalFilename}`}
+          src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
+          style={{ width: "100%", minHeight: 480, border: 0, transform: `scale(${zoom})`, transformOrigin: "top left" }}
+        />
+      );
+    }
+    if (isMarkdown(selected) && detail) {
+      return (
+        <div data-testid="imported-source-markdown">
+          <SafeMarkdown content={detail} />
+        </div>
+      );
+    }
+    if (isTextLike(selected) && detail) {
+      return (
+        <pre data-testid="imported-source-text" style={{ whiteSpace: "pre-wrap", overflowX: "auto" }}>
+          {detail}
+        </pre>
+      );
+    }
+    return (
+      <p data-testid="imported-source-preview-unavailable">
+        Aperçu non disponible
+      </p>
+    );
+  }, [detail, detailError, props.preparationId, selected, zoom]);
+
   return (
-    <div className="doc-workspace-7030" data-testid="imported-sources-library">
-      <div className="doc-panel-list">
-        {sources.length === 0 ? (
+    <div
+      className={`imported-library${open ? " is-open" : " is-closed"}`}
+      data-testid="imported-sources-library"
+      data-open={open ? "1" : "0"}
+    >
+      <div className="imported-library-list" data-testid="imported-sources-list">
+        {loading ? <p>Chargement des sources…</p> : null}
+        {!loading && sources.length === 0 ? (
           <p data-testid="imported-sources-empty">Aucune source importée.</p>
         ) : (
           sources.map((source) => (
-            <button
+            <div
               key={source.id}
-              type="button"
-              className="doc-card-list"
-              data-testid={`imported-source-card-${source.id}`}
-              onClick={() => void openSource(source.id)}
+              className={`imported-library-card${selectedId === source.id ? " is-selected" : ""}`}
             >
-              <span aria-label={source.detectedFamily}>{familyGlyph(source.detectedFamily)}</span>
-              <span>{source.originalFilename}</span>
-              <span>{source.userStatusLabel}</span>
-              <span>{Math.max(1, Math.round(source.byteSize / 1024))} Ko</span>
-            </button>
-          ))
-        )}
-      </div>
-      <aside>
-        {selected ? (
-          <div data-testid="imported-source-detail">
-            <h2>{selected.originalFilename}</h2>
-            <p>{selected.userStatusLabel}</p>
-            {props.onExchangeWithNora ? (
               <button
                 type="button"
-                data-testid="imported-source-exchange-nora"
-                onClick={() =>
-                  props.onExchangeWithNora?.({
-                    sourceId: selected.id,
-                    filename: selected.originalFilename,
-                    contentSha256: selected.contentSha256 ?? "",
-                  })
-                }
+                className="doc-card-list"
+                data-testid={`imported-source-card-${source.id}`}
+                aria-pressed={selectedId === source.id}
+                onClick={() => void openSource(source.id)}
               >
-                Échanger avec Nora
+                <span aria-label={source.detectedFamily}>{familyGlyph(source.detectedFamily)}</span>
+                <span>{source.originalFilename}</span>
+                <span>{familyLabel(source.detectedFamily)}</span>
+                <span>{source.userStatusLabel}</span>
               </button>
-            ) : null}
-            {(selected.detectedMediaType.startsWith("image/") || selected.detectedMediaType === "application/pdf") && (
-              <iframe
-                title={`Aperçu ${selected.originalFilename}`}
-                src={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/preview`}
-                style={{ width: "100%", minHeight: 240, border: 0 }}
-              />
-            )}
-            <pre style={{ whiteSpace: "pre-wrap" }} data-testid="imported-source-excerpt">
-              {detail}
-            </pre>
+              <button
+                type="button"
+                data-testid={`imported-source-menu-${source.id}`}
+                aria-label={`Actions ${source.originalFilename}`}
+                onClick={() => setMenuId((cur) => (cur === source.id ? null : source.id))}
+              >
+                ⋯
+              </button>
+              {menuId === source.id ? (
+                <div className="imported-library-menu" data-testid={`imported-source-actions-${source.id}`}>
+                  <button type="button" onClick={() => void openSource(source.id)}>
+                    Ouvrir
+                  </button>
+                  <a href={`/api/preparations/${props.preparationId}/imported-sources/${source.id}/original`}>
+                    Télécharger l&apos;original
+                  </a>
+                  {props.onExchangeWithNora ? (
+                    <button
+                      type="button"
+                      data-testid="imported-source-exchange-nora"
+                      onClick={() =>
+                        props.onExchangeWithNora?.({
+                          sourceId: source.id,
+                          filename: source.originalFilename,
+                          contentSha256: source.contentSha256 ?? "",
+                        })
+                      }
+                    >
+                      Échanger avec Nora
+                    </button>
+                  ) : null}
+                  <button
+                    type="button"
+                    data-testid="imported-source-delete"
+                    onClick={() => setConfirmId(source.id)}
+                  >
+                    Supprimer
+                  </button>
+                </div>
+              ) : null}
+            </div>
+          ))
+        )}
+      </div>
+      {open && selected ? (
+        <section className="imported-library-viewer" data-testid="imported-source-detail">
+          <header className="imported-library-viewer-bar">
+            <h2>{selected.originalFilename}</h2>
             <p>
+              {familyLabel(selected.detectedFamily)} · {selected.userStatusLabel}
+            </p>
+            <div className="imported-library-viewer-tools">
+              {canPreviewOriginal(selected) ? (
+                <>
+                  <button type="button" onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}>
+                    Zoom −
+                  </button>
+                  <button type="button" onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}>
+                    Zoom +
+                  </button>
+                </>
+              ) : null}
               <a href={`/api/preparations/${props.preparationId}/imported-sources/${selected.id}/original`}>
                 Télécharger l&apos;original
               </a>
-            </p>
-            {selected.status === "FAILED" ? (
-              <button type="button" data-testid="imported-source-retry" onClick={() => void retrySource(selected.id)}>
-                Reprendre l&apos;extraction
-              </button>
-            ) : null}
-            {confirmId === selected.id ? (
-              <div data-testid="imported-source-delete-confirm">
-                <p>Cette suppression est définitive. Le fichier ne pourra plus être consulté.</p>
-                <button type="button" onClick={() => void removeSource(selected.id)}>
-                  Supprimer définitivement
-                </button>
-                <button type="button" onClick={() => setConfirmId(null)}>
-                  Annuler
+              {props.onExchangeWithNora ? (
+                <button
+                  type="button"
+                  data-testid="imported-source-exchange-nora"
+                  onClick={() =>
+                    props.onExchangeWithNora?.({
+                      sourceId: selected.id,
+                      filename: selected.originalFilename,
+                      contentSha256: selected.contentSha256 ?? "",
+                    })
+                  }
+                >
+                  Échanger avec Nora
                 </button>
-              </div>
-            ) : (
-              <button type="button" data-testid="imported-source-delete" onClick={() => setConfirmId(selected.id)}>
-                Supprimer
+              ) : null}
+              <button
+                type="button"
+                data-testid="imported-source-close"
+                aria-label="Fermer la visionneuse"
+                onClick={closeViewer}
+              >
+                X
               </button>
-            )}
-          </div>
-        ) : (
-          <p>Sélectionnez une source importée.</p>
-        )}
-      </aside>
+            </div>
+          </header>
+          <div className="imported-library-viewer-body">{preview}</div>
+          {selected.status === "FAILED" ? (
+            <button type="button" data-testid="imported-source-retry" onClick={() => void retrySource(selected.id)}>
+              Reprendre l&apos;extraction
+            </button>
+          ) : null}
+          {confirmId === selected.id ? (
+            <div data-testid="imported-source-delete-confirm">
+              <p>
+                Cette suppression est définitive. Le fichier ne pourra plus être lu, téléchargé ni réutilisé.
+                Les documents Nora, sujets et décisions déjà produits restent inchangés.
+              </p>
+              <button type="button" onClick={() => void removeSource(selected.id)}>
+                Supprimer définitivement
+              </button>
+              <button type="button" onClick={() => setConfirmId(null)}>
+                Annuler
+              </button>
+            </div>
+          ) : (
+            <button type="button" data-testid="imported-source-delete" onClick={() => setConfirmId(selected.id)}>
+              Supprimer
+            </button>
+          )}
+        </section>
+      ) : null}
+      {confirmId && !open ? (
+        <div data-testid="imported-source-delete-confirm">
+          <p>
+            Cette suppression est définitive. Le fichier ne pourra plus être lu, téléchargé ni réutilisé.
+            Les documents Nora, sujets et décisions déjà produits restent inchangés.
+          </p>
+          <button type="button" onClick={() => void removeSource(confirmId)}>
+            Supprimer définitivement
+          </button>
+          <button type="button" onClick={() => setConfirmId(null)}>
+            Annuler
+          </button>
+        </div>
+      ) : null}
     </div>
   );
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index a615fd9d5..2f5c1de39 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -184,6 +184,7 @@ import {
 import type { ThreadTurnKind } from "@/domains/pilotage/thread-recovery";
 import {
   applicativeFactsForNora,
+  pilotFacingApplicativeFacts,
   ownerRestitutionStance,
   cognitiveContinueFromFacts,
   isPublicationPathClarificationResume,
@@ -6481,9 +6482,29 @@ export async function postUserMessageAndNora(
           continueFailedAfterEffect = true;
           restitutionPending = true;
           if (restitutionStance.continuationStillRequired && !restitutionStance.keepPrimaryWithoutContinuation) {
-            // Keep Nora's analysis, but do not let an unconfirmed primary claim
-            // stand as the completed restitution of a refused, failed, or incomplete effect.
-            assistantBody = (qualification.replyDraft || reply.content || assistantBody).trim();
+            const visibleFacts = pilotFacingApplicativeFacts({
+              document: documentSave
+                ? {
+                    act: documentSave.act ?? documentEffectForAck?.act ?? null,
+                    status: documentSave.status,
+                    documentId: documentSave.documentId ?? null,
+                    revisionId: documentSave.revisionId ?? null,
+                    revisionNumber: documentSave.revisionNumber ?? null,
+                    reason: documentSave.reason ?? null,
+                    idempotentReplay: documentSave.idempotentReplay ?? null,
+                  }
+                : documentEffectForAck,
+              pilotage: pilotageEffectRecords,
+              knowledge: knowledgeEffectRecords,
+              publication: publicationEffectView,
+              publicationRecognizedWithoutAttempt:
+                Boolean(missionIntent.wantsPublish) && !publicationEffectView?.attempted,
+              contract: contractPreparation,
+              activityMissed: activityMissedCount,
+            }).trim();
+            if (visibleFacts) {
+              assistantBody = visibleFacts;
+            }
           }
         }
         if (workId && continued.streamingNotes?.includes("COGNITIVE_USAGE_UNKNOWN")) {
@@ -6511,6 +6532,29 @@ export async function postUserMessageAndNora(
       } catch {
         continueFailedAfterEffect = true;
         restitutionPending = true;
+        if (restitutionStance.continuationStillRequired && !restitutionStance.keepPrimaryWithoutContinuation) {
+          const visibleFacts = pilotFacingApplicativeFacts({
+            document: documentSave
+              ? {
+                  act: documentSave.act ?? documentEffectForAck?.act ?? null,
+                  status: documentSave.status,
+                  documentId: documentSave.documentId ?? null,
+                  revisionId: documentSave.revisionId ?? null,
+                  revisionNumber: documentSave.revisionNumber ?? null,
+                  reason: documentSave.reason ?? null,
+                  idempotentReplay: documentSave.idempotentReplay ?? null,
+                }
+              : documentEffectForAck,
+            pilotage: pilotageEffectRecords,
+            knowledge: knowledgeEffectRecords,
+            publication: publicationEffectView,
+            publicationRecognizedWithoutAttempt:
+              Boolean(missionIntent.wantsPublish) && !publicationEffectView?.attempted,
+            contract: contractPreparation,
+            activityMissed: activityMissedCount,
+          }).trim();
+          if (visibleFacts) assistantBody = visibleFacts;
+        }
       }
     } else {
       continueFailedAfterEffect = true;
@@ -6703,6 +6747,28 @@ export async function postUserMessageAndNora(
       documentSave,
       visualComposition: qualification.visualComposition,
       restitutionPending,
+      applicativeFacts: restitutionPending
+        ? pilotFacingApplicativeFacts({
+            document: documentSave
+              ? {
+                  act: documentSave.act ?? documentEffectForAck?.act ?? null,
+                  status: documentSave.status,
+                  documentId: documentSave.documentId ?? null,
+                  revisionId: documentSave.revisionId ?? null,
+                  revisionNumber: documentSave.revisionNumber ?? null,
+                  reason: documentSave.reason ?? null,
+                  idempotentReplay: documentSave.idempotentReplay ?? null,
+                }
+              : documentEffectForAck,
+            pilotage: pilotageEffectRecords,
+            knowledge: knowledgeEffectRecords,
+            publication: publicationEffectView,
+            publicationRecognizedWithoutAttempt:
+              Boolean(missionIntent.wantsPublish) && !publicationEffectView?.attempted,
+            contract: contractPreparation,
+            activityMissed: activityMissedCount,
+          })
+        : null,
     }),
     },
     realizationSelection: selectionBinding || null,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
index 473bffb7b..2ecab0ef6 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
@@ -126,6 +126,8 @@ export type TurnProjection = {
    * The conversational body, if any, is her earlier text. Not a second reply.
    */
   restitutionPending?: boolean;
+  /** Owner facts shown when cognitive continuation did not complete. */
+  applicativeFacts?: string | null;
   /**
    * Owner result of a bilan effect, shown with the terminal reply.
    * Absent until that reply exists. Not a rewrite of Nora's prose.
@@ -182,6 +184,7 @@ export function buildTurnProjection(input: {
   /** Set only by the server for a technical attachment recovery. */
   attachmentRecovery?: boolean;
   restitutionPending?: boolean;
+  applicativeFacts?: string | null;
 }): TurnProjection {
   const choices: TurnChoice[] = [];
   const seen = new Set<string>();
@@ -259,6 +262,7 @@ export function buildTurnProjection(input: {
     ...(visualComposition ? { visualComposition } : {}),
     ...(input.attachmentRecovery === true ? { attachmentRecovery: true } : {}),
     ...(input.restitutionPending === true ? { restitutionPending: true } : {}),
+    ...(input.applicativeFacts?.trim() ? { applicativeFacts: input.applicativeFacts.trim() } : {}),
   };
 }

@@ -292,6 +296,9 @@ export function parseTurnProjection(raw: unknown): TurnProjection | null {
     ...(visualComposition ? { visualComposition } : {}),
     ...(o.attachmentRecovery === true ? { attachmentRecovery: true } : {}),
     ...(o.restitutionPending === true ? { restitutionPending: true } : {}),
+    ...(typeof o.applicativeFacts === "string" && o.applicativeFacts.trim()
+      ? { applicativeFacts: o.applicativeFacts.trim() }
+      : {}),
     ...(typeof o.activityStartedAt === "string" ? { activityStartedAt: o.activityStartedAt } : {}),
     ...(typeof o.activityClosedAt === "string" ? { activityClosedAt: o.activityClosedAt } : {}),
     ...parseContractPreparation(o.contractPreparation),
diff --git a/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts b/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts
index 27515614a..7f848aa8b 100644
--- a/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts
+++ b/projects/sfia-studio-next/web/src/domains/pilotage/thread-recovery.ts
@@ -16,6 +16,7 @@ export type ThreadPendingOrigin = "choice" | "composer";
 export type ThreadPendingReferencedSource = {
   sourceId: string;
   expectedSha256: string;
+  filename?: string;
 };

 export type ThreadPendingTurn = {
@@ -40,7 +41,14 @@ export type ThreadPendingTurn = {
    * if a documentary payload cannot be recovered.
    */
   payloadCaptured?: boolean;
+  turnIdentity?: string;
   importedUploadIds?: string[];
+  importedUploads?: Array<{
+    uploadId: string;
+    filename: string;
+    family?: string;
+    byteSize?: number;
+  }>;
   referencedImportedSources?: ThreadPendingReferencedSource[];
   unresolvedPendingClientTurnKey?: string | null;
   forceNewCognitiveWork?: boolean;
@@ -63,7 +71,10 @@ export function pendingReplayBody(pending: ThreadPendingTurn): Record<string, un
     content: pending.content,
     clientTurnKey: pending.clientTurnKey,
     importedUploadIds: pending.importedUploadIds ?? [],
-    referencedImportedSources: pending.referencedImportedSources ?? [],
+    referencedImportedSources: (pending.referencedImportedSources ?? []).map((row) => ({
+      sourceId: row.sourceId,
+      expectedSha256: row.expectedSha256,
+    })),
     ...(pending.unresolvedPendingClientTurnKey
       ? { unresolvedPendingClientTurnKey: pending.unresolvedPendingClientTurnKey }
       : {}),
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
index f8054a035..f7ff5765d 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e1-functional-cognitive.test.ts
@@ -960,6 +960,12 @@ describe("E1 functional and cognitive correction", () => {
       expect(journal.knowledge.acquis).toHaveLength(0);
       expect(turn.turnProjection?.restitutionPending).toBe(true);
       expect(turn.status).not.toBe("COMPLETE");
+      const assistant = (
+        await db.select().from(messages).where(eq(messages.id, turn.assistantMessageId ?? ""))
+      )[0];
+      expect(assistant?.content ?? "").not.toMatch(/enregistré dans le Journal/i);
+      expect(assistant?.content ?? "").toMatch(/échec|refusé|non exécuté|à confirmer|partiel/i);
+      expect(turn.turnProjection?.applicativeFacts ?? "").toMatch(/échec|refusé|non exécuté|à confirmer|partiel/i);
     } finally {
       delete process.env.STUDIO_NORA_FACTS_CONTINUE;
     }
diff --git a/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
index 99b7ce548..8f81ddde0 100644
--- a/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
+++ b/projects/sfia-studio-next/web/tests/continuous-integration/e1-reference-transport.browser.ts
@@ -405,6 +405,61 @@ test("F10 replays the real Travail recovery path with the original documentary p
     .toBeGreaterThan(1);
 });

+test("F10 restores the Travail documentary turn after reload and replays the same key", async ({
+  page,
+}) => {
+  test.setTimeout(120_000);
+  const seeded = await seedTravailReference(page, "note-travail-reload.txt");
+  await page.getByTestId("thread-draft").fill("Relis après rechargement Travail");
+  await page.route(`**/api/preparations/${seeded.preparation.id}/messages`, async (route) => {
+    if (route.request().method() === "POST") {
+      await route.abort("failed");
+      return;
+    }
+    await route.continue();
+  });
+  const firstPromise = page.waitForRequest(
+    (request) =>
+      request.method() === "POST" &&
+      request.url().includes(`/api/preparations/${seeded.preparation.id}/messages`),
+  );
+  await page.getByTestId("thread-send").click();
+  const first = await firstPromise;
+  const firstPayload = first.postDataJSON() as { clientTurnKey?: string };
+  await expect(page.getByTestId("thread-reconcile-pending")).toBeVisible({ timeout: 20_000 });
+  await page.unroute(`**/api/preparations/${seeded.preparation.id}/messages`);
+  await page.reload();
+  await expect(page.getByTestId("thread-reconcile-pending")).toBeVisible({ timeout: 20_000 });
+  await expect(page.getByTestId("thread-draft")).toHaveValue("Relis après rechargement Travail");
+  await expect(page.getByTestId("composer-referenced-sources")).toContainText("note-travail-reload.txt");
+  const replayPromise = page.waitForRequest(
+    (request) =>
+      request.method() === "POST" &&
+      request.url().includes(`/api/preparations/${seeded.preparation.id}/messages`),
+  );
+  await page.getByTestId("thread-reconcile-pending").click();
+  const replay = await replayPromise;
+  const payload = replay.postDataJSON() as {
+    content?: string;
+    clientTurnKey?: string;
+    referencedImportedSources?: Array<{ sourceId?: string; expectedSha256?: string }>;
+  };
+  expect(payload.clientTurnKey).toBe(firstPayload.clientTurnKey);
+  expect(payload.content).toBe("Relis après rechargement Travail");
+  expect(payload.referencedImportedSources).toEqual([
+    { sourceId: seeded.source.id, expectedSha256: seeded.source.contentSha256 },
+  ]);
+  await expect
+    .poll(async () => {
+      const links = await db
+        .select()
+        .from(importedSourceMessageLinks)
+        .where(eq(importedSourceMessageLinks.sourceId, seeded.source.id));
+      return links.length;
+    })
+    .toBeGreaterThan(1);
+});
+
 test("F10 reconciles a lost ACK after admission without dropping the source link", async ({ page }) => {
   test.setTimeout(120_000);
   const seeded = await seedTravailReference(page, "note-ack-perdu.txt");
@@ -518,3 +573,192 @@ test("F10 retries a preparation send with the original documentary payload", asy
     { sourceId: source!.id, expectedSha256: source!.contentSha256 },
   ]);
 });
+
+test("F10 restores the SAS documentary turn after reload and replays the same key", async ({ page }) => {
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
+          name: "note-sas-reload.txt",
+          mimeType: "text/plain",
+          buffer: Buffer.from("Note synthetique SAS reload.", "utf8"),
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
+  await page.goto(`/preparations/${preparation.id}`);
+  const composer = page.getByRole("main").getByTestId("prep-composer");
+  await expect(composer).toBeVisible({ timeout: 20_000 });
+  await page.evaluate(
+    ({ scope, sourceId, sha }) => {
+      sessionStorage.setItem(
+        `sfia.composer.imported-refs:v1:${scope}`,
+        JSON.stringify([{ sourceId, filename: "note-sas-reload.txt", contentSha256: sha }]),
+      );
+      window.dispatchEvent(new Event("sfia-reference-imported-source"));
+    },
+    { scope: preparation.id, sourceId: source!.id, sha: source!.contentSha256 },
+  );
+  await composer.getByTestId("prep-draft").fill("Relis après rechargement");
+  await page.route(`**/api/preparations/${preparation.id}/messages`, async (route) => {
+    if (route.request().method() === "POST") {
+      await route.abort("failed");
+      return;
+    }
+    await route.continue();
+  });
+  const firstPromise = page.waitForRequest(
+    (request) =>
+      request.method() === "POST" &&
+      request.url().includes(`/api/preparations/${preparation.id}/messages`),
+  );
+  await composer.getByTestId("prep-send").click();
+  const first = await firstPromise;
+  const firstPayload = first.postDataJSON() as { clientTurnKey?: string };
+  await expect
+    .poll(async () =>
+      page.evaluate(
+        (id) => sessionStorage.getItem(`sfia.prep.pending:${id}`),
+        preparation.id,
+      ),
+    )
+    .toBeTruthy();
+  await page.unroute(`**/api/preparations/${preparation.id}/messages`);
+  await page.reload();
+  const restored = page.getByRole("main").getByTestId("prep-composer");
+  await expect(restored.getByTestId("prep-draft")).toHaveValue("Relis après rechargement", {
+    timeout: 15_000,
+  });
+  await expect(restored.getByTestId("composer-referenced-sources")).toContainText("note-sas-reload.txt");
+  const retryPromise = page.waitForRequest(
+    (request) =>
+      request.method() === "POST" &&
+      request.url().includes(`/api/preparations/${preparation.id}/messages`),
+  );
+  await restored.getByTestId("prep-send").click();
+  const retry = await retryPromise;
+  const payload = retry.postDataJSON() as {
+    clientTurnKey?: string;
+    content?: string;
+    referencedImportedSources?: Array<{ sourceId?: string; expectedSha256?: string }>;
+  };
+  expect(payload.clientTurnKey).toBe(firstPayload.clientTurnKey);
+  expect(payload.content).toBe("Relis après rechargement");
+  expect(payload.referencedImportedSources).toEqual([
+    { sourceId: source!.id, expectedSha256: source!.contentSha256 },
+  ]);
+  await expect
+    .poll(async () => {
+      const links = await db
+        .select()
+        .from(importedSourceMessageLinks)
+        .where(eq(importedSourceMessageLinks.sourceId, source!.id));
+      return links.length;
+    })
+    .toBeGreaterThan(1);
+});
+
+test("E1 UX opens, switches, closes imported sources and cancels deletion", async ({ page }) => {
+  test.setTimeout(120_000);
+  const session = await createSyntheticCiSession();
+  const preparation = await openOrCreatePreparation(session.pilotId);
+  const marker = `Projet ux ${newId("mark").slice(-8)}`;
+  await updatePreview(session.pilotId, preparation.id, marker, "UX synthétique");
+  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, preparation.id)))[0];
+  const created = await createProjectCommand({
+    pilotId: session.pilotId,
+    preparationId: preparation.id,
+    expectedCreationRevision: refreshed?.creationRevision ?? 0,
+    projectName: marker,
+    previewSummary: "UX synthétique",
+    idempotencyKey: newId("idem"),
+  });
+  expect(created.status).toBe("CREATED");
+  if (created.status !== "CREATED") return;
+  await page.context().addCookies([
+    {
+      name: session.cookieName,
+      value: session.cookieValue,
+      url: "http://127.0.0.1:3310",
+      httpOnly: true,
+      sameSite: "Lax",
+    },
+  ]);
+  for (const name of ["ux-a.txt", "ux-b.md"]) {
+    const upload = await page.request.post(
+      `/api/preparations/${preparation.id}/imported-sources/uploads`,
+      {
+        multipart: {
+          file: {
+            name,
+            mimeType: "text/plain",
+            buffer: Buffer.from(name.endsWith(".md") ? "# Titre UX\n\nParagraphe." : "Texte UX.", "utf8"),
+          },
+        },
+      },
+    );
+    const staged = (await upload.json()) as { uploadId?: string };
+    await page.request.post(`/api/preparations/${preparation.id}/messages`, {
+      data: { content: "", clientTurnKey: newId("turn"), importedUploadIds: [staged.uploadId] },
+    });
+  }
+  await expect
+    .poll(async () => {
+      const rows = await db
+        .select()
+        .from(importedSources)
+        .where(eq(importedSources.preparationId, preparation.id));
+      return rows.length;
+    })
+    .toBe(2);
+  const rows = await db
+    .select()
+    .from(importedSources)
+    .where(eq(importedSources.preparationId, preparation.id));
+  await page.goto(`/projects/${created.projectId}`);
+  await page.getByTestId("nav-documents").click();
+  await page.getByTestId("library-tab-imported").click();
+  await expect(page.getByTestId("imported-sources-library")).toHaveAttribute("data-open", "0");
+  await page.getByTestId(`imported-source-card-${rows[0]!.id}`).click();
+  await expect(page.getByTestId("imported-source-detail")).toBeVisible();
+  await expect(page.getByTestId("imported-source-detail")).toContainText(rows[0]!.originalFilename);
+  await page.getByTestId(`imported-source-card-${rows[1]!.id}`).click();
+  await expect(page.getByTestId("imported-source-detail")).toContainText(rows[1]!.originalFilename);
+  await page.getByTestId("imported-source-close").click();
+  await expect(page.getByTestId("imported-sources-library")).toHaveAttribute("data-open", "0");
+  await page.getByTestId(`imported-source-menu-${rows[0]!.id}`).click();
+  await page.getByTestId("imported-source-delete").click();
+  await expect(page.getByTestId("imported-source-delete-confirm")).toBeVisible();
+  await page.getByRole("button", { name: "Annuler" }).click();
+  await expect(page.getByTestId(`imported-source-card-${rows[0]!.id}`)).toBeVisible();
+});
```

## Preuves

- DET unitaire E1 : 9/9 PASS
- PG e1-functional-cognitive : 12/12 PASS, dont restitution contradictoire empêchée
- CI canonique `npm run ci:qualify` : 62/62 PASS, build, navigateur 11/11 PASS
- Snapshot CI synthetic_commit=07a48db0ee2e93e3a393f478820ea7afbd2d3263 synthetic_tree=9efb71182cb0f1c0a599f326ebed7d01fa0a7ee0
- Navigateur : transport empreinte, rejet, SAS référence seule, rejeu Travail, rechargement Travail, ACK perdu, rejeu SAS, rechargement SAS, UX bibliothèque ouverture/changement/fermeture/annulation suppression
- LIVE DEV : NOT RUN
- REAL métier : NOT RUN

## Matrice anomalies

| ID | Résultat technique |
| --- | --- |
| E-ANO-013.a | Corps visible = faits propriétaire si continuation échoue et effet non confirmé ; projection `applicativeFacts` |
| E-ANO-014.b | Rechargement SAS et Travail restaure payload, clé, références et empreintes |
| E-ANO-014.c | Non-régression PG conservée |
| E-ANO-014 | Action Échanger avec Nora déjà raccordée, présentation menu/visionneuse |
| E-ANO-015 | Bibliothèque et visionneuse adaptées |
| E-ANO-016 | Suppression UI avec confirmation ; geste métier Morris encore à exercer en RECETTE |
| E-ANO-017 | Chips SAS/Travail/fil harmonisés |

## Non-régression

Admission atomique, rollback, idempotence, fencing, rejeu sans résurrection : tests PG précédents toujours PASS. Dictée non modifiée. E2 non engagé.

## ENV-01

### Avant
- DEV :3100 build pNzCvR6PMWPqVTaS5KDrP, PID 73802, PG :5433, schéma 035
- RECETTE :3200 build lBxfx0HHggDQQXJCL34h-, PID 32684, worktree sfia-wt-recette-856476170, PG :5434, schéma 035
- CI :5436

### Après
- DEV :3100 build cjwqSZYjwCMOQRFKkule8, PID 9130, digest 431637dd31f5bc33b74f268d3a9ce5c7ab8132ee20357d6405fa2c6a5d1d4e55, SHA servi 27287599c
- RECETTE :3200 build 3eXXIAQy4zg-DT1Zi_7RM, PID 10672, worktree sfia-wt-recette-27287599c, SHA 27287599c, arbre web bae79e33
- BUILD_ID distincts car builds Next indépendants ; SHA et arbre web identiques
- Sauvegarde `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e1-ux-20261228T102649Z.dump`
- SHA-256 b7e6d056503006532f43f833e7a6b9000cb896675f3d6a37df21cf26cc52ed47
- Taille 5953170, TOC 455
- Restore isolé sur sfia-next-recette-restore-20261202 : compteurs 36/207/4/1281, schéma 035
- Compteurs RECETTE après livraison inchangés 36/207/4/1281
- Repli : dump ci-dessus + runtime backup `/Users/morris/Projects/sfia-recette-backups/recette-runtime-pre-ml5-e1-ux-20261228T102649Z` + worktree précédent sfia-wt-recette-856476170 build lBxfx0HHggDQQXJCL34h-
- Smoke login DEV 200, RECETTE 200
- Aucune migration
- Verdict ENV : ENV ROUTING COMPLETE

## Réserves

- Revue visuelle Morris en RECETTE pending
- Qualification métier F04/F05/F06, réemploi, suppression E1-REC-06, parcours naturels : pending Morris
- F05 PARTIAL historique, non rejoué en LIVE DEV
- Aperçu Office fidèle non disponible : état honnête
- PDF multi-pages dépend du viewer navigateur natif
- BUILD_ID DEV et RECETTE distincts
- E1 NOT ACCEPTED

## Scénarios Morris RECETTE

E1-REC-01 à E1-REC-08, dont suppression durable, lecture PDF/image/Markdown/Office, Échanger avec Nora, conservation brouillon, reload, restitution des effets.

## Fake / Real

Fixtures CI pour admission, rejeu, restitution, UX. Frontière REAL : OpenAI, usage documentaire naturel, RECETTE Morris. DETERMINISTIC PROVEN n'est pas BEHAVIOR PROVEN.
