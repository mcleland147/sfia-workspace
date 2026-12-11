# Review Pack FULL — Live supervision diagnosis

Cycle 9 — QA / validation. Profil Standard. Typologie RUN / Support.
Date du pack : 2026-12-11.
Candidat : 0.1.0. Guidance cognitive uniquement. Aucune décision Morris n'est prise par ce pack.

Verdict du pack :

**LIVE SUPERVISION ROOT CAUSE PARTIALLY ESTABLISHED — REMEDIATION PROPOSAL WITH RESERVES**

La proposition n'est pas appliquée. Elle n'est pas un GO.

## 1. Git Truth

| Élément | Observé |
|---|---|
| Dépôt | mcleland147/sfia-workspace |
| Branche | fix/next-governed-realization |
| Worktree | /Users/morris/Projects/sfia-wt-next-governed-realization |
| HEAD | 27948104a287b5270caf8481454b170675664287 |
| origin de la branche | identique au HEAD |
| Base origin/main | c2fd6f0551ae396d07a6e1d108a7b906b1702a43 |
| Arbre web HEAD | 464f5aa87a51a8ad0472d898aeedbdcda175e7d2 |
| Candidat servi | be787251a246a42300cf0feed7ebb2416587cba5 |
| Arbre web servi | identique : 464f5aa87a51a8ad0472d898aeedbdcda175e7d2 |
| Handoff précédent | 07b29660a3de70d6fc26438b549830061ba23af2 |
| Blob précédent | 5d41c830148d0ee2f8713f8354315d7a508266af |
| Index | vide |
| Modifications suivies | aucune |
| Non suivi | .tmp-sfia-review/ uniquement |

Aucun reset, stash, rebase, commit projet ou push projet.

## 2. Sources lues

Méthode : template v2.6 §8 et §9.1, routing, operating model, rules, validation checklist, CKC 04-qa-validation (guidance).

Gouvernance : SEF, roadmap, naming, environnements, product versioning, décisions R4, exclusivité Nora, frontière d'autorité, réception N05.

Fonctionnel et suivi : réalisation opérationnelle gouvernée, intégration Git, résultats et preuves, dossier de qualification, rapport N05, registre ML5, delivery-history, suivi macro-lot §4–§8 et §15, §19–§22.

Code servi, arbre identique au HEAD documentaire :

- web/src/domains/execution/cursor-sdk-adapter.ts
- web/src/domains/execution/cursor-attempt-service.ts
- web/src/domains/execution/cursor-live-supervisor.ts
- web/src/domains/execution/realization-activity.ts
- web/src/components/figma/CursorRealizationSurface.tsx
- SDK installé @cursor/sdk 1.4.2, types Run.conversation et Run.stream

La vidéo Morris n'est pas dans le workspace. Elle n'a pas été visionnée. Les horaires d'interface cités par Morris sont une preuve d'entrée, confrontée ensuite aux timestamps persistés.

## 3. Runtime observé

| Élément | Observé |
|---|---|
| RECETTE | PID 23565, cwd du worktree recette content-20261211, écoute 127.0.0.1:3200 |
| BUILD_ID | MH73y3XuW4Lvw2IApDm_B |
| SOURCE_SHA du script de démarrage | be787251a246a42300cf0feed7ebb2416587cba5 |
| SDK | 1.4.2 dans ce worktree |
| DEV | PID 64071 présent, port 3100 non redémarré |
| STUDIO_LANE | RECETTE, forcé par le script et présent dans l'env |
| STUDIO_GITHUB_PROVIDER | real |
| SFIA_CURSOR_EFFECT_MODE | LIVE |
| STUDIO_DEV_TEST_LOGIN | 0, reforcé par le script |
| STUDIO_DEV_AUTO_SESSION | 0, forcé par le script |
| Fixtures | le script retire STUDIO_FORCE_NORA_FIXTURE, STUDIO_E2E et la dictée substituée |
| Nora | aucune clé de fournisseur simulé dans l'env RECETTE. Aucun appel Nora dans ce cycle |
| Base | conteneur sfia-next-recette-pg, base et rôle sfia_next_recette_ml4 |
| Table de version de schéma | absente (drizzle.__drizzle_migrations et recherche information_schema vides) |

La version de schéma n'est pas un numéro relu. La ligne de tentative porte les champs de projection live du code servi. Lecture SQL en transaction READ ONLY. Aucune route de réconciliation, aucun Agent.getRun, aucun run.conversation, aucun stream, aucun redémarrage.

## 4. Identité S2

| Élément | Valeur |
|---|---|
| Projet | proj_5b3c6334-f42a-44cd-b157-17e50ca04256 |
| Intervention | riv_f592bd8e-e539-4aea-82ac-68b0b88b842d |
| Contrat | tctr_d95b5dd0-beeb-4aff-bf5a-ea14b0b9a839 version 1 |
| Empreinte contrat | 0c04bfcb7b27087c1411b604ddcc0c6b41f741d7eee6d10781878ec9bf77fda4 |
| Statut contrat | DRAFT, créé 2026-12-11 18:32:41Z |
| Tentative | efx_9ef1f9c5-2619-42aa-be91-48816bf7c267 |
| Statut tentative | COMPLETED |
| Créée | 2026-12-11 18:51:48.722Z |
| Mise à jour | 2026-12-11 18:52:56.794Z |
| HumanDecision | dec_22d25eac-489d-4eda-9177-6c0a77e0d6f1 |
| Kind / état | CURSOR_EXECUTION_MANDATE / APPLICABLE |
| Objet | la tentative elle-même |
| Effective | 2026-12-11 18:51:51.483Z |
| agentId | agent-11b1d647-5a11-433e-bef7-14af19cbda01 |
| sdkRunId | run-588dd3a7-a99b-45fc-84be-e0ebca434794 |
| Modèle demandé | composer-2.5 |
| Modèle appliqué | composer-2.5 |
| Durée fournisseur | 52789 ms |
| terminalStatus | finished |
| Empreinte d'instruction | préfixe f4a2ab89a25d36db |
| Texte de transmission | longueur 21602, empreinte préfixe a3f8ca88ede9c4c6 |
| Dépôt | mcleland147/chantiers360 |
| Base | procura/approval-eligibility-v1 @ 448529402dfb |
| Opérations prévues | create_branch, commit, push |
| Branche dans le plan | vide au moment du plan. La branche publiée est un effet observé ensuite |
| Workspace | suffixe cursor/b20e361bd6cb9ca6/04301796aa5c91f6/default |

## 5. Consolidation S1 / S2

### CA01

Le contrat historique tctr_1a22778c-a73b-43b8-9376-cab07dca1867 reste en version 3, DRAFT, même intervention, empreinte 29ae888a8bc8c56f1efc8f812544f43345e97aa4d1f59b180a1435fc5721c93a.

Le contrat S2 est un autre identifiant, version 1, même intervention. Son empreinte est celle déclarée dans le handoff métier. L'instruction persistée contient le motif métier « approbateur » et ne contient pas l'acte de reprise « Reprendre l'enregistrement ». Le corps complet n'est pas recopié ici.

### CA02

Le mandat persisté porte le dépôt, la base, le SHA et les trois opérations. La branche distante procura/approval-eligibility-multi-candidate pointe sur 346346799f5f70df225c037428d5d5e42f315cff. La base distante procura/approval-eligibility-v1 est restée 448529402dfb239ca0863bd4c68767343924d9b2. La comparaison distante est ahead de 2 commits et 7 fichiers, tous sous procura/approval-eligibility/. Premier commit f3f6ba4fa562ba34ab15c1c4272b8f197d8e377a. Second commit 346346799f5f70df225c037428d5d5e42f315cff.

### CA03

Ordre persisté : décision 18:51:51.483Z, événement de transmission 18:51:51.546Z, providerInvokedAt 18:51:51.582Z, accusé et prise en charge 18:51:56.495Z, agent et run renseignés. Le texte envoyé est prouvé localement par sa longueur et son empreinte. L'accusé SDK prouve une prise en charge du run. Il ne prouve pas que le fournisseur a renvoyé l'empreinte du texte. La transmission intégrale côté fournisseur reste non attestée au-delà de cet accusé.

### CA04

Run terminé, modèle demandé égal au modèle appliqué, durée fournisseur présente. Les effets Git lus à distance restent sous procura/approval-eligibility/. Le cwd observé est un workspace Cursor. R35 / A5 demeure : ce chemin n'est pas une sandbox OS, et le diff Git ne démontre pas un confinement absolu.

### CA11

Rapport SDK présent (reportMarkdown longueur 4011, sdkOriginalReport présent, contenu non recopié). Collecte démarrée 18:52:56.017Z, terminée 18:52:56.789Z, pipeline COMPLETE. Review Handoff métier rhf_4be4d412-215d-491b-bbe9-58e245e9d060. Qualification rqual_9d3c2541-12a1-4e72-ad0f-5a8f9ead756a. Les fichiers REVIEW-HANDOFF.md et collection-manifest.json sont dans le diff distant. Aucune recollecte n'a été lancée. Ce handoff métier n'est pas le handoff engineering de ce cycle.

### CA12

Le retour favorable de Morris sur le cockpit est retenu comme preuve d'entrée. Aucune interaction Nora n'a été lancée. L'accompagnement conversationnel pendant le run reste non éprouvé.

## 6. Chronologie réelle

Les timestamps ci-dessous sont ceux de PostgreSQL, en UTC. L'interface est en Europe/Paris, soit UTC+1 à cette date. 18:51:56Z est 19:51:56 à Paris. 18:52:47Z est 19:52:47 à Paris. Ces deux horaires coïncident avec le récit Morris. Ils ne sont pas des heures de production SDK natives.

| Instant UTC | Provenance | Fait |
|---|---|---|
| 18:32:41.896 | technical_contracts.created_at | contrat V1 créé |
| 18:51:48.722 | effect_attempts.created_at | tentative créée |
| 18:51:51.483 | human_decisions | mandat applicable |
| 18:51:51.520 | result_json sendRequestedAt | envoi demandé |
| 18:51:51.546 | observation kind=transmission | texte local déclaré persisté avant l'appel |
| 18:51:51.582 | providerInvokedAt | appel fournisseur demandé |
| 18:51:56.495 | ackReceivedAt, runObservedAt, observation kind=takeover | prise en charge du run |
| 18:52:47.553 | observationFreshAt et 38 observations | seul lot d'activité outil et fin observée |
| 18:52:56.017 | restitutionStartedAt | collecte des restitutions |
| 18:52:56.789 | restitutionCompletedAt | collecte terminée |
| 18:52:56.794 | effect_attempts.updated_at | ligne close |

Durée fournisseur déclarée : 52789 ms, proche de l'écart 18:51:56.495 → 18:52:47.553 (51,1 s). Cette proximité n'est pas une preuve que conversation() est resté ouvert pendant toute cette durée.

Les 38 lignes de 18:52:47.553Z se répartissent en 37 activity et 1 natural_end. Catégories des activity : command_execution 13, file_modification 13, source_consultation 10, test_execution 1. Le natural_end porte le libellé Studio : la fin est observée par Studio, et l'instant exact du fournisseur n'est pas repris comme heure de fin.

Aucune observation d'outil n'existe entre la prise en charge et ce lot. observationFreshAt n'est pas un historique : chaque observation réussie l'écrase. L'absence de valeur intermédiaire persistée ne prouve pas l'absence de ticks réussis mais vides.

Les journaux RECETTE ne contiennent pas l'identifiant de tentative ni l'identifiant de run. La durée serveur de conversation() est NON OBSERVÉE.

## 7. Matrice de remontée

| Événement | Reçu SDK | Observé Studio | Persisté | Disponible API | Affiché |
|---|---|---|---|---|---|
| Transmission | NON OBSERVÉ | 18:51:51.546Z | même instant | ensuite, via GET | les deux premiers faits, selon Morris |
| Prise en charge | accusé 18:51:56.495Z | même instant | même instant | ensuite | selon Morris, vers 19:51:56 Paris |
| 37 activités outil | instant natif NON OBSERVÉ | un seul retour d'observation | toutes à 18:52:47.553Z | seulement après cette écriture | lot groupé vers 19:52:47 Paris |
| Fin de run | durationMs fournisseur, sans horodatage d'événement | 18:52:47.553Z | même instant | même barrière | même lot |
| Review Handoff | NON OBSERVÉ comme événement SDK | collecte 18:52:56.017Z–18:52:56.789Z | ces deux timestamps | après collecte | Morris : 19:52:51 Paris, à 4 s près |

Le polling de trois secondes lit les tentatives déjà persistées. Il ne pouvait pas afficher les 37 activités avant 18:52:47.553Z, parce qu'elles n'étaient pas en base.

## 8. Mécanisme lu dans le code servi

activitiesFromHandle draine le tampon mémoire, puis attend run.conversation() avant de rendre les activités, y compris celles déjà drainées.

```316:334:projects/sfia-studio-next/web/src/domains/execution/cursor-sdk-adapter.ts
async function activitiesFromHandle(
  run: {
    conversation?: () => Promise<unknown>;
    supports?: (operation: string) => boolean;
  },
  runId: string,
): Promise<{ activities: MappedActivity[]; conversationLimit: string | null }> {
  const buffered = drainLiveActivities(runId);
  if (typeof run.conversation !== "function" || run.supports?.("conversation") === false) {
    return { activities: dedupeActivities(buffered), conversationLimit: "CONVERSATION_UNSUPPORTED" };
  }
  try {
    const turns = await run.conversation();
    const replayed = mapConversationTurns(Array.isArray(turns) ? turns as never : []);
    return { activities: dedupeActivities([...buffered, ...replayed]), conversationLimit: null };
  } catch {
    return { activities: dedupeActivities(buffered), conversationLimit: "CONVERSATION_UNAVAILABLE" };
  }
}
```

observeLiveCursorRun appelle Agent.getRun puis activitiesFromHandle avant de lire le statut. Le tampon n'est donc pas publié tant que l'instantané de conversation n'est pas revenu.

Le service donne ensuite une seule heure Studio à tout le lot :

```2344:2357:projects/sfia-studio-next/web/src/domains/execution/cursor-attempt-service.ts
    const observedAt = new Date().toISOString();
    const observedMode = effectObservationMode(plan.effectProviderMode, observed.limits);
    const activityRows = (observed.activities ?? []).map((item) => ({
      key: item.key,
      kind: item.kind,
      source: "SDK" as const,
      observedAt,
      summary: item.summary,
      detail: item.detail,
      category: item.category,
      icon: item.icon,
      phase: item.phase,
      mode: observedMode === "SUBSTITUTE" ? "LIVE" as const : observedMode,
    }));
```

Le superviseur appelle cette réconciliation. Tant que runningTick est vrai, les ticks suivants sortent sans rien écrire. L'intervalle est 3000 ms. Un appel long annule donc plusieurs cycles.

```78:93:projects/sfia-studio-next/web/src/domains/execution/cursor-live-supervisor.ts
async function tickOnce(entry: SupervisorEntry): Promise<void> {
  if (entry.stopped || entry.runningTick) return;
  if (nowMs() < entry.resumeAtMs) return;
  entry.runningTick = true;
  entry.ticks += 1;
  try {
    const { reconcileCursorExecution } = await import("./cursor-attempt-service");
    const result = await reconcileCursorExecution({
      pilotId: entry.pilotId,
      projectId: entry.projectId,
      attemptId: entry.attemptId,
    });
```

Le cockpit, lui, consulte déjà sans fournisseur. reload() fait trois GET. L'intervalle de trois secondes ne s'arme que pour une tentative DISPATCHED, AUTHORIZED ou AMBIGUOUS. Actualiser appelle POST .../reconcile et pose busy, ce qui grise le bouton pendant toute la réponse.

mapInteractionUpdate ne conserve que tool-call-started et tool-call-completed. Les deltas de texte et de réflexion sont écartés. mapConversationTurns ne reconstruit que des toolCall en phase completed, sans heure native. La simultanéité affichée est donc l'heure d'observation Studio, pas une heure fournisseur.

Le type SDK 1.4.2 expose stream() comme générateur et conversation() comme promesse d'un instantané. Le chemin d'observation n'utilise pas stream(). Aucun appel SDK n'a été fait pour mesurer la durée réelle de conversation() sur ce run.

## 9. Hypothèses

| Id | Statut | Fait |
|---|---|---|
| H1 livraison tardive SDK | NON OBSERVÉE | aucun timestamp onDelta n'est persisté. Le gel peut venir du SDK, du blocage Studio, ou des deux |
| H2 observation bloquante | CONFIRMÉE comme code, suffisante pour le gel persisté | le tampon est rendu seulement après conversation(). Les 37 activités n'existent en base qu'à 18:52:47.553Z |
| H3 superviseur bloqué | CONFIRMÉE comme conséquence | runningTick supprime les ticks pendant l'attente. La durée exacte du tick n'est pas journalisée |
| H4 perte de tampon | NON CONFIRMÉE | 37 activités et la fin sont présentes. Rien ne prouve une perte. Le plafond de 80 n'est pas atteint |
| H5 Actualiser attend le fournisseur | CONFIRMÉE comme code | le POST reconcile est le même chemin, et busy grise le bouton jusqu'à la réponse. Le récit Morris du bouton grisé puis du lot groupé correspond à cette attente. La durée du POST n'est pas dans les journaux |
| H6 projection navigateur en retard sur la base | RÉFUTÉE comme cause principale | la base n'avait pas les activités avant 18:52:47.553Z. Le GET de trois secondes ne pouvait rien afficher de plus. Une course de réponses anciennes n'est pas exclue, et elle n'explique pas le trou en base |
| H7 horodatage groupé | CONFIRMÉE | une seule observedAt est posée sur tout le lot. L'heure n'est pas une heure d'événement SDK |

## 10. Cause et niveau de preuve

Cause établie du symptôme visible : Studio ne publie pas les activités outil au fur et à mesure. Il les écrit en un lot, avec une heure unique, quand observeLiveCursorRun revient. Ce retour attend run.conversation(). Le cockpit automatique n'affiche que des lignes déjà écrites. Actualiser attend cette même lecture.

Réserve : on ne sait pas si le tampon mémoire contenait déjà ces événements pendant les 51 secondes, ou si le SDK ne les a délivrés qu'à la fin. Les deux restent compatibles avec la base. La durée de conversation() sur ce run n'est pas journalisée.

Ce n'est pas un défaut de polling à trois secondes. Raccourcir l'intervalle n'aurait rien affiché avant l'écriture.

## 11. Fonctionnement actuel

1. send enregistre onDelta dans un tampon mémoire, seulement pour les outils.
2. Le retour de send draine ce tampon dans le résultat de dispatch. Il ne reste alors que les faits de transmission et de prise en charge.
3. Le superviseur, toutes les trois secondes s'il n'est pas déjà occupé, appelle reconcile.
4. reconcile appelle getRun puis conversation() avant de persister.
5. Le GET du cockpit relit la base.
6. Actualiser relance reconcile et bloque le bouton.

Dépendance problématique : la fraîcheur affichée dépend d'un instantané SDK qui peut être long, alors que le tampon et le GET existent déjà.

## 12. Cible recommandée

Une seule correction, locale.

A. Publier d'abord le tampon déjà reçu. activitiesFromHandle rend les activités drainées sans attendre conversation(). Leur persistance et le rafraîchissement de l'état d'observation se font dans ce retour court.

B. Lire le statut du run sans attendre l'instantané. Un run encore running ne déclenche pas conversation().

C. Réserver conversation() à la reprise des événements manquants et à l'état terminal : run finished, error ou cancelled, ou tampon vide alors que le statut est déjà terminal. Le résultat est fusionné et dédupliqué par la clé existante. Cette lecture ne tient pas runningTick au-delà d'une limite courte. Si elle dépasse la limite, le tick publie quand même ce qui est déjà drainé et note l'indisponibilité de l'instantané, sans inventer d'activité.

D. Actualiser appelle reload(), le GET déjà utilisé par le polling. Il ne pose pas busy sur tout le cockpit. Un rattrapage fournisseur reste disponible, séparé, et n'est pas le geste de suivi ordinaire.

E. Conserver l'intervalle de trois secondes. Il suffit dès que les faits sont en base.

Aucun SSE, aucun WebSocket, aucun second superviseur, aucun bus, aucune table, aucun appel Nora par tick. stream() n'est pas ajouté dans cette correction. Il ne devient utile que si une preuve LIVE ultérieure montre que les onDelta d'outils n'arrivent qu'à la fin alors que le tampon est publié sans attente. Cette décision resterait un GO séparé.

Les heures affichées restent des heures d'observation Studio. On ne fabrique pas d'heure fournisseur. Un lot reconstruit par conversation() reste identifiable par sa clé existante et n'est pas redaté s'il est déjà persisté.

## 13. Options

| Option | Décision |
|---|---|
| Correction minimale : ne plus attendre conversation() pour publier le tampon, et sortir Actualiser du POST lent | retenue |
| Ajouter stream() maintenant | écartée tant que H1 n'est pas mesurée |
| Second canal, bus, table ou superviseur | écartée. Les mécanismes existent |
| Baisser le polling sous trois secondes | écartée. Le trou est en amont de l'affichage |

La rationalisation est locale : elle retire une attente du chemin chaud. Elle n'ajoute pas de pipeline.

## 14. Fichiers concernés par la proposition

Aucun fichier n'est modifié dans ce cycle.

Proposition ultérieure, sous GO distinct :

- cursor-sdk-adapter.ts — retour du tampon avant l'instantané, instantané borné au terminal et aux manques
- cursor-attempt-service.ts — persister le lot court, ne pas redater une clé déjà écrite
- cursor-live-supervisor.ts — le tick reste unique, il ne reste plus bloqué par l'instantané
- CursorRealizationSurface.tsx — Actualiser devient le GET existant

Hors périmètre : design du cockpit, continuité contractuelle, N07, chantier transverse observabilité.

Blast radius : le chemin d'observation LIVE et le bouton Actualiser. Le dispatch, l'autorité D6, l'unicité de tentative, l'arrêt demandé puis confirmé, l'absence de redispatch, la déduplication, la reprise au démarrage, l'état terminal et la collecte des restitutions restent ceux déjà en place. La collecte terminale continue d'être déclenchée par le statut terminal, après l'observation, et non par chaque tick.

Réversibilité : le changement est local aux quatre fichiers. Revenir à l'attente de conversation() restaure le comportement actuel.

Risque principal : si le SDK ne remplit le tampon qu'à la fin, la correction débloque le bouton et la fraîcheur d'état, mais les activités outil resteront groupées. C'est exactement ce que la preuve LIVE ultérieure doit distinguer. Second risque : un conversation() tardif qui réécrit des clés déjà vues. La déduplication actuelle par clé doit rester, et une clé déjà persistée ne change pas d'heure.

## 15. Challenge

| Cas | Attendu de la correction |
|---|---|
| Deltas présents dans le tampon pendant que conversation() est lent | ils sont en base avant le retour de l'instantané |
| conversation() lent ou en erreur | le tick publie le tampon et note l'indisponibilité de l'instantané |
| Deltas reçus pendant un tick | le tick suivant, trois secondes plus tard au plus, les draine |
| Aucun delta pendant un intervalle | le GET n'ajoute rien, et l'état reste « aucune nouvelle activité observée », distinct d'une observation indisponible |
| Reconnexion du navigateur | le GET relit la base. Le superviseur serveur continue |
| Actualiser pendant le run | le GET répond sans attendre le fournisseur |
| Fin pendant une observation | le statut terminal et le tampon sont écrits. L'instantané complète les manques une fois, puis la collecte existante part |
| Reconstruction historique | les clés déjà présentes ne sont pas dupliquées ni redatées |
| Collecte après la fin | inchangée, après le terminal, sans recollecte déclenchée par le tick |
| STOP pendant le suivi | l'arrêt demandé puis confirmé reste le chemin actuel. L'observation ne relance pas |
| Reprise au démarrage | resumeDispatchedLiveSupervisors reste une observation, sans second dispatch |

Limite assumée : le test déterministe prouve le chemin Studio. Il ne prouve pas la cadence réelle des onDelta LIVE.

## 16. Matrice CA proposée

À inscrire plus tard dans le suivi. Non écrite dans les documents projet.

| Critère | Proposition |
|---|---|
| CA01 | preuves d'identité, d'attache, d'empreinte et de conservation du motif métier consolidées. Le corps intégral n'est pas recopié |
| CA02 | mandat et effets distants cohérents. Base inchangée |
| CA03 | chaîne décision → contrat → tentative → texte local → accusé agent/run consolidée. Réception intégrale du texte par le fournisseur non attestée au-delà de l'accusé |
| CA04 | run LIVE terminé et effets Git dans le périmètre lu. R35 maintenue |
| CA05 | NON SATISFAIT en LIVE. Le gel est persisté |
| CA06 | PARTIEL. Début, fin, durée fournisseur et modèle sont attestés. L'ordre interne du lot n'a pas d'heures distinctes |
| CA07 | non repris dans ce cycle |
| CA11 | restitutions présentes et corrélées, sans recollecte |
| CA12 | cockpit apprécié par Morris. Accompagnement Nora pendant le run non éprouvé |
| S1 | accepté avec réserves par Morris |
| S2 | exécution réelle nominale observée. CA05 non satisfait |

R07, R10 et R35 restent selon leurs arbitrages. Dette TypeScript et écart C4 inchangés. N07 et N08 différés. La densité des sources dans l'instruction technique reste une réserve UX non bloquante, hors implémentation. Le chantier transverse observabilité / FinOps n'est pas ouvert par ce diagnostic.

## 17. Contrat de qualification proposé

Cycle ultérieur, après arbitrage Morris. Aucun test n'est ajouté maintenant.

Harness existants à étendre, sans nouveau runtime : tests/unit/ml5-c13-live-supervisor.test.ts et les tests unitaires de realization-activity. Le test nouveau doit émettre des activités outil avant la fin, retarder conversation(), et montrer qu'elles sont persistées et lisibles par le GET avant le terminal. Un test qui ne les voit que dans l'état terminal ne qualifie pas CA05.

Scénarios A à K de la section 15. Le scénario navigateur vérifie que le polling de trois secondes affiche un événement nouveau sans clic sur Actualiser, et qu'Actualiser ne reste pas grisé le temps d'une lecture fournisseur.

Délai attendu côté Studio : au plus un intervalle de superviseur plus un intervalle de GET après qu'un onDelta d'outil est dans le tampon, soit de l'ordre de six secondes une fois l'événement reçu. Ce délai n'est pas une garantie du fournisseur. Si le SDK ne délivre rien avant la fin, le critère LIVE de progressivité échoue encore, et le rapport doit le dire ainsi.

Trajectoire :

1. ce diagnostic
2. revue contradictoire ChatGPT
3. arbitrage Morris sur la correction minimale
4. correction et qualification déterministe
5. livraison RECETTE sous mandat distinct
6. une réalisation LIVE bornée qui couvre CA05 et CA06, et peut couvrir CA07 et CA12 si Morris l'autorise dans ce même run
7. S3 seulement après une observation nominale déjà obtenue. Ne pas interrompre le run qui doit prouver CA05
8. S6 ensuite
9. consolidation S4 / S5
10. réception N05–N06 seulement après ces preuves

S3 n'est pas autorisé par ce cycle.

## 18. Checkpoint documentaire proposé

À recopier plus tard dans le suivi, pas dans ce cycle.

S1 accepté avec réserves par Morris. S2 observé sur efx_9ef1f9c5, run-588dd3a7, contrat tctr_d95b5dd0 V1. CA05 LIVE non satisfait : 37 activités outil et la fin partagent l'heure Studio 2026-12-11T18:52:47.553Z. CA06 partiel. CA01, CA02, CA03, CA04 et CA11 consolidés dans le handoff de diagnostic, avec les limites de transmission et de confinement. Cockpit apprécié. Réserve UX sur la densité des sources, hors implémentation. R07, R10, R35, dette TypeScript et C4 maintenus. N07 et N08 différés. Correction de supervision proposée, non appliquée : publier le tampon sans attendre conversation(), réserver l'instantané au rattrapage terminal, et faire d'Actualiser un GET.

## 19. Décisions Morris demandées

1. Autoriser, dans un cycle ultérieur, la correction minimale décrite en section 12.
2. Autoriser le contrat de qualification de la section 17, y compris une preuve LIVE bornée après la correction.
3. Confirmer que stream(), un second canal et le chantier transverse restent hors de cette correction.
4. Choisir si la preuve LIVE ultérieure groupe CA05, CA06, CA07 et CA12, ou seulement CA05 et CA06.
5. Laisser S3 non autorisé jusqu'après la preuve nominale.

## 20. Fake / Real

Applicable. Frontières : SDK, superviseur, PostgreSQL, API, navigateur, restitutions, GitHub. Entrée REAL : la tentative terminée, lue sans nouvel appel. Harness : les tests existants ont été identifiés, aucun n'a été exécuté ni ajouté. Realism gap : un test scripté ne mesure pas la cadence onDelta du SDK LIVE. Preuve REAL bornée : cycle suivant, après correction et GO. DETERMINISTIC PROVEN n'est pas READY FOR REAL. Hors scope : correction, CA05 LIVE PASS, S3, réception N06.

## 21. Garde-fous

Aucune implémentation. Aucun fichier projet modifié. Aucune mutation RECETTE. Aucun dispatch. Aucun appel fournisseur. Aucun secret recopié. Aucune route de réconciliation appelée. HEAD projet inchangé à la rédaction de ce pack.

## 22. Verdict

LIVE SUPERVISION ROOT CAUSE PARTIALLY ESTABLISHED — REMEDIATION PROPOSAL WITH RESERVES

Prochaine action : revue contradictoire ChatGPT, puis arbitrage Morris. Pas de mandat de correction dans ce cycle.
