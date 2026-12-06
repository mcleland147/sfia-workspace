# Review pack — continuité du contrat et qualification READY

Date : 2026-12-06 11:46 CET.
Cycle 8, profil Critical, typologie INC. NO RELEASE.

Verdict : CONTRACT CONTINUITY CORRECTED — READY FOR CHATGPT TECHNICAL REVIEW.
Statut : READY WITH RESERVES. Les réserves ne portent pas sur le critère critique du gate. N05 n'est pas reçu. N06 n'est pas autorisé.

## Git

Dépôt mcleland147/sfia-workspace.
Worktree de construction /Users/morris/Projects/sfia-wt-next-contract-readiness-20261206.
Branche fix/next-contract-readiness-continuity, créée depuis 984e5101d9d8a1eec198672b2498c244ee26886f.
Parent du commit : 984e5101. Base main 48314eb3. La branche documentaire n'a pas été modifiée.
HEAD local, non poussé : 23897a3a07d4e955bdbb4865c48b5859ac502e20.
Arbres après commit : web 96122683, web/src 03e9bbc0.
Branche historique fix/next-structured-output-isolation laissée à fd47f4bd.
Main local 4b1a0580 non modifié.
Handoff de départ 61c06052, blob 42d9ed26.
Aucun push projet.

## Correctif

A. `technicalSaveInterruptCause` conserve la cause capturée avant le claim. COMPLETE reste sans cause. CONTINUE, AWAIT_PILOT et une interruption technique ne sont pas remplacés par la cause vide du claim.

B. `alignDraftProductionWait` n'agit que sur OPEN + cause vide ou CONTINUE, juste avant d'enregistrer un nouveau DRAFT. Le travail devient OPEN / AWAIT_PILOT et le contrat reçoit cette révision. COMPLETE, AWAIT_PILOT déjà posé, SUSPENDED, FAILED et RUNNING ne sont pas convertis.

La reprise d'un DRAFT déjà produit, `restoreLostPilotWaitForDraft`, remet AWAIT_PILOT par une mise à jour conditionnelle sur la révision, le statut OPEN, l'absence de lease et la cause vide ou CONTINUE. Version, empreinte et révision d'origine du contrat ne bougent pas. Pas de confirmation fabriquée, parce que la révision ne dépasse pas l'origine. Pas de READY dans ce geste.

C. Le bouton existant affiche à côté de lui : vérification en cours, le motif exact du serveur, ou le succès qui rappelle que l'autorisation est distincte. Si le motif est l'attente non établie, le bouton « Reprendre la qualification » appelle POST .../resume-wait. Le prédicat READY n'accepte ni CONTINUE ni NULL.

Aucune capacité conversationnelle READY. Aucune migration.

## Preuves

Base isolée sfia_next_e2e, 6 tests passés :
- sauvegarde d'un OPEN / AWAIT_PILOT : cause conservée ;
- sauvegarde d'un OPEN / CONTINUE : cause conservée, READY refusé ;
- reprise explicite : même révision, même empreinte, statut DRAFT puis READY, 0 tentative, 0 décision ;
- alignement d'un nouveau DRAFT : révision du contrat égale à la révision AWAIT_PILOT, READY ;
- suspension : non convertie.

TypeScript CI : exit 0. Lint des fichiers du lot : les 3 avertissements de CursorRealizationSurface sont historiques (symbole inutilisé et dépendances de hooks déjà présents). Aucun nouvel avertissement dans les fichiers ajoutés.

## DEV

http://127.0.0.1:3100
PID 9311
CWD du worktree candidat
Build 39lsm_eBW1AtplNJw05Ih
SHA 23897a3a07d4e955bdbb4865c48b5859ac502e20
Login 200, lane DEV
Rollback : relancer le worktree /Users/morris/Projects/sfia-wt-next-structured-output-20261205, build ld6No00XZuQl2atvhv3_B, SHA c37b3026. Son arbre .next n'a pas été reconstruit.

## RECETTE

PID 3712, build SOI04SIZu7eLTtxuYaeT2, SHA servi c37b3026, login 200.
Avant et après : les deux contrats Procura DRAFT v1, travail cgw_0e0a5d66 OPEN cause vide révision 10, 6 décisions, 0 tentative.
Aucune reprise de Procura. Aucune capture navigateur du bouton : le seul DRAFT dans l'état diagnostiqué est en RECETTE, et le clic y est interdit. La phrase affichée est le message serveur, couvert par les tests.

## Réserves

R14 non prouvé sur Procura. R15–R18 et R01–R13 ouverts. Qualification conversationnelle différée. Captures navigateur absentes. Les contrôles Git réels du gate n'ont pas été rejoués : les tests utilisent un contrat scripté sans dépôt requis. Un refus Git ultérieur resterait visible, il n'a pas été produit ici.

## Diff

```
diff --git a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
index a27cfc62..26476ab3 100644
--- a/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
+++ b/projects/sfia-studio-next/architecture-technique/nora/contrat-technique-qualification-semantique-mobilisation-gouvernee.md
@@ -13,6 +13,8 @@
 > **Suivi as-built — 06/12/2026.** Nora qualifie l'autorisation, sa portée, sa cible et les conditions. Studio vérifie les préconditions applicatives et les conditions objectivement vérifiables. `NONE` est une absence de condition explicitement qualifiée. `OPEN`, `UNVERIFIABLE`, `SATISFIED`, un statut absent ou incohérent sur un effet sensible ne deviennent pas une autorisation. Une préparation n'est pas une autorisation. Une publication n'est pas un merge. Ce suivi ne modifie pas SEM-01–08.

 > **Suivi as-built — 03/12/2026, continuité du lot B.** La révision transmise avec une qualification est celle qui l'a produite. Un échec technique ne crée pas `AWAIT_PILOT`. Une attente déjà établie reste opposable à une relance autonome, et un nouvel acte du Pilote peut la lever. Ce suivi ne modifie pas SEM-01–08.
+>
+> **Suivi as-built — 06/12/2026, attente après un DRAFT.** Une sauvegarde technique conserve la cause capturée avant le claim. Un nouveau DRAFT dont le travail est ouvert sans attente, ou en `CONTINUE`, est aligné sur `OPEN` / `AWAIT_PILOT` avant l'enregistrement de la version, sauf suspension, échec ou exécution en cours. Un DRAFT déjà produit dans l'état perdu se reprend par un geste explicite, à la même révision, sans changer la version ni l'empreinte. `CONTINUE` et une cause vide restent refusés par READY. Aucune capacité conversationnelle READY n'est ajoutée.

 > **Suivi as-built — 03/12/2026.** La réutilisation d'une qualification après une frontière technique dépend de la filiation du travail courant (`proposedCognitiveWorkId`, relation structurée, révision du checkpoint). L'inclusion entre formulations n'est plus une preuve. Ce suivi ne modifie pas SEM-01–08 ni le contrat validé.

diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 3466f5f5..3117af81 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Candidat DEV — 06/12/2026 — continuité du contrat et qualification READY
+
+Branche locale `fix/next-contract-readiness-continuity`, base documentaire `984e5101`. La sauvegarde d'investigation conserve la cause d'avant le claim. Un nouveau DRAFT aligne un travail ouvert sans attente, ou en `CONTINUE`, sur `AWAIT_PILOT` avant d'enregistrer la version. Un DRAFT déjà dans cet état perdu se reprend explicitement, même révision, même empreinte, sans READY automatique. Le motif du serveur s'affiche à côté du bouton. Tests sur `sfia_next_e2e` : attente conservée, `CONTINUE` refusé puis repris, cause nulle reprise, suspension non convertie. Aucune autorisation, aucune tentative. Qualification conversationnelle non implémentée. RECETTE non modifiée. NO RELEASE. `0.0.0-dev`. Le SHA servi en DEV est celui du commit de cette note. N05 non reçu. N06 non autorisé.
+
 ## Livraison RECETTE — 06/12/2026 — convergence N04, candidat c37b3026

 Delivery technique figé : [candidat](https://github.com/mcleland147/sfia-workspace/commit/c37b30260abb96e2eeb40aef0be2d91d637379bb), [handoff de livraison](https://github.com/mcleland147/sfia-workspace/blob/d7bb3c036e2bfc649da36f1ad42bad969115a7ea/sfia-review-handoff/latest-chatgpt-review.md). Base main `c767ec60`, branche `fix/next-structured-output-isolation`, arbres web `007b08a2` et web/src `1fa18faf`. NO RELEASE / version technique `0.0.0-dev` / STABLE NOT AVAILABLE. RECETTE : port 3200, worktree détaché `sfia-wt-next-recette-c37b3026`, build `SOI04SIZu7eLTtxuYaeT2`, PID 99049, PostgreSQL 5434 `sfia_next_recette_ml4`, schéma 032 déjà présent ; aucun runner ni migration exécuté. Auth GitHub OAuth sans bypass : login 200, portfolio 401, test login et auto-session 403, callback non exercé. DEV même SHA, port 3100, build `ld6No00XZuQl2atvhv3_B`, PID 93958, inchangé.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 08c6436c..3652e515 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -10,7 +10,7 @@ N04 reçu avec réserves, [PR #700 mergée](https://github.com/mcleland147/sfia-

 Qualification READY par Nora explicitement différée avec les autres réserves non bloquantes (R15–R17 côté conversation) ; accès cognitif au contrat et future mobilisation du même service à traiter ultérieurement, sans second moteur ni lexical. R18 et R01–R13 restent OPEN (premier échec R11 désormais expliqué). Pas de refonte UX générale, ni GitHub App, ni optimisation des instructions dans A/B/C. Voir [rapport N05](../validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md) pour constats et exits. La réussite du correctif n'est pas anticipée.

-Suite : construction/test en DEV sur branche candidate issue de main (consolidation documentaire incluse), revue ChatGPT, qualification DEV, livraison RECETTE sous GO distinct, reprise du contrat Procura par un geste normal du Pilote, READY effectif avant réception N05 et GO N06 distinct. Aucun push projet, PR, merge ou promotion déduit de ce seul GO de construction ; handoff L3 borné selon SFIA v2.6. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+Candidat local construit : la sauvegarde technique conserve la cause d'avant le claim ; un nouveau DRAFT ouvert sans attente est aligné sur `AWAIT_PILOT` avant sa version ; un DRAFT déjà perdu se reprend explicitement sans changer version ni empreinte ; le motif serveur est visible à côté du bouton. Preuves sur base isolée `sfia_next_e2e`. La qualification par Nora reste différée. N05 n'est pas reçu. Procura RECETTE n'est pas repris dans ce lot. Suite : revue ChatGPT, puis livraison RECETTE et geste du Pilote sous GO distinct. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.

 Les checkpoints suivants restent historiques.

diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index cfccf7be..f0764bd6 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -10,7 +10,7 @@ N04 reçu avec réserves, [PR #700 mergée](https://github.com/mcleland147/sfia-

 Qualification READY par Nora explicitement différée avec les autres réserves non bloquantes (R15–R17 côté conversation) ; accès cognitif au contrat et future mobilisation du même service à traiter ultérieurement, sans second moteur ni lexical. R18 et R01–R13 restent OPEN (premier échec R11 désormais expliqué). Pas de refonte UX générale, ni GitHub App, ni optimisation des instructions dans A/B/C. Voir [rapport N05](../qualification-integree/rapport-qualification-n05-20261206.md) pour constats et exits. La réussite du correctif n'est pas anticipée.

-Suite : construction/test en DEV sur branche candidate issue de main (consolidation documentaire incluse), revue ChatGPT, qualification DEV, livraison RECETTE sous GO distinct, reprise du contrat Procura par un geste normal du Pilote, READY effectif avant réception N05 et GO N06 distinct. Aucun push projet, PR, merge ou promotion déduit de ce seul GO de construction ; handoff L3 borné selon SFIA v2.6. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+Candidat local construit et prouvé sur `sfia_next_e2e` : conservation de `AWAIT_PILOT`, refus de `CONTINUE` jusqu'à reprise explicite, reprise d'une cause nulle à la même révision, non-conversion d'une suspension, READY sans tentative. Le motif du serveur est affiché à côté du bouton. Qualification conversationnelle non implémentée. N05 non reçu. R5 IN PROGRESS ; ML5 OPEN ; NO RELEASE ; NOT ADOPTED.

 Niveau de preuve : préparation et inspection observées visuellement ; cause d'état démontrée par diagnostic read-only ; refus HTTP reconstruit ; correctif non implémenté et READY non prouvé. Les checkpoints suivants restent historiques.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index af72e1cc..61371012 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -10,7 +10,7 @@ N04 reçu avec réserves, [PR #700 mergée](https://github.com/mcleland147/sfia-

 Qualification READY par Nora explicitement différée avec les autres réserves non bloquantes (R15–R17 côté conversation) ; accès cognitif au contrat et future mobilisation du même service à traiter ultérieurement, sans second moteur ni lexical. R18 et R01–R13 restent OPEN (premier échec R11 désormais expliqué). Pas de refonte UX générale, ni GitHub App, ni optimisation des instructions dans A/B/C. Voir [rapport N05](rapport-qualification-n05-20261206.md) pour constats et exits. La réussite du correctif n'est pas anticipée.

-Suite : construction/test en DEV sur branche candidate issue de main (consolidation documentaire incluse), revue ChatGPT, qualification DEV, livraison RECETTE sous GO distinct, reprise du contrat Procura par un geste normal du Pilote, READY effectif avant réception N05 et GO N06 distinct. Aucun push projet, PR, merge ou promotion déduit de ce seul GO de construction ; handoff L3 borné selon SFIA v2.6. R5 IN PROGRESS ; ML5 OPEN ; R6 NOT STARTED ; NO RELEASE ; STABLE NOT AVAILABLE ; NOT ADOPTED.
+Candidat local : sauvegarde fidèle, alignement des nouveaux DRAFT, reprise explicite des DRAFT déjà perdus, restitution locale du refus. Preuves isolées. N05 non reçu. La reprise de Procura attend un GO de livraison RECETTE et un geste du Pilote. R5 IN PROGRESS ; ML5 OPEN ; NO RELEASE ; NOT ADOPTED.

 Les checkpoints suivants restent historiques.

diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
index 12afa15f..9b3a60b2 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/rapport-qualification-n05-20261206.md
@@ -36,7 +36,7 @@ IN : état/filiation cognitive, reprise existante, contrôles et restitution REA

 Contrôler le gate complet en DEV avec adaptateurs existants et bases isolées : identité et droits, filiation, confirmation exacte, restrictions/questions déterminantes, sufficiency, obligations, format, empreinte, destination/autorité Git, concurrence, READY distinct de toute autorisation. Tester refus et succès, nouveaux et historiques, non-régression des autres travaux et contrats. Un refus ultérieur légitime doit être rendu visible et conservé ; ne pas le masquer pour obtenir READY. La recette Procura reste protégée jusqu'à un GO de livraison distinct.

-Suite : candidat DEV, revue ChatGPT, qualification, livraison RECETTE sous GO distinct, geste légitime Pilote sur Procura, READY observé, réception N05 puis GO N06 distinct. Les preuves et réserves précédentes restent applicables. Aucune adoption/release.
+Candidat construit. La sauvegarde conserve la cause d'avant le claim. Un nouveau DRAFT dont le travail est `OPEN` sans attente, ou `CONTINUE`, est aligné sur `AWAIT_PILOT` avant la version. Un DRAFT déjà `OPEN` / cause vide ou `CONTINUE` se reprend par « Reprendre la qualification », même révision, même empreinte, puis le bouton READY relance le service complet. Le motif serveur s'affiche à côté du bouton. `CONTINUE`, une cause vide, une suspension et un échec ne deviennent pas admissibles par le prédicat. Aucune capacité conversationnelle. Preuves sur `sfia_next_e2e`, pas sur Procura. N05 non reçu. N06 non autorisé. R14 n'est pas BEHAVIOR PROVEN sur Procura. R15–R18 et R01–R13 restent ouverts.


 | Champ | Valeur |
diff --git a/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/resume-wait/route.ts b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/resume-wait/route.ts
new file mode 100644
index 00000000..38976882
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/app/api/projects/[projectId]/realization/contracts/[contractId]/resume-wait/route.ts
@@ -0,0 +1,23 @@
+import { NextResponse } from "next/server";
+import { restoreLostPilotWaitForDraft } from "@/domains/execution/contract-pilot-wait";
+import { requireStudioSession } from "@/domains/identity/session";
+import { studioErrorResponse } from "@/lib/http-errors";
+
+export async function POST(
+  _req: Request,
+  ctx: { params: Promise<{ projectId: string; contractId: string }> },
+) {
+  try {
+    const session = await requireStudioSession();
+    const { projectId, contractId } = await ctx.params;
+    const result = await restoreLostPilotWaitForDraft({
+      pilotId: session.pilotId,
+      projectId,
+      contractId,
+    });
+    return NextResponse.json(result);
+  } catch (e) {
+    const mapped = studioErrorResponse(e);
+    return NextResponse.json(mapped.body, { status: mapped.status });
+  }
+}
diff --git a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
index bec1c5e0..aa6451a5 100644
--- a/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/CursorRealizationSurface.tsx
@@ -448,6 +448,11 @@ export function CursorRealizationSurface(props: {
     setStatusExact(exact && exact !== shown ? exact : "");
   }
   const [busy, setBusy] = useState(false);
+  const [readyFeedback, setReadyFeedback] = useState<{
+    contractId: string;
+    tone: "pending" | "success" | "refused" | "error" | "resumed";
+    message: string;
+  } | null>(null);
   const [pendingRequalify, setPendingRequalify] = useState<{
     attemptId: string;
     handoffId: string;
@@ -655,11 +660,30 @@ export function CursorRealizationSurface(props: {
     }
   }

+  function readyNotice(contractId: string) {
+    if (!readyFeedback || readyFeedback.contractId !== contractId) return null;
+    return (
+      <p
+        role="status"
+        data-testid="contract-ready-feedback"
+        data-tone={readyFeedback.tone}
+        className="fig-cv-meta"
+      >
+        {readyFeedback.message}
+      </p>
+    );
+  }
+
   /** CF-02 — READY is a server-owned qualification act (not client sufficiency). */
   async function qualifyReady(contract: ContractRow) {
     setBusy(true);
     setStatus("");
     setStatusExact("");
+    setReadyFeedback({
+      contractId: contract.id,
+      tone: "pending",
+      message: "Vérification en cours pour cette version.",
+    });
     try {
       const res = await fetch(
         `/api/projects/${props.projectId}/realization/contracts/${contract.id}/ready`,
@@ -675,11 +699,69 @@ export function CursorRealizationSurface(props: {
         message?: string;
       };
       if (!res.ok) {
-        showPilot(j.message ?? j.error);
+        const exact = (j.message ?? j.error ?? "").trim();
+        const technical = res.status >= 500 || !exact;
+        setReadyFeedback({
+          contractId: contract.id,
+          tone: technical ? "error" : "refused",
+          message: technical
+            ? "La vérification n'a pas abouti. Vous pouvez la relancer."
+            : exact,
+        });
+        return;
+      }
+      setReadyFeedback({
+        contractId: contract.id,
+        tone: "success",
+        message:
+          "Le contrat est prêt à être réalisé. L'autorisation reste un geste distinct.",
+      });
+      await reload();
+    } catch {
+      setReadyFeedback({
+        contractId: contract.id,
+        tone: "error",
+        message: "La vérification n'a pas abouti. Vous pouvez la relancer.",
+      });
+    } finally {
+      setBusy(false);
+    }
+  }
+
+  async function resumeLostWait(contract: ContractRow) {
+    setBusy(true);
+    setReadyFeedback({
+      contractId: contract.id,
+      tone: "pending",
+      message: "Reprise de la qualification pour cette version.",
+    });
+    try {
+      const res = await fetch(
+        `/api/projects/${props.projectId}/realization/contracts/${contract.id}/resume-wait`,
+        { method: "POST" },
+      );
+      const j = (await res.json().catch(() => ({}))) as { message?: string; error?: string };
+      if (!res.ok) {
+        setReadyFeedback({
+          contractId: contract.id,
+          tone: "refused",
+          message: (j.message ?? j.error ?? "Reprise refusée").trim(),
+        });
         return;
       }
-      showPilot(null, "Le contrat est prêt à être réalisé. Vous pouvez le consulter avant de donner votre autorisation.");
+      setReadyFeedback({
+        contractId: contract.id,
+        tone: "resumed",
+        message:
+          "L'attente du Pilote est rétablie sur cette version. Vous pouvez vérifier si le contrat est prêt. Cela n'autorise pas la réalisation.",
+      });
       await reload();
+    } catch {
+      setReadyFeedback({
+        contractId: contract.id,
+        tone: "error",
+        message: "La reprise n'a pas abouti. Vous pouvez la relancer.",
+      });
     } finally {
       setBusy(false);
     }
@@ -1536,6 +1618,20 @@ export function CursorRealizationSurface(props: {
                       Vérifier si le contrat est prêt
                     </button>
                   ) : null}
+                  {readyNotice(selectedContract.id)}
+                  {readyFeedback?.contractId === selectedContract.id &&
+                  readyFeedback.tone === "refused" &&
+                  /attente du pilote non établie/i.test(readyFeedback.message) ? (
+                    <button
+                      type="button"
+                      className="btn secondary"
+                      data-testid="contract-resume-wait"
+                      disabled={busy}
+                      onClick={() => void resumeLostWait(selectedContract)}
+                    >
+                      Reprendre la qualification
+                    </button>
+                  ) : null}
                   {launchBlock && selectedContract?.status === "READY" && !selectedIsHistorical ? (
                     <p data-testid="execution-not-applicable">{launchBlock}</p>
                   ) : null}
@@ -1999,6 +2095,20 @@ export function CursorRealizationSurface(props: {
                         Vérifier si le contrat est prêt
                       </button>
                     ) : null}
+                    {readyNotice(selectedContract.id)}
+                    {readyFeedback?.contractId === selectedContract.id &&
+                    readyFeedback.tone === "refused" &&
+                    /attente du pilote non établie/i.test(readyFeedback.message) ? (
+                      <button
+                        type="button"
+                        className="btn secondary"
+                        data-testid="contract-resume-wait"
+                        disabled={busy}
+                        onClick={() => void resumeLostWait(selectedContract)}
+                      >
+                        Reprendre la qualification
+                      </button>
+                    ) : null}
                   </div>
                 </section>
                 <section className="fig-exec-situation" data-testid="execution-attempts">
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/investigation-persistence.ts b/projects/sfia-studio-next/web/src/domains/conversation/investigation-persistence.ts
index 21343a70..5ffe05bb 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/investigation-persistence.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/investigation-persistence.ts
@@ -34,6 +34,21 @@ function stableStateJson(state: InvestigationState): string {
   return JSON.stringify(evaluateContractReadiness(state));
 }

+/**
+ * A technical save must not adopt the cause left by CLAIM.
+ * CLAIM clears interruptCause while the work is RUNNING. That clear is real
+ * for the lease, and it is not the durable situation being saved.
+ * COMPLETE has no wait. Every other durable status keeps the cause captured
+ * before the claim, including AWAIT_PILOT, CONTINUE, and a technical interrupt.
+ */
+export function technicalSaveInterruptCause(
+  durableStatus: string,
+  preClaimInterrupt: string | null,
+): string | null {
+  if (durableStatus === "COMPLETE") return null;
+  return preClaimInterrupt;
+}
+
 /**
  * Persist investigation into dedicated cognitive work (active truth).
  * Optionally keep a non-authoritative legacy mirror for transition diagnostics.
@@ -67,6 +82,7 @@ export async function saveInvestigationSnapshot(input: {
   let durableStatus: "OPEN" | "SUSPENDED" | "COMPLETE" | "FAILED" | "RUNNING" | "ABANDONED" =
     "OPEN";
   let preClaimRevision: number | null = null;
+  let preClaimInterrupt: string | null = null;
   if (input.workId) {
     const current = await getCognitiveWork({
       pilotId: input.pilotId,
@@ -80,6 +96,7 @@ export async function saveInvestigationSnapshot(input: {
     }
     durableStatus = current.status;
     preClaimRevision = current.revision;
+    preClaimInterrupt = current.interruptCause;
     // Idempotent: identical material state → keep revision, no checkpoint rewrite.
     if (stableStateJson(current.state) === nextJson) {
       return {
@@ -110,7 +127,7 @@ export async function saveInvestigationSnapshot(input: {
       workId: opened.work.id,
       ownerToken: opened.ownerToken,
       status: durableStatus === "COMPLETE" ? "COMPLETE" : durableStatus === "FAILED" ? "FAILED" : "OPEN",
-      interruptCause: opened.work.interruptCause,
+      interruptCause: technicalSaveInterruptCause(durableStatus, preClaimInterrupt),
     });
     throw new StudioError(
       "CONFLICT",
@@ -123,7 +140,7 @@ export async function saveInvestigationSnapshot(input: {
       workId: opened.work.id,
       ownerToken: opened.ownerToken,
       status: durableStatus === "COMPLETE" ? "COMPLETE" : durableStatus === "FAILED" ? "FAILED" : "OPEN",
-      interruptCause: opened.work.interruptCause,
+      interruptCause: technicalSaveInterruptCause(durableStatus, preClaimInterrupt),
     });
     return {
       savedAt: new Date().toISOString(),
@@ -149,13 +166,13 @@ export async function saveInvestigationSnapshot(input: {
     cause: "INVESTIGATION_SAVE",
     state: evaluated,
     status: persistStatus,
-    interruptCause: persistStatus === "COMPLETE" ? null : opened.work.interruptCause,
+    interruptCause: technicalSaveInterruptCause(durableStatus, preClaimInterrupt),
   });
   await releaseCognitiveWorkLease({
     workId: opened.work.id,
     ownerToken: opened.ownerToken,
     status: persistStatus,
-    interruptCause: persistStatus === "COMPLETE" ? null : opened.work.interruptCause,
+    interruptCause: technicalSaveInterruptCause(durableStatus, preClaimInterrupt),
   });

   // Transitional diagnostic mirror — NOT authoritative for READY (C15 exit path).
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 529fc508..1588f7a0 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -796,6 +796,21 @@ export async function bridgeNoraTurnToContractPreparation(
     /* observational */
   }

+  const boundWorkId = evaluated.cognitiveWorkId ?? input.workId ?? null;
+  if (boundWorkId) {
+    const { alignDraftProductionWait } = await import(
+      "@/domains/execution/contract-pilot-wait"
+    );
+    const aligned = await alignDraftProductionWait({
+      pilotId: input.pilotId,
+      preparationId: input.preparationId,
+      projectId: input.projectId,
+      workId: boundWorkId,
+    });
+    evaluated.cognitiveWorkId = boundWorkId;
+    evaluated.cognitiveRevision = aligned.revision;
+  }
+
   try {
     const created = await prepareTechnicalContractFromNora({
       pilotId: input.pilotId,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts b/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts
new file mode 100644
index 00000000..f2e7d455
--- /dev/null
+++ b/projects/sfia-studio-next/web/src/domains/execution/contract-pilot-wait.ts
@@ -0,0 +1,190 @@
+/**
+ * A produced DRAFT waits for the Pilot. CONTINUE and a lost cause are not that wait.
+ * Claim may clear a cause during a lease. This module does not accept those states as READY.
+ */
+
+import { and, eq, sql } from "drizzle-orm";
+import { db } from "@/db/client";
+import { cognitiveWorks } from "@/db/schema";
+import {
+  checkpointCognitiveWork,
+  getCognitiveWork,
+  openOrResumeCognitiveWork,
+  releaseCognitiveWorkLease,
+} from "@/domains/conversation/cognitive-work";
+import { StudioError } from "@/lib/http-errors";
+import { getTechnicalContract } from "./technical-contract";
+
+const LOST_AFTER_DRAFT = new Set<string | null>([null, "CONTINUE"]);
+
+export function lostPilotWait(status: string, interruptCause: string | null): boolean {
+  return status === "OPEN" && LOST_AFTER_DRAFT.has(interruptCause);
+}
+
+/**
+ * Before a new DRAFT is stored, leave the bound work admissible when production
+ * is finished and the only gap is a non-wait cause. Suspensions, failures and
+ * a real running lease are left untouched.
+ */
+export async function alignDraftProductionWait(input: {
+  pilotId: string;
+  preparationId: string;
+  projectId: string;
+  workId: string;
+}): Promise<{ revision: number; status: string; interruptCause: string | null; changed: boolean }> {
+  const current = await getCognitiveWork({
+    pilotId: input.pilotId,
+    workId: input.workId,
+  });
+  if (current.preparationId !== input.preparationId) {
+    throw new StudioError("ACCESS_DENIED", "Travail hors préparation");
+  }
+  if (current.projectId && current.projectId !== input.projectId) {
+    throw new StudioError("ACCESS_DENIED", "Travail hors projet");
+  }
+  if (
+    current.status === "COMPLETE" ||
+    (current.status === "OPEN" && current.interruptCause === "AWAIT_PILOT")
+  ) {
+    return {
+      revision: current.revision,
+      status: current.status,
+      interruptCause: current.interruptCause,
+      changed: false,
+    };
+  }
+  if (!lostPilotWait(current.status, current.interruptCause)) {
+    return {
+      revision: current.revision,
+      status: current.status,
+      interruptCause: current.interruptCause,
+      changed: false,
+    };
+  }
+  const opened = await openOrResumeCognitiveWork({
+    pilotId: input.pilotId,
+    preparationId: input.preparationId,
+    projectId: input.projectId,
+    objective: current.objective,
+    expectedOutcome: current.expectedOutcome,
+    workId: current.id,
+  });
+  const saved = await checkpointCognitiveWork({
+    pilotId: input.pilotId,
+    workId: current.id,
+    ownerToken: opened.ownerToken,
+    expectedRevision: opened.work.revision,
+    cause: "AWAIT_PILOT",
+    state: current.state,
+    resources: current.resources,
+    production: current.production,
+    status: "OPEN",
+    interruptCause: "AWAIT_PILOT",
+  });
+  await releaseCognitiveWorkLease({
+    workId: current.id,
+    ownerToken: opened.ownerToken,
+    status: "OPEN",
+    interruptCause: "AWAIT_PILOT",
+  });
+  return {
+    revision: saved.revision,
+    status: "OPEN",
+    interruptCause: "AWAIT_PILOT",
+    changed: true,
+  };
+}
+
+/**
+ * Explicit requalification of one existing DRAFT whose wait was lost.
+ * Same contract, version, fingerprint and origin revision. No READY, no decision.
+ */
+export async function restoreLostPilotWaitForDraft(input: {
+  pilotId: string;
+  projectId: string;
+  contractId: string;
+}): Promise<{
+  contractId: string;
+  workId: string;
+  revision: number;
+  interruptCause: "AWAIT_PILOT";
+  alreadyAdmissible: boolean;
+}> {
+  const contract = await getTechnicalContract({
+    pilotId: input.pilotId,
+    projectId: input.projectId,
+    contractId: input.contractId,
+  });
+  if (contract.status !== "DRAFT" && contract.status !== "NEEDS_REVISION") {
+    throw new StudioError(
+      "REQUIRES_REQUALIFICATION",
+      "Seule une version encore en préparation peut être reprise",
+      { exposeMessage: true },
+    );
+  }
+  if (!contract.cognitiveWorkId) {
+    throw new StudioError(
+      "REQUIRES_REQUALIFICATION",
+      "Filiation cognitive_work absente sur le contrat — reprise impossible",
+      { exposeMessage: true },
+    );
+  }
+  const work = await getCognitiveWork({
+    pilotId: input.pilotId,
+    workId: contract.cognitiveWorkId,
+  });
+  if (work.projectId && work.projectId !== input.projectId) {
+    throw new StudioError("ACCESS_DENIED", "Travail hors projet");
+  }
+  if (work.status === "OPEN" && work.interruptCause === "AWAIT_PILOT") {
+    return {
+      contractId: contract.id,
+      workId: work.id,
+      revision: work.revision,
+      interruptCause: "AWAIT_PILOT",
+      alreadyAdmissible: true,
+    };
+  }
+  if (work.status === "COMPLETE") {
+    throw new StudioError(
+      "REQUIRES_REQUALIFICATION",
+      "Le travail est déjà terminé. La qualification READY s'applique directement.",
+      { exposeMessage: true },
+    );
+  }
+  if (!lostPilotWait(work.status, work.interruptCause)) {
+    throw new StudioError(
+      "REQUIRES_REQUALIFICATION",
+      "Cet état n'est pas une attente perdue. Il n'est pas converti en attente du Pilote.",
+      { exposeMessage: true },
+    );
+  }
+  const updated = await db
+    .update(cognitiveWorks)
+    .set({ interruptCause: "AWAIT_PILOT", updatedAt: new Date() })
+    .where(
+      and(
+        eq(cognitiveWorks.id, work.id),
+        eq(cognitiveWorks.ownerPilotId, input.pilotId),
+        eq(cognitiveWorks.revision, work.revision),
+        eq(cognitiveWorks.status, "OPEN"),
+        sql`${cognitiveWorks.ownerToken} IS NULL`,
+        sql`(${cognitiveWorks.interruptCause} IS NULL OR ${cognitiveWorks.interruptCause} = 'CONTINUE')`,
+      ),
+    )
+    .returning({ id: cognitiveWorks.id, revision: cognitiveWorks.revision });
+  if (!updated[0]) {
+    throw new StudioError(
+      "CONFLICT",
+      "Reprise refusée — le travail a changé ou il est déjà repris",
+      { exposeMessage: true },
+    );
+  }
+  return {
+    contractId: contract.id,
+    workId: work.id,
+    revision: updated[0].revision,
+    interruptCause: "AWAIT_PILOT",
+    alreadyAdmissible: false,
+  };
+}
diff --git a/projects/sfia-studio-next/web/tests/integration/contract-readiness-continuity.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/contract-readiness-continuity.pg.test.ts
new file mode 100644
index 00000000..a1aabccb
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/contract-readiness-continuity.pg.test.ts
@@ -0,0 +1,268 @@
+/**
+ * Contract production wait and recovery of a DRAFT left OPEN without a pilot wait.
+ * Synthetic rows on sfia_next_e2e. Not Procura and not RECETTE.
+ */
+import { eq } from "drizzle-orm";
+import { beforeAll, describe, expect, it } from "vitest";
+import { db } from "@/db/client";
+import { cognitiveWorks, effectAttempts, humanDecisions, technicalContracts } from "@/db/schema";
+import { saveInvestigationSnapshot } from "@/domains/conversation/investigation-persistence";
+import {
+  alignDraftProductionWait,
+  restoreLostPilotWaitForDraft,
+} from "@/domains/execution/contract-pilot-wait";
+import {
+  createTechnicalContract,
+  getTechnicalContract,
+} from "@/domains/execution/technical-contract";
+import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
+import type { TechnicalContractBody } from "@/domains/execution/types";
+import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
+import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
+import { newId } from "@/lib/ids";
+
+function body(mission: string): TechnicalContractBody {
+  return withScriptedRestitution({
+    title: mission,
+    engagements: {
+      willDo: mission,
+      willNotDo: "Aucun effet externe",
+      expectedResult: "Résultat local vérifiable",
+      pilotControl: "Autorisation du Pilote",
+    },
+    volets: {
+      mission,
+      perimeter: "page locale",
+      capabilitiesAuthority: "édition locale",
+      stopConditions: "STOP si une donnée client apparaît",
+      proofsSources: "compte rendu local",
+      integrity: "empreinte du contrat",
+    },
+    instructionText: mission,
+    risks: ["donnée fictive incomplète"],
+    exclusions: ["réseau", "données client"],
+    acceptance: { criteria: ["la page s'ouvre hors ligne"], expectedProofs: ["compte rendu local"] },
+    executor: {
+      kind: "CURSOR_SDK_LOCAL",
+      capabilities: ["édition locale"],
+      permissionsNeeded: ["lecture des documents"],
+    },
+    stopConditions: ["STOP si une donnée client apparaît"],
+    reversibilityLimits: ["suppression des fichiers locaux"],
+    gitScope: { required: false },
+  });
+}
+
+async function workRow(id: string) {
+  return (await db.select().from(cognitiveWorks).where(eq(cognitiveWorks.id, id)))[0]!;
+}
+
+describe("contract readiness continuity", () => {
+  beforeAll(() => {
+    if (!process.env.DATABASE_URL?.match(/\/sfia_next_e2e(?:\?|$)/)) {
+      throw new Error("refusing tests outside sfia_next_e2e");
+    }
+  });
+
+  it("keeps AWAIT_PILOT across a technical save and refuses CONTINUE until an explicit resume", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    await db
+      .update(cognitiveWorks)
+      .set({ status: "OPEN", interruptCause: "AWAIT_PILOT" })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    const current = await workRow(seeded.cognitiveWorkId);
+    const state = JSON.parse(current.stateJson) as { desiredOutcome: string };
+    const saved = await saveInvestigationSnapshot({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      projectId: seeded.projectId,
+      workId: seeded.cognitiveWorkId,
+      state: { ...state, desiredOutcome: "contrat applicable, relu" } as never,
+    });
+    expect(saved.bumped).toBe(true);
+    const kept = await workRow(seeded.cognitiveWorkId);
+    expect(kept.status).toBe("OPEN");
+    expect(kept.interruptCause).toBe("AWAIT_PILOT");
+
+    await db
+      .update(cognitiveWorks)
+      .set({ status: "OPEN", interruptCause: "CONTINUE" })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    const again = await workRow(seeded.cognitiveWorkId);
+    const againState = JSON.parse(again.stateJson) as { desiredOutcome: string };
+    await saveInvestigationSnapshot({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      projectId: seeded.projectId,
+      workId: seeded.cognitiveWorkId,
+      state: { ...againState, desiredOutcome: "contrat applicable, seconde relecture" } as never,
+    });
+    const continued = await workRow(seeded.cognitiveWorkId);
+    expect(continued.interruptCause).toBe("CONTINUE");
+    const draft = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Page locale après une cause CONTINUE"),
+      markReady: false,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: continued.revision,
+    });
+    await expect(
+      qualifyTechnicalContractReadyServerSide({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: draft.contractId,
+        preparationId: seeded.preparationId,
+      }),
+    ).rejects.toThrow(/attente du pilote non établie/i);
+    const restored = await restoreLostPilotWaitForDraft({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: draft.contractId,
+    });
+    expect(restored.revision).toBe(continued.revision);
+    expect(restored.alreadyAdmissible).toBe(false);
+    const after = await workRow(seeded.cognitiveWorkId);
+    expect(after.revision).toBe(continued.revision);
+    expect(after.interruptCause).toBe("AWAIT_PILOT");
+    const row = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: draft.contractId,
+    });
+    expect(row.status).toBe("DRAFT");
+    expect(row.fingerprint).toBe(draft.fingerprint);
+    expect(row.version).toBe(1);
+    expect(row.cognitiveRevision).toBe(continued.revision);
+    const ready = await qualifyTechnicalContractReadyServerSide({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: draft.contractId,
+      preparationId: seeded.preparationId,
+    });
+    expect(ready.status).toBe("READY");
+    const attempts = await db
+      .select()
+      .from(effectAttempts)
+      .where(eq(effectAttempts.projectId, seeded.projectId));
+    expect(attempts).toHaveLength(0);
+    const decisions = await db
+      .select()
+      .from(humanDecisions)
+      .where(eq(humanDecisions.projectId, seeded.projectId));
+    expect(decisions).toHaveLength(0);
+  });
+
+  it("aligns a new draft onto AWAIT_PILOT at the revision stored on the contract", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    await db
+      .update(cognitiveWorks)
+      .set({ status: "OPEN", interruptCause: "CONTINUE" })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    const aligned = await alignDraftProductionWait({
+      pilotId: seeded.pilotId,
+      preparationId: seeded.preparationId,
+      projectId: seeded.projectId,
+      workId: seeded.cognitiveWorkId,
+    });
+    expect(aligned.changed).toBe(true);
+    expect(aligned.interruptCause).toBe("AWAIT_PILOT");
+    expect(aligned.revision).toBeGreaterThan(seeded.cognitiveRevision);
+    const draft = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Page locale d'un nouveau contrat"),
+      markReady: false,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: aligned.revision,
+    });
+    const ready = await qualifyTechnicalContractReadyServerSide({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: draft.contractId,
+      preparationId: seeded.preparationId,
+    });
+    expect(ready.status).toBe("READY");
+    const stored = (
+      await db.select().from(technicalContracts).where(eq(technicalContracts.id, draft.contractId))
+    )[0]!;
+    expect(stored.cognitiveRevision).toBe(aligned.revision);
+    expect(stored.version).toBe(1);
+  });
+
+  it("does not convert a suspended work into a pilot wait", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    const draft = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Page locale suspendue"),
+      markReady: false,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    await db
+      .update(cognitiveWorks)
+      .set({ status: "SUSPENDED", interruptCause: "PROCESS_OR_LEASE_INTERRUPT" })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    await expect(
+      restoreLostPilotWaitForDraft({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: draft.contractId,
+      }),
+    ).rejects.toThrow(/n'est pas une attente perdue/i);
+    const still = await workRow(seeded.cognitiveWorkId);
+    expect(still.status).toBe("SUSPENDED");
+    expect(still.interruptCause).toBe("PROCESS_OR_LEASE_INTERRUPT");
+  });
+
+  it("restores a null cause without moving the contract revision, as on the diagnosed draft", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation();
+    await db
+      .update(cognitiveWorks)
+      .set({ status: "OPEN", interruptCause: null })
+      .where(eq(cognitiveWorks.id, seeded.cognitiveWorkId));
+    const draft = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: body("Page locale dont la cause a été perdue"),
+      markReady: false,
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    await expect(
+      qualifyTechnicalContractReadyServerSide({
+        pilotId: seeded.pilotId,
+        projectId: seeded.projectId,
+        contractId: draft.contractId,
+        preparationId: seeded.preparationId,
+      }),
+    ).rejects.toThrow(/attente du pilote non établie/i);
+    const restored = await restoreLostPilotWaitForDraft({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: draft.contractId,
+    });
+    expect(restored.revision).toBe(seeded.cognitiveRevision);
+    const ready = await qualifyTechnicalContractReadyServerSide({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: draft.contractId,
+      preparationId: seeded.preparationId,
+    });
+    expect(ready.status).toBe("READY");
+    const attempts = await db
+      .select()
+      .from(effectAttempts)
+      .where(eq(effectAttempts.projectId, seeded.projectId));
+    expect(attempts).toHaveLength(0);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts b/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
new file mode 100644
index 00000000..0f0b58af
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/unit/contract-pilot-wait.test.ts
@@ -0,0 +1,25 @@
+import { describe, expect, it } from "vitest";
+import { technicalSaveInterruptCause } from "@/domains/conversation/investigation-persistence";
+import { lostPilotWait } from "@/domains/execution/contract-pilot-wait";
+
+describe("technical save keeps the cause captured before claim", () => {
+  it("drops the cause only when the durable work is complete", () => {
+    expect(technicalSaveInterruptCause("COMPLETE", "AWAIT_PILOT")).toBeNull();
+    expect(technicalSaveInterruptCause("OPEN", "AWAIT_PILOT")).toBe("AWAIT_PILOT");
+    expect(technicalSaveInterruptCause("OPEN", "CONTINUE")).toBe("CONTINUE");
+    expect(technicalSaveInterruptCause("OPEN", null)).toBeNull();
+    expect(technicalSaveInterruptCause("SUSPENDED", "PROCESS_OR_LEASE_INTERRUPT")).toBe(
+      "PROCESS_OR_LEASE_INTERRUPT",
+    );
+    expect(technicalSaveInterruptCause("FAILED", "BUDGET")).toBe("BUDGET");
+  });
+
+  it("treats only an open null or CONTINUE as a lost pilot wait", () => {
+    expect(lostPilotWait("OPEN", null)).toBe(true);
+    expect(lostPilotWait("OPEN", "CONTINUE")).toBe(true);
+    expect(lostPilotWait("OPEN", "AWAIT_PILOT")).toBe(false);
+    expect(lostPilotWait("SUSPENDED", null)).toBe(false);
+    expect(lostPilotWait("COMPLETE", null)).toBe(false);
+    expect(lostPilotWait("RUNNING", null)).toBe(false);
+  });
+});

```
