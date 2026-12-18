# Review Pack FULL — identification du tour pour le suivi Nora

Date : 18/12/2026, 14:00 Europe/Paris.
Cycle : Delivery projet, EVOL, Critical, R5 / ML5.
Mandat : rétablir un suivi d'activité progressif en séparant l'identification du tour de la restitution métier.
Verdict : READY WITH RESERVES — LIVE ACTIVITY CORRECTIVE CANDIDATE.
Publication projet : PROJECT PUSH PENDING MORRIS GO.
RECETTE : inchangée.
ATLAS-020 : OPEN. ATLAS-021 : OPEN. N08 : suspendue. ML5 : OPEN. R5 : IN PROGRESS. R6 : NOT STARTED. NO RELEASE. NOT ADOPTED.

## 1. Git Truth

Dépôt : mcleland147/sfia-workspace.
Worktree : /Users/morris/Projects/sfia-wt-next-git-native-capabilities.
Branche : fix/next-git-native-capabilities.
Entrée : 0621858d8dc3be0a564690850b7d1a7a7ad47285, arbre 78e67db8ab1eb18be5bb1fa95e389d40f70751cb, aligné sur origin au début du cycle.
Candidat local : d46037e098d6da055d0decf768246dc30fe4ec43.
Arbre : e84829118f58bb19aee4e75fee9f386d8850d21c.
Parent : 0621858d8dc3be0a564690850b7d1a7a7ad47285.
origin/main : 2f075779b77af35524445ef643998c69caa745c5.
Merge-base avec origin/main : c4fdfe4b6ef1643b59e4e24c08fa0cca686596c4.
Aucun rebase, aucun reset, aucun force push.
Non suivis laissés en place : .tmp-sfia-review/ et projects/sfia-studio-next/web/.tmp-sfia-review/.

## 2. Sources lues

Méthode et template SFIA déjà établis sur les blobs cités par le mandat. Gouvernance d'environnement, versioning, décisions d'exclusivité cognitive et de permissions Git, vision, conducteur, dossier d'architecture des bilans, campagne Atlas et preuves du 18/12. Code propriétaire : service conversationnel, route by-key, follower, projection d'activité, consultation dérivée, cache de résolution, accès Git.

## 3. Environnements

DEV de construction : http://127.0.0.1:3100, base sfia_next_dev sur 127.0.0.1:5433. Le processus d'entrée 24425 était absent. Le runtime livré est celui de ce cycle.
RECETTE observée et non modifiée : http://127.0.0.1:3200, PID 25557 au contrôle initial puis toujours le build HDTEDoc4DWwQD3YUn47dw, SHA 0621858d8dc3be0a564690850b7d1a7a7ad47285, worktree /Users/morris/Projects/sfia-wt-recette-0621858d8, base sfia_next_recette_ml4 sur 127.0.0.1:5434.
STABLE : NOT AVAILABLE.
Les mesures de phases ont utilisé une copie pg_dump, base sfia_next_activity_probe sur le PostgreSQL DEV, puis cette base a été détruite. Le dump local a été supprimé. Aucun appel GitHub n'est sorti de la machine : le jeton copié était expiré et un renouvellement aurait invalidé le jeton de RECETTE.
ENV ROUTING COMPLETE.

## 4. Diagnostic

Hypothèse ChatGPT : la route by-key exécute la récupération durable complète, peut dépasser 4 s, et le follower abandonne avant d'obtenir turnCommandId. Confirmée sur le processus RECETTE réel, pour Atlas, pas pour AtelierFlux.

Le follower de la page projet et de la page préparation n'utilise que turnCommandId. Deux autres appelants, la reprise au chargement et la réconciliation, utilisent status et pilotageEffect. Ils conservent la lecture complète.

lookupDurableTurnByClientKey enchaîne getPreparationContext, la lecture de la ligne, resolvePilotageEffectForReplay, recoverKnowledgeEffectsForReadPath, withheldDerivedStatements, dependentSelectionRestricted et scrubRestrictedValue. La route n'ouvre pas runWithRequestResolutionCache. primeResolution est donc sans effet. Chaque contrôle de restitution peut rappeler la liste courante des dépôts GitHub. getPreparationContext peut aussi rattacher une conversation sans projet : la lecture d'identité ne l'appelle pas.

Journaux RECETTE du 18/12, SHA 0621858d8, événement d3.turn.durable_lookup :

- Atlas, op_495e4dba-fd6e-40fd-99f3-8784202ae0ea, tour tcmd_8ad6b233-abb6-441c-a739-073236f8bc1b. 30 complétions. Écart minimum 3,80 s, médiane 4,74 s, maximum 11,46 s. Le client abandonne à 4 s, donc la réponse typique arrive après l'abandon. L'identifiant n'est pas retenu et la lecture d'activité n'est pas atteinte.
- Réservation 12:02:54.268Z. Premier événement 12:03:13.457Z, phase nora.objective, ANNOUNCED. 28 événements au total. Objectif clos 12:04:36.651Z. Tour COMPLETE 12:05:00.689Z. Les événements existaient 19 s après la réservation et n'ont pas alimenté le suivi.
- AtelierFlux, op_8ad1dd3d et op_d480ea1a, zéro bilan canonique. L'identité passe de absente à trouvée dans un cycle de 800 ms.

La durée de 32 s citée par Morris n'a pas été reproduite comme échantillon unique. Le silence observé sur ce tour Atlas dure environ 126 s entre la réservation et la complétion, avec des événements déjà écrits à partir de la 19e seconde. Le temps du modèle n'est pas la cause de l'absence de chronomètre : le chronomètre dépend de startedAt, qui n'arrive qu'avec la première page d'activité, elle-même après l'identité du tour.

Copie isolée, GitHub bloqué avant socket : lecture complète Atlas 46 ms, identité SQL 0 ms, activité 2 ms, contexte cognitif 78 ms. AtelierFlux lecture complète 12 ms. Procura lecture complète 63 ms, withheld 353 ms au premier appel. Ces temps n'incluent pas une liste GitHub réussie. Ils montrent que la requête d'identité seule n'est pas le coût de 4,74 s.

La première annonce d'activité reste après la préparation applicative. Sur ce tour, cet intervalle est de 19 s. Il n'a pas été réorganisé : ce n'est pas le défaut qui empêche le chronomètre une fois l'identité obtenue, et le mandat interdit d'annoncer une activité fictive pour masquer cette attente.

## 5. Correctif retenu

Option retenue : mode de lecture interne sur la route existante.
Écartées : nouvelle route, second registre de tours, cache durable de droits, allongement du timeout, accélération du polling, DataLoader, migration, index.

lookupTurnIdentityByClientKey sélectionne la préparation du Pilote, sa conversation, puis la ligne du tour dans cette conversation et pour ce Pilote. Elle retourne found, turnCommandId et status. Elle ne sélectionne pas resultJson. Une préparation ou une clé inconnue donne le même absent, sans oracle.

Le follower ajoute ?view=identity. Les reprises de projects/[projectId]/page.tsx aux lignes de réconciliation ne l'ajoutent pas.

La route, telle que publiée dans le commit local :

```ts
if (new URL(req.url).searchParams.get("view") === "identity") {
  const identity = await lookupTurnIdentityByClientKey(
    session.pilotId,
    preparationId,
    decoded,
  );
  if (!identity.found) {
    return NextResponse.json(
      { found: false, turnCommandId: null, status: null, requestId, errorCategory: "TURN_NOT_FOUND" },
      { status: 404 },
    );
  }
  return NextResponse.json({
    found: true,
    turnCommandId: identity.turnCommandId,
    status: identity.status,
    requestId,
  });
}
```

La fonction :

```ts
export async function lookupTurnIdentityByClientKey(
  pilotId: string,
  preparationId: string,
  clientTurnKey: string,
): Promise<{ found: boolean; turnCommandId: string | null; status: string | null }> {
  const key = clientTurnKey.trim();
  const absent = { found: false as const, turnCommandId: null, status: null };
  if (!key) return absent;
  const preparation = (
    await db
      .select({ id: preparations.id })
      .from(preparations)
      .where(and(eq(preparations.id, preparationId), eq(preparations.ownerPilotId, pilotId)))
      .limit(1)
  )[0];
  if (!preparation) return absent;
  const conversation = (
    await db
      .select({ id: conversations.id })
      .from(conversations)
      .where(and(eq(conversations.preparationId, preparationId), eq(conversations.ownerPilotId, pilotId)))
      .limit(1)
  )[0];
  if (!conversation) return absent;
  const row = (
    await db
      .select({ id: conversationTurnCommands.id, status: conversationTurnCommands.status })
      .from(conversationTurnCommands)
      .where(and(
        eq(conversationTurnCommands.conversationId, conversation.id),
        eq(conversationTurnCommands.ownerPilotId, pilotId),
        eq(conversationTurnCommands.clientTurnKey, key),
      ))
      .limit(1)
  )[0];
  if (!row) return absent;
  return { found: true, turnCommandId: row.id, status: row.status };
}
```

Fichiers modifiés : service.ts, la route by-key, les deux pages de follower, le test unitaire du follower, le test PostgreSQL turn-identity-read.pg.test.ts, le script de benchmark pour ne plus réécrire le pack du 18/12 sans SFIA_WRITE_BILAN_EVIDENCE=1, et les documents d'architecture, de campagne et de livraison. Aucune migration. Aucun index. Aucun cache durable.

## 6. Sécurité et équivalence

Test PostgreSQL sur sfia_next_e2e, exit 0 :

- Identité d'un tour RUNNING : turnCommandId exact, statut RUNNING.
- Réponse sans pilotageEffect, knowledgeEffects, resultJson, content, messages, generationId, operationId.
- Clé absente, autre préparation, autre Pilote : found false. L'autre Pilote reçoit 404 et turnCommandId null.
- Session absente : 401 SESSION_INVALID.
- withheldDerivedStatements n'est pas appelée par l'identité et l'est par la lecture durable.
- updatedAt et resultJson inchangés après les lectures.
- Pendant generateReply simulé, l'identité est RUNNING, au moins un événement d'activité est déjà lisible, startedAt est présent, et le message « Bonjour » est ensuite dans le contexte cognitif.

Test unitaire : une identification qui n'aboutit qu'à l'abandon de 4 s ne publie rien ; la tentative suivante lit la page d'activité et publie l'événement et startedAt.

Le test « keeps a historical d8 bilan readable » échoue lorsque tout le fichier realization-bilan.pg.test.ts est exécuté, et passe seul. Le même échec existe sur 0621858d8 non modifié. Il n'est pas introduit par ce correctif. Le fichier complet des autres tests de bilan, le cache de phase et l'accès activité passent. La non-régression de charge bilan-read-scale.pg.test.ts passe, médiane cognitive sous 2 s à 0 et à 150 bilans. Le pack 2026-12-18-batched-reads n'a pas été réécrit.

Build production Next.js 15.5.29 : Compiled successfully, contrôle de types inclus, exit 0. Avertissements préexistants hors du correctif.

Navigateur : NOT PROVEN. Un essai Playwright a affiché « Nora prépare sa réponse » pendant que la réponse finale était retenue, sans faire apparaître le chronomètre dans le délai observé. route.fetch de la route messages ne revenait pas. Le test a été retiré pour ne pas laisser un échec de harnais dans la suite. Cela ne prouve pas l'affichage LIVE.

## 7. Mesures

| Situation | Résultat |
| --- | --- |
| Atlas RECETTE, écart entre lectures by-key complètes | médiane 4,74 s, au-dessus de l'abandon 4 s |
| AtelierFlux RECETTE | identité dans le cycle de 800 ms |
| Atlas, réservation vers premier événement | 19 s |
| Atlas, réservation vers complétion du tour | environ 126 s |
| Identité SQL, copie sans GitHub | 0 à 1 ms |
| Lecture complète Atlas, copie sans GitHub | 46 ms |
| Lecture d'activité, copie sans GitHub | 2 ms |
| Contexte cognitif Atlas, copie sans GitHub | 78 ms |

La cible de 500 ms pour l'identité d'un tour déjà réservé est tenue sur la copie SQL. Elle n'a pas été rejouée sur le serveur RECETTE après correctif, parce que RECETTE n'est pas relivrée. La cible de 2 s entre persistance et affichage n'est pas prouvée au navigateur.

## 8. Runtime DEV

URL : http://127.0.0.1:3100.
SHA : d46037e098d6da055d0decf768246dc30fe4ec43.
Arbre : e84829118f58bb19aee4e75fee9f386d8850d21c.
BUILD_ID : Go7A_ssXjnyeAH1tXYN_f.
Worktree servi : /Users/morris/Projects/sfia-wt-next-git-native-capabilities/projects/sfia-studio-next/web.
PID next : 63955.
Port : 3100.
Base : sfia_next_dev, 127.0.0.1:5433.
Build : npx next build, exit 0, 18/12/2026.
Démarrage : SFIA_EFFECTIVE_MODE cursor=LIVE github=REAL lane=DEV. /login 200.
Git : commit local, non poussé. origin/fix/next-git-native-capabilities reste 0621858d8dc3be0a564690850b7d1a7a7ad47285 tant que Morris n'autorise pas le push.

## 9. RECETTE

Avant et après : SHA 0621858d8dc3be0a564690850b7d1a7a7ad47285, BUILD_ID HDTEDoc4DWwQD3YUn47dw, /login 200.
Aucune migration, aucun seed, aucun message Nora, aucun redémarrage.
La copie de mesure a été détruite. Le dump n'est pas publié.

## 10. Gates

| Gate | État | Preuve |
| --- | --- | --- |
| G1 Git et ENV | PASS | HEAD d'entrée aligné, lanes distinguées, RECETTE non écrite |
| G2 Diagnostic by-key | PASS | Journaux RECETTE et code de lookupDurableTurnByClientKey |
| G3 Expirations de 4 s | PASS | Médiane Atlas 4,74 s, abandon client 4 s |
| G4 Identification légère | PASS | lookupTurnIdentityByClientKey et view=identity |
| G5 Récupération métier | PASS | Lecture complète inchangée, test de pilotageEffect |
| G6 Isolation | PASS | Autre Pilote et autre préparation |
| G7 Absence de mutation | PASS | updatedAt et resultJson stables |
| G8 Concurrence du follower | PARTIAL | Abandon puis reprise prouvés en test unitaire ; pas de charge concurrente serveur |
| G9 Bilans | PASS avec réserve | Scale et fichier bilan, sauf l'échec d'ordre préexistant |
| G10 Mesures | PASS | Tableau ci-dessus |
| G11 Chronologie | PASS sur le tour Atlas journalisé | Pas une nouvelle exécution LIVE |
| G12 Navigateur | NOT PROVEN | Harnais non concluant |
| G13 Qualification technique | PASS ciblée | Tests cités et build production |
| G14 Documentation | PASS | Roadmap, cadrage, conducteur, historique |
| G15 Preuves | PASS locales | Dossier 2026-12-18-progressive-activity dans le commit |
| G16 DEV | PASS | Build Go7A_ssXjnyeAH1tXYN_f, /login 200 |
| G17 Push projet | NOT RUN | GO Morris non explicite dans ce mandat |
| G18 Review Pack | PASS | Ce document |
| G19 Handoff | voir verdict de publication | Publisher canonique |
| G20 RECETTE et réserves | PASS | Runtime RECETTE identique, réserves ci-dessous |

## 11. Réserves et sortie

- Le chronomètre, les tâches et le détail pendant un travail réel d'Atlas ou de Procura ne sont pas prouvés au navigateur.
- Le coût GitHub réel du chemin complet n'a pas été rejoué après le correctif. Le correctif évite ce chemin pour le suivi.
- Les 19 s avant le premier événement persistent. Elles ne sont pas masquées par une activité inventée.
- L'échec ordonné du test historique D8 est préexistant.
- RECETTE reste sur 0621858d8 jusqu'à un GO de livraison.
- La branche projet n'est pas poussée.

Sortie : Morris autorise le push s'il veut la revue distante du code, puis un GO de livraison RECETTE. Il exerce Atlas et Procura : ouvrir le projet, envoyer un message qui demande un travail réel, vérifier que le chronomètre et au moins une activité apparaissent avant la réponse finale. N08 ne reprend pas automatiquement.

## 12. Instruction ChatGPT

1. Lire ce handoff distant.
2. Ne pas traiter origin/fix/next-git-native-capabilities comme le candidat tant qu'il est encore 0621858d8 : le code d46037e09 est local et décrit ici.
3. Vérifier que view=identity ne renvoie pas pilotageEffect ni resultJson.
4. Vérifier que les reprises sans view=identity appellent encore lookupDurableTurnByClientKey.
5. Vérifier le filtrage Pilote, préparation et conversation.
6. Comparer la médiane 4,74 s au timeout 4 s.
7. Ne pas déclarer ATLAS-021 LIVE PROVEN, ni le push projet effectué, ni RECETTE à jour.
