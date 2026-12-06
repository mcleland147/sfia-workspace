# Review pack — restitution groupée des insuffisances éditoriales

Date : 2026-12-06 03:11 CET.
Cycle 8, profil Standard, typologie EVOL.
Correctif local du consommateur de restitution. Pas une réouverture des contrats Nora–Studio.

Verdict de ce pack : READY FOR CHATGPT TECHNICAL REVIEW.

## Local Git Truth Check

Worktree : /Users/morris/Projects/sfia-wt-next-structured-output-20261205.
Branche : fix/next-structured-output-isolation.
Départ local et distant : 3e5c3bf15228d53e6270545c51b1abe7e2aa3a57.
Parent : 3c802f0a34075400fb81fa3571c653c99480fb08.
origin/main et merge-base : c767ec60d52e0dedc6943fc278eb8dc25150f9cb.
Position de départ : 15 ahead / 0 behind.
Arbres de départ : dépôt 2bd243997c14afbe9e0c4dd19949bafa210b3936, Next 5cb2363bb02f254376550c195638e65306a55ef1, web f64353c299074096e9bcbcebf979392545b84627, web/src ef68a66ea0d48fcb7a6fa0850538dac3f712eb6d.
Arbre propre. Handoff de départ : 5ca8a59f2e6de9b46b6f324c86761b7d7533593a, blob 7bd8fbbae365e02a853dcdc552c83435a2eb57b4.

HEAD publié : 68c21e316cee7aab6503b3ea94cd88731b976159.
Parent publié : 3e5c3bf15228d53e6270545c51b1abe7e2aa3a57.
Push fast-forward : 3e5c3bf1..68c21e31 sur cette branche uniquement.
Arbres publiés : dépôt a56f778590294bcb44dc87da0fc3014c89669a91, Next ac9c7c16ac9473194e6c80988fadcea23ae6eab5, web d2e1b462783d4ab95feda65614d54d6da131fbe1, web/src 2473bdd5d2c994a0071c742f410bcc37f62b9aaf.
Position après publication : 16 ahead / 0 behind.
Diff stat : 6 fichiers, +232 / −4.

## Sources lues

pilotage-effect-restitution.ts au SHA 3e5c3bf1 : flushRecords groupait les statements et ignorait editorialNote ; pilotageEffectActivityFacts appliquait le statut de la décision à la note.
service.ts consomme composePilotageEffectRestitution et pilotageEffectActivityFacts, puis transmet status et ownerRef à appendActivityEvent. Ce fichier n'est pas modifié : le fait produit est déjà le contrat consommé.
activity-projection.ts et journal-editorial.ts lus, non modifiés.
Tests ensemble07 et journal-decision-editorial. Le test de markdown de restitution a été rejoué parce qu'il couvre le groupe de deux arbitrages.
Documents : contrat Journal, roadmap, registre ML5, delivery-history. SEF et décisions lus comme cadre, non modifiés.
Handoff 5ca8a59f relu comme parent de publication.

## Constats

1. composePilotageEffectRestitution, flushRecords, recordRun.length > 1 : les énoncés étaient regroupés, editorialNote n'était pas écrite. Une décision du groupe perdait son insuffisance dans le fil.
2. pilotageEffectActivityFacts : withEditorialNote ajoutait la note à activity, puis toutes les lignes recevaient le statut de l'effet. Une décision APPLIED donnait COMPLETED à l'insuffisance.

## Correction

flushRecords écrit chaque arbitrage avec recordBullet. La note, lorsqu'elle existe, est indentée sous l'énoncé de cet effet. Elle n'est pas déduite du texte. Sans note, la puce reste seule.
Une décision seule passe toujours par withEditorialNote pour le fil. Cette fonction n'ajoute plus la note aux lignes d'activité.
pilotageEffectActivityFacts conserve le statut propriétaire sur les lignes de la décision. La note est une activité séparée, statut LIMITED, même ownerRef. Elle n'est pas émise si elle est absente, vide, ou déjà présente dans les lignes de la décision.
Le résultat APPLIED n'est pas changé en FAILED. Un refus sans note reste FAILED.

## Preuves

Fixtures injectées, mêmes fonctions que le chemin productif.

Restitution :
- une décision APPLIED sans note : énoncé présent, aucune insuffisance ;
- une décision APPLIED avec note : la note apparaît une fois ;
- deux décisions sans note : un seul groupe, aucune insuffisance ;
- deux décisions, une note : la note est sous le second énoncé uniquement ;
- deux décisions, deux notes : chaque note est sous son énoncé, une fois ;
- groupe puis OPEN_CYCLE : la note reste dans le groupe, pas dans l'ouverture ;
- RETAIN puis groupe : la note reste dans le groupe ;
- deux décisions avec notes puis refus : le refus reste visible et ne reçoit pas les notes.

Activité :
- APPLIED avec note : lignes de décision COMPLETED, note LIMITED, ownerRef dec_1 ;
- APPLIED sans note : aucune ligne LIMITED ;
- trois décisions : notes LIMITED sur dec_1 et dec_3, dec_2 seulement COMPLETED ;
- refus : FAILED, aucune ligne LIMITED.

Non-régression : journal-decision-editorial.test.ts 9/9. editorial-restitution-markdown.test.ts 7/7, dont le groupe de deux arbitrages et le refus.

Compteurs de cette exécution : 3 fichiers, 40 réussis, 0 échoué, 0 ignoré.
- ensemble07-pilotage-effect-restitution.test.ts : 24
- journal-decision-editorial.test.ts : 9
- editorial-restitution-markdown.test.ts : 7
Total 40.

TypeScript : 40 erreurs, 0 dans src. Identique à la référence. Aucune erreur nouvelle.
git diff --check : propre.
Build canonique : réussi. Build servi : i3-oJCXsVDVuzuIr62h52.

## Fake / Real

Effets injectés APPLIED avec editorialNote. Pas un échec PostgreSQL. Pas une compréhension LIVE de Nora. DETERMINISTIC PROVEN sur la restitution ciblée. Pas de BEHAVIOR PROVEN global, pas de READY FOR REAL, pas de réception DEV.

## Préservation

Fichiers hors diff : semantic-qualification.ts, service.ts, journal-editorial.ts, pilotage/service.ts, nora-adapter.ts, schéma, migrations. Le service consomme déjà les deux fonctions et recopie status ainsi que ownerRef. Aucune nouvelle table.

## Identité DEV

URL http://127.0.0.1:3100. SHA 68c21e316cee7aab6503b3ea94cd88731b976159. Build i3-oJCXsVDVuzuIr62h52. PID 73398. CWD : worktree candidat, projects/sfia-studio-next/web. PostgreSQL 127.0.0.1:5433, base sfia_next_dev. Documents DEV imposés au démarrage. Login 200. Version 0.0.0-dev.
Rollback : /tmp/sfia-dev-rollback-3e5c3bf1-next, build qIMuCIfY9okig_iqclHTh. Les rollbacks antérieurs ne sont pas écrasés.

## GitHub DEV

Provider real. Mutations documentary. Un dépôt d'écriture. Fichier d'environnement non modifié. Aucun appel produit.

## Equipéo et RECETTE

Explications des trois décisions du tour réussi : 0.
RECETTE : PID 19349, build 0okhoVe3MrL9ZDTdYWAYr, login 200, base sfia_next_recette_ml4.

## Réserves

La production éditoriale naturelle de Nora n'est pas prouvée. Ces tests ne provoquent pas un échec réel d'écriture PostgreSQL. Ils prouvent que la note déjà posée sur l'effet survit au groupe et reçoit LIMITED. DEV-04 n'est pas exécuté. Les données historiques ne sont pas reprises.

## Diff Git 3e5c3bf1..68c21e31

Les espaces de fin de ligne de ce diff embarqué sont retirés pour le contrôle du handoff. Le diff Git du commit fait foi.

```
diff --git a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
index d2ac3a4b..886b1706 100644
--- a/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
+++ b/projects/sfia-studio-next/architecture-technique/parcours-projet/contrat-technique-journal.md
@@ -2,6 +2,8 @@

 **VALIDATED IN CONTENT BY MORRIS.** Construction livrée après `89e6f207`. Voir [décision](../../governance/decisions/2026-12-05-exclusivite-cognitive-nora.md) et [cartographie et contrat](../nora/cartographie-et-contrat-neutralite-linguistique-studio.md).

+**Suivi as-built — 06/12/2026, restitution groupée.** Lorsque plusieurs arbitrages sont restitués ensemble, l'insuffisance d'explication reste sous l'arbitrage qui la porte. L'activité de la décision enregistrée reste COMPLETED. L'activité de l'insuffisance est LIMITED et reprend la référence de cette décision. L'absence de présentation n'ajoute pas cette activité.
+
 **Suivi as-built — 06/12/2026, contrat partiel.** Chaque champ de `decisionPresentation` se conserve seul. Un champ invalide est retiré sans effacer les autres. Le document stocké ne reçoit un titre que si Nora l'a produit. L'affichage utilise alors le libellé historique, qui n'est pas présenté comme un titre de Nora. Une écriture AVAILABLE conserve l'explication. SKIPPED, FAILED, CONFLICT ou une exception laissent la décision et disent que l'explication n'a pas été conservée. L'absence de présentation n'est pas une panne.

 **Suivi as-built — 06/12/2026, Journal.** Nora fournit `decisionPresentation` : titre métier, résumé, motivation exprimée par le Pilote lorsqu'elle existe, et lecture propre lorsqu'elle est établie. L'absence de cette présentation n'empêche pas l'enregistrement. Le titre n'est pas découpé dans l'énoncé ni pris sur un code technique. L'objectif d'un cycle est `cycleObjective`, distinct de la phrase d'ouverture. `RETAIN_TRAJECTORY` et `OPEN_CYCLE` sont déjà les décisions ; elles ne sont pas répétées par un `RECORD_DECISION` du même choix.
diff --git a/projects/sfia-studio-next/construction/delivery-history.md b/projects/sfia-studio-next/construction/delivery-history.md
index 42b656d5..1ec68db3 100644
--- a/projects/sfia-studio-next/construction/delivery-history.md
+++ b/projects/sfia-studio-next/construction/delivery-history.md
@@ -1,3 +1,7 @@
+## Complément DEV — 06/12/2026 — restitution groupée des insuffisances éditoriales
+
+Parent `3e5c3bf1`. Revue `5ca8a59f`. R01, R03 et R04 acceptés. R02 accepté avec réserve. Dans un groupe de décisions, chaque note d'explication non conservée reste attachée à son arbitrage. L'activité de la décision APPLIED reste COMPLETED. L'insuffisance éditoriale est LIMITED, avec la même référence. Aucune note n'est ajoutée lorsqu'aucune insuffisance n'existe. Contrats de qualification et services propriétaires inchangés. Aucune migration. Données Equipéo non reprises. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.
+
 ## Complément DEV — 06/12/2026 — contrat éditorial et objectif de cycle

 Parent `3c802f0a`. Revue `ab68d598`. Quatre écarts fermés dans le même lot ML5. Une présentation partielle conserve chaque contribution valide. Le titre de repli n'est pas enregistré comme un titre de Nora. Le résultat d'écriture de l'explication est distingué : enregistrée, absente, non conservée, échec, conflit. L'échec n'annule pas la décision. La reconnaissance lexicale de l'objectif de cycle est supprimée. L'absence est le jeton `CYCLE_OBJECTIVE_ABSENT`. L'énoncé d'ouverture ne reprend ni l'objectif ni le résumé. Aucune migration. Données Equipéo non reprises. NO RELEASE. `0.0.0-dev`. Le SHA servi est celui du commit de cette note.
diff --git a/projects/sfia-studio-next/governance/roadmap.md b/projects/sfia-studio-next/governance/roadmap.md
index 3f1f9d2c..d912cc56 100644
--- a/projects/sfia-studio-next/governance/roadmap.md
+++ b/projects/sfia-studio-next/governance/roadmap.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — Living Roadmap

+## ÉTAT COURANT — 06/12/2026 — restitution groupée des explications
+
+La revue de `3e5c3bf1` accepte R01, R03 et R04. La réserve R02 est fermée dans le consommateur de restitution : une insuffisance éditoriale reste visible dans un groupe de décisions, et son activité est LIMITED sans retirer le COMPLETED de la décision. La qualification naturelle Equipéo n'est pas reprise. DEV-04 reste reporté. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.
+
 ## ÉTAT COURANT — 06/12/2026 — écarts résiduels du contrat éditorial

 La revue de `3c802f0a` a confirmé les corrections J01–J05 et laissé quatre écarts. Ils sont fermés : présentation partielle conservée, résultat d'écriture de l'explication restitué, reconnaissance lexicale de l'objectif supprimée, énoncé d'ouverture distinct de la finalité. La qualification naturelle Equipéo n'est pas reprise. DEV-04 reste reporté. R5 IN PROGRESS. ML5 OPEN. NO RELEASE. NOT ADOPTED.
diff --git a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
index cb52e537..d34829cf 100644
--- a/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
+++ b/projects/sfia-studio-next/validation-qualite/couverture/ml5-registre-couverture-et-revue-de-developpement.md
@@ -1,5 +1,9 @@
 # SFIA Studio Next — ML5 · Registre de couverture et de revue du développement

+## Checkpoint 06/12/2026 — restitution groupée des insuffisances éditoriales
+
+IMPLEMENTED sur les fonctions de restitution déjà consommées par le tour. Une, puis deux décisions APPLIED, avec une note, avec deux notes, avant ou après une opération typée, et avec un refus voisin : chaque note reste sous son arbitrage, une seule fois. L'activité de la décision reste COMPLETED. La note est LIMITED et porte la référence de cette décision. Sans note, aucune activité LIMITED n'est ajoutée. Un refus reste FAILED. DETERMINISTIC PROVEN sur ces fixtures. Pas de qualification LIVE. DEV-04 NOT RUN.
+
 ## Checkpoint 06/12/2026 — contrat éditorial partiel et objectif de cycle

 IMPLEMENTED. Une motivation, une analyse ou un titre valides se conservent séparément. Une présentation vide ou nulle est isolée sans rejeter la décision. AVAILABLE, y compris un rejeu idempotent, n'annonce pas un second texte. SKIPPED, FAILED, CONFLICT et une exception technique restituent que l'explication n'a pas été conservée. L'objectif « Ouvrir l'accès au référentiel fonctionnel aux équipes des sites pilotes. » est persisté tel quel. Sans objectif, le cycle porte `CYCLE_OBJECTIVE_ABSENT`. Sans énoncé, l'ouverture dit l'acte exécuté, pas la finalité. COVERAGE VERIFIED sur ces contrats injectés. Production spontanée de Nora non prouvée. DEV-04 NOT RUN.
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts b/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts
index 4405beca..fa7ba897 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/pilotage-effect-restitution.ts
@@ -61,18 +61,34 @@ function stripPreEffectHedges(text: string): string {
  * Natural métier restitution (MP-11 / Morris 2026-11-27).
  * Confirm only after Studio owner outcome; avoid technical « Résultat Studio » blocks.
  */
+function editorialNoteOf(effect: NonNullable<PilotageEffectView>): string {
+  return effect.editorialNote?.trim() ?? "";
+}
+
 function withEditorialNote(
   effect: NonNullable<PilotageEffectView>,
   lines: { conversation: string[]; activity: string[] },
 ): { conversation: string[]; activity: string[] } {
-  const note = effect.editorialNote?.trim();
+  const note = editorialNoteOf(effect);
   if (!note) return lines;
   return {
     conversation: [...lines.conversation, note],
-    activity: [...lines.activity, note],
+    activity: lines.activity,
   };
 }

+/** Keep the note on the same list item as the decision it belongs to. */
+function recordBullet(effect: NonNullable<PilotageEffectView>): string {
+  const statement = displayedStatement(effect) || "arbitrage";
+  const note = editorialNoteOf(effect);
+  if (!note) return `- ${statement}`;
+  const attached = note
+    .split("\n")
+    .map((line) => `  ${line}`)
+    .join("\n");
+  return `- ${statement}\n${attached}`;
+}
+
 function effectSplit(
   effect: NonNullable<PilotageEffectView>,
   turn?: { openCycleAttempted?: boolean },
@@ -208,7 +224,7 @@ export function pilotageEffectActivityFacts(
     if (!effect) return;
     const stEarly = (effect.status ?? "").toUpperCase();
     if (!effect.attempted && stEarly !== "NOT_EXECUTED") return;
-    const split = withEditorialNote(effect, effectSplit(effect));
+    const split = effectSplit(effect);
     const st = (effect.status ?? "UNKNOWN").toUpperCase();
     const status: PilotageActivityFact["status"] =
       st === "APPLIED"
@@ -222,6 +238,10 @@ export function pilotageEffectActivityFacts(
     for (const summary of split.activity) {
       out.push({ summary, status, ownerRef });
     }
+    const note = editorialNoteOf(effect);
+    if (note && !split.activity.some((line) => line.trim() === note)) {
+      out.push({ summary: note, status: "LIMITED", ownerRef });
+    }
   });
   return out;
 }
@@ -253,7 +273,7 @@ export function composePilotageEffectRestitution(input: {
   let recordRun: Array<NonNullable<PilotageEffectView>> = [];
   const flushRecords = () => {
     if (recordRun.length > 1) {
-      const lines = recordRun.map((effect) => `- ${displayedStatement(effect) || "arbitrage"}`);
+      const lines = recordRun.map((effect) => recordBullet(effect));
       sections.push(`J'ai enregistré ${recordRun.length} arbitrages :\n${lines.join("\n")}`);
     } else if (recordRun.length === 1) {
       const facts = withEditorialNote(recordRun[0]!, effectSplit(recordRun[0]!, turn)).conversation;
diff --git a/projects/sfia-studio-next/web/tests/unit/ensemble07-pilotage-effect-restitution.test.ts b/projects/sfia-studio-next/web/tests/unit/ensemble07-pilotage-effect-restitution.test.ts
index b041e466..3a76f819 100644
--- a/projects/sfia-studio-next/web/tests/unit/ensemble07-pilotage-effect-restitution.test.ts
+++ b/projects/sfia-studio-next/web/tests/unit/ensemble07-pilotage-effect-restitution.test.ts
@@ -147,6 +147,200 @@ describe("E07 post-effect métier restitution", () => {
   });
 });

+const NOTE_A = "Explication non conservée pour le premier arbitrage.";
+const NOTE_B = "Explication non conservée pour le second arbitrage.";
+
+function recorded(statement: string, decisionId: string, editorialNote?: string) {
+  return {
+    attempted: true,
+    operation: "RECORD_DECISION" as const,
+    status: "APPLIED" as const,
+    decisionId,
+    officialStatement: statement,
+    ...(editorialNote ? { editorialNote } : {}),
+  };
+}
+
+describe("grouped editorial restitution", () => {
+  it("keeps one successful decision without inventing an editorial failure", () => {
+    const out = composePilotageEffectRestitution({
+      priorContent: "",
+      effects: [recorded("Le transfert possède une référence unique.", "dec_1")],
+    });
+    expect(out).toContain("Le transfert possède une référence unique.");
+    expect(out).not.toContain(NOTE_A);
+    expect(out.match(/enregistré/gi)).toHaveLength(1);
+  });
+
+  it("keeps the note on one successful decision", () => {
+    const out = composePilotageEffectRestitution({
+      priorContent: "",
+      effects: [recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A)],
+    });
+    expect(out).toContain("Le transfert possède une référence unique.");
+    expect(out.match(new RegExp(NOTE_A, "g"))).toHaveLength(1);
+  });
+
+  it("groups two successful decisions without an editorial note", () => {
+    const out = composePilotageEffectRestitution({
+      priorContent: "",
+      effects: [
+        recorded("Le transfert possède une référence unique.", "dec_1"),
+        recorded("Le site destinataire confirme la réception.", "dec_2"),
+      ],
+    });
+    expect(out).toContain("J'ai enregistré 2 arbitrages");
+    expect(out).toContain("- Le transfert possède une référence unique.");
+    expect(out).toContain("- Le site destinataire confirme la réception.");
+    expect(out).not.toContain("non conservée");
+  });
+
+  it("attaches one editorial note to the decision that carries it", () => {
+    const out = composePilotageEffectRestitution({
+      priorContent: "",
+      effects: [
+        recorded("Le transfert possède une référence unique.", "dec_1"),
+        recorded("Le site destinataire confirme la réception.", "dec_2", NOTE_B),
+      ],
+    });
+    expect(out).toContain(
+      "- Le transfert possède une référence unique.\n- Le site destinataire confirme la réception.\n  " +
+        NOTE_B,
+    );
+    expect(out.match(new RegExp(NOTE_B, "g"))).toHaveLength(1);
+    expect(out).not.toContain(NOTE_A);
+  });
+
+  it("keeps each editorial note on its own decision", () => {
+    const out = composePilotageEffectRestitution({
+      priorContent: "",
+      effects: [
+        recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A),
+        recorded("Le site destinataire confirme la réception.", "dec_2", NOTE_B),
+      ],
+    });
+    expect(out).toContain(
+      "- Le transfert possède une référence unique.\n  " +
+        NOTE_A +
+        "\n- Le site destinataire confirme la réception.\n  " +
+        NOTE_B,
+    );
+    expect(out.match(new RegExp(NOTE_A, "g"))).toHaveLength(1);
+    expect(out.match(new RegExp(NOTE_B, "g"))).toHaveLength(1);
+  });
+
+  it("keeps the notes inside a group that precedes a typed operation", () => {
+    const out = composePilotageEffectRestitution({
+      priorContent: "",
+      effects: [
+        recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A),
+        recorded("Le site destinataire confirme la réception.", "dec_2"),
+        { attempted: true, operation: "OPEN_CYCLE", status: "APPLIED" },
+      ],
+    });
+    const groupAt = out.indexOf("J'ai enregistré 2 arbitrages");
+    const openAt = out.indexOf("cycle demandé est maintenant ouvert");
+    expect(groupAt).toBeGreaterThanOrEqual(0);
+    expect(openAt).toBeGreaterThan(groupAt);
+    expect(out.slice(groupAt, openAt)).toContain(NOTE_A);
+    expect(out.slice(openAt)).not.toContain(NOTE_A);
+  });
+
+  it("keeps the notes inside a group that follows a typed operation", () => {
+    const out = composePilotageEffectRestitution({
+      priorContent: "",
+      effects: [
+        { attempted: true, operation: "RETAIN_TRAJECTORY", status: "APPLIED" },
+        recorded("Le transfert possède une référence unique.", "dec_1"),
+        recorded("Le site destinataire confirme la réception.", "dec_2", NOTE_B),
+      ],
+    });
+    const retainAt = out.indexOf("orientation de trajectoire est retenue");
+    const groupAt = out.indexOf("J'ai enregistré 2 arbitrages");
+    expect(retainAt).toBeGreaterThanOrEqual(0);
+    expect(groupAt).toBeGreaterThan(retainAt);
+    expect(out.slice(0, groupAt)).not.toContain(NOTE_B);
+    expect(out.slice(groupAt)).toContain(NOTE_B);
+  });
+
+  it("keeps mixed owner results and does not move a note onto a refusal", () => {
+    const out = composePilotageEffectRestitution({
+      priorContent: "",
+      effects: [
+        recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A),
+        recorded("Le site destinataire confirme la réception.", "dec_2", NOTE_B),
+        {
+          attempted: true,
+          operation: "LIFT_RESTRICTION",
+          status: "REJECTED",
+          reason: "Confirmation explicite requise.",
+        },
+      ],
+    });
+    expect(out).toContain("J'ai enregistré 2 arbitrages");
+    expect(out).toContain(NOTE_A);
+    expect(out).toContain(NOTE_B);
+    expect(out).toContain("Je n'ai pas pu appliquer");
+    const refusalAt = out.indexOf("Je n'ai pas pu appliquer");
+    expect(out.slice(refusalAt)).not.toContain(NOTE_A);
+    expect(out.slice(refusalAt)).not.toContain(NOTE_B);
+  });
+});
+
+describe("editorial activity status", () => {
+  it("marks the decision completed and the missing explanation limited", () => {
+    const facts = pilotageEffectActivityFacts([
+      recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A),
+    ]);
+    const decision = facts.filter((fact) => fact.summary !== NOTE_A);
+    const notes = facts.filter((fact) => fact.summary === NOTE_A);
+    expect(decision.length).toBeGreaterThan(0);
+    expect(decision.every((fact) => fact.status === "COMPLETED" && fact.ownerRef === "dec_1")).toBe(
+      true,
+    );
+    expect(notes).toEqual([{ summary: NOTE_A, status: "LIMITED", ownerRef: "dec_1" }]);
+  });
+
+  it("does not add an insufficiency activity when no note exists", () => {
+    const facts = pilotageEffectActivityFacts([
+      recorded("Le transfert possède une référence unique.", "dec_1"),
+    ]);
+    expect(facts.every((fact) => fact.status === "COMPLETED")).toBe(true);
+    expect(facts.some((fact) => fact.status === "LIMITED")).toBe(false);
+  });
+
+  it("keeps each decision reference on its own insufficiency", () => {
+    const facts = pilotageEffectActivityFacts([
+      recorded("Le transfert possède une référence unique.", "dec_1", NOTE_A),
+      recorded("Le site destinataire confirme la réception.", "dec_2"),
+      recorded("Le stock de départ est figé.", "dec_3", NOTE_B),
+    ]);
+    expect(facts.filter((fact) => fact.summary === NOTE_A)).toEqual([
+      { summary: NOTE_A, status: "LIMITED", ownerRef: "dec_1" },
+    ]);
+    expect(facts.filter((fact) => fact.ownerRef === "dec_2").every((fact) => fact.status === "COMPLETED")).toBe(
+      true,
+    );
+    expect(facts.filter((fact) => fact.summary === NOTE_B)).toEqual([
+      { summary: NOTE_B, status: "LIMITED", ownerRef: "dec_3" },
+    ]);
+  });
+
+  it("preserves a rejected effect and does not invent an editorial activity", () => {
+    const facts = pilotageEffectActivityFacts([
+      {
+        attempted: true,
+        operation: "LIFT_RESTRICTION",
+        status: "REJECTED",
+        reason: "Confirmation explicite requise.",
+        decisionId: "dec_x",
+      },
+    ]);
+    expect(facts.every((fact) => fact.status === "FAILED" && fact.ownerRef === "dec_x")).toBe(true);
+    expect(facts.some((fact) => fact.status === "LIMITED")).toBe(false);
+  });
+});
+
 describe("E07 technical mission message projection", () => {
   const dump =
     "### Suite de mission\nProjet créé (projectId=proj_abc). Aucune étape.\n\n" +
```
