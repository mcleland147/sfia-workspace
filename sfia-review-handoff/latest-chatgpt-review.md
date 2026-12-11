# Review Pack FULL — finalisation ciblée N05–N06

Cycle 8. Profil Critical. Typologie EVOL. Date du pack : 11/12/2026, 14:20 Europe/Paris.

Verdict du pack : GOVERNED REALIZATION FINALIZATION — CANDIDATE PUBLISHED WITH RESERVES.

Ce pack ne couvre que ce cycle. Il n'est pas une synthèse des cycles précédents. Le code publié ne remplace pas les preuves ci-dessous.

## Git Truth

Initial, avant fast-forward :

- dépôt `mcleland147/sfia-workspace`
- worktree `/Users/morris/Projects/sfia-wt-next-governed-realization`
- branche `fix/next-governed-realization`
- HEAD local `90a5385c3a7c30df384849502f84c0f3c6c5868a`
- HEAD distant `2d617d9d135df936816604a22409bdfb3d7c0bb0`
- base main `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`
- seul écart distant : `docs(next): consolidate final governed realization review and UX feedback`
- diff : `suivi-macro-lot.md`, 48 insertions, 0 suppression
- blob du document : `f76a88fe6c9645c42cf4ada49ea879034aa299b3`
- arbre de travail suivi propre, seul non suivi `.tmp-sfia-review/`

Synchronisation : `git merge --ff-only`. HEAD devenu `2d617d9d135df936816604a22409bdfb3d7c0bb0`. Blob confirmé. Pas de reset, stash ni rebase.

Final :

- HEAD local et distant `22b41f95a7baad3770cf1f8643379cb20739af6e`
- message `fix(next): finalize realization collection and cockpit`
- arbre `web/` `bb75645d1146bd7c954ace2428b18eb9907c96d4`
- base main inchangée `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`
- push fast-forward `2d617d9d..22b41f95`
- comparaison local/distant : identique
- commits depuis main : `12aaa831`, `90a5385c`, `2d617d9d`, `22b41f95`
- lien : https://github.com/mcleland147/sfia-workspace/commit/22b41f95a7baad3770cf1f8643379cb20739af6e
- non suivi conservé : `.tmp-sfia-review/` uniquement
- aucun push de main, aucun force-push, aucune PR, aucun merge

## Sources

Méthode et gouvernance lues aux cycles précédents de ce worktree et non rouvertes : template de cycle, guide de routage, modèle opératoire, règles, checklist, standard QA, SEF, roadmap, nommage, environnements, versioning, décision du 09/12/2026.

Source de pilotage lue à `2d617d9d` : `suivi-macro-lot.md` §6, §8, §11, §12 et §13. Le §13 prévaut sur les exemples UX antérieurs. Handoff précédent `f447d9f19eac0164a6879d1f3f2e693e118f8254`, blob `8cae7af0bddb1441b359178a18f78743d204fa95`. Arbitrages A1–A13 non rouverts. Roadmap distante non modifiée.

## ENV-01

DEV : port 3100, processus node 64071, répertoire le worktree, `STUDIO_LANE=DEV`, Cursor et GitHub scriptés. Le processus n'a pas été redémarré. Les sources servies sont celles du worktree, désormais identiques au commit `22b41f95`. RECETTE : port 3200, processus node 90663, non modifié. SOURCE_SHA historique `c664fdd9eb7a8e8fc25da61b16bee6eb739e551a`. BUILD_ID `bSNjwhFFCJnGOdOop14uv`. Aucune migration. Version produit `0.0.0-dev`. NO RELEASE. STABLE NOT AVAILABLE.

## T1 — collecte terminale

Constat confirmé sur `90a5385c` : sans claim actif, `reconcileCursorExecution` persistait l'état terminal puis revenait avant `collectTripleRestitution` et `runAutonomousRestitutionAfterTerminal`.

Mécanisme retenu : `ensureTerminalRestitution`. Les deux issues, claim actif et claim absent, l'appellent après l'écriture. La fonction relit la ligne. Elle ne collecte que si l'état persisté est terminal et si `restitutionCollectionConcluded` est faux. `COMPLETE`, `PARTIAL` ou `FAILED` déjà horodaté, et `FAILED` déjà qualifié, ne sont pas rejoués. `COLLECTING`, `QUALIFYING`, `NORA` et l'absence de statut restent reprenables par le claim de collecte existant. `attachNoraCognitive` reste faux. Aucun second pipeline. La réponse du reconcile est la ligne relue, pas l'instantané d'avant l'appel.

```ts
export async function ensureTerminalRestitution(input: {
  pilotId: string;
  projectId: string;
  attemptId: string;
}): Promise<void> {
  const current = (
    await db.select().from(effectAttempts).where(eq(effectAttempts.id, input.attemptId)).limit(1)
  )[0];
  if (!current) return;
  const live = parseLive(current.resultJson);
  const terminal =
    live.terminalStatus === "finished" ||
    live.terminalStatus === "error" ||
    live.terminalStatus === "cancelled";
  if (!terminal || restitutionCollectionConcluded(live)) return;
  const { collectTripleRestitution } = await import("./triple-restitution");
  await collectTripleRestitution({
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptId: input.attemptId,
  });
  const { runAutonomousRestitutionAfterTerminal } = await import("./cursor-autonomous-restitution");
  await runAutonomousRestitutionAfterTerminal({
    pilotId: input.pilotId,
    projectId: input.projectId,
    attemptId: input.attemptId,
    attachNoraCognitive: false,
  });
}
```

Preuve PostgreSQL : une tentative terminée, claim relâché, empreinte et STOP conservés, collecte exécutée, second appel sans nouveau handoff ni nouvel horodatage. Une tentative avec claim actif écrit les faits filtrés puis collecte. Les deux tests sont dans `ml5-c4-triple-restitution.pg.test.ts` et passent.

## T2 — intégrité concurrente

`observationFacts` ne conserve que les clés d'observation. STOP, transmission, restitution, identité et horodatages déjà établis ne font pas partie du patch. Sous verrou, `persistObservedProjection` fusionne ces faits avec la ligne relue. Un terminal déjà établi n'est pas remplacé. Un échec d'observation met la fraîcheur à nul seulement si le terminal n'est pas déjà établi. Le chemin avec claim passe le même objet filtré à `persistCursorOwnedResult`. Si la ligne est déjà terminale et que l'observation est indisponible, l'état et la fraîcheur entrants sont ignorés.

Preuve unitaire : un instantané qui porte un STOP nul, une autre empreinte et un autre terminal ne remplace pas le STOP, l'empreinte, le rapport, le statut de restitution ni le terminal `cancelled` déjà établi. L'observation nouvelle est ajoutée. Preuve PostgreSQL : le claim actif conserve `stopRequestedAt`, `transmissionFingerprint`, `transmissionText` et `reportMarkdown`.

## UX1 à UX4

UX1. Le bouton `followup-refresh` n'a plus de libellé visible. Il mesure 32×32. `aria-label` et `title` restent « Actualiser l'activité ».

UX2. La colonne réservée de 163 px est retirée. La ligne est `16px minmax(0, 1fr) auto 12px`. À 390 px le statut reste sur la même ligne. Mesure desktop et 390 : écart du chevron au bord du panneau 25 px, homogène, sans débordement de ligne.

UX3. `gitMandatePresentation` projette des lignes icônées. Le mandat canonique et `gitMandateReading` restent. Exemple Horizon observé : dépôt `horizon/app` / Modification du dépôt ; branche `qual/ex-008-v2` / Branche proposée · Choix délégué ; Base : main ; Création de branche · Commit · Publication. Une branche déclarée différente est une ligne distincte. L'absence de Git, la lecture seule et l'incohérence restent fidèles. Les limites restent dépliables.

UX4. Titre « Synthèse opérationnelle ». Fin avec reçu, accessible et publication : « La réalisation est terminée. Les livrables sont publiés et les restitutions techniques sont disponibles pour analyse. » puis « Qualification des résultats à poursuivre. » Retour partiel : « La réalisation est terminée. Le retour technique est partiel. » En cours : « La réalisation est en cours. Prise en charge observée. » Arrêt demandé : confirmation non établie, effets conservés. Aucun appel de modèle.

## Fichiers

Aucun fichier créé. Douze fichiers modifiés, +620 / −134 :

- `suivi-macro-lot.md` — §14 ajouté, §13 conservé
- `delivery-history.md` — entrée courante
- `ml5-registre-couverture-et-revue-de-developpement.md` — checkpoint
- `RealizationFollowup.tsx` — icône, lignes Git, synthèse
- `tokens.css` — bouton, lignes Git, alignement des statuts
- `attempt-observation.ts` — `observationFacts`, `restitutionCollectionConcluded`
- `cursor-attempt-service.ts` — `ensureTerminalRestitution`, delta d'observation, relecture
- `cursor-claim.ts` — observation indisponible ignorée sur terminal déjà établi
- `git-mandate.ts` — `gitMandatePresentation`
- `realization-activity.ts` — `cockpitSynthesis`
- `ml5-c4-triple-restitution.pg.test.ts` — deux tests
- `governed-realization-remediation.test.ts` — faits, synthèse, présentation

`git diff --check` propre. Pas de secret, pas de `.env`, pas de capture dans le commit.

## Validations

- unitaires du lot : 22/22
- PostgreSQL nouveau : collecte sans claim et sans duplication ; claim concurrent qui conserve STOP, transmission et rapport ; les deux passent
- suite C4 historique « collects the three objects after Oui without D8 » : échec aussi sur `2d617d9d`, avant ce correctif. La restitution autonome insère déjà une qualification déterministe. Dette préexistante, non corrigée.
- typecheck : aucune erreur nouvelle dans les fichiers de ce lot. Les erreurs préexistantes hors lot ne sont pas requalifiées.
- navigateur DEV 3100, harness `visual-reference`, desktop et 390
- clic du rapport sur l'état terminé : le panneau de lecture s'ouvre, avec retour à la tentative
- captures, non versionnées :
  - `/var/folders/b9/5c00r70d7_l8kjth6vpfmn8m0000gn/T/cursor/screenshots/finalization-finished-desktop.png`
  - `finalization-running-desktop.png`
  - `finalization-stop-desktop.png`
  - `finalization-partial-desktop.png`
  - `finalization-finished-390.png`
- comparaison §13 : structure à deux panneaux conservée ; icône seule ; statuts en fin de ligne ; périmètre Git structuré ; synthèse contextualisée ; traçabilité repliée ; trois restitutions cliquables quand les droits du harness le permettent
- à 390 px le document ne déborde pas. Le rail mesure 0×0. Aucun élément fixe ne recouvre le périmètre Git.

## Matrice CA01–CA12

| Critère | État après ce cycle |
|---|---|
| CA01 mandat Git | conservé, présentation seule ajoutée |
| CA02 transmission | conservée ; T2 ne la réécrit pas |
| CA03 confidentialité | conservée, aucun élargissement |
| CA04 activité LIVE | ouvert |
| CA05 interruption LIVE | ouvert |
| CA06 persistance et concurrence | renforcé par T2, preuve PG scriptée |
| CA07 fraîcheur LIVE | ouvert |
| CA08 collecte et idempotence | renforcé par T1, preuve PG scriptée |
| CA09 handoff | parseur inchangé |
| CA10 cockpit | UX1–UX4 observés en harness |
| CA11 contexte Nora | faits opérationnels inchangés ; pas d'appel Nora |
| CA12 qualification LIVE | ouvert |

## Réserves

CA04, CA05 LIVE, CA07 LIVE et CA12 LIVE restent à produire manuellement au cycle suivant, sous GO distinct. La fraîcheur réelle de getRun et de conversation sur un run détaché n'est pas éprouvée. Une activité sans identifiant peut réapparaître après redémarrage. Le modèle servi reste non établi. Aucun nouveau run métier. DETERMINISTIC PROVEN n'est pas READY FOR REAL. N05 et N06 ne sont pas réceptionnés. N07 différé. N08 non lancé.

## Prochaine étape

Revue indépendante ChatGPT sur ce handoff. Revue visuelle Morris des cinq captures. GO de mise à disposition RECETTE distinct. Qualification complémentaire. Réception N05–N06 seulement après ce GO. Puis N07, puis N08.

## Review Handoff

Décision required. Mode publish-in-cycle. Source : `.tmp-sfia-review/chatgpt-review.md`. Branche `sfia/review-handoff`. Fichier `sfia-review-handoff/latest-chatgpt-review.md`. Le SHA de handoff est celui du commit qui publie ce fichier. Il est vérifié après publication et reporté dans le rapport Cursor. Il n'est pas connu au moment de la rédaction de cette source.
