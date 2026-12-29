# Review Pack FULL — E2-B corrections R01 à R04 compositeur et dictée

- Date : 2026-12-29 16:35 CET
- Cycle : 08 Delivery / Implémentation
- Profil : Standard
- Typologie : INC
- Mandat : D3
- Review pack : FULL, mono-cycle, réinitialisé au début du cycle
- Review Handoff Git : REQUIRED / PUBLISH-IN-CYCLE
- Versioning : NO RELEASE

## Verdict

E2-B CORRECTIVE CANDIDATE DELIVERED TO DEV AND RECETTE — R01 R02 R03 IMPLEMENTED WITH CARRIED RESERVES — R04 LIVE COMPARISON PENDING — NOT READY TO DECLARE R04 RESOLVED.

Le verdict READY FOR MORRIS FINAL E2-B RECETTE n'est pas déclaré, parce que R04 n'a pas de preuve comparative LIVE. Les corrections R01 à R03 sont livrées pour recette Morris, avec réserves de preuve microphone réelle.

États préservés : E1 ACCEPTED AND INTEGRATED. E2-A ACCEPTED BY MORRIS. E2-A NOT MERGED. E2-B MORRIS FINAL RECETTE PENDING. E2 NOT FINALLY ACCEPTED. E3 NOT STARTED. E4 NOT STARTED. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO PR FOR E2. NO MERGE FOR E2. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

## Git Truth Check initial

- Dépôt : `mcleland147/sfia-workspace`
- Worktree : `/Users/morris/Projects/sfia-wt-next-ml5-e2-b`
- Branche : `fix/next-ml5-consolidation-e2-b`
- HEAD initial : `d8fa8a8163174ff8584f4b9f9648a2236889d9dc`
- SHA de construction précédent : `454fa98d4e6bbb0de67e567c40b4c6a45996081e`
- Arbre web précédent : `9ddb0bcf72fa36266dfb344510e5753431a4039d`
- Base `origin/main` : `849d08b26267a615c0f2a285fbb4fd4948cf3dbc`
- Divergence locale/distante E2-B : `0 0`
- Divergence vs main : `0 13`
- E2-A préservé : worktree `/Users/morris/Projects/sfia-wt-next-ml5-e2-a` HEAD `850afe2b327ed955b2b9c10b654b8960fb5da88d`
- Handoff initial : `b7924c53e4987a4431dc2ddc78583b0efb282db3`, blob `a6083619831a9ccbd5eec4b384bd2dbfcc4cc75f`
- Status initial : worktree propre hors `.tmp-sfia-review/`
- Identité servie initiale : DEV `:3100` build `sxQQ5T60owvoBkf2b6S_h`, cwd worktree E2-B ; RECETTE `:3200` build `tCVZ_dCS9jYv8wz9XeRpE`, cwd `sfia-wt-recette-454fa98d4`
- Compteurs RECETTE observés avant intervention : 39/211/10/1346. Les 1344 historiques n'ont pas été imposés.

## Git final

- HEAD final : `7868e00cc93e4ac27ffc9ec9b0ac858ea4a01b37`
- SHA de construction : `f93ed3b7cca32c4311e272874f472b9589aac231`
- Arbre web : `2aa590ee6a6bb8ca3750814dac6947c6e6cda0ac`
- Branche projet non poussée : la publication distante projet n'avait pas de GO Morris spécifique
- Worktree E2-A inchangé

## Sources consultées

- `method/sfia-fast-track/core/sfia-cycle-routing-guide.md`
- `prompts/templates/sfia-cycle-execution-template.md`
- `method/sfia-fast-track/core/sfia-chatgpt-cursor-operating-model.md`
- `method/sfia-fast-track/core/sfia-rules-and-guardrails.md`
- `projects/sfia-studio-next/governance/SEF.md`
- `projects/sfia-studio-next/governance/roadmap.md` — checkpoint E1 antérieur, non interprété comme annulation des réceptions E2
- `projects/sfia-studio-next/governance/product-naming-conventions.md`
- `projects/sfia-studio-next/governance/product-versioning.md` blob `8bc93e0fafac0f981c446e978a37f5f93d183875`
- `projects/sfia-studio-next/governance/environnements-recette-et-promotions.md` blob `5d5fa3e50b10060bf9161bac5d22e6650819c477`
- `projects/sfia-studio-next/governance/decisions/2026-12-05-exclusivite-cognitive-nora.md`
- `projects/sfia-studio-next/governance/decisions/2026-12-06-recette-usage-reel-et-frontiere-autorite.md`
- `projects/sfia-studio-next/construction/delivery-history.md`
- `projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md`
- manifeste `ml5-e2b-composer-dictation-delivery-manifest-20261229.md`
- handoff E2-B précédent
- dossier d'architecture E, ref `a0f5a7a4a261697d302970be2a5880dbfcaed1c4`, section 6.11, branche documentaire non mergée
- documentation officielle OpenAI Realtime transcription `gpt-live-transcribe`

## Diagnostic causal

### E2B-R01

Cause confirmée en runtime sur DEV avant correctif : le textarea classique masqué pendant la dictée rapporte `scrollHeight = 0` et une hauteur nulle. Après réaffichage, le `scrollHeight` redevient 92 alors que la hauteur affichée reste 24. `NoraSharedComposer` ne recalculait la hauteur que lorsque `draft` changeait.

Correctif : réutiliser `applyComposerFieldBox`, ignorer un champ `hidden`, recalculer quand `dictationActive` redevient faux, rejouer après `requestAnimationFrame` et au `resize`.

### E2B-R02

Cause confirmée dans le code : `sendFromDictation` attendait `onSendFinalized`, qui attendait `emitSend`, qui attendait `onSend`. Sur SAS et Travail, `sendMessage` attend `followTurnActivity.requestTerminal()` dans `finally`. L'interface de dictée restait donc en phase `sending` pendant tout le tour Nora.

Correctif : transférer le texte final au chemin canonique `emitSend`, puis libérer immédiatement le shell de dictée. `busy` / `composerLocked` restent le verrou. La récupération d'admission reste dans `emitSend` et `sendMessage`.

### E2B-R03

Risque reproduit par test déterministe : un succès serveur de finalisation ne prouvait pas que le dernier segment avait été acquitté. `drainUploads` attendait seulement la chaîne d'upload. Un refus ou une interruption pendant le drainage pouvait laisser `finalize` se présenter comme complet.

Correctif : suivre les séquences acquittées et les échecs d'upload ; exiger un drainage complet avant admission d'envoi ; conserver le texte récupérable ; afficher un état honnête ; ne plus annuler la session pendant le drainage de finalisation afin de pouvoir récupérer le texte.

### E2B-R04

Configuration déclarée vérifiée dans le code : modèle `gpt-live-transcribe`, français, PCM16 24 kHz, délai `medium`, prompt générique, mots-clés SFIA, `turn_detection: null`, commit périodique 96 000 octets (~2 s). Documentation officielle : `delay` (`minimal` à `xhigh`) est un compromis latence/fidélité à mesurer sur audio réel. Une page de référence API indique encore que `delay` n'est supporté qu'avec `gpt-realtime-whisper` ; le guide Realtime transcription l'applique à `gpt-live-transcribe`. Aucun paramètre n'a été inventé ni modifié.

Les essais OpenAI LIVE n'étaient pas autorisés : le mandat exige un GO spécifique, absent de ce cycle. Comparaison LIVE : PENDING. Configuration retenue : inchangée.

## Choix techniques

- Pas de second système d'autosizing
- Pas de second mécanisme d'envoi
- Pas de second LLM
- Pas de changement de fournisseur ni de modèle
- Attestation : si `session.updated` échoie un `delay` différent de `medium`, la session est refusée ; un `delay` omis reste UNVERIFIED

## Fichiers créés complets

### `projects/sfia-studio-next/exploitation/manifestes/ml5-e2b-r-delivery-manifest-20261229.md`

```markdown
# Manifeste ENV-01 — ML5 E2-B corrections compositeur et dictée — 2026-12-29

`delivery_id`: ML5-E2B-R-20261229

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| lane | DEV | RECETTE |
| SHA de construction | `f93ed3b7cca32c4311e272874f472b9589aac231` | idem |
| `web_tree` | `2aa590ee6a6bb8ca3750814dac6947c6e6cda0ac` | idem |
| `build_id` | `MMEC-3sGuzT8Y9OrwEKys` | `Uqa-MXZIU0DCRd3_2C96r` |
| Worktree | `/Users/morris/Projects/sfia-wt-next-ml5-e2-b` | `/Users/morris/Projects/sfia-wt-recette-f93ed3b7c` |
| Base | DEV :5433 | `sfia_next_recette_ml4` :5434 |
| Schéma | 035 | 035 |
| Modes | Nora LIVE | Nora LIVE / Git REAL / Cursor LIVE selon lane RECETTE |
| Version package | `0.0.0-dev` | `0.0.0-dev` |

Sauvegarde : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2b-r-20261229T153419Z.dump`
SHA-256 : `84191307c83727d3ba66ebb2b9551268f59e57f225c67be9f27de56ac92b0f46`
Restore isolé `postgres:16` : compteurs 39/211/10/1346. Trois GRANT vers des rôles absents de l'instance isolée, données restaurées.
Rollback runtime : worktree `sfia-wt-recette-454fa98d4`, SHA servi `454fa98d4e6bbb0de67e567c40b4c6a45996081e`, HEAD E2-B précédent `d8fa8a8163174ff8584f4b9f9648a2236889d9dc`, build `tCVZ_dCS9jYv8wz9XeRpE`.
Compteurs avant/après cutover : 39 projets / 211 préparations / 10 sources / 1346 messages. L'écart de deux messages par rapport à 1344 est l'état réel observé avant bascule, après usage RECETTE depuis la livraison précédente.
Smoke RECETTE : `/login` 200. Aucun tour métier sur les projets Morris.
Réserve cookies same-host portée, non aggravée.
E2B-R01 / R02 / R03 IMPLEMENTED. E2B-R04 LIVE COMPARISON PENDING. E2-B MORRIS FINAL RECETTE PENDING. E2 NOT FINALLY ACCEPTED. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
```


## Modifications et diff utile

```diff
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 10adf5ba8..d736d7257 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,9 +1,14 @@
-## ÉTAT COURANT — 29/12/2026 — E2-B compositeur et dictée
+## ÉTAT COURANT — 29/12/2026 — corrections E2-B R01 à R04 compositeur et dictée
+
+E1 ACCEPTED AND INTEGRATED. E2-A ACCEPTED BY MORRIS. E2-A NOT MERGED. Candidat correctif E2-B `f93ed3b7cca32c4311e272874f472b9589aac231`, arbre web `2aa590ee6a6bb8ca3750814dac6947c6e6cda0ac`. DEV `http://127.0.0.1:3100` build `MMEC-3sGuzT8Y9OrwEKys`. RECETTE `http://127.0.0.1:3200` build `Uqa-MXZIU0DCRd3_2C96r`, worktree `sfia-wt-recette-f93ed3b7c`. Schéma 035. Compteurs RECETTE 39/211/10/1346 conservés, état réel avant bascule. Sauvegarde `recette-pre-ml5-e2b-r-20261229T153419Z.dump` SHA-256 `84191307c83727d3ba66ebb2b9551268f59e57f225c67be9f27de56ac92b0f46`, restore isolé vérifié. CI 66/66, navigateur CI 13/13, smoke DEV 2/2. R01 : le compositeur classique reprend sa hauteur après retour depuis la dictée. R02 : l'envoi direct rend le compositeur textuel sans attendre Nora. R03 : un drainage audio incomplet interdit l'envoi automatique. R04 : configuration `gpt-live-transcribe` / délai `medium` conservée ; comparaison LIVE pending, faute de GO spécifique. Recette Morris pending. Essai microphone réel restant pour Morris. E2-B CORRECTIVE CANDIDATE DELIVERED. E2 NOT FINALLY ACCEPTED. E3 NOT STARTED. NO MERGE FOR E2. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.
+
+## ÉTAT PRÉCÉDENT — 29/12/2026 — E2-B compositeur et dictée

 E1 ACCEPTED AND INTEGRATED. E2-A ACCEPTED BY MORRIS. E2-A NOT MERGED. Candidat E2-B `454fa98d4e6bbb0de67e567c40b4c6a45996081e`, arbre web `9ddb0bcf72fa36266dfb344510e5753431a4039d`. DEV `http://127.0.0.1:3100` build `sxQQ5T60owvoBkf2b6S_h`. RECETTE `http://127.0.0.1:3200` build `tCVZ_dCS9jYv8wz9XeRpE`, worktree `sfia-wt-recette-454fa98d4`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2b-20261229T145608Z.dump` SHA-256 `cbf40e42e11e379210dfe101972aafcd7877976e7e00f48f310577faa5fe7403`, restore isolé vérifié. CI 66/66, navigateur 13/13. Dictée : onde fluide, chevron conforme, Annuler / Arrêter / Envoyer, envoi direct finalisé. Recette Morris pending. Essai microphone réel restant pour Morris. E2-B IMPLEMENTED. E2 NOT FINALLY ACCEPTED. E3 NOT STARTED. NO MERGE FOR E2. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

 ## ÉTAT PRÉCÉDENT — 29/12/2026 — corrections résiduelles de défilement E2A-ZR01 et E2A-ZR02

+
 E1 ACCEPTED AND INTEGRATED. E2-A INITIAL FINISHES ACCEPTED BY MORRIS. E2-A DISPLAY REVIEW PERFORMED BY MORRIS. Candidat E2A-ZR `70b6c49aed85639ec5e5c28944381efbca7af7ee`, arbre web `93f08bea15d22ac7fdb9fe11e19e9677cb3ba6a3`. DEV `http://127.0.0.1:3100` build `MqJvL0_MYT58GVNivam1Z`. RECETTE `http://127.0.0.1:3200` build `5fmWmG7ptcnCUP3NQx5Yd`, worktree `sfia-wt-recette-70b6c49ae`. Schéma 035. Compteurs RECETTE 39/211/10/1344 conservés. Sauvegarde `recette-pre-ml5-e2a-zr-20261229T142224Z.dump` SHA-256 `4b02a5ddd011afffe71b9d6ab33d8b07a16ef41b8adc92f2b6b987ebd2cfb32b`, restore isolé vérifié. CI 66/66, navigateur 13/13. Journal empilé défilable jusqu’au bas du détail sans Agrandir. Bandeau Sources Git opaque et stable pendant le défilement. Recette ciblée Morris pending. E2A-ZR01 / ZR02 DELIVERED. E2-A NOT FINALLY ACCEPTED. E2 NOT ACCEPTED. E2-B NOT STARTED. NO MERGE FOR E2-A. NO RELEASE. STABLE NOT AVAILABLE. NOT ADOPTED.

 ## ÉTAT PRÉCÉDENT — 29/12/2026 — finalisation E2-A-05 zoom, responsive et défilements
diff --git a/projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md b/projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md
index fc34559f1..d020db86a 100644
--- a/projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md
+++ b/projects/sfia-studio-next/ux-ui/composer-dictation-visual-contract-20261127.md
@@ -86,6 +86,13 @@ Le contrat du 27/11 reste applicable, sauf les évolutions arbitrées :
 - garde d'intention unique contre double clic et courses Arrêter / Envoyer / Annuler ;
 - états dégradés honnêtes, sans envoi automatique d'un texte provisoire.

+## Amendement E2-B corrections — 29/12/2026
+
+- Après Arrêter, le compositeur classique redevient visible puis reprend la hauteur réelle du texte final, avec le même plafond et le même défilement interne que la saisie clavier.
+- Après Envoyer direct admissible, le compositeur revient à l'état textuel sans attendre la fin du tour Nora. Le verrou `busy` reste effectif. Un refus d'admission restaure le brouillon et les pièces par le chemin canonique.
+- Une perte, un refus ou une interruption du dernier segment audio pendant le drainage interdit l'envoi automatique. Le texte récupérable et les corrections du Pilote restent disponibles.
+- La configuration de transcription demandée reste `gpt-live-transcribe`, français, PCM16 24 kHz, délai `medium`, tant qu'une comparaison LIVE mesurée n'a pas établi un meilleur réglage.
+
 ## Hors scope

-Pas de panneau flottant, pas de TTS, pas de nouvelle route.
\ No newline at end of file
+Pas de panneau flottant, pas de TTS, pas de nouvelle route.
diff --git a/projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx b/projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx
index 60676cbf1..14f5a8328 100644
--- a/projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/ComposerDictationControl.tsx
@@ -40,6 +40,9 @@ export function applyComposerFieldBox(
   preserveSelection = true,
 ): void {
   if (!el || typeof window === "undefined") return;
+  // A hidden field reports a zero scroll height. Measuring it would lock the
+  // classic composer at one line after dictation returns the final text.
+  if (el.hidden) return;
   const start = el.selectionStart;
   const end = el.selectionEnd;
   const scroll = el.scrollTop;
@@ -115,6 +118,30 @@ export function canAutoSendFinalizedDictation(input: {
   return Boolean(input.draft.trim()) || input.hasAdmissibleAttachments;
 }

+/** Drain is complete only when every expected audio segment was acknowledged. */
+export function dictationDrainAdmitsFinalize(input: {
+  uploadFailed: boolean;
+  expectedSeq: number;
+  lastAckedSeq: number;
+}): boolean {
+  if (input.uploadFailed) return false;
+  if (input.expectedSeq <= 0) return input.lastAckedSeq < 0;
+  return input.lastAckedSeq === input.expectedSeq - 1;
+}
+
+/** A server finalize success cannot hide a lost, refused or interrupted last segment. */
+export function dictationFinalizeAdmission(input: {
+  drainOk: boolean;
+  finalizeOk: boolean;
+  partial: boolean;
+  aborted: boolean;
+}): { ok: boolean; partial: boolean } {
+  if (input.aborted || !input.drainOk || !input.finalizeOk || input.partial) {
+    return { ok: false, partial: true };
+  }
+  return { ok: true, partial: false };
+}
+
 export type ComposerDictationControlProps = {
   projectId?: string;
   preparationId?: string;
@@ -340,6 +367,8 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
   const captureStoppedRef = useRef(false);

   const seqRef = useRef(0);
+  const lastAckedSeqRef = useRef(-1);
+  const uploadFailedRef = useRef(false);
   const uploadChainRef = useRef(Promise.resolve());
   const pendingUploadsRef = useRef(0);
   /** Bumps on cancel/unmount so late async starts cannot re-enter listening. */
@@ -432,7 +461,6 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
   );

   const stopMedia = useCallback(() => {
-    captureStoppedRef.current = true;
     if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
     rafRef.current = null;
     try {
@@ -441,6 +469,7 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
       /* */
     }
     processorRef.current = null;
+    captureStoppedRef.current = true;
     try {
       analyserRef.current?.disconnect();
     } catch {
@@ -494,6 +523,11 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {

   const drainUploads = useCallback(async () => {
     await uploadChainRef.current;
+    return dictationDrainAdmitsFinalize({
+      uploadFailed: uploadFailedRef.current,
+      expectedSeq: seqRef.current,
+      lastAckedSeq: lastAckedSeqRef.current,
+    });
   }, []);

   const enqueueAudio = useCallback(
@@ -503,6 +537,7 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {

       if (pendingUploadsRef.current >= AUDIO_QUEUE_MAX) {
         pendingUploadsRef.current = 0;
+        uploadFailedRef.current = true;
         uploadChainRef.current = Promise.resolve();
         failCapture("File audio saturé — dictée interrompue");
         stopMedia();
@@ -535,19 +570,27 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
               },
             );
             if (!res.ok) {
-              failCapture("Envoi audio refusé");
-              stopMedia();
-              const badSid = sessionIdRef.current;
-              if (badSid) {
-                await fetch(`${apiBase}/sessions/${encodeURIComponent(badSid)}/cancel`, {
-                  method: "POST",
-                }).catch(() => undefined);
-                sessionIdRef.current = null;
+              uploadFailedRef.current = true;
+              if (!captureStoppedRef.current) {
+                failCapture("Envoi audio refusé");
+                stopMedia();
+                const badSid = sessionIdRef.current;
+                if (badSid) {
+                  await fetch(`${apiBase}/sessions/${encodeURIComponent(badSid)}/cancel`, {
+                    method: "POST",
+                  }).catch(() => undefined);
+                  sessionIdRef.current = null;
+                }
               }
+            } else {
+              lastAckedSeqRef.current = Math.max(lastAckedSeqRef.current, seq);
             }
           } catch {
-            failCapture("Envoi audio interrompu");
-            stopMedia();
+            uploadFailedRef.current = true;
+            if (!captureStoppedRef.current) {
+              failCapture("Envoi audio interrompu");
+              stopMedia();
+            }
           } finally {
             pendingUploadsRef.current = Math.max(0, pendingUploadsRef.current - 1);
           }
@@ -584,6 +627,8 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
     setBaselineSnapshot(props.draft);
     captureStoppedRef.current = false;
     seqRef.current = 0;
+    lastAckedSeqRef.current = -1;
+    uploadFailedRef.current = false;
     uploadChainRef.current = Promise.resolve();
     pendingUploadsRef.current = 0;
     sessionStartRef.current = null;
@@ -841,10 +886,9 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
     const sid = sessionIdRef.current;
     if (!sid || !apiBase) return null;
     const gen = generationRef.current;
-    captureStoppedRef.current = true;
     stopMedia();
     try {
-      await drainUploads();
+      const drainOk = await drainUploads();
       if (generationRef.current !== gen) {
         return { draft: baselineRef.current, partial: true, ok: false, aborted: true };
       }
@@ -868,12 +912,19 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
         previousProvider: providerTextRef.current,
         serverTranscript: typeof body.transcript === "string" ? body.transcript : null,
         edited: editorRef.current?.value ?? editedTextRef.current,
-        serverPartial: Boolean(body.partial) || !body.ok,
+        serverPartial: Boolean(body.partial) || !body.ok || !drainOk,
         unrecovered: unrecoveredRef.current,
       });
       props.onDraft(outcome.draft);
-      const complete = Boolean(res.ok && body.ok && !outcome.partial);
-      if (!res.ok || !body.ok) {
+      const admitted = dictationFinalizeAdmission({
+        drainOk,
+        finalizeOk: Boolean(res.ok && body.ok),
+        partial: outcome.partial,
+        aborted: false,
+      });
+      if (!drainOk) {
+        setError("Dernier segment audio non transmis — le texte récupérable est conservé, sans envoi automatique");
+      } else if (!res.ok || !body.ok) {
         setError(
           dictationClientErrorMessage({
             code: body.code,
@@ -894,7 +945,12 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
       } else {
         setError(null);
       }
-      return { draft: outcome.draft, partial: outcome.partial, ok: complete, aborted: false };
+      return {
+        draft: outcome.draft,
+        partial: admitted.partial,
+        ok: admitted.ok,
+        aborted: false,
+      };
     } catch {
       if (generationRef.current !== gen) {
         return { draft: baselineRef.current, partial: true, ok: false, aborted: true };
@@ -961,8 +1017,12 @@ export function ComposerDictationControl(props: ComposerDictationControlProps) {
       return;
     }
     try {
-      await props.onSendFinalized(outcome.draft);
-    } finally {
+      // Release the dictation shell as soon as the canonical send path has been
+      // handed the final draft. Nora's cognitive turn continues under busy lock.
+      const handoff = Promise.resolve(props.onSendFinalized(outcome.draft));
+      if (generationRef.current === gen) releaseSessionUi();
+      await handoff;
+    } catch {
       if (generationRef.current === gen) releaseSessionUi();
       else intentLockRef.current = false;
     }
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
index 0fd3a3994..9929c7ea7 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraSharedComposer.tsx
@@ -87,8 +87,18 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
     window.matchMedia("(max-width: 700px)").matches;

   useEffect(() => {
-    applyComposerFieldBox(textareaRef.current, COMPOSER_FIELD_MIN_PX, true);
-  }, [props.draft]);
+    if (dictationActive) return;
+    const apply = () => {
+      applyComposerFieldBox(textareaRef.current, COMPOSER_FIELD_MIN_PX, true);
+    };
+    apply();
+    const frame = window.requestAnimationFrame(apply);
+    window.addEventListener("resize", apply);
+    return () => {
+      window.cancelAnimationFrame(frame);
+      window.removeEventListener("resize", apply);
+    };
+  }, [props.draft, dictationActive]);

   useEffect(() => {
     const sync = () => {
@@ -254,9 +264,11 @@ export function NoraSharedComposer(props: NoraSharedComposerProps) {
       hasAdmissibleAttachments={
         hasDossier || stagedUploads.length > 0 || referencedSources.length > 0
       }
-      onSendFinalized={async (finalDraft) => {
+      onSendFinalized={(finalDraft) => {
         props.onDraft(finalDraft);
-        await emitSend(finalDraft);
+        // Hand the canonical send path the final text immediately. Dictation UI
+        // must not wait for Nora's cognitive turn; admission recovery stays in emitSend.
+        void emitSend(finalDraft);
       }}
     />
   ) : null;
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
index d27c02571..172991b62 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/composer-dictation-session.ts
@@ -619,6 +619,13 @@ function acknowledgedTranscriptionConfig(
   ) {
     return { ok: false };
   }
+  if (
+    transcription &&
+    transcription.delay != null &&
+    String(transcription.delay) !== DICTATION_TRANSCRIPTION_DELAY
+  ) {
+    return { ok: false };
+  }
   if (
     input &&
     Object.prototype.hasOwnProperty.call(input, "turn_detection") &&
diff --git a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-finish.test.ts b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-finish.test.ts
index 2ec2c4a7c..3512d8313 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-finish.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-finish.test.ts
@@ -3,6 +3,8 @@ import { reconcileProviderUpdate } from "@/domains/conversation/composer-dictati
 import {
   canAutoSendFinalizedDictation,
   composerFieldBox,
+  dictationDrainAdmitsFinalize,
+  dictationFinalizeAdmission,
   dictationToggleIcon,
   holdWaveLevel,
   pushWaveSample,
@@ -115,6 +117,45 @@ describe("dictation transcription toggle and direct send gate", () => {
       }),
     ).toBe(false);
   });
+
+  it("refuses automatic send when the last audio segment was lost during drain", () => {
+    expect(
+      dictationDrainAdmitsFinalize({
+        uploadFailed: true,
+        expectedSeq: 4,
+        lastAckedSeq: 2,
+      }),
+    ).toBe(false);
+    expect(
+      dictationDrainAdmitsFinalize({
+        uploadFailed: false,
+        expectedSeq: 4,
+        lastAckedSeq: 2,
+      }),
+    ).toBe(false);
+    expect(
+      dictationDrainAdmitsFinalize({
+        uploadFailed: false,
+        expectedSeq: 4,
+        lastAckedSeq: 3,
+      }),
+    ).toBe(true);
+    const admitted = dictationFinalizeAdmission({
+      drainOk: false,
+      finalizeOk: true,
+      partial: false,
+      aborted: false,
+    });
+    expect(admitted).toEqual({ ok: false, partial: true });
+    expect(
+      canAutoSendFinalizedDictation({
+        ok: admitted.ok,
+        partial: admitted.partial,
+        draft: "Texte récupérable après perte du dernier segment",
+        hasAdmissibleAttachments: false,
+      }),
+    ).toBe(false);
+  });
 });

 describe("dictation correction still wins", () => {
diff --git a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
index 60bfaf984..241cec35a 100644
--- a/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ml3-composer-dictation-session.test.ts
@@ -1592,6 +1592,50 @@ describe("dictation provider contact", () => {
     expect(created.code).toBe("SESSION_CONFIGURATION_MISMATCH");
   });

+  it("rejects a session.updated whose attested delay differs from the requested delay", async () => {
+    let handler: ((event: Record<string, unknown>) => void) | null = null;
+    const created = await createDictationSession({
+      pilotId: "pilot-delay-mismatch",
+      projectId: "proj-delay-mismatch",
+      conversationKey: "proj-delay-mismatch",
+      baselineDraft: "",
+      env: liveDictationEnv(),
+      transportFactory: async () => ({
+        send: (payload) => {
+          if (payload.type === "session.update") {
+            queueMicrotask(() =>
+              handler?.({
+                type: "session.updated",
+                session: {
+                  type: "transcription",
+                  audio: {
+                    input: {
+                      format: { type: "audio/pcm", rate: 24000 },
+                      transcription: {
+                        model: "gpt-live-transcribe",
+                        languages: ["fr"],
+                        delay: "low",
+                      },
+                      turn_detection: null,
+                    },
+                  },
+                },
+              }),
+            );
+          }
+          return true;
+        },
+        close: () => undefined,
+        onEvent: (next) => {
+          handler = next;
+        },
+      }),
+    });
+    expect(created.ok).toBe(false);
+    if (created.ok) return;
+    expect(created.code).toBe("SESSION_CONFIGURATION_MISMATCH");
+  });
+
   it("accepts session.updated only when it matches the requested transcription", async () => {
     let handler: ((event: Record<string, unknown>) => void) | null = null;
     const created = await createDictationSession({
diff --git a/projects/sfia-studio-next/web/tests/unit/nora-shared-composer.test.ts b/projects/sfia-studio-next/web/tests/unit/nora-shared-composer.test.ts
index b15853506..dfe6eaccf 100644
--- a/projects/sfia-studio-next/web/tests/unit/nora-shared-composer.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/nora-shared-composer.test.ts
@@ -206,4 +206,21 @@ describe("NoraSharedComposer C.1 consolidation", () => {
       /onChange: \(e: ChangeEvent<HTMLTextAreaElement>\) => \{\s*if \(composerLocked \|\| dictationActive\) return;/,
     );
   });
-});
\ No newline at end of file
+
+  it("remeasures the classic field after dictation returns it to view", () => {
+    const src = readFileSync(join(root, "NoraSharedComposer.tsx"), "utf8");
+    expect(src).toMatch(/if \(dictationActive\) return;/);
+    expect(src).toMatch(/\[props\.draft, dictationActive\]/);
+    expect(src).toMatch(/requestAnimationFrame\(apply\)/);
+  });
+
+  it("hands direct dictation send to the canonical path without waiting for Nora", () => {
+    const src = readFileSync(join(root, "NoraSharedComposer.tsx"), "utf8");
+    expect(src).toMatch(/void emitSend\(finalDraft\)/);
+    expect(src).not.toMatch(/await emitSend\(finalDraft\)/);
+    const control = readFileSync(join(root, "ComposerDictationControl.tsx"), "utf8");
+    expect(control).toMatch(/releaseSessionUi\(\);\s*await handoff;/);
+    expect(control).toMatch(/dictationDrainAdmitsFinalize/);
+    expect(control).toMatch(/Dernier segment audio non transmis/);
+  });
+});
```

## Résultats comparatifs de transcription

Corpus préparé, non confidentiel, sans audio persisté dans le produit. Transcriptions de référence établies avant tout essai. Aucun essai LIVE exécuté.

| Id | Référence | Type |
| --- | --- | --- |
| C1 | Nora, ouvre le cadrage. | phrase courte |
| C2 | Peux-tu relire le journal du projet et me dire quels points restent ouverts avant le prochain cycle ? | phrase longue |
| C3 | Le schéma PostgreSQL est en version 035, le handshake Realtime reste côté Studio. | vocabulaire technique |
| C4 | Bon alors euh, on va d'abord vérifier le brouillon, puis ensuite on envoie, d'accord ? | oral naturel, hésitation |
| C5 | Studio Next, Nora, Cursor, FinOps, macro-lot, Pilote. | termes SFIA |

Configuration précédente = configuration retenue :

- modèle demandé : `gpt-live-transcribe`
- modèle appliqué : UNVERIFIED hors session LIVE
- paramètres demandés : `languages=["fr"]`, PCM16 24 kHz, `delay=medium`, prompt générique, keywords SFIA, `turn_detection=null`, commit ~2 s
- paramètres attestés en LIVE : PENDING
- WER, omissions, substitutions, insertions : NOT PROVEN
- latence d'apparition et de finalisation : NOT PROVEN
- coût : NOT PROVEN

Limite : sans GO LIVE, aucune conclusion de fidélité n'est tirée. R04 n'est pas déclaré résolu.

## Preuves de concurrence et d'admission

- DETERMINISTIC PROVEN : drainage incomplet refuse l'envoi automatique même si le serveur de finalisation répondrait ok
- DETERMINISTIC PROVEN : `canAutoSendFinalizedDictation` refuse partiel, échec, texte vide
- DETERMINISTIC PROVEN : `delay` attesté divergent refusé
- Code : intention unique `intentLockRef` conservée ; Envoyer / Envoyer, Arrêter / Envoyer, Envoyer / Annuler restent gardés par phase et verrou
- BROWSER PROVEN : compositeur SAS et Travail visibles, hauteur multiligne
- REAL BOUNDARY PROVEN : non, microphone refusé par le navigateur automatisé
- END-TO-END REAL PROVEN : non

## Validations

- TypeScript CI : `tsc -p tsconfig.continuous-integration.json` OK
- Tests ciblés dictée : 89/89
- CI canonique : 66/66, navigateur CI 13/13, `LOCAL_CI_QUALIFICATION_COMPLETE`
- Smoke navigateur DEV : 2/2
- R01 runtime après correctif : champ Travail 6 lignes, hauteur 108 ; après masquage `scrollHeight=0` ; après réaffichage et resize, hauteur 108
- SAS : 4 lignes, hauteur 76
- Microphone DEV : refusé par le navigateur, clavier disponible
- Captures : `.tmp-sfia-review/captures/e2b-r01-travail-composer-multiline.png`, `e2b-travail-mic-refused.png`, `e2b-sas-composer-multiline.png`

## Identités DEV et RECETTE

| Champ | DEV | RECETTE |
| --- | --- | --- |
| URL | http://127.0.0.1:3100 | http://127.0.0.1:3200 |
| SHA construction | `f93ed3b7cca32c4311e272874f472b9589aac231` | idem |
| web_tree | `2aa590ee6a6bb8ca3750814dac6947c6e6cda0ac` | idem |
| build | `MMEC-3sGuzT8Y9OrwEKys` | `Uqa-MXZIU0DCRd3_2C96r` |
| worktree | `sfia-wt-next-ml5-e2-b` | `sfia-wt-recette-f93ed3b7c` |
| login | 200 | 200 |

## Sauvegarde et rollback

- Dump : `/Users/morris/Projects/sfia-recette-backups/recette-pre-ml5-e2b-r-20261229T153419Z.dump`
- SHA-256 : `84191307c83727d3ba66ebb2b9551268f59e57f225c67be9f27de56ac92b0f46`
- Restore isolé : 39/211/10/1346, 3 GRANT de rôles absents
- Compteurs après cutover : 39/211/10/1346
- Rollback : `sfia-wt-recette-454fa98d4`, build `tCVZ_dCS9jYv8wz9XeRpE`
- Schéma 035, aucune migration
- Aucun tour métier automatique sur les projets Morris RECETTE

## Réserves

- R04 LIVE comparison pending, GO spécifique absent
- Essai microphone réel restant pour Morris
- R02 et R03 non prouvés de bout en bout avec micro réel dans ce cycle
- Cookies same-host portés, non aggravés
- 14 échecs unitaires historiques hors CI canonique, non rouverts
- Branche projet non publiée, faute de GO push
- Recette visuelle Morris décisive

## Décisions Morris attendues

- Recette finale E2-B des corrections compositeur et dictée
- GO spécifique pour essais OpenAI LIVE R04 en DEV, si la comparaison qualitative doit être exécutée
- GO spécifique pour publication distante de la branche projet, si souhaitée
- Décision distincte ultérieure pour intégration E2-A + E2-B
