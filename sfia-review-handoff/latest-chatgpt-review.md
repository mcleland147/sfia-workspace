# Review Pack FULL — livraison DEV et RECETTE du candidat d'identification du tour

Date : 18/12/2026, 14:35 Europe/Paris.
Cycle : Delivery projet, Critical. Continuation du macro-lot ATLAS-020 / ATLAS-021.
Mandat Morris : push du candidat exact, conservation du runtime DEV s'il correspond, livraison RECETTE du même SHA, sans nouveau développement.
Verdict : READY FOR MORRIS RECETTE ACCEPTANCE.
ATLAS-020 OPEN. ATLAS-021 OPEN. N08 suspendue. ML5 OPEN. R5 IN PROGRESS. R6 NOT STARTED. NO RELEASE. NOT ADOPTED.

## 1. Git Truth

Dépôt mcleland147/sfia-workspace.
Branche fix/next-git-native-capabilities.
Candidat publié : d46037e098d6da055d0decf768246dc30fe4ec43.
Arbre : e84829118f58bb19aee4e75fee9f386d8850d21c.
Parent : 0621858d8dc3be0a564690850b7d1a7a7ad47285.
origin/main : 2f075779b77af35524445ef643998c69caa745c5.
Push fast-forward : 0621858d8..d46037e09. Aucun force push, aucun rebase, aucun commit supplémentaire.
Worktree de construction : /Users/morris/Projects/sfia-wt-next-git-native-capabilities. Seuls des dossiers temporaires de revue restent non suivis.
Commit : https://github.com/mcleland147/sfia-workspace/commit/d46037e098d6da055d0decf768246dc30fe4ec43
Preuves : https://github.com/mcleland147/sfia-workspace/tree/d46037e098d6da055d0decf768246dc30fe4ec43/projects/sfia-studio-next/validation-qualite/qualification-integree/campagne-atlas/evidence/bilan-read-performance/2026-12-18-progressive-activity
Test : blob 26f8bebd783a57ee362a240209c15ac1d2c6e08f
Route : blob 4621d712419d829bbef51b681b05a123c350dee9
Service : blob 3169d4e77d8bd92a431051bdac9b084caadef938
Manifeste de preuve : blob 32aae284cd7a06f907fc1ffa6a1f75939c4516e5

Handoff précédent : 4cbb5a07f73fbdcb4b6bcc7c773ba8d03f9dc24b, blob f2b9d5063ccacab7ec165a7074531af1c1328aac.

## 2. Sources

SEF, roadmap, environnements et promotions, versioning, décisions d'exclusivité cognitive et de permissions Git, conducteur, cadrage du correctif de bilans, handoff précédent et preuves 2026-12-18-progressive-activity. NO RELEASE. STABLE NOT AVAILABLE. ENV-01 respecté : DEV 5433 / sfia_next_dev, RECETTE 5434 / sfia_next_recette_ml4. Aucune migration, aucun seed, aucun appel Nora.

## 3. Correctif livré, sans modification

Le suivi appelle `?view=identity`. `lookupTurnIdentityByClientKey` vérifie le Pilote, la préparation et la conversation, puis retourne l'identifiant durable et le statut. Elle ne lit pas resultJson et n'appelle pas la restitution. La reprise sans ce paramètre conserve `lookupDurableTurnByClientKey`.

Cause déjà établie et non rejouée ici : sur RECETTE `0621858d8`, le tour Atlas `op_495e4dba` avait une médiane de 4,74 s entre lectures complètes, au-dessus de l'abandon client de 4 s, alors que le premier événement existait 19 s après la réservation. AtelierFlux, sans bilan canonique, restait dans le cycle de 800 ms.

Réserves inchangées : affichage du chronomètre non prouvé au navigateur ; délai avant le premier événement non requalifié ; échec historique D8 dépendant de l'ordre des tests, déjà présent sur `0621858d8` ; coût GitHub réel non remesuré.

## 4. DEV

Avant et après identiques. Aucune reconstruction.
URL : http://127.0.0.1:3100
SHA : d46037e098d6da055d0decf768246dc30fe4ec43
Arbre : e84829118f58bb19aee4e75fee9f386d8850d21c
BUILD_ID : Go7A_ssXjnyeAH1tXYN_f
Worktree : /Users/morris/Projects/sfia-wt-next-git-native-capabilities/projects/sfia-studio-next/web
PID : 63955
Base : sfia_next_dev sur 127.0.0.1:5433
/login : 200
Mode observé au démarrage : cursor=LIVE, github=REAL, lane=DEV

## 5. RECETTE

Avant :
URL http://127.0.0.1:3200
SHA 0621858d8dc3be0a564690850b7d1a7a7ad47285
BUILD_ID HDTEDoc4DWwQD3YUn47dw
PID 25557
Worktree /Users/morris/Projects/sfia-wt-recette-0621858d8/projects/sfia-studio-next/web
Aucun tour RUNNING ou ACCEPTED.

Sauvegarde, non publiée :
/Users/morris/.local/share/sfia-studio-next/backups/sfia_next_recette_ml4-20261218T133315Z-pre-d46037e09.dump
Taille 4 058 749 octets
SHA-256 7179afeec23c01162b036c0fe71e313057bb25b4cba6094a2a63c2e1043337a8
pg_restore -l : 415 entrées. Base sfia_next_recette_ml4, 127.0.0.1:5434.
Horodatage 2026-12-18T13:33:15Z.

Après :
SHA d46037e098d6da055d0decf768246dc30fe4ec43
Arbre e84829118f58bb19aee4e75fee9f386d8850d21c
BUILD_ID ROlTvDnF_ksiq3gmUVQwK
PID 78304
Worktree /Users/morris/Projects/sfia-wt-recette-d46037e09/projects/sfia-studio-next/web
Build : npx next build, exit 0, identité de base vérifiée port 5434 / sfia_next_recette_ml4 avant compilation.
/login 200, HTML contenant ROlTvDnF_ksiq3gmUVQwK.
Journal : SFIA_EFFECTIVE_MODE cursor=LIVE github=REAL lane=RECETTE, STUDIO_DEV_TEST_LOGIN=0.
Aucune migration. Aucun seed.

Comptages avant et après, identiques :
projets 35, conversations 205, messages 1223, tours 605, tentatives 30, qualifications 11, bilans canoniques 9, événements d'activité 3039, décisions humaines 44.

## 6. Rollback

Le worktree et le build HDTEDoc4DWwQD3YUn47dw restent dans /Users/morris/Projects/sfia-wt-recette-0621858d8.
Le script précédent est copié dans /Users/morris/.local/share/sfia-studio-next/bin/start-recette-ml5.sh.bak-0621858d8-20261218.
Retour applicatif : remettre ce script à la place de start-recette-ml5.sh, puis `launchctl kickstart -k gui/$(id -u)/com.sfia.studio.next.recette.ml4d-ux004`.
La base n'a pas été migrée. Ne la restaurer que si une restauration de données est réellement nécessaire, à partir du dump nommé ci-dessus.

## 7. Smoke

/login DEV 200 et RECETTE 200. Aucun message Nora envoyé. Le smoke ne prouve pas le chronomètre ni l'activité progressive.

## 8. Gates

| Gate | État | Preuve |
| --- | --- | --- |
| G1 Git Truth | PASS | HEAD, arbre et parent conformes avant push |
| G2 Publication | PASS | origin/fix/next-git-native-capabilities = d46037e09, arbre e84829118 |
| G3 DEV / Git | PASS | Même SHA, build Go7A_ssXjnyeAH1tXYN_f, PID 63955 conservé |
| G4 Sauvegarde | PASS | Dump lisible, SHA-256 relevé |
| G5 Isolation | PASS | Ports, bases et lanes distincts ; variable RECETTE non héritée par le shell de construction |
| G6 Build RECETTE | PASS | ROlTvDnF_ksiq3gmUVQwK depuis le SHA exact |
| G7 Données | PASS | Neuf comptages identiques, aucun tour actif avant bascule |
| G8 Smoke | PASS technique | /login 200 des deux côtés, sans travail cognitif |
| G9 Rollback | PASS | Script, worktree et build précédents conservés |
| G10 Review Pack | PASS | Ce document |
| G11 Handoff | voir publication | Publisher canonique |

## 9. Diff exploitable

Les pages de suivi remplacent l'URL by-key par la même URL suffixée de `?view=identity`. Les deux lectures de reprise, dans la page projet, ne reçoivent pas ce paramètre. Le diff complet du commit est celui de d46037e09. Extrait de la route :

```ts
if (new URL(req.url).searchParams.get("view") === "identity") {
  const identity = await lookupTurnIdentityByClientKey(session.pilotId, preparationId, decoded);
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

La fonction ajoutée ne sélectionne que l'identifiant et le statut, sous les trois filtres Pilote, préparation et conversation. Le test PostgreSQL `turn-identity-read.pg.test.ts` est le fichier nouveau complet, blob 26f8bebd783a57ee362a240209c15ac1d2c6e08f. Il vérifie l'absence des champs métier, l'autre Pilote, l'autre préparation, la session absente, l'absence de mutation, la conservation de la lecture durable, et un événement d'activité lisible avant le retour du fournisseur simulé.

## 10. Instruction ChatGPT

Relire ce handoff, le commit d46037e09 et son arbre e84829118. Vérifier `lookupTurnIdentityByClientKey` et le paramètre `view=identity`. Confirmer que les reprises sans ce paramètre appellent encore la lecture durable. Contrôler les manifestes DEV et RECETTE et l'égalité des comptages. Ne pas déclarer ATLAS-020 ni ATLAS-021 clos, ni le chronomètre prouvé.
