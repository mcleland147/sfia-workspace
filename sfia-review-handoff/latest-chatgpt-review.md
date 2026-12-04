# SFIA STUDIO NEXT — REVIEW PACK FULL

Cycle : 8 — Delivery / implémentation
Profil : Critical
Typologie : EVOL
Méthode : SFIA v2.6
Date locale : 2026-12-04 05:25 CET
Jalon : R5 IN PROGRESS
Macro-lot : ML5 OPEN
Capacité : qualification intégrée du socle mono-agent
Capacité suivante : délégation — non commencée
Classe : NO RELEASE
Version : 0.0.0-dev
NO RELEASE. NOT ADOPTED.

Verdict : READY FOR REVIEW — INTEGRATED TECHNICAL CANDIDATE

Ce verdict n'est pas une réception du socle, pas un GO LIVE, pas un GO délégation, pas une bascule DEV et pas une livraison produit.

---

## 1. Contexte

Morris a autorisé la poursuite après la revue du snapshot `d5b38561`. Les travaux locaux sont conservés. Le gate mono-agent n'est pas franchi. Ce cycle raccorde le garde, le comptage, la réserve et le parcours `generateNoraReply` du SDK réel sous transport substitué. Il construit le candidat dans un répertoire isolé.

## 2. Git Truth Check

Entrée observée :

- branche produit `fix/next-cognitive-investigation-efficiency`
- HEAD `72509f5a51315a04254708654a8a5f799d8459c3`
- origin/main et merge-base `d0544f44d8d9676dbe04682948f6daf90ec3a6a7`
- snapshot d'entrée `d5b38561df1361f97c1eac04523d6d0b4e254b35`
- arbre `35a9e3a39a5216ecc9de856f9b63aad8f7a22692`
- arbre web `3fdb40ea3cfe8f6ba227f8b703e78171f57048b1`
- handoff d'entrée `80533909e1aa34e39914d26b63b79c53188213a1`
- blob `16c9ed21b44de041890fa3cdce0e9cc5ee3ebc9e`
- SDK `@openai/agents` 0.21.0
- index vide
- les 19 blobs du snapshot d'entrée correspondaient au worktree avant modification

Sortie :

- HEAD produit inchangé
- index vide
- aucun commit produit
- DEV `127.0.0.1:3100` PID 6952, build servi `WbRA397NzCIeK0Hi_0fLt`
- RECETTE `127.0.0.1:3200` PID 96312

## 3. Constats d'entrée et résolution

1. Le commit, le release et l'état incertain d'un `input_tokens_count` passaient par `settleCognitiveEmission`.
   Corrigé : ces trois opérations ne règlent plus le garde quand le type est `http.input_tokens_count`.
   Preuve : `cognitive-resource-guard.test.ts`, le créneau de génération reste à 1 après commit, release et incertain du comptage, puis revient à 0 seulement quand la génération est libérée.

2. La protection prévisionnelle n'existait que si les deux bornes étaient présentes, et une borne absente était traitée comme un contrôle sauté.
   Corrigé : l'entrée opposable est le jeton natif, pas l'estimation de longueur. Si une borne manque, le motif est `COGNITIVE_BOUNDS_UNAVAILABLE`. Les deux bornes présentes sont additionnées avant l'émission.

3. La réserve était jugée sur le solde avant l'émission.
   Corrigé : si le solde moins l'entrée native et la sortie demandée entrerait dans les 12 000 tokens, l'émission est refusée `RESTITUTION_RESERVE_HELD` avant contact. La valeur 12 000 n'est pas changée.

4. Les preuves à 9 et 32 tours ne passaient pas par `generateNoraReply` et ne liaient pas le garde.
   Corrigé par quatre tests qui appellent `generateNoraReply`, le SDK 0.21.0, la frontière et le garde. Luna medium est le modèle admis par `buildCognitivePolicy`. `maxTurns` observé dans l'événement produit est 32. Arrêt naturel à 9 réponses avec qualification `QUALIFIED`. Boucle arrêtée à 32 réponses, qualification `UNAVAILABLE`, texte de limite technique. Réserve : 0 réponse de génération.

5. La restitution technique n'était pas reconnue quand le SDK enveloppait l'erreur.
   Corrigé : `categorizeProviderError` lit la chaîne `cause` et classe `RESTITUTION_RESERVE_HELD`. Le texte produit est celui de `composeTechnicalBoundaryReply`. Ce n'est pas une synthèse cognitive supplémentaire. Niveau B, pas niveau A.

6. Le garde provisoire à zéro ne reportait pas le probe non réutilisé.
   Corrigé : `carryUnconsumedProbeResources` ajoute une fois les tokens connus d'un probe vivant non consommé, et marque l'inconnu sans le remplacer par zéro. Un probe déjà consommé n'est pas ajouté une seconde fois.

7. `noteCognitiveEmissionOpened` était appelé avant les refus de campagne.
   Corrigé : l'ouverture du créneau est après les refus de campagne et seulement si l'admission cognitive réussit. Un refus HTTP de campagne laisse `inFlight` à 0.

## 4. Preuves exécutées

- `cognitive-resource-guard.test.ts` : 14 tests, dont borne absente, réserve prévisionnelle, comptage, incertain, refus de campagne, report du probe.
- `native-nora-integrated.integration.test.ts` : demande simple, qualification `QUALIFIED`, garde vu pendant le fetch, modèle `gpt-6-luna`, effort medium, réponses strictement sous 32.
- `native-nora-integrated-long.integration.test.ts` : 9 réponses de génération, outil produit `search_project_resources`, qualification `QUALIFIED`.
- `native-nora-integrated-limit.integration.test.ts` : 32 réponses, catégorie `max_turns`, texte de limite technique, pas de `workDisposition`.
- `native-nora-integrated-reserve.integration.test.ts` : 0 génération, catégorie `restitution_reserve`.
- Build isolé Next.js 15.5.29 dans `/tmp/sfia-next-integrated-build`. Compilation et contrôle de types réussis. BUILD_ID `49ZlgurZlXOPS-d-cWuw3`.
- Ce build a répondu HTTP 200 sur `http://127.0.0.1:3199/login`, puis le processus a été arrêté. Le port 3199 n'écoute plus.
- Le build servi reste `WbRA397NzCIeK0Hi_0fLt`. PID 6952 inchangé.

## 5. Validations non exécutées

- PostgreSQL d'intégration de la persistance, de la reprise et de D7 : non rejoué.
- Parcours navigateur `ensemble05-r05-cognitive-recovery`, `ensemble05-travail-nora`, `ensemble07-browser-continuity` : non rejoués. Le GET `/login` ne qualifie pas la conduite.
- `runNoraCognitiveTurn` complet, avec probe, rattachement et checkpoint PostgreSQL : non exécuté. Le report du probe est prouvé par la fonction pure et son branchement dans le producteur de segment.
- Aucun appel OpenAI facturable.

## 6. Limites

Les plafonds D4, Git, durée et caractères opérationnels sont inchangés. Le profil de test observé dans les logs est `TEST_BOUNDARY` parce que l'environnement de test porte déjà ce type de profil. Le plafond expérimental 32 vient de `SFIA_EXPERIMENTAL_SDK_MAX_TURNS=32` dans le test seulement. Le processus DEV ne l'a pas.

La restitution sous contrainte démontrée est technique : limite explicite, pas une nouvelle génération de synthèse dans la réserve. Une génération cognitive de restitution qui tiendrait dans le reste n'est pas ouverte par ce cycle.

Un fichier `.sfia-evidence/live-campaign-state.json` présent avant les tests, identifiant `g-live-env-test`, pid 81536, protection vraie, n'est plus sur le disque après la course des resets de test. Ce pid n'est pas le DEV 6952. Le serveur DEV n'a pas été redémarré. Les compteurs de cette enveloppe de test n'ont pas été reconstruits.

## 7. Build

- répertoire `/tmp/sfia-next-integrated-build`
- sources du candidat, `node_modules` lié, pas de `.env`
- BUILD_ID `49ZlgurZlXOPS-d-cWuw3`
- smoke `127.0.0.1:3199` arrêté
- servi : `WbRA397NzCIeK0Hi_0fLt`, PID 6952, port 3100
- RECETTE : PID 96312, port 3200

## 8. DEV REVIEW SNAPSHOT

Verdict : DEV REVIEW SNAPSHOT PUBLISHED — REMOTE VERIFIED

- branche `sfia/next-dev-review`
- SHA `722ae75516721af712f4add1f82469f616c4dbd9`
- parent `d5b38561df1361f97c1eac04523d6d0b4e254b35`
- arbre `35c6dfbf8a7f694aae50c6184cd284fa55357e48`
- arbre web `cf16cc24656584f717c3e54e6d6a6325344f7df2`
- base produit `72509f5a51315a04254708654a8a5f799d8459c3`
- delta depuis `d5b38561` : 10 fichiers, +966 / −53
- cumul depuis `72509f5a` : 23 fichiers, +1819 / −200
- les 10 blobs du delta correspondent au worktree
- pas de secret, pas de `.env`, pas de `node_modules`, pas de `.next`

Le build isolé `49ZlgurZlXOPS-d-cWuw3` a été produit depuis ces sources. Il n'est pas le runtime servi.

## 9. Décisions Morris encore ouvertes

1. Recevoir ou non le socle après revue. La délégation attend cette réception.
2. Adopter ou non 32 comme plafond opérationnel. Ce cycle ne l'adopte pas.
3. Autoriser ou non une bascule DEV et une campagne LIVE bornée.
4. Les plafonds D4, Git, durée et caractères restent. Aucun chiffre nouveau n'est proposé.
5. Dire si l'enveloppe de test `g-live-env-test` doit être reconstituée. Ses compteurs ne sont plus sur le disque.

## 10. Fake / Real

Transport substitué. Parité : `generateNoraReply`, admission, garde, qualification structurée du produit, outil D4 réel, frontière HTTP. Le jugement de Nora, la latence, la consommation facturée et les données réelles ne sont pas exercés.

Niveau atteint : déterministe sur le parcours d'adaptateur, le garde et le build isolé.
Niveau non atteint : service de conversation persistant, navigateur cognitif, REAL, END-TO-END REAL.

DETERMINISTIC PROVEN n'implique pas READY FOR REAL.

## 11. Instruction à ChatGPT

Avant de répondre à Morris, consulter les deux publications.

SOURCE 1 — `sfia/review-handoff`, fichier `sfia-review-handoff/latest-chatgpt-review.md`.

SOURCE 2 — `sfia/next-dev-review`, SHA `722ae75516721af712f4add1f82469f616c4dbd9`.

Lire les fichiers modifiés. Distinguer la preuve d'adaptateur, le build isolé `49ZlgurZlXOPS-d-cWuw3` et le runtime servi `WbRA397NzCIeK0Hi_0fLt`. Aucun passage au LIVE, à la délégation ou à la publication produit.

## 12. Diff utile des fichiers source modifiés

Le diff suivant est `d5b38561` vers `722ae755` pour les trois fichiers de conduite. Il est le contenu modifié, pas un résumé.

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 30f0bb1f..209440b7 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -114,6 +114,8 @@ export type NoraGenerateInput = {
     inputTokens?: number | null;
     outputTokens?: number | null;
     segmentCalls?: number | null;
+    unknownUnreconciled?: boolean;
+    partialUnreconciled?: boolean;
   } | null;
   segmentIndex?: number | null;
   /**
@@ -289,14 +291,40 @@ export function noraFixtureFlagsOutsideDev(): boolean {
   return fixtureFlagsRequested() && !isDevLane();
 }

+function errorChainText(err: unknown): { text: string; name: string } {
+  const parts: string[] = [];
+  const names: string[] = [];
+  const seen = new Set<unknown>();
+  let current: unknown = err;
+  while (current && typeof current === "object" && !seen.has(current) && parts.length < 6) {
+    seen.add(current);
+    if (current instanceof Error) {
+      names.push(current.name);
+      parts.push(current.message);
+      const coded = current as Error & { reasonCode?: unknown; reason?: unknown };
+      if (typeof coded.reasonCode === "string") parts.push(coded.reasonCode);
+      if (typeof coded.reason === "string") parts.push(coded.reason);
+      current = current.cause;
+      continue;
+    }
+    break;
+  }
+  if (parts.length === 0) parts.push(String(err));
+  return {
+    text: parts.join("\n"),
+    name: names.find((item) => item === "ProviderEmissionRefusedError") ?? names[0] ?? "",
+  };
+}
+
 /** Map technical errors to safe categories — never leak provider/raw text. */
 export function categorizeProviderError(err: unknown): {
   category: string;
   interrupted: boolean;
   preContactLikely: boolean;
 } {
-  const msg = err instanceof Error ? err.message : String(err);
-  const errName = err instanceof Error ? err.name : "";
+  const chained = errorChainText(err);
+  const msg = chained.text;
+  const errName = chained.name;
   // Include "timed out" (ModelTimeoutError) — contiguous "timeout" alone misses it.
   const interrupted = /abort|timeout|timed\s*out|AbortError/i.test(msg);
   // Only treat as pre-contact when clearly local/config before network.
@@ -305,11 +333,16 @@ export function categorizeProviderError(err: unknown): {
       msg,
     ) && !/fetch|network|ECONN|socket|HTTP|429|500|502|503/i.test(msg);
   let category = "PROVIDER_ERROR";
+  const cognitiveToken = msg.match(
+    /COGNITIVE_[A-Z0-9_]+|GLOBAL_[A-Z0-9_]+|RESTITUTION_RESERVE_HELD/,
+  )?.[0];
   if (interrupted) category = "PROVIDER_INTERRUPTED";
   else if (/MaxTurnsExceeded/i.test(errName) || /max(?:imum)? turns/i.test(msg)) {
     category = "max_turns";
-  } else if (/RESTITUTION_RESERVE_HELD/.test(msg)) {
+  } else if (cognitiveToken === "RESTITUTION_RESERVE_HELD") {
     category = "restitution_reserve";
+  } else if (cognitiveToken) {
+    category = cognitiveToken.toLowerCase();
   } else if (
     // UAT-03: Agents SDK uses "Invalid output type" (space) — must match, not only output_type.
     /json.?schema|invalid schema|invalid output type|schema validation|structured output|response_format|output[_\s]?type|unsupported.*schema|ZodError|failed schema/i.test(
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
index 716036da..108c7b2e 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/provider-emission-frontier.ts
@@ -1430,6 +1430,8 @@ export function bindCognitiveResourceGuard(input: {
   inputTokens?: number | null;
   outputTokens?: number | null;
   segmentCalls?: number | null;
+  unknownUnreconciled?: boolean;
+  partialUnreconciled?: boolean;
 } | null): CognitiveResourceGuard | null {
   const s = als.getStore();
   if (!s) return null;
@@ -1441,14 +1443,16 @@ export function bindCognitiveResourceGuard(input: {
   if (s.cognitiveGuard) {
     s.cognitiveGuard.committedTokens = Math.max(s.cognitiveGuard.committedTokens, committed);
     s.cognitiveGuard.segmentCalls = Math.max(s.cognitiveGuard.segmentCalls, segmentCalls);
+    if (input?.unknownUnreconciled) s.cognitiveGuard.unknownUnreconciled = true;
+    if (input?.partialUnreconciled) s.cognitiveGuard.partialUnreconciled = true;
     return s.cognitiveGuard;
   }
   const guard: CognitiveResourceGuard = {
     committedTokens: committed,
     measuredThisRun: 0,
     inFlight: 0,
-    unknownUnreconciled: false,
-    partialUnreconciled: false,
+    unknownUnreconciled: input?.unknownUnreconciled === true,
+    partialUnreconciled: input?.partialUnreconciled === true,
     restitutionSpent: false,
     reevalNoted: false,
     maxTokens: limits.maxTokens,
@@ -1465,6 +1469,27 @@ export function currentCognitiveResourceGuard(): CognitiveResourceGuard | null {
   return als.getStore()?.cognitiveGuard ?? null;
 }

+function opposableTokenBound(value: number | null | undefined): number | null {
+  if (value == null || !Number.isFinite(value) || value < 0) return null;
+  return Math.floor(value);
+}
+
+/**
+ * Provider-native input already stamped on the emission.
+ * A local body-length estimate is not an opposable bound.
+ */
+function nativeInputTokenBound(
+  body: Record<string, unknown> | null,
+): number | null {
+  if (!body) return null;
+  return opposableTokenBound(
+    Number(
+      (body as { sfia_native_input_tokens?: unknown }).sfia_native_input_tokens ??
+        NaN,
+    ),
+  );
+}
+
 function admitCognitiveResourceEmission(
   kind: EmissionAttemptKind | undefined,
   bounds: { input: number | null; output: number | null },
@@ -1494,17 +1519,38 @@ function admitCognitiveResourceEmission(
   const remaining = Number.isFinite(guard.maxTokens)
     ? guard.maxTokens - used
     : Number.POSITIVE_INFINITY;
-  const reserved =
-    bounds.input != null && bounds.output != null ? bounds.input + bounds.output : null;
-  if (reserved != null && Number.isFinite(guard.maxTokens) && used + reserved > guard.maxTokens) {
-    return { ok: false, reason: "GLOBAL_TOKEN_BUDGET_EXHAUSTED" };
-  }
-  // The reserve is not a free last tool call. Hold it for a local restitution.
+  const inputBound = opposableTokenBound(bounds.input);
+  const outputBound = opposableTokenBound(bounds.output);
+  // Already inside the reserve: no further consultation.
   if (used > 0 && remaining <= guard.reserve) {
     guard.restitutionSpent = true;
     return { ok: false, reason: "RESTITUTION_RESERVE_HELD" };
   }
-  return { ok: true };
+  if (inputBound != null && outputBound != null) {
+    const predicted = inputBound + outputBound;
+    if (Number.isFinite(guard.maxTokens) && used + predicted > guard.maxTokens) {
+      return { ok: false, reason: "GLOBAL_TOKEN_BUDGET_EXHAUSTED" };
+    }
+    // Anticipate the balance after this emission. Do not spend the reserve
+    // on a consultation that would leave no room for a restitution.
+    if (used > 0 && remaining - predicted <= guard.reserve) {
+      guard.restitutionSpent = true;
+      return { ok: false, reason: "RESTITUTION_RESERVE_HELD" };
+    }
+    return { ok: true };
+  }
+  const known = (inputBound ?? 0) + (outputBound ?? 0);
+  if (inputBound != null || outputBound != null) {
+    if (Number.isFinite(guard.maxTokens) && used + known > guard.maxTokens) {
+      return { ok: false, reason: "GLOBAL_TOKEN_BUDGET_EXHAUSTED" };
+    }
+    if (used > 0 && remaining - known <= guard.reserve) {
+      guard.restitutionSpent = true;
+      return { ok: false, reason: "RESTITUTION_RESERVE_HELD" };
+    }
+  }
+  // A missing side is not zero and does not skip the ceiling.
+  return { ok: false, reason: "COGNITIVE_BOUNDS_UNAVAILABLE" };
 }

 function noteCognitiveEmissionOpened(): void {
@@ -1513,14 +1559,24 @@ function noteCognitiveEmissionOpened(): void {
   guard.inFlight += 1;
 }

-function settleCognitiveEmission(measure: {
-  input: number | null;
-  output: number | null;
-} | "released"): void {
+function settleCognitiveEmission(
+  measure:
+    | {
+        input: number | null;
+        output: number | null;
+      }
+    | "released"
+    | "uncertain",
+): void {
   const guard = store().cognitiveGuard;
   if (!guard) return;
   guard.inFlight = Math.max(0, guard.inFlight - 1);
   if (measure === "released") return;
+  if (measure === "uncertain") {
+    // Contact may have consumed tokens. That is not a measured zero.
+    guard.unknownUnreconciled = true;
+    return;
+  }
   const inputKnown = measure.input != null && Number.isFinite(measure.input);
   const outputKnown = measure.output != null && Number.isFinite(measure.output);
   if (inputKnown) guard.measuredThisRun += Math.max(0, measure.input ?? 0);
@@ -1651,7 +1707,7 @@ export function reserveHttpEmission(input: {
     // Operational path without campaign: track attempt; token fields are estimates only.
     // The cognitive-work ceiling still applies when a guard is bound.
     const cognitive = admitCognitiveResourceEmission(input.kind, {
-      input: demonstrableInputTokenBound(bodyJson),
+      input: nativeInputTokenBound(bodyJson),
       output: demonstrableOutputTokenBound(bodyJson),
     });
     if (!cognitive.ok) {
@@ -1694,21 +1750,6 @@ export function reserveHttpEmission(input: {
     };
   }

-  if ((input.kind ?? "http.responses") !== "http.input_tokens_count") {
-    const cognitive = admitCognitiveResourceEmission(input.kind, {
-      input: demonstrableInputTokenBound(bodyJson),
-      output: demonstrableOutputTokenBound(bodyJson),
-    });
-    if (!cognitive.ok) {
-      return {
-        ok: false,
-        reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
-        reason: cognitive.reason,
-      };
-    }
-    noteCognitiveEmissionOpened();
-  }
-
   if (campaign.required === false && campaign.maxHttpAttempts === 0) {
     // Explicit unlimited test campaign — still track.
   }
@@ -1966,6 +2007,19 @@ export function reserveHttpEmission(input: {
     };
   }

+  const cognitive = admitCognitiveResourceEmission(emissionKind, {
+    input: inputBoundKind === "native" ? reservedInput : nativeInputTokenBound(bodyJson),
+    output: isResponsesGeneration ? reservedOutput : demonstrableOutputTokenBound(bodyJson),
+  });
+  if (!cognitive.ok) {
+    return {
+      ok: false,
+      reasonCode: "CAMPAIGN_ENVELOPE_EXHAUSTED",
+      reason: cognitive.reason,
+    };
+  }
+  noteCognitiveEmissionOpened();
+
   campaign.httpAttemptsReserved += 1;
   if (familyBudget) {
     familyBudget.reserved += 1;
@@ -2060,18 +2114,22 @@ export function commitProviderEmission(reservation: {
     return;
   }
   rec.state = "COMMITTED";
-  settleCognitiveEmission({
-    input:
-      reservation.measuredInputTokens != null &&
-      Number.isFinite(reservation.measuredInputTokens)
-        ? reservation.measuredInputTokens
-        : null,
-    output:
-      reservation.measuredOutputTokens != null &&
-      Number.isFinite(reservation.measuredOutputTokens)
-        ? reservation.measuredOutputTokens
-        : null,
-  });
+  // A token count is not a generation. Settling it would decrement another
+  // slot or invent an unknown generation usage.
+  if (rec.kind !== "http.input_tokens_count") {
+    settleCognitiveEmission({
+      input:
+        reservation.measuredInputTokens != null &&
+        Number.isFinite(reservation.measuredInputTokens)
+          ? reservation.measuredInputTokens
+          : null,
+      output:
+        reservation.measuredOutputTokens != null &&
+        Number.isFinite(reservation.measuredOutputTokens)
+          ? reservation.measuredOutputTokens
+          : null,
+    });
+  }
   const campaign = s.campaign;
   if (campaign && rec.campaignId === campaign.campaignId) {
     if (rec.kind === "http.input_tokens_count") {
@@ -2130,7 +2188,9 @@ export function releaseProviderEmission(reservation: {
   if (!rec) return;
   if (rec.state !== "RESERVED") return; // cannot release consumed
   rec.state = "RELEASED";
-  settleCognitiveEmission("released");
+  if (rec.kind !== "http.input_tokens_count") {
+    settleCognitiveEmission("released");
+  }
   const campaign = s.campaign;
   if (campaign && rec.campaignId === campaign.campaignId) {
     if (rec.kind === "http.input_tokens_count") {
@@ -2173,6 +2233,9 @@ export function markProviderEmissionUncertain(reservation: {
   if (rec.state === "COMMITTED" || rec.state === "UNCERTAIN") return;
   if (rec.state === "RELEASED") return;
   rec.state = "UNCERTAIN";
+  if (rec.kind !== "http.input_tokens_count") {
+    settleCognitiveEmission("uncertain");
+  }
   const campaign = s.campaign;
   if (campaign && rec.campaignId === campaign.campaignId) {
     // Unknown consumption ≠ free — keep reservation, count as observed emission.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
index 127ada8a..a2467550 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/run-nora-cognitive-turn.ts
@@ -125,6 +125,61 @@ function usageFromReply(reply: NoraGenerateResult): {
   };
 }

+/**
+ * A probe that is not reused as the segment reply must still count once
+ * against the work. A consumed probe is left to that reply's own usage.
+ * Unknown contact is not entered as zero.
+ */
+export function carryUnconsumedProbeResources(input: {
+  workInputTokens: number;
+  workOutputTokens: number;
+  workSegmentCalls: number;
+  probeContacted: boolean;
+  probeConsumed: boolean;
+  probeInputTokens: number | null;
+  probeOutputTokens: number | null;
+}): {
+  inputTokens: number;
+  outputTokens: number;
+  segmentCalls: number;
+  unknownUnreconciled: boolean;
+  partialUnreconciled: boolean;
+  addedInputTokens: number;
+  addedOutputTokens: number;
+} {
+  const base = {
+    inputTokens: Math.max(0, input.workInputTokens || 0),
+    outputTokens: Math.max(0, input.workOutputTokens || 0),
+    segmentCalls: Math.max(0, input.workSegmentCalls || 0),
+    unknownUnreconciled: false,
+    partialUnreconciled: false,
+    addedInputTokens: 0,
+    addedOutputTokens: 0,
+  };
+  if (!input.probeContacted || input.probeConsumed) return base;
+  const inKnown =
+    typeof input.probeInputTokens === "number" &&
+    Number.isFinite(input.probeInputTokens);
+  const outKnown =
+    typeof input.probeOutputTokens === "number" &&
+    Number.isFinite(input.probeOutputTokens);
+  if (!inKnown && !outKnown) {
+    return { ...base, unknownUnreconciled: true };
+  }
+  const addedInputTokens = inKnown ? Math.max(0, input.probeInputTokens as number) : 0;
+  const addedOutputTokens = outKnown
+    ? Math.max(0, input.probeOutputTokens as number)
+    : 0;
+  return {
+    ...base,
+    inputTokens: base.inputTokens + addedInputTokens,
+    outputTokens: base.outputTokens + addedOutputTokens,
+    addedInputTokens,
+    addedOutputTokens,
+    partialUnreconciled: !(inKnown && outKnown),
+  };
+}
+
 /**
  * C18 — merge determining questions from structured qualification only.
  * Never invent ANSWERED from user prose or absence of clarifications[].
@@ -1820,6 +1875,15 @@ export async function runNoraCognitiveTurn(
           },
         };
       }
+      let probeCarry = carryUnconsumedProbeResources({
+        workInputTokens: work.resources.inputTokens ?? 0,
+        workOutputTokens: work.resources.outputTokens ?? 0,
+        workSegmentCalls: work.resources.segmentCalls ?? 0,
+        probeContacted: false,
+        probeConsumed: true,
+        probeInputTokens: null,
+        probeOutputTokens: null,
+      });
       if (probeReply && segmentIndex === 0 && !probeConsumed && !hasPriorAcquis) {
         probeConsumed = true;
         reply = probeReply;
@@ -1841,6 +1905,16 @@ export async function runNoraCognitiveTurn(
         // FinOps / reallocation trace: use work-level ordinal (segmentCalls), not the
         // per-invocation local segmentIndex which resets to 0 on each product turn.
         const workSegmentOrdinal = work.resources.segmentCalls ?? 0;
+        const probeUsage = probeReply ? usageFromReply(probeReply) : null;
+        probeCarry = carryUnconsumedProbeResources({
+          workInputTokens: work.resources.inputTokens ?? 0,
+          workOutputTokens: work.resources.outputTokens ?? 0,
+          workSegmentCalls: work.resources.segmentCalls ?? 0,
+          probeContacted: probeReply?.mode === "openai-agents-sdk-live",
+          probeConsumed: false,
+          probeInputTokens: probeUsage?.inputTokens ?? null,
+          probeOutputTokens: probeUsage?.outputTokens ?? null,
+        });
         const knowledgeForSegment = resolveContinuationKnowledgeSnippets(
           conductorKnowledgeSnippets,
           { useContinuation, hasPriorAcquis },
@@ -1879,9 +1953,13 @@ export async function runNoraCognitiveTurn(
           cognitiveWorkId: work.id,
           segmentIndex: workSegmentOrdinal,
           workResources: {
-            inputTokens: work.resources.inputTokens,
-            outputTokens: work.resources.outputTokens,
-            segmentCalls: work.resources.segmentCalls,
+            inputTokens: probeCarry.inputTokens,
+            outputTokens: probeCarry.outputTokens,
+            segmentCalls: probeCarry.segmentCalls,
+            unknownUnreconciled:
+              probeCarry.unknownUnreconciled ||
+              (work.resources.limits ?? []).includes("COGNITIVE_USAGE_UNRECONCILED"),
+            partialUnreconciled: probeCarry.partialUnreconciled,
           },
           continuityStudio: buildStudioContinuityFromWork(
             work,
@@ -2022,8 +2100,14 @@ export async function runNoraCognitiveTurn(
         technicalFailure,
         technicalBoundary,
         resourcesDelta: {
-          inputTokens: usage.inputTokens,
-          outputTokens: usage.outputTokens,
+          inputTokens:
+            usage.inputTokens == null && probeCarry.addedInputTokens === 0
+              ? null
+              : (usage.inputTokens ?? 0) + probeCarry.addedInputTokens,
+          outputTokens:
+            usage.outputTokens == null && probeCarry.addedOutputTokens === 0
+              ? null
+              : (usage.outputTokens ?? 0) + probeCarry.addedOutputTokens,
           reasoningTokens: usage.reasoningTokens,
           // cachedInputTokens in limits only — do not double-count in token budget
           cacheTokens: usage.cachedInputTokens,
@@ -2037,6 +2121,9 @@ export async function runNoraCognitiveTurn(
               reply.toolOperations.webRead
             : undefined,
           limits: [
+            ...(probeCarry.unknownUnreconciled || probeCarry.partialUnreconciled
+              ? ["COGNITIVE_USAGE_UNRECONCILED"]
+              : []),
             ...(usage.inputTokens == null ? ["USAGE_TOKENS_UNKNOWN"] : []),
             ...(usage.reasoningTokens == null
               ? ["REASONING_TOKENS_UNVERIFIED"]
```

## 13. Fichiers de test créés

Les clés sont des fixtures de test, pas la clé DEV.

### Fichier créé : web/tests/unit/native-nora-integrated.integration.test.ts

```ts
/**
 * Nora generate path, real Agents SDK, substituted transport, cognitive guard.
 * Not an operational 32-turn policy and not a LIVE call.
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { generateNoraReply } from "@/domains/conversation/nora-adapter";
import {
  beginCampaignEnvelope,
  currentCognitiveResourceGuard,
  ensureFrontierOpenAIClientInstalled,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-native-nora-integrated-cccc";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const CAMPAIGN_FILE = ".sfia-evidence/live-campaign-state.json";

const QUALIFICATION = {
  schemaVersion: "ml4c-sem-qual-v1",
  status: "QUALIFIED",
  goal: "Saluer le Pilote",
  projectIntention: "",
  desiredOutcome: "Une phrase de salutation",
  initialScope: "",
  proposedProjectName: "",
  intents: [],
  replyDraft: "Bonjour. La demande simple est traitée.",
  workDisposition: "COMPLETE",
  investigationSufficiency: "SUFFICIENT",
  cognitiveProfileHint: "simple",
};

function jsonResponse(body: unknown): Response {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

function messageResponse(id: string, text: string): Response {
  return jsonResponse({
    id,
    object: "response",
    status: "completed",
    model: "gpt-6-luna",
    output: [
      {
        type: "message",
        role: "assistant",
        content: [{ type: "output_text", text }],
      },
    ],
    output_text: text,
    usage: { input_tokens: 48, output_tokens: 24 },
  });
}

describe("Nora generate under the experimental ceiling", () => {
  const savedCampaign = existsSync(CAMPAIGN_FILE) ? readFileSync(CAMPAIGN_FILE) : null;

  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
    if (savedCampaign) writeFileSync(CAMPAIGN_FILE, savedCampaign);
  });

  it("qualifies a simple request through generateNoraReply with the guard bound", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      const prev = { ...process.env };
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
        SFIA_EXPERIMENTAL_SDK_MAX_TURNS: "32",
      });
      delete process.env.STUDIO_E2E;
      delete process.env.STUDIO_FORCE_NORA_FIXTURE;
      delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
      delete process.env.SFIA_G_LIVE_API;
      delete process.env.SFIA_G_WEB_PUBLIC;
      try {
        beginCampaignEnvelope({
          campaignId: "integrated-native-foundation",
          required: true,
          requireNativeInputBound: true,
          maxHttpAttempts: 40,
          maxInputTokenCountAttempts: 80,
          maxInputTokens: 600_000,
          maxOutputTokens: 60_000,
          maxInputTokensPerRequest: 100_000,
          maxOutputTokensPerRequest: 10_000,
        });
        let responses = 0;
        let counts = 0;
        let guardSeen = false;
        let requestedModel = "";
        const transport = (async (input: RequestInfo | URL, init?: RequestInit) => {
          const url = String(input);
          if (currentCognitiveResourceGuard()) guardSeen = true;
          if (url.includes("/input_tokens")) {
            counts += 1;
            return jsonResponse({
              object: "response.input_tokens",
              input_tokens: 48,
            });
          }
          responses += 1;
          try {
            const body = JSON.parse(String(init?.body ?? "{}")) as { model?: string };
            if (body.model) requestedModel = body.model;
          } catch {
            /* body already counted by the frontier */
          }
          return messageResponse(`resp_simple_${responses}`, JSON.stringify(QUALIFICATION));
        }) as typeof fetch;
        await ensureFrontierOpenAIClientInstalled({
          forceReinstall: true,
          fetch: transport,
          maxRetries: 0,
        });
        const policy = buildCognitivePolicy("Dis bonjour en une phrase.");
        expect(policy.modelRequested).toBe("gpt-6-luna");
        expect(policy.effortRequested).toBe("medium");
        const result = await generateNoraReply({
          userText: "Dis bonjour en une phrase.",
          contextSnippets: [],
          policyOverride: policy,
          workResources: { inputTokens: 0, outputTokens: 0, segmentCalls: 0 },
        });
        expect(guardSeen).toBe(true);
        expect(counts).toBeGreaterThan(0);
        expect(responses).toBeGreaterThan(0);
        expect(responses).toBeLessThan(32);
        expect(requestedModel).toBe("gpt-6-luna");
        expect(result.modelRequested).toBe("gpt-6-luna");
        expect(result.qualification.status).toBe("QUALIFIED");
        expect(result.content).toContain("Bonjour");
        expect(result.qualification.workDisposition).toBe("COMPLETE");
      } finally {
        for (const key of Object.keys(process.env)) {
          if (!(key in prev)) delete process.env[key];
        }
        Object.assign(process.env, prev);
      }
    });
  });

});
```

### Fichier créé : web/tests/unit/native-nora-integrated-long.integration.test.ts

```ts
/**
 * More than eight SDK turns through generateNoraReply.
 * Own file so the Agents SDK client is not reused from another test.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { generateNoraReply } from "@/domains/conversation/nora-adapter";
import {
  beginCampaignEnvelope,
  currentCognitiveResourceGuard,
  ensureFrontierOpenAIClientInstalled,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-native-nora-long-dddddddd";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const CAMPAIGN_FILE = ".sfia-evidence/live-campaign-state.json";
const QUALIFICATION = {
  schemaVersion: "ml4c-sem-qual-v1",
  status: "QUALIFIED",
  goal: "Poursuivre après plusieurs tours",
  projectIntention: "",
  desiredOutcome: "Une synthèse",
  initialScope: "",
  proposedProjectName: "",
  intents: [],
  replyDraft: "Synthèse après neuf tours du parcours Nora.",
  workDisposition: "COMPLETE",
  investigationSufficiency: "SUFFICIENT",
};

describe("Nora generate past eight turns", () => {
  const savedCampaign = existsSync(CAMPAIGN_FILE) ? readFileSync(CAMPAIGN_FILE) : null;
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
    if (savedCampaign) writeFileSync(CAMPAIGN_FILE, savedCampaign);
  });

  it("returns a qualified synthesis before 32 turns", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      const prev = { ...process.env };
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
        SFIA_EXPERIMENTAL_SDK_MAX_TURNS: "32",
      });
      delete process.env.STUDIO_E2E;
      delete process.env.STUDIO_FORCE_NORA_FIXTURE;
      delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
      try {
        beginCampaignEnvelope({
          campaignId: "integrated-native-foundation-long",
          required: true,
          requireNativeInputBound: true,
          maxHttpAttempts: 80,
          maxInputTokenCountAttempts: 160,
          maxInputTokens: 600_000,
          maxOutputTokens: 500_000,
          maxInputTokensPerRequest: 100_000,
          maxOutputTokensPerRequest: 10_000,
        });
        let responses = 0;
        let guardSeen = false;
        const transport = (async (input: RequestInfo | URL) => {
          const url = String(input);
          if (currentCognitiveResourceGuard()) guardSeen = true;
          if (url.includes("/input_tokens")) {
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 48 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          responses += 1;
          const text =
            responses < 9
              ? ""
              : JSON.stringify(QUALIFICATION);
          const output =
            responses < 9
              ? [
                  {
                    type: "function_call",
                    call_id: `call_${responses}`,
                    name: "search_project_resources",
                    arguments: JSON.stringify({ query: "dossier" }),
                  },
                ]
              : [
                  {
                    type: "message",
                    role: "assistant",
                    content: [{ type: "output_text", text }],
                  },
                ];
          return new Response(
            JSON.stringify({
              id: `resp_long_${responses}`,
              object: "response",
              status: "completed",
              model: "gpt-6-luna",
              output,
              output_text: text,
              usage: { input_tokens: 48, output_tokens: 16 },
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        }) as typeof fetch;
        await ensureFrontierOpenAIClientInstalled({
          forceReinstall: true,
          fetch: transport,
          maxRetries: 0,
        });
        const result = await generateNoraReply({
          userText: "Investigation plus longue que huit tours.",
          contextSnippets: [],
          policyOverride: buildCognitivePolicy("Investigation plus longue que huit tours."),
          workResources: { inputTokens: 1_000, outputTokens: 200, segmentCalls: 1 },
          toolScope: {
            pilotId: "pilot_integrated_long",
            preparationId: "prep_integrated_long",
            projectId: "proj_integrated_long",
            operationId: "op_integrated_long",
          },
        });
        expect(responses).toBe(9);
        expect(result.qualification.status).toBe("QUALIFIED");
        expect(result.content).toContain("neuf tours");
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
```

### Fichier créé : web/tests/unit/native-nora-integrated-limit.integration.test.ts

```ts
/**
 * Abnormal loop and restitution hold through generateNoraReply.
 * Separate cases stay in one file only if each owns the SDK client.
 * This file runs the ceiling stop. The reserve case is beside it only
 * after the client is reinstalled; if order matters, keep one case.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { generateNoraReply } from "@/domains/conversation/nora-adapter";
import {
  beginCampaignEnvelope,
  ensureFrontierOpenAIClientInstalled,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-native-nora-limit-eeeeeeee";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const CAMPAIGN_FILE = ".sfia-evidence/live-campaign-state.json";

describe("Nora generate SDK ceiling", () => {
  const savedCampaign = existsSync(CAMPAIGN_FILE) ? readFileSync(CAMPAIGN_FILE) : null;
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
    if (savedCampaign) writeFileSync(CAMPAIGN_FILE, savedCampaign);
  });

  it("stops the abnormal loop at 32 substituted responses", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      const prev = { ...process.env };
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
        SFIA_EXPERIMENTAL_SDK_MAX_TURNS: "32",
      });
      delete process.env.STUDIO_E2E;
      delete process.env.STUDIO_FORCE_NORA_FIXTURE;
      delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
      try {
        beginCampaignEnvelope({
          campaignId: "integrated-native-foundation-loop",
          required: true,
          requireNativeInputBound: true,
          maxHttpAttempts: 80,
          maxInputTokenCountAttempts: 160,
          maxInputTokens: 600_000,
          maxOutputTokens: 500_000,
          maxInputTokensPerRequest: 100_000,
          maxOutputTokensPerRequest: 10_000,
        });
        let responses = 0;
        const transport = (async (input: RequestInfo | URL) => {
          const url = String(input);
          if (url.includes("/input_tokens")) {
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 24 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          responses += 1;
          return new Response(
            JSON.stringify({
              id: `resp_loop_${responses}`,
              object: "response",
              status: "completed",
              model: "gpt-6-luna",
              output: [
                {
                  type: "function_call",
                  call_id: `call_loop_${responses}`,
                  name: "search_project_resources",
                  arguments: JSON.stringify({ query: "boucle" }),
                },
              ],
              usage: { input_tokens: 24, output_tokens: 8 },
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        }) as typeof fetch;
        await ensureFrontierOpenAIClientInstalled({
          forceReinstall: true,
          fetch: transport,
          maxRetries: 0,
        });
        const result = await generateNoraReply({
          userText: "Boucle anormale.",
          contextSnippets: [],
          policyOverride: buildCognitivePolicy("Boucle anormale."),
          workResources: { inputTokens: 0, outputTokens: 0, segmentCalls: 0 },
          toolScope: {
            pilotId: "pilot_integrated_loop",
            preparationId: "prep_integrated_loop",
            projectId: "proj_integrated_loop",
            operationId: "op_integrated_loop",
          },
        });
        expect(responses).toBe(32);
        expect(result.qualification.status).toBe("UNAVAILABLE");
        expect(result.content).toContain("Limite technique");
        expect(result.qualification.workDisposition).toBeUndefined();
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
```

### Fichier créé : web/tests/unit/native-nora-integrated-reserve.integration.test.ts

```ts
/**
 * Restitution hold through generateNoraReply when the work is already
 * inside the historical 12k reserve. Substituted transport.
 */
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { buildCognitivePolicy } from "@/domains/conversation/cognitive-policy";
import { generateNoraReply } from "@/domains/conversation/nora-adapter";
import {
  beginCampaignEnvelope,
  ensureFrontierOpenAIClientInstalled,
  runWithProviderEmissionStoreAsync,
  __resetFrontierOpenAIClientInstallForTests,
  __resetProviderEmissionFrontierForTests,
} from "@/domains/conversation/provider-emission-frontier";

const TEST_KEY = "sk-test-native-nora-reserve-ffffffff";
const TEST_FP = createHash("sha256").update(TEST_KEY, "utf8").digest("hex").slice(0, 16);
const CAMPAIGN_FILE = ".sfia-evidence/live-campaign-state.json";

describe("Nora restitution hold", () => {
  const savedCampaign = existsSync(CAMPAIGN_FILE) ? readFileSync(CAMPAIGN_FILE) : null;
  afterEach(() => {
    __resetProviderEmissionFrontierForTests();
    __resetFrontierOpenAIClientInstallForTests();
    delete process.env.SFIA_EXPERIMENTAL_SDK_MAX_TURNS;
    if (savedCampaign) writeFileSync(CAMPAIGN_FILE, savedCampaign);
  });

  it("does not open a generation once the reserve is already entered", async () => {
    await runWithProviderEmissionStoreAsync(async () => {
      const prev = { ...process.env };
      Object.assign(process.env, {
        STUDIO_LANE: "DEV",
        OPENAI_API_KEY: TEST_KEY,
        SFIA_OPENAI_EXPECTED_KEY_FP: TEST_FP,
        SFIA_EXPERIMENTAL_SDK_MAX_TURNS: "32",
      });
      delete process.env.STUDIO_E2E;
      delete process.env.STUDIO_FORCE_NORA_FIXTURE;
      delete process.env.STUDIO_NORA_SIMULATED_PROVIDER;
      try {
        beginCampaignEnvelope({
          campaignId: "integrated-native-foundation-reserve",
          required: true,
          requireNativeInputBound: true,
          maxHttpAttempts: 20,
          maxInputTokenCountAttempts: 40,
          maxInputTokens: 2_000_000,
          maxOutputTokens: 60_000,
          maxInputTokensPerRequest: 100_000,
          maxOutputTokensPerRequest: 10_000,
        });
        let responses = 0;
        const transport = (async (input: RequestInfo | URL) => {
          const url = String(input);
          if (url.includes("/input_tokens")) {
            return new Response(
              JSON.stringify({ object: "response.input_tokens", input_tokens: 30 }),
              { status: 200, headers: { "content-type": "application/json" } },
            );
          }
          responses += 1;
          return new Response(
            JSON.stringify({
              id: "resp_should_not",
              object: "response",
              status: "completed",
              model: "gpt-6-luna",
              output: [
                {
                  type: "message",
                  role: "assistant",
                  content: [{ type: "output_text", text: "ne pas émettre" }],
                },
              ],
              usage: { input_tokens: 30, output_tokens: 8 },
            }),
            { status: 200, headers: { "content-type": "application/json" } },
          );
        }) as typeof fetch;
        await ensureFrontierOpenAIClientInstalled({
          forceReinstall: true,
          fetch: transport,
          maxRetries: 0,
        });
        const result = await generateNoraReply({
          userText: "Restitue sans nouvelle consultation.",
          contextSnippets: [],
          policyOverride: buildCognitivePolicy("Restitue sans nouvelle consultation."),
          workResources: { inputTokens: 1_990_000, outputTokens: 0, segmentCalls: 4 },
        });
        expect(responses).toBe(0);
        expect(result.qualification.status).toBe("UNAVAILABLE");
        expect(result.content).toContain("Limite technique");
        expect(result.qualification.workDisposition).toBeUndefined();
      } finally {
        Object.assign(process.env, prev);
      }
    });
  });
});
```
