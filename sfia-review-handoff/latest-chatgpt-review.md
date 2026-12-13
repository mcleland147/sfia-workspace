# Review Pack FULL — N07 cycle 1, régularisation de la consultation

Date et heure : 2026-12-13 10:11 Europe/Paris
Cycle : 8 — Delivery / implémentation
Profil : Critical
Typologie : INC / EVOL
Périmètre : régularisation du cycle 1. Pas de cycle 2. Pas de bilan persisté.

Handoff précédent : d840d063e104ee077f6d1a96ebb810b95512628f, blob 82c6d16d4a431998a4e833bdc92ed10a29b63621. Son contenu n'est pas recopié.

## Git Truth

Dépôt : mcleland147/sfia-workspace
Workspace : /Users/morris/Projects/sfia-wt-next-governed-realization
Branche : feat/next-realization-bilan, non recréée, non amendée.
HEAD initial : f0d4342bac19dc9d2350971d13b381fdf45181e8
Arbre web initial : 0d95351cb47d01fb8bb0dae064c920cb75e1a678
HEAD final local et distant : 6c221e8f733711545b0d58c2041d87454b4b8cbf
Arbre web final : 1d30cf2f3fb2438394694596eef53742b2f85ac7
Baseline main : 3532536d2a224611e99ea77f83d17d3880c1f7ca, inchangée.
Avance : 2 commits, 0 de retard.
Push : fast-forward f0d4342b..6c221e8f
Diff de la régularisation : 14 fichiers, +738 / -140. Le diff intégral est en fin de pack.
Seul .tmp-sfia-review/ reste non suivi.

## Causes

E01. admitConsultationExtension acceptait une référence libre, même avec un solde intact. La description de l'outil n'était pas un contrôle.
E02. Les lecteurs réservaient la taille du texte, puis refusaient la réponse quand les métadonnées dépassaient cette réservation.
E03. L'index des réalisations et l'index des contrats ne débitaient pas le solde. Le test de concurrence n'était que deux réserves successives.
E04. Les nouveaux lecteurs ne passaient pas par tool-source-journal. Les spécialistes ne les reçoivent pas : ce n'est pas une régression, et ils ne doivent pas recevoir l'extension.

## Corrections

KEEP : enveloppe 300 000, page 64 000, plafonds d'appels, tokens, réserve, continuation post-persistance sans extension, filtre des spécialistes.
ADAPT : l'extension exige un signal d'arrêt enregistré par la lecture, le solde à zéro, l'offset réel et l'empreinte. Le texte est réduit par fitTextPayload pour que la réponse sérialisée tienne. Les index débitent leur JSON. Une lecture réserve avant l'attente et rembourse le non utilisé.
CREATE : aucun nouveau moteur. Le test PostgreSQL consultation-autonomy.pg.test.ts est nouveau.
RETIRE : l'oracle qui accordait une extension avec un budget intact.

La limite de huit pages distinctes reste un garde-fou anti-boucle, pas une politique de plafond. Condition de sortie : la revoir seulement si une investigation réelle est bloquée après huit pages épuisées.

Les spécialistes restent limités aux documents et au Git déjà qualifiés. L'extension n'est pas héritée.

## Preuves

17 fichiers, 189 tests PASS, dont consultation-autonomy.pg.test.ts : 3 tests PostgreSQL isolés.
Découverte de deux tentatives, refus d'une tentative inconnue et d'un autre projet, lecture d'une décision applicable et d'une décision SUPERSEDED, trajectoire retenue distincte d'une proposition absente, journal de sources DISCOVERED puis CONSULTED.
Concurrence : deux lectures qui s'attendent au même instant sur un solde de 1 000 caractères se partagent 600 et 400, puis remboursent chacune 100. Solde final 200. Consommation 800.
Pagination : texte court avec guillemets renvoyé avec ses métadonnées ; reconstruction intégrale par pages de 25 caractères.
Build isolé PASS. BUILD_ID ogyAA0TnKRGbWzLRPMGek. Ce n'est pas le processus servi.
TypeScript : après correction, aucune erreur dans src/. 119 erreurs restent dans tests/, hors de ce périmètre. Le build Next typechecke le produit.

## Matrice

R01. Extension refusée si le solde reste disponible, si la source n'a pas été lue, si l'offset ou l'empreinte ne correspondent pas, si la page a déjà été étendue, si la demande dépasse une page, ou si le tour est annulé. Admission après une lecture qui a épuisé le solde. PASS déterministe.
R02. La page garde un extrait et son identité. La couverture COMPLETE n'est posée que si le texte est fini. PASS.
R03. La consommation reste plafond plus extensions moins le reste. Les index débitent. Un refus de contrôle au solde zéro est renvoyé avec charsCharged 0, sans contenu de source. PASS sur les chemins touchés.
R04. Chevauchement asynchrone sur le même budget. PASS. Course réelle d'un spécialiste sur ces nouveaux lecteurs : non applicable, il ne les reçoit pas.
R05. Le journal existant reçoit DISCOVERED pour l'index et CONSULTED pour la lecture. Une tentative listée n'est pas marquée lue. PASS PostgreSQL.
R06. PostgreSQL isolé PASS pour décisions, trajectoire et réalisations.
R07. Le filtre specialistToolNames ne contient pas les nouveaux outils. La continuation post-persistance ne les attache toujours pas. PASS de non-ajout.
R08. Les suites N05-N06 rejouées dans les 189 PASS.
R09. Documentation du suivi, du registre, du conducteur, de l'historique et de la qualification alignée.
R10. Source 6c221e8f publiée. Runtime DEV : next dev, port 3100, PID 64071, /login 200. Le processus n'a pas été redémarré. Il compile le worktree au SHA publié. RECETTE inchangée : port 3200, PID 43309, fe90fc85, BUILD_ID CFfpaMBzm6E9HZ0O0Z2fd.

AC-01. Le budget initial reste 300 000 et une extension est refusée tant que ce solde peut payer une lecture. PASS.
AC-02. Le mécanisme dépasse 300 000 seulement après une limite constatée. Une investigation naturelle au-delà de 300 000 : NOT RUN.
AC-03. La consommation ne baisse pas quand l'extension augmente le reste. PASS.
AC-04. Chevauchement asynchrone PASS. Pas de nouvelle enveloppe pour le spécialiste.
AC-05. Deux réalisations listées en PostgreSQL, une tentative d'un autre projet refusée. PASS.
AC-06. Décision applicable et décision historique lues en PostgreSQL, texte présent, état distingué. PASS.
AC-07. Pages reconstituées sans trou. Refus d'identité et d'offset. PASS.
AC-08. Refus explicites, y compris tour annulé. STOP produit non rejoué. Les protections existantes restent.
AC-09. Non-régression incluse dans les 189 PASS.
AC-10. Source, build isolé et runtime distingués et publiés.

## Fake / Real

Déterministe et PostgreSQL de test : prouvé.
Nora LIVE au-delà de 300 000 caractères : NOT RUN. Aucun appel fournisseur ajouté.
Preuve humaine : sur http://127.0.0.1:3100, demander le texte d'une décision ancienne et d'une réalisation déjà terminée sans donner leurs identifiants. Oracle : Nora les lit, ou elle énonce une limite réelle. Responsable : Morris.

## Cycle 2

Persistance du bilan, lecture du bilan canonique, retrait du contrôle formel des titres du handoff, parcours utilisateur. Non ouverts.

## Verdict

READY FOR REVIEW

Les écarts E01, E02 et E03 sont corrigés et testés. La provenance est raccordée au journal existant. N07 n'est pas reçu. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

Review pack content coverage :
- Created files full content : yes
- Modified sections complete : yes
- Useful diff included : yes
- Synthesis only : no
- Review pack verdict : complete

## Diff intégral f0d4342b..6c221e8f

```diff
diff --git a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
index 5e2c25d5..68a09b85 100644
--- a/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
+++ b/projects/sfia-studio-next/architecture-technique/conducteur-cognitif-et-production-nora.md
@@ -1,3 +1,7 @@
+# Note factuelle — 13/12/2026 — régularisation de la consultation
+
+Une extension n'est accordée que si une lecture de cette source s'est arrêtée sur un offset réel et que le solde est à zéro. Huit pages distinctes est un garde-fou anti-boucle, pas un nouveau plafond. Le texte est réduit pour laisser place aux métadonnées. Les spécialistes ne reçoivent ni ces lecteurs ni l'extension. La provenance passe par le journal de sources existant.
+
 # Note factuelle — 13/12/2026 — consultation autonome

 Le parcours ordinaire expose la liste et la lecture des réalisations, des décisions et de la trajectoire retenue ou proposée. L'enveloppe de 300 000 caractères reste le départ. `request_consultation_extension` ajoute au plus une page de 64 000 caractères pour une source et un offset non déjà étendus. La consommation est le plafond initial plus les extensions, moins le reste. La continuation après enregistrement d'un contrat ne reçoit pas cette extension. Le bilan canonique n'est pas produit ici.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
index 1bc5348d..fb642729 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/registre-anomalies-simplification-realisation.md
@@ -190,3 +190,5 @@ Les anciennes dettes mineures §8 et les réserves transverses de ML5 restent ou
 ## 13. Cycle 1 N07 — consultation autonome — 13/12/2026

 Le GO de construction du cycle 1 ne ferme aucune réserve du §12. La lecture d'une réalisation, d'une décision et d'une trajectoire est ajoutée au parcours ordinaire. Le contrôle formel du handoff métier reste différé au cycle 2. Le bilan canonique n'est pas lu comme une pièce nouvelle : sa persistance n'existe pas encore. CA07 LIVE reste NOT RUN.
+
+La régularisation du même cycle relie l'extension à une limite de lecture constatée, fait tenir les métadonnées dans la page, et débite les index. Elle ne ferme pas les réserves ci-dessus.
diff --git a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
index 820628b8..fd4b3f50 100644
--- a/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
+++ b/projects/sfia-studio-next/construction/chantiers-actifs/fiabilisation-realisation-gouvernee/suivi-macro-lot.md
@@ -916,3 +916,5 @@ Morris demande une PR exclusivement documentaire pour achever N05–N06 dans ce
 GO Morris de construction du cycle 1 seulement, sur `feat/next-realization-bilan`, depuis main `3532536d2a224611e99ea77f83d17d3880c1f7ca`. Le dossier V0.13 reste sur `docs/next-realization-bilan` au blob `080005b47a45807fa921ff051931cc6896834a0e`. Il n'est pas mergé ici.

 As-built de ce cycle : une conversation ordinaire peut lire une réalisation pertinente sans que le Pilote nomme l'identifiant, consulter une décision entière et la trajectoire retenue ou proposée, et demander une page de consultation supplémentaire. L'enveloppe initiale reste 300 000 caractères. Une extension est la page demandée, au plus 64 000 caractères, refusée si la même page est redemandée. La consommation compte les extensions. Le bilan canonique, sa persistance et son parcours ne sont pas construits. Réception N07 non prononcée. N08 NOT RUN. NO RELEASE.
+
+Régularisation du même cycle, sans nouveau chantier : l'extension n'est accordée que sur une limite de lecture constatée, le solde à zéro, l'offset réel et l'empreinte. La page réduit le texte pour garder les métadonnées. Les index débitent le budget. Le journal de sources distingue une tentative listée d'un résultat lu. Les spécialistes ne reçoivent pas ces lecteurs. La limite de huit pages reste un garde-fou transitoire, pas une politique de plafond.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 11506903..aa708b78 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## ÉTAT COURANT — 13/12/2026 — N07 cycle 1, régularisation de la consultation
+
+L'extension de lecture exige une limite constatée sur la source. La pagination garde l'identité quand le texte et les métadonnées partagent le budget. Les index et les lectures débitent le solde partagé. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. Réception non prononcée.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 1, autonomie de consultation

 Nora peut, dans la conversation ordinaire, lire une réalisation pertinente, une décision et la trajectoire retenue ou proposée. L'enveloppe initiale reste 300 000 caractères. Une page supplémentaire est accordée seulement sur demande, et la consommation la compte. Version `0.0.0-dev`. NO RELEASE. Le SHA de ce candidat est celui du commit de ce lot. Le bilan N07 n'est pas persisté. Réception non prononcée.
diff --git a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
index 05a85919..282f2475 100644
--- a/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
+++ b/projects/sfia-studio-next/validation-qualite/qualification-integree/dossier-qualification-integree.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Dossier de qualification intégrée ML1–ML5

+## ÉTAT COURANT — 13/12/2026 — N07 cycle 1 régularisé, non reçu
+
+L'extension de consultation dépend d'une limite de lecture constatée. Les lecteurs de décision, de trajectoire et de réalisation sont éprouvés sur PostgreSQL isolé. La mobilisation naturelle de Nora au-delà de 300 000 caractères reste NOT RUN. Réception non prononcée.
+
 ## ÉTAT COURANT — 13/12/2026 — N07 cycle 1 en construction DEV

 Cycle 1 seulement : consultation autonome et continuation de lecture bornée. Pas de bilan persisté, pas de parcours UX, pas de réception N07. N05 et N06 restent ACCEPTED WITH RESERVES. N08 NOT RUN. NO RELEASE. Le checkpoint d'intégration ci-dessous reste historique.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts b/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts
index 79fb8785..e8b3a01b 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/consultation-budget.ts
@@ -1,26 +1,37 @@
 /**
  * Shared consultation accounting.
  * Consumption is the initial ceiling plus admitted extensions, minus the live remainder.
- * Extending the remainder without recording the grant would erase consumption.
+ * An extension is granted only after a real read has stopped on that exact page.
  */

-import { TEXT_READ_MAX_CHARS } from "./text-read-window";
+import { TEXT_READ_MAX_CHARS, fitTextPayload, pageTextRead } from "./text-read-window";

 export const CONSULTATION_EXTENSION_MAX_CHARS = TEXT_READ_MAX_CHARS;
-/** Distinct source pages. A repeated page is not a new grant. Not a new envelope. */
+/**
+ * Transient anti-loop guard. Not a consultation policy and not a new envelope.
+ * Exit: revisit only if a real investigation is blocked after eight distinct exhausted pages.
+ */
 export const CONSULTATION_EXTENSION_PAGE_LIMIT = 8;
+const METADATA_SLACK = 8_000;
+
+export type ConsultationBoundary = {
+  sourceRef: string;
+  fingerprint: string;
+  nextOffset: number;
+};

 export type ConsultationBudget = {
   remainingChars: number;
+  remainingCalls?: number;
   grantedChars?: number;
   grantKeys?: string[];
+  readBoundaries?: ConsultationBoundary[];
 };

 export function consultationCharsConsumed(budget: ConsultationBudget, initialCeiling: number): number {
   return Math.max(0, initialCeiling + (budget.grantedChars ?? 0) - budget.remainingChars);
 }

-/** Take chars before an await. Concurrent callers see the reduced remainder. */
 export function reserveConsultationChars(
   budget: ConsultationBudget | undefined,
   requested: number,
@@ -36,14 +47,35 @@ export function refundConsultationChars(budget: ConsultationBudget | undefined,
   budget.remainingChars += unused;
 }

+export function consumeConsultationCall(budget: ConsultationBudget | undefined): boolean {
+  if (!budget || budget.remainingCalls == null) return true;
+  if (budget.remainingCalls <= 0) return false;
+  budget.remainingCalls -= 1;
+  return true;
+}
+
+export function noteConsultationBoundary(
+  budget: ConsultationBudget | undefined,
+  boundary: ConsultationBoundary,
+): void {
+  if (!budget) return;
+  const prior = budget.readBoundaries ?? [];
+  budget.readBoundaries = [
+    ...prior.filter((item) => item.sourceRef !== boundary.sourceRef),
+    boundary,
+  ];
+}
+
 export function consultationExtensionKey(sourceRef: string, offset: number): string {
   return `${sourceRef.trim()}@${offset}`;
 }

 export function admitConsultationExtension(
   budget: ConsultationBudget,
-  input: { chars: number; sourceRef: string; offset: number },
+  input: { chars: number; sourceRef: string; offset: number; fingerprint?: string | null },
+  gate?: { aborted?: boolean },
 ): { admitted: true; granted: number; remainingChars: number } | { admitted: false; reason: string } {
+  if (gate?.aborted) return { admitted: false, reason: "TURN_AUTHORITY_CLOSED" };
   const chars = input.chars;
   const sourceRef = input.sourceRef?.trim() ?? "";
   const offset = input.offset;
@@ -56,11 +88,18 @@ export function admitConsultationExtension(
   if (!Number.isInteger(offset) || offset < 0) {
     return { admitted: false, reason: "EXTENSION_OFFSET_REFUSED" };
   }
+  if (budget.remainingChars > 0) {
+    return { admitted: false, reason: "BUDGET_STILL_AVAILABLE" };
+  }
+  const boundary = (budget.readBoundaries ?? []).find((item) => item.sourceRef === sourceRef);
+  if (!boundary) return { admitted: false, reason: "SOURCE_NOT_ESTABLISHED" };
+  if (input.fingerprint && input.fingerprint !== boundary.fingerprint) {
+    return { admitted: false, reason: "IDENTITY_MISMATCH" };
+  }
+  if (offset !== boundary.nextOffset) return { admitted: false, reason: "OFFSET_NOT_ESTABLISHED" };
   const keys = budget.grantKeys ?? [];
   const key = consultationExtensionKey(sourceRef, offset);
-  if (keys.includes(key)) {
-    return { admitted: false, reason: "SAME_PAGE_ALREADY_EXTENDED" };
-  }
+  if (keys.includes(key)) return { admitted: false, reason: "SAME_PAGE_ALREADY_EXTENDED" };
   if (keys.length >= CONSULTATION_EXTENSION_PAGE_LIMIT) {
     return { admitted: false, reason: "EXTENSION_REPETITION_LIMIT" };
   }
@@ -69,3 +108,128 @@ export function admitConsultationExtension(
   budget.grantKeys = [...keys, key];
   return { admitted: true, granted: chars, remainingChars: budget.remainingChars };
 }
+
+export type FittedTextView = {
+  excerpt: string;
+  charOffset: number;
+  charsReturned: number;
+  totalChars: number;
+  nextCharOffset: number | null;
+  coverage: "COMPLETE" | "PARTIAL";
+};
+
+/**
+ * Reserve room for the text and its metadata, then shrink the excerpt until the
+ * serialized payload fits. A zero balance records the continuation point.
+ */
+export function settleTextConsultation(input: {
+  budget?: ConsultationBudget;
+  content: string;
+  offset?: number;
+  maxChars?: number;
+  sourceRef: string;
+  fingerprint: string;
+  compose: (view: FittedTextView) => Record<string, unknown>;
+}): Record<string, unknown> {
+  const offset = input.offset ?? 0;
+  const asked = input.maxChars ?? TEXT_READ_MAX_CHARS;
+  const hold = reserveConsultationChars(input.budget, Math.min(TEXT_READ_MAX_CHARS + METADATA_SLACK, Math.max(asked + METADATA_SLACK, asked)));
+  if (input.budget && hold <= 0 && offset < input.content.length) {
+    noteConsultationBoundary(input.budget, {
+      sourceRef: input.sourceRef,
+      fingerprint: input.fingerprint,
+      nextOffset: offset,
+    });
+    return {
+      coverage: "DENIED",
+      reason: "CONSULTATION_BUDGET_EXHAUSTED",
+      sourceRef: input.sourceRef,
+      fingerprint: input.fingerprint,
+      nextCharOffset: offset,
+      charsCharged: 0,
+    };
+  }
+  const room = input.budget ? hold : Math.max(hold, asked + METADATA_SLACK);
+  const page = pageTextRead({
+    content: input.content,
+    charOffset: offset,
+    maxChars: asked,
+    remainingChars: TEXT_READ_MAX_CHARS,
+  });
+  if (!page.ok) {
+    refundConsultationChars(input.budget, hold);
+    return {
+      coverage: "DENIED",
+      reason: page.reason,
+      sourceRef: input.sourceRef,
+      fingerprint: input.fingerprint,
+      charsCharged: 0,
+    };
+  }
+  const fitted = fitTextPayload({
+    remainingChars: Math.max(room, 1),
+    excerpt: page.excerpt,
+    compose: (excerpt) => {
+      const next = offset + excerpt.length;
+      const done = next >= input.content.length;
+      return input.compose({
+        excerpt,
+        charOffset: offset,
+        charsReturned: excerpt.length,
+        totalChars: input.content.length,
+        nextCharOffset: done ? null : next,
+        coverage: offset === 0 && done ? "COMPLETE" : "PARTIAL",
+      });
+    },
+  });
+  if (!fitted.ok) {
+    const residueCannotCarryAPage = Boolean(input.budget) && input.budget!.remainingChars === 0;
+    if (!residueCannotCarryAPage) refundConsultationChars(input.budget, hold);
+    if (residueCannotCarryAPage) {
+      noteConsultationBoundary(input.budget, {
+        sourceRef: input.sourceRef,
+        fingerprint: input.fingerprint,
+        nextOffset: offset,
+      });
+    }
+    return {
+      coverage: "DENIED",
+      reason: "CONSULTATION_BUDGET_EXHAUSTED",
+      sourceRef: input.sourceRef,
+      fingerprint: input.fingerprint,
+      nextCharOffset: residueCannotCarryAPage ? offset : null,
+      charsCharged: residueCannotCarryAPage ? hold : 0,
+    };
+  }
+  const unused = Math.max(0, hold - fitted.charsCharged);
+  refundConsultationChars(input.budget, unused);
+  const next = fitted.payload.nextCharOffset;
+  if (input.budget && input.budget.remainingChars <= 0 && typeof next === "number") {
+    noteConsultationBoundary(input.budget, {
+      sourceRef: input.sourceRef,
+      fingerprint: input.fingerprint,
+      nextOffset: next,
+    });
+  }
+  return fitted.payload;
+}
+
+/** Debit the payload that is actually returned. A zero balance still returns a control line. */
+export function chargeReturnedPayload(
+  budget: ConsultationBudget | undefined,
+  payload: Record<string, unknown>,
+): Record<string, unknown> {
+  if (!budget) return payload;
+  const size = JSON.stringify({ ...payload, charsCharged: 0 }).length;
+  if (size <= budget.remainingChars) {
+    budget.remainingChars -= size;
+    return { ...payload, charsCharged: size };
+  }
+  if (budget.remainingChars <= 0) return { ...payload, charsCharged: 0 };
+  return {
+    coverage: "DENIED",
+    reason: "CONSULTATION_BUDGET_EXHAUSTED",
+    charsCharged: 0,
+    note: "Le volume de cette réponse dépasse le solde. Aucun contenu n'est renvoyé.",
+  };
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
index 330553d6..6137d386 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/consultation-extension-tool.ts
@@ -11,17 +11,21 @@ import {
   type ConsultationBudget,
 } from "./consultation-budget";

-export function buildConsultationExtensionTool(budget: ConsultationBudget) {
+export function buildConsultationExtensionTool(
+  budget: ConsultationBudget,
+  gate?: { aborted?: () => boolean },
+) {
   return tool({
     name: "request_consultation_extension",
     description:
-      "Ask Studio for more consultation characters inside this same run. Use it only when a read stopped because the consultation budget was exhausted and the same source still has a next page. chars is the useful amount, at most one text page. sourceRef identifies the source and offset is the next page. A repeated page is refused. This does not raise token ceilings, does not authorize an effect, and does not decide that the investigation is sufficient.",
+      "Ask Studio for more consultation characters inside this same run. Granted only when a read of that exact source stopped because the consultation balance was zero and returned sourceRef plus nextCharOffset. chars is the useful amount, at most one text page. A source that was not read, a wrong offset, or a balance that is still available is refused. This does not raise token ceilings, does not authorize an effect, and does not decide that the investigation is sufficient.",
     parameters: z.object({
       chars: z.number().int().min(1).max(CONSULTATION_EXTENSION_MAX_CHARS),
       sourceRef: z.string().min(3).max(200),
       offset: z.number().int().min(0),
+      fingerprint: z.string().min(16).max(128).optional(),
     }),
-    execute: async (args: { chars: number; sourceRef: string; offset: number }) =>
-      admitConsultationExtension(budget, args),
+    execute: async (args: { chars: number; sourceRef: string; offset: number; fingerprint?: string }) =>
+      admitConsultationExtension(budget, args, { aborted: gate?.aborted?.() === true }),
   });
 }
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
index e919ad22..24171c16 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/contract-read-tools.ts
@@ -176,6 +176,7 @@ export async function listProjectContracts(input: {
   projectId: string;
   offset?: number | null;
   includeHistorical?: boolean | null;
+  budget?: { remainingChars: number };
 }) {
   const rows = await listTechnicalContracts({ pilotId: input.pilotId, projectId: input.projectId });
   const currentVersions = currentVersionByKey(rows);
@@ -184,11 +185,24 @@ export async function listProjectContracts(input: {
     : rows.filter((row) => row.version === currentVersions.get(row.contractKey));
   visible.sort((a, b) => a.contractKey.localeCompare(b.contractKey) || b.version - a.version);
   const page = pageContractIndex(visible, input.offset ?? 0);
-  return {
+  const payload = {
     ...page,
     items: page.items.map((row) => contractIdentity(row, currentVersions.get(row.contractKey) ?? row.version)),
     note: "Index du projet. Le texte intégral se lit avec read_project_contract. Cette lecture n'écrit rien.",
   };
+  if (!input.budget) return payload;
+  const size = JSON.stringify(payload).length;
+  if (size <= input.budget.remainingChars) {
+    input.budget.remainingChars -= size;
+    return { ...payload, charsCharged: size };
+  }
+  return {
+    total: payload.total,
+    coverage: "DENIED" as const,
+    reason: "CONSULTATION_BUDGET_EXHAUSTED",
+    charsCharged: 0,
+    note: "L'index n'est pas renvoyé. Le solde ne couvre pas cette page.",
+  };
 }

 export async function readProjectContract(input: {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/decision-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/decision-read-tools.ts
index 3013e740..68176607 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/decision-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/decision-read-tools.ts
@@ -10,11 +10,13 @@ import { tool } from "@openai/agents";
 import { listDecisionJournal } from "@/domains/decisions/service";
 import { StudioError } from "@/lib/http-errors";
 import {
-  refundConsultationChars,
-  reserveConsultationChars,
+  chargeReturnedPayload,
+  consumeConsultationCall,
+  settleTextConsultation,
   type ConsultationBudget,
 } from "./consultation-budget";
-import { TEXT_READ_MAX_CHARS, pageTextRead } from "./text-read-window";
+import { recordToolSource, type ToolSourceJournal } from "./tool-source-journal";
+import { TEXT_READ_MAX_CHARS } from "./text-read-window";

 const PAGE = 20;

@@ -72,23 +74,21 @@ export async function listProjectDecisions(input: {
   projectId: string;
   offset?: number;
   budget?: ConsultationBudget;
+  journal?: ToolSourceJournal | null;
 }) {
+  if (!consumeConsultationCall(input.budget)) {
+    return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
+  }
   const rows = await journal(input.pilotId, input.projectId);
-  if (!rows) return { found: false, reason: "PROJECT_NOT_FOUND" };
+  if (!rows) return chargeReturnedPayload(input.budget, { found: false, reason: "PROJECT_NOT_FOUND" });
   const page = pageDecisionIndex(rows, input.offset ?? 0);
-  const reserved = reserveConsultationChars(input.budget, TEXT_READ_MAX_CHARS);
-  const size = JSON.stringify(page).length;
-  if (input.budget && size > reserved) {
-    refundConsultationChars(input.budget, reserved);
-    return {
-      found: true,
-      coverage: "DENIED" as const,
-      reason: "CONSULTATION_BUDGET_EXHAUSTED",
-      total: rows.length,
-    };
-  }
-  refundConsultationChars(input.budget, reserved - size);
-  return { found: true, ...page };
+  recordToolSource(input.journal, {
+    kind: "DECISION",
+    ref: `decision-index:${input.projectId}`,
+    coverage: "DISCOVERED",
+    notes: `${page.returned} décisions listées, pas lues`,
+  });
+  return chargeReturnedPayload(input.budget, { found: true, ...page });
 }

 export async function readProjectDecision(input: {
@@ -99,57 +99,55 @@ export async function readProjectDecision(input: {
   maxChars?: number;
   expectedSha256?: string;
   budget?: ConsultationBudget;
+  journal?: ToolSourceJournal | null;
 }) {
+  if (!consumeConsultationCall(input.budget)) {
+    return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
+  }
   const rows = await journal(input.pilotId, input.projectId);
-  if (!rows) return { found: false, reason: "PROJECT_NOT_FOUND" };
+  if (!rows) return chargeReturnedPayload(input.budget, { found: false, reason: "PROJECT_NOT_FOUND" });
   const row = rows.find((item) => item.id === input.decisionId);
-  if (!row) return { found: false, reason: "DECISION_NOT_IN_PROJECT" };
+  if (!row) return chargeReturnedPayload(input.budget, { found: false, reason: "DECISION_NOT_IN_PROJECT" });
   const fingerprint = decisionStatementFingerprint(row.statement);
   const offset = input.offset ?? 0;
   if (offset > 0 && input.expectedSha256 !== fingerprint) {
-    return {
+    return chargeReturnedPayload(input.budget, {
       found: true,
       decisionId: row.id,
-      coverage: "DENIED" as const,
+      coverage: "DENIED",
       reason: "DECISION_IDENTITY_REQUIRED",
       fingerprint,
-    };
+    });
   }
   const identity = decisionIndexItem(row);
-  const reserved = reserveConsultationChars(input.budget, input.maxChars ?? TEXT_READ_MAX_CHARS);
-  const page = pageTextRead({
+  const sourceRef = `decision:${row.id}`;
+  const payload = settleTextConsultation({
+    budget: input.budget,
     content: row.statement,
-    charOffset: offset,
+    offset,
     maxChars: input.maxChars,
-    remainingChars: reserved,
-  });
-  if (!page.ok) {
-    refundConsultationChars(input.budget, reserved);
-    return { found: true, ...identity, fingerprint, coverage: "DENIED" as const, reason: page.reason };
-  }
-  const payload = {
-    found: true,
-    ...identity,
+    sourceRef,
     fingerprint,
-    excerpt: page.excerpt,
-    charOffset: page.charOffset,
-    charsReturned: page.charsReturned,
-    totalChars: page.totalChars,
-    nextCharOffset: page.nextCharOffset,
-    coverage: page.coverage,
-  };
-  const size = JSON.stringify(payload).length;
-  if (size > reserved) {
-    refundConsultationChars(input.budget, reserved);
-    return {
+    compose: (view) => ({
       found: true,
       ...identity,
       fingerprint,
-      coverage: "DENIED" as const,
-      reason: "CONSULTATION_BUDGET_EXHAUSTED",
-    };
-  }
-  refundConsultationChars(input.budget, reserved - size);
+      sourceRef,
+      ...view,
+    }),
+  });
+  const coverage = payload.coverage === "COMPLETE" ? "CONSULTED" : payload.coverage === "PARTIAL" ? "PARTIAL" : "DENIED";
+  recordToolSource(input.journal, {
+    kind: "DECISION",
+    ref: row.id,
+    coverage,
+    versionOrSha: fingerprint,
+    title: row.state,
+    ranges: typeof payload.charOffset === "number" && typeof payload.charsReturned === "number"
+      ? [`c:${payload.charOffset}-${payload.charOffset + payload.charsReturned}`]
+      : undefined,
+    notes: row.state === "APPLICABLE" ? "décision applicable" : "décision historique",
+  });
   return payload;
 }

@@ -157,6 +155,7 @@ export function buildProjectDecisionReadTools(scope: {
   pilotId: string;
   projectId: string;
   budget?: ConsultationBudget;
+  journal?: ToolSourceJournal | null;
 }) {
   const listTool = tool({
     name: "list_project_decisions",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 935df628..325bb07e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -1390,6 +1390,7 @@ async function runLiveWithToolsInner(
           pilotId: input.toolScope.pilotId,
           projectId: input.toolScope.projectId,
           budget: sharedToolBudget,
+          journal: sourceJournal,
         }).filter((candidate) => {
           const name = (candidate as { name?: unknown }).name;
           return typeof name === "string" && policy.toolAllowlist.includes(name as (typeof policy.toolAllowlist)[number]);
@@ -1412,13 +1413,17 @@ async function runLiveWithToolsInner(
             pilotId: input.toolScope.pilotId,
             projectId: input.toolScope.projectId,
             budget: sharedToolBudget,
+            journal: sourceJournal,
           }),
           buildProjectTrajectoryReadTool({
             pilotId: input.toolScope.pilotId,
             projectId: input.toolScope.projectId,
             budget: sharedToolBudget,
+            journal: sourceJournal,
+          }),
+          buildConsultationExtensionTool(sharedToolBudget, {
+            aborted: () => parentSignal.signal?.aborted === true,
           }),
-          buildConsultationExtensionTool(sharedToolBudget),
         ].filter((candidate) => {
           const name = (candidate as { name?: unknown }).name;
           return typeof name === "string" && policy.toolAllowlist.includes(name as (typeof policy.toolAllowlist)[number]);
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
index 3fcd03a8..eb473be5 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/realization-discovery-tools.ts
@@ -13,7 +13,13 @@ import {
   readSdkOriginalReport,
   type D8EvidenceScope,
 } from "@/domains/proofs/d8-evidence-read";
-import { refundConsultationChars, reserveConsultationChars } from "./consultation-budget";
+import {
+  chargeReturnedPayload,
+  consumeConsultationCall,
+  refundConsultationChars,
+  reserveConsultationChars,
+} from "./consultation-budget";
+import { recordToolSource, type ToolSourceJournal } from "./tool-source-journal";
 import { TEXT_READ_MAX_CHARS } from "./text-read-window";

 const PAGE = 20;
@@ -53,13 +59,27 @@ export async function listProjectRealizations(input: {
   pilotId: string;
   projectId: string;
   offset?: number;
+  budget?: { remainingChars: number; remainingCalls?: number };
+  journal?: ToolSourceJournal | null;
 }) {
+  if (!consumeConsultationCall(input.budget)) {
+    return { total: 0, coverage: "DENIED" as const, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
+  }
   const rows = await listCursorAttempts({ pilotId: input.pilotId, projectId: input.projectId });
   const ordered = [...rows].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
   const start = Number.isFinite(input.offset) ? Math.max(0, Math.floor(input.offset ?? 0)) : 0;
   const slice = ordered.slice(start, start + PAGE);
   const remaining = Math.max(0, ordered.length - (start + slice.length));
-  return {
+  for (const item of slice) {
+    recordToolSource(input.journal, {
+      kind: "REPORT",
+      ref: item.attemptId,
+      coverage: "DISCOVERED",
+      versionOrSha: item.plan.contractFingerprint,
+      notes: "tentative listée, résultat non lu",
+    });
+  }
+  return chargeReturnedPayload(input.budget, {
     total: ordered.length,
     offset: start,
     returned: slice.length,
@@ -72,7 +92,7 @@ export async function listProjectRealizations(input: {
         ? "Une seule réalisation est enregistrée pour ce projet."
         : "Aucune réalisation n'est enregistrée pour ce projet.",
     items: slice.map(realizationDiscoveryItem),
-  };
+  });
 }

 async function owned(input: { pilotId: string; projectId: string; attemptId: string }) {
@@ -89,7 +109,8 @@ export async function readRecordedRealization(input: {
   offset?: number;
   maxChars?: number;
   expectedSha256?: string;
-  budget?: { remainingChars: number };
+  budget?: { remainingChars: number; remainingCalls?: number };
+  journal?: ToolSourceJournal | null;
 }) {
   const row = await owned(input);
   if (!row) {
@@ -122,7 +143,10 @@ export async function readRecordedRealization(input: {
       distinction: NOT_CONFORMANCE,
     };
   }
-  const reserved = reserveConsultationChars(input.budget, input.maxChars ?? TEXT_READ_MAX_CHARS);
+  if (!consumeConsultationCall(input.budget)) {
+    return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
+  }
+  const reserved = reserveConsultationChars(input.budget, Math.min(TEXT_READ_MAX_CHARS + 8_000, (input.maxChars ?? TEXT_READ_MAX_CHARS) + 8_000));
   if (input.budget && reserved <= 0) {
     return {
       found: true,
@@ -154,18 +178,39 @@ export async function readRecordedRealization(input: {
         : input.part === "handoff"
           ? await readRealizationHandoffReport(scope, request)
           : await readHeldProduction(scope, input.path!.trim(), request);
-    refundConsultationChars(input.budget, budget.remainingChars);
-    return {
+    const payload = {
       found: true,
       attemptId: row.attemptId,
       contractId: item.contractId,
       contractVersion: item.contractVersion,
       part: input.part,
       distinction: NOT_CONFORMANCE,
+      sourceRef: `realization:${row.attemptId}:${input.part}`,
       reading,
     };
+    const outer = JSON.stringify(payload).length;
+    const refund = Math.max(0, reserved - outer);
+    refundConsultationChars(input.budget, refund);
+    if (input.budget && input.budget.remainingChars <= 0) {
+      recordToolSource(input.journal, {
+        kind: "REPORT",
+        ref: row.attemptId,
+        coverage: "PARTIAL",
+        versionOrSha: item.contractFingerprint,
+        notes: `${input.part} lu jusqu'au solde`,
+      });
+    } else {
+      recordToolSource(input.journal, {
+        kind: "REPORT",
+        ref: row.attemptId,
+        coverage: "CONSULTED",
+        versionOrSha: item.contractFingerprint,
+        notes: `${input.part} consulté`,
+      });
+    }
+    return { ...payload, charsCharged: Math.max(0, reserved - refund) };
   } catch (error) {
-    refundConsultationChars(input.budget, budget.remainingChars);
+    refundConsultationChars(input.budget, reserved);
     throw error;
   }
 }
@@ -173,7 +218,8 @@ export async function readRecordedRealization(input: {
 export function buildRealizationDiscoveryTools(scope: {
   pilotId: string;
   projectId: string;
-  budget?: { remainingChars: number };
+  budget?: { remainingChars: number; remainingCalls?: number };
+  journal?: ToolSourceJournal | null;
 }) {
   const listTool = tool({
     name: "list_project_realizations",
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/trajectory-read-tools.ts b/projects/sfia-studio-next/web/src/domains/conversation/trajectory-read-tools.ts
index 06a9b279..2b64f975 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/trajectory-read-tools.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/trajectory-read-tools.ts
@@ -9,11 +9,13 @@ import { tool } from "@openai/agents";
 import { getPilotageProjection } from "@/domains/pilotage/service";
 import { StudioError } from "@/lib/http-errors";
 import {
-  refundConsultationChars,
-  reserveConsultationChars,
+  chargeReturnedPayload,
+  consumeConsultationCall,
+  settleTextConsultation,
   type ConsultationBudget,
 } from "./consultation-budget";
-import { TEXT_READ_MAX_CHARS, pageTextRead } from "./text-read-window";
+import { recordToolSource, type ToolSourceJournal } from "./tool-source-journal";
+import { TEXT_READ_MAX_CHARS } from "./text-read-window";

 function fingerprint(text: string): string {
   return createHash("sha256").update(text, "utf8").digest("hex");
@@ -27,6 +29,7 @@ export async function readProjectTrajectory(input: {
   maxChars?: number;
   expectedSha256?: string;
   budget?: ConsultationBudget;
+  journal?: ToolSourceJournal | null;
 }) {
   let projection: Awaited<ReturnType<typeof getPilotageProjection>>;
   try {
@@ -45,68 +48,52 @@ export async function readProjectTrajectory(input: {
       reason: input.which === "retained" ? "NO_RETAINED_TRAJECTORY" : "NO_PROPOSED_TRAJECTORY",
     };
   }
+  if (!consumeConsultationCall(input.budget)) {
+    return { found: false, reason: "CALL_BUDGET_EXHAUSTED", charsCharged: 0 };
+  }
   const text = view.orientation ?? "";
   const digest = fingerprint(text);
   const offset = input.offset ?? 0;
   if (offset > 0 && input.expectedSha256 !== digest) {
-    return {
+    return chargeReturnedPayload(input.budget, {
       found: true,
       trajectoryId: view.id,
       status: view.status,
       revisionNumber: view.revisionNumber,
-      coverage: "DENIED" as const,
+      coverage: "DENIED",
       reason: "TRAJECTORY_IDENTITY_REQUIRED",
       fingerprint: digest,
-    };
+    });
   }
-  const reserved = reserveConsultationChars(input.budget, input.maxChars ?? TEXT_READ_MAX_CHARS);
-  const page = pageTextRead({
+  const sourceRef = `trajectory:${view.id}@${view.revisionNumber}`;
+  const payload = settleTextConsultation({
+    budget: input.budget,
     content: text,
-    charOffset: offset,
+    offset,
     maxChars: input.maxChars,
-    remainingChars: reserved,
-  });
-  if (!page.ok) {
-    refundConsultationChars(input.budget, reserved);
-    return {
+    sourceRef,
+    fingerprint: digest,
+    compose: (page) => ({
       found: true,
       trajectoryId: view.id,
       status: view.status,
       revisionNumber: view.revisionNumber,
+      decisionId: view.decisionId,
       fingerprint: digest,
-      coverage: "DENIED" as const,
-      reason: page.reason,
-    };
-  }
-  const payload = {
-    found: true,
-    trajectoryId: view.id,
-    status: view.status,
-    revisionNumber: view.revisionNumber,
-    decisionId: view.decisionId,
-    fingerprint: digest,
-    excerpt: page.excerpt,
-    charOffset: page.charOffset,
-    charsReturned: page.charsReturned,
-    totalChars: page.totalChars,
-    nextCharOffset: page.nextCharOffset,
-    coverage: page.coverage,
-    note: view.status === "RETAINED"
-      ? "Trajectoire retenue. Ce n'est pas une proposition."
-      : "Trajectoire proposée. Elle n'est pas retenue.",
-  };
-  const size = JSON.stringify(payload).length;
-  if (size > reserved) {
-    refundConsultationChars(input.budget, reserved);
-    return {
-      found: true,
-      trajectoryId: view.id,
-      status: view.status,
-      coverage: "DENIED" as const,
-      reason: "CONSULTATION_BUDGET_EXHAUSTED",
-    };
-  }
-  refundConsultationChars(input.budget, reserved - size);
+      sourceRef,
+      note: view.status === "RETAINED"
+        ? "Trajectoire retenue. Ce n'est pas une proposition."
+        : "Trajectoire proposée. Elle n'est pas retenue.",
+      ...page,
+    }),
+  });
+  recordToolSource(input.journal, {
+    kind: "OTHER",
+    ref: sourceRef,
+    coverage: payload.coverage === "COMPLETE" ? "CONSULTED" : payload.coverage === "PARTIAL" ? "PARTIAL" : "DENIED",
+    versionOrSha: `${view.status}@${view.revisionNumber}`,
+    notes: view.status === "RETAINED" ? "trajectoire retenue" : "trajectoire proposée",
+  });
   return payload;
 }

@@ -114,6 +101,7 @@ export function buildProjectTrajectoryReadTool(scope: {
   pilotId: string;
   projectId: string;
   budget?: ConsultationBudget;
+  journal?: ToolSourceJournal | null;
 }) {
   return tool({
     name: "read_project_trajectory",
diff --git a/projects/sfia-studio-next/web/tests/integration/consultation-autonomy.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/consultation-autonomy.pg.test.ts
new file mode 100644
index 00000000..056b3e5d
--- /dev/null
+++ b/projects/sfia-studio-next/web/tests/integration/consultation-autonomy.pg.test.ts
@@ -0,0 +1,217 @@
+/**
+ * Isolated PostgreSQL proof for the consultation readers.
+ * Not the RECETTE database and not a live Nora call.
+ */
+import { eq } from "drizzle-orm";
+import { beforeAll, describe, expect, it } from "vitest";
+import { db } from "@/db/client";
+import { effectAttempts, humanDecisions, pilots, preparations, trajectoryRevisions } from "@/db/schema";
+import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
+import { readProjectDecision, listProjectDecisions } from "@/domains/conversation/decision-read-tools";
+import { listProjectRealizations, readRecordedRealization } from "@/domains/conversation/realization-discovery-tools";
+import { readProjectTrajectory } from "@/domains/conversation/trajectory-read-tools";
+import { createSharedToolBudget, OPERATIONAL_CONSULTATION_CAPACITY } from "@/domains/conversation/cognitive-policy";
+import { createProjectCommand } from "@/domains/preparation/create-project";
+import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
+import { newId } from "@/lib/ids";
+
+async function seedProject(label: string) {
+  const pilotId = newId("pilot");
+  await db.insert(pilots).values({
+    id: pilotId,
+    displayName: label,
+    githubUserId: `gh-${pilotId}`,
+  });
+  const prep = await openOrCreatePreparation(pilotId);
+  const name = `${label} ${newId("nm").slice(-6)}`;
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
+  return { pilotId, projectId: created.projectId };
+}
+
+function budget() {
+  return createSharedToolBudget({
+    maxProviderCalls: 8,
+    maxD4ToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxD4ToolCalls,
+    maxGitToolCalls: OPERATIONAL_CONSULTATION_CAPACITY.maxGitToolCalls,
+    wallClockMs: 600_000,
+    maxD4CharsReturned: OPERATIONAL_CONSULTATION_CAPACITY.maxD4CharsReturned,
+  });
+}
+
+describe("consultation readers on isolated PostgreSQL", () => {
+  let pilotId = "";
+  let projectId = "";
+  let otherProjectId = "";
+  let applicableId = "";
+  let historicalId = "";
+  let attemptA = "";
+  let attemptB = "";
+
+  beforeAll(async () => {
+    const first = await seedProject("Consultation");
+    const second = await seedProject("Autre projet");
+    pilotId = first.pilotId;
+    projectId = first.projectId;
+    otherProjectId = second.projectId;
+    applicableId = newId("hdec");
+    historicalId = newId("hdec");
+    await db.insert(humanDecisions).values([
+      {
+        id: applicableId,
+        projectId,
+        pilotId,
+        sourceKind: "pilot",
+        sourceRef: "message-applicable",
+        kind: "record",
+        objectRef: "perimetre",
+        scope: "PROJECT",
+        statement: "Le périmètre applicable tient en une phrase complète.",
+        state: "APPLICABLE",
+      },
+      {
+        id: historicalId,
+        projectId,
+        pilotId,
+        sourceKind: "pilot",
+        sourceRef: "message-historique",
+        kind: "record",
+        objectRef: "perimetre",
+        scope: "PROJECT",
+        statement: "Ancienne décision, conservée mais plus applicable.",
+        state: "SUPERSEDED",
+        supersedesDecisionId: null,
+      },
+    ]);
+    await db.insert(trajectoryRevisions).values({
+      id: newId("trj"),
+      projectId,
+      revisionNumber: 1,
+      status: "RETAINED",
+      orientation: "Trajectoire retenue pour la consultation.",
+      sourceKind: "pilot",
+      sourceRef: "orientation",
+    });
+    attemptA = newId("efx");
+    attemptB = newId("efx");
+    const plan = {
+      kind: "CURSOR_EXECUTION",
+      contractId: "tctr_consultation",
+      contractKey: "consultation",
+      contractVersion: 1,
+      contractFingerprint: "c".repeat(64),
+      instructionFingerprint: "d".repeat(64),
+      workspaceCwd: "/tmp/consultation",
+      effectProviderMode: "SCRIPTED",
+      mcpRequired: [],
+    };
+    await db.insert(effectAttempts).values([
+      {
+        id: attemptA,
+        pilotId,
+        projectId,
+        kind: "CURSOR_EXECUTION",
+        status: "COMPLETED",
+        correlationKey: newId("ck"),
+        fingerprint: "a".repeat(16),
+        planJson: JSON.stringify(plan),
+        resultJson: "{}",
+      },
+      {
+        id: attemptB,
+        pilotId,
+        projectId,
+        kind: "CURSOR_EXECUTION",
+        status: "COMPLETED",
+        correlationKey: newId("ck"),
+        fingerprint: "b".repeat(16),
+        planJson: JSON.stringify({ ...plan, contractId: "tctr_autre" }),
+        resultJson: "{}",
+      },
+    ]);
+  });
+
+  it("lists two realizations and refuses another project's attempt", async () => {
+    const listed = await listProjectRealizations({ pilotId, projectId, budget: budget() });
+    expect(listed.total).toBeGreaterThanOrEqual(2);
+    const ids = (listed.items ?? []).map((item) => item.attemptId);
+    expect(ids).toEqual(expect.arrayContaining([attemptA, attemptB]));
+    const foreign = await readRecordedRealization({
+      pilotId,
+      projectId,
+      attemptId: newId("efx"),
+      part: "sdk",
+      budget: budget(),
+    });
+    expect(foreign.found).toBe(false);
+    await expect(readRecordedRealization({
+      pilotId,
+      projectId: otherProjectId,
+      attemptId: attemptA,
+      part: "sdk",
+      budget: budget(),
+    })).rejects.toMatchObject({ code: "NOT_FOUND" });
+  });
+
+  it("reads an applicable decision and keeps a historical one distinct", async () => {
+    const journal = createToolSourceJournal();
+    const shared = budget();
+    const index = await listProjectDecisions({ pilotId, projectId, budget: shared, journal });
+    expect(index.items?.some((item) => item.decisionId === applicableId && item.applicable)).toBe(true);
+    expect(index.items?.some((item) => item.decisionId === historicalId && item.applicable === false)).toBe(true);
+    const applicable = await readProjectDecision({
+      pilotId,
+      projectId,
+      decisionId: applicableId,
+      budget: shared,
+      journal,
+    });
+    expect(applicable.excerpt).toContain("périmètre applicable");
+    expect(applicable.applicable).toBe(true);
+    const historical = await readProjectDecision({
+      pilotId,
+      projectId,
+      decisionId: historicalId,
+      budget: shared,
+      journal,
+    });
+    expect(historical.applicable).toBe(false);
+    expect(historical.state).toBe("SUPERSEDED");
+    expect(historical.excerpt).toContain("Ancienne décision");
+    const consulted = journal.observedThisTurn.filter((item) => item.coverage === "CONSULTED");
+    expect(consulted.map((item) => item.ref)).toEqual(expect.arrayContaining([applicableId, historicalId]));
+    const discovered = journal.observedThisTurn.filter((item) => item.coverage === "DISCOVERED");
+    expect(discovered.length).toBeGreaterThan(0);
+  });
+
+  it("reads the retained trajectory and does not call it proposed", async () => {
+    const journal = createToolSourceJournal();
+    const page = await readProjectTrajectory({
+      pilotId,
+      projectId,
+      which: "retained",
+      budget: budget(),
+      journal,
+    });
+    expect(page.status).toBe("RETAINED");
+    expect(page.excerpt).toContain("Trajectoire retenue");
+    expect(page.note).toMatch(/pas une proposition/);
+    expect(journal.observedThisTurn.some((item) => item.coverage === "CONSULTED" && item.ref.startsWith("trajectory:"))).toBe(true);
+    const missing = await readProjectTrajectory({
+      pilotId,
+      projectId,
+      which: "proposed",
+      budget: budget(),
+    });
+    expect(missing.found).toBe(false);
+  });
+});
diff --git a/projects/sfia-studio-next/web/tests/unit/consultation-autonomy.test.ts b/projects/sfia-studio-next/web/tests/unit/consultation-autonomy.test.ts
index 3eb146d3..eb9e80bb 100644
--- a/projects/sfia-studio-next/web/tests/unit/consultation-autonomy.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/consultation-autonomy.test.ts
@@ -2,9 +2,13 @@ import { describe, expect, it } from "vitest";
 import {
   admitConsultationExtension,
   consultationCharsConsumed,
+  noteConsultationBoundary,
   refundConsultationChars,
   reserveConsultationChars,
+  settleTextConsultation,
 } from "@/domains/conversation/consultation-budget";
+import { specialistToolNames } from "@/domains/conversation/cognitive-delegation";
+import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
 import { createSharedToolBudget, buildCognitivePolicy, OPERATIONAL_CONSULTATION_CAPACITY } from "@/domains/conversation/cognitive-policy";
 import { buildConsultationExtensionTool } from "@/domains/conversation/consultation-extension-tool";
 import { pageDecisionIndex } from "@/domains/conversation/decision-read-tools";
@@ -24,7 +28,7 @@ describe("consultation accounting", () => {
     expect(consultationCharsConsumed(budget, 300_000)).toBe(0);
   });

-  it("measures consumption after an admitted extension without erasing what was already read", () => {
+  it("refuses an extension while the balance can still pay for a read", () => {
     const budget = createSharedToolBudget({
       maxProviderCalls: 8,
       maxD4ToolCalls: 50,
@@ -32,20 +36,20 @@ describe("consultation accounting", () => {
       wallClockMs: 600_000,
       maxD4CharsReturned: 300_000,
     });
-    budget.remainingChars = 0;
-    expect(consultationCharsConsumed(budget, 300_000)).toBe(300_000);
-    const admitted = admitConsultationExtension(budget, {
-      chars: 1_000,
-      sourceRef: "efx_1:sdk",
-      offset: 64_000,
+    noteConsultationBoundary(budget, {
+      sourceRef: "decision:hdec_1",
+      fingerprint: "a".repeat(64),
+      nextOffset: 10,
     });
-    expect(admitted).toMatchObject({ admitted: true, granted: 1_000 });
-    expect(consultationCharsConsumed(budget, 300_000)).toBe(300_000);
-    budget.remainingChars -= 1_000;
-    expect(consultationCharsConsumed(budget, 300_000)).toBe(301_000);
+    expect(admitConsultationExtension(budget, {
+      chars: 100,
+      sourceRef: "decision:hdec_1",
+      offset: 10,
+      fingerprint: "a".repeat(64),
+    })).toMatchObject({ admitted: false, reason: "BUDGET_STILL_AVAILABLE" });
   });

-  it("refuses a repeated page and a request larger than one text window", () => {
+  it("admits only the page a real read could not finish, then keeps the consumption", () => {
     const budget = createSharedToolBudget({
       maxProviderCalls: 8,
       maxD4ToolCalls: 50,
@@ -53,21 +57,85 @@ describe("consultation accounting", () => {
       wallClockMs: 600_000,
       maxD4CharsReturned: 300_000,
     });
+    budget.remainingChars = 500;
+    const text = "décision ".repeat(2_000);
+    let page: Record<string, unknown> = {};
+    for (let step = 0; step < 4 && budget.remainingChars > 0; step += 1) {
+      page = settleTextConsultation({
+        budget,
+        content: text,
+        offset: typeof page.nextCharOffset === "number" ? page.nextCharOffset : 0,
+        sourceRef: "decision:hdec_1",
+        fingerprint: "b".repeat(64),
+        compose: (view) => ({ found: true, sourceRef: "decision:hdec_1", fingerprint: "b".repeat(64), ...view }),
+      });
+    }
+    expect(budget.remainingChars).toBe(0);
+    expect(typeof page.nextCharOffset).toBe("number");
     expect(admitConsultationExtension(budget, {
-      chars: 64_001,
-      sourceRef: "efx_1:sdk",
+      chars: 1_000,
+      sourceRef: "invented",
       offset: 0,
-    })).toMatchObject({ admitted: false, reason: "EXTENSION_SIZE_REFUSED" });
+    })).toMatchObject({ admitted: false, reason: "SOURCE_NOT_ESTABLISHED" });
     expect(admitConsultationExtension(budget, {
-      chars: 100,
-      sourceRef: "efx_1:sdk",
+      chars: 1_000,
+      sourceRef: "decision:hdec_1",
       offset: 0,
-    }).admitted).toBe(true);
+    })).toMatchObject({ admitted: false, reason: "OFFSET_NOT_ESTABLISHED" });
+    expect(admitConsultationExtension(budget, {
+      chars: 64_001,
+      sourceRef: "decision:hdec_1",
+      offset: page.nextCharOffset as number,
+    })).toMatchObject({ admitted: false, reason: "EXTENSION_SIZE_REFUSED" });
+    const admitted = admitConsultationExtension(budget, {
+      chars: 1_000,
+      sourceRef: "decision:hdec_1",
+      offset: page.nextCharOffset as number,
+      fingerprint: "c".repeat(64),
+    });
+    expect(admitted).toMatchObject({ admitted: false, reason: "IDENTITY_MISMATCH" });
+    const granted = admitConsultationExtension(budget, {
+      chars: 1_000,
+      sourceRef: "decision:hdec_1",
+      offset: page.nextCharOffset as number,
+      fingerprint: "b".repeat(64),
+    });
+    expect(granted).toMatchObject({ admitted: true, granted: 1_000 });
+    const consumedAtGrant = consultationCharsConsumed(budget, 300_000);
+    budget.remainingChars -= 1_000;
+    expect(consultationCharsConsumed(budget, 300_000)).toBe(consumedAtGrant + 1_000);
     expect(admitConsultationExtension(budget, {
       chars: 100,
-      sourceRef: "efx_1:sdk",
-      offset: 0,
+      sourceRef: "decision:hdec_1",
+      offset: page.nextCharOffset as number,
+      fingerprint: "b".repeat(64),
     })).toMatchObject({ admitted: false, reason: "SAME_PAGE_ALREADY_EXTENDED" });
+    expect(admitConsultationExtension(budget, {
+      chars: 100,
+      sourceRef: "decision:hdec_1",
+      offset: page.nextCharOffset as number,
+    }, { aborted: true })).toMatchObject({ admitted: false, reason: "TURN_AUTHORITY_CLOSED" });
+  });
+
+  it("keeps a shared balance exact when two reads overlap on the await", async () => {
+    const shared = { remainingChars: 1_000, grantedChars: 0, grantKeys: [] as string[] };
+    let ready = 0;
+    let release: () => void = () => undefined;
+    const gate = new Promise<void>((resolve) => {
+      release = resolve;
+    });
+    const read = async () => {
+      const held = reserveConsultationChars(shared, 600);
+      ready += 1;
+      if (ready === 2) release();
+      await gate;
+      refundConsultationChars(shared, 100);
+      return held;
+    };
+    const [first, second] = await Promise.all([read(), read()]);
+    expect(first + second).toBe(1_000);
+    expect(shared.remainingChars).toBe(200);
+    expect(consultationCharsConsumed(shared, 1_000)).toBe(800);
   });

   it("reserves shared characters before a concurrent read can snapshot them", () => {
@@ -81,6 +149,69 @@ describe("consultation accounting", () => {
     expect(shared.remainingChars).toBe(250);
     expect(consultationCharsConsumed(shared, 1_000)).toBe(750);
   });
+
+  it("returns a short text with its metadata instead of refusing the page", () => {
+    const budget = createSharedToolBudget({
+      maxProviderCalls: 8,
+      maxD4ToolCalls: 50,
+      maxGitToolCalls: 100,
+      wallClockMs: 600_000,
+      maxD4CharsReturned: 300_000,
+    });
+    const text = `ligne "citée" \\ fin`;
+    const page = settleTextConsultation({
+      budget,
+      content: text,
+      maxChars: 8,
+      sourceRef: "decision:hdec_short",
+      fingerprint: "e".repeat(64),
+      compose: (view) => ({
+        found: true,
+        decisionId: "hdec_short",
+        state: "SUPERSEDED",
+        applicable: false,
+        fingerprint: "e".repeat(64),
+        sourceRef: "decision:hdec_short",
+        ...view,
+      }),
+    });
+    expect(page.coverage).not.toBe("DENIED");
+    expect(page.applicable).toBe(false);
+    expect(page.state).toBe("SUPERSEDED");
+    expect(String(page.excerpt).length).toBeGreaterThan(0);
+    expect(String(page.excerpt).length).toBeLessThanOrEqual(8);
+    expect(budget.remainingChars).toBeLessThan(300_000);
+  });
+
+  it("reconstructs a text from successive pages without a gap", () => {
+    const budget = createSharedToolBudget({
+      maxProviderCalls: 8,
+      maxD4ToolCalls: 50,
+      maxGitToolCalls: 100,
+      wallClockMs: 600_000,
+      maxD4CharsReturned: 300_000,
+    });
+    const text = "abcdefghij".repeat(20);
+    let offset = 0;
+    let gathered = "";
+    for (let step = 0; step < 30 && offset < text.length; step += 1) {
+      const page = settleTextConsultation({
+        budget,
+        content: text,
+        offset,
+        maxChars: 25,
+        sourceRef: "decision:hdec_pages",
+        fingerprint: "f".repeat(64),
+        compose: (view) => ({ sourceRef: "decision:hdec_pages", fingerprint: "f".repeat(64), ...view }),
+      });
+      expect(page.coverage).not.toBe("DENIED");
+      gathered += String(page.excerpt);
+      if (page.nextCharOffset == null) break;
+      expect(page.nextCharOffset).toBe(offset + String(page.excerpt).length);
+      offset = page.nextCharOffset as number;
+    }
+    expect(gathered).toBe(text);
+  });
 });

 describe("ordinary consultation exposure", () => {
@@ -106,6 +237,20 @@ describe("ordinary consultation exposure", () => {
       grantKeys: [],
     });
     expect(extension.name).toBe("request_consultation_extension");
+    expect(specialistToolNames("documents", [])).not.toContain("request_consultation_extension");
+    expect(specialistToolNames("documents", ["doc"])).not.toContain("read_project_decision");
+    expect(specialistToolNames("git_read", [])).not.toContain("list_project_realizations");
+    const journal = createToolSourceJournal();
+    const recorded = settleTextConsultation({
+      content: "orientation retenue",
+      sourceRef: "trajectory:trj_1@1",
+      fingerprint: "d".repeat(64),
+      compose: (view) => ({ status: "RETAINED", sourceRef: "trajectory:trj_1@1", ...view }),
+      budget: undefined,
+    });
+    expect(recorded.coverage).toBe("COMPLETE");
+    expect(recorded.status).toBe("RETAINED");
+    expect(journal.entries).toHaveLength(0);
   });

   it("keeps a historical decision distinct from an applicable one", () => {
```
