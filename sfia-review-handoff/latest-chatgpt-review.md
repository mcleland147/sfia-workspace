# Review Pack FULL — Simplification de la continuité contractuelle, candidat DEV

Cycle 8 — Delivery. Profil Standard. Typologie EVOL.
Branche : `fix/next-governed-realization`
HEAD initial : `3f9ab72fae38fd5912d600f71fb3692f168b58f8`
HEAD final local et distant : `fb359d3d2289f762a65d595bfb6ac3d400ad5d72`
Base `origin/main` : `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`
Arbre web : `7d8517852a737255ceb76fe85f2ed29dcc84ba75`
Message : `refactor(next): simplify governed contract continuity`
RECETTE non basculée : `0292433622c2609fbbbdab8408e0cb5f4de4285d`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, processus 59032, port 3200.

Verdict :
CONTRACT CONTINUITY SIMPLIFICATION — CANDIDATE PUBLISHED WITH RESERVES

Ce verdict ne dit pas READY FOR REAL. Il ne réceptionne pas N05 ni N06.

## 1. Git Truth

Dépôt `mcleland147/sfia-workspace`. Worktree `/Users/morris/Projects/sfia-wt-next-governed-realization`.
Avant : HEAD `3f9ab72f`, identique à `origin`, 10 commits d'avance sur `origin/main`, 0 de retard. Seul untracked : `.tmp-sfia-review/`.
Après push : HEAD `fb359d3d` identique à `origin/fix/next-governed-realization`. Aucun fichier produit non commité. `.tmp-sfia-review/` reste local.
Le checkout local `main` à `4b1a0580` n'est pas la base. La base utilisée est `origin/main` `c2fd6f05`.

## 2. Arbitrages appliqués

A14. Mémoire de rattachement dans le travail cognitif courant. Dernière intervention explicite de `same_intervention`. Pas le dernier identifiant du projet.
A15. Option B. Une décision. La persistance exécute.
A16. Reprise de la même préparation non enregistrée. Champ absent conservé. Liste vide inexpliquée ne retire pas les opérations établies. Exclusion explicite ou `applicability=changed` peut les retirer. Pas de copie du contrat historique.
A17. Le résultat d'écriture commande le bouton d'examen et la référence. Faits applicatifs existants. Pas de second pipeline.
A18. Preuve par le service réel, PostgreSQL et la projection.

## 3. Avant / après

Avant : le service filtrait les références, le bridge recalculait un ensemble de déterminants sans toujours s'en servir, la persistance créait une intervention si l'identifiant restait vide.

Après :

```text
Nora énonce l'opération et le contenu
  → le service transmet la production admise
  → decideSameInterventionAttachment choisit ou refuse
  → la persistance exécute attach ou create
  → contractPreparation et la référence sont le fait
  → le bouton d'examen n'existe que si l'écriture a réussi
```

| | |
|---|---|
| CONSERVÉ | Outil typé, empreinte admise, clôture de tour, idempotence, brouillon, faits applicatifs, poursuite cognitive, objets métier, D6 hors préparation |
| SUPPRIMÉ | Décision de rattachement dans le service ; ensemble de déterminants qui ne rattache pas ; création d'intervention faute d'identifiant sur le chemin conversationnel ; bouton d'examen sans contrat |
| CONSOLIDÉ | Le choix du lieu dans `decideSameInterventionAttachment` |
| SIMPLIFIÉ | Nora peut omettre un identifiant déjà admis dans le même travail |
| AJOUTÉ | Lecture des productions déjà admises. Pas de table |

`continuityRefsForContractBridge` reste le verrou de non-filiation testé. Ce n'est plus la décision de lieu. Le service ne l'appelle plus.

La création directe `createTechnicalContract` sans intervention passe encore `create`. C'est l'acte d'écriture API et des fixtures, pas le chemin Nora. KNOWN : ce chemin n'est pas le résolveur.

## 4. Règles de rattachement

Pour `same_intervention`, dans l'ordre :

1. Identifiant explicite, ouvert, possédé, de ce projet. S'il est absent du projet, étranger ou clos : refus, sans repli.
2. Sinon les sources de l'appel : clé de contrat explicite, contrat d'origine. Plus d'une valeur : « Références incompatibles — aucune création ».
3. Une tentative seule ne choisit pas le lieu. Elle refuse si elle contredit le lieu retenu, ou si elle est introuvable.
4. Sinon la dernière intervention explicite admise pour `same_intervention` dans le même travail cognitif, encore ouverte.
5. Sinon l'unique intervention ouverte déjà portée par les contrats de la préparation.
6. Sinon refus, avec les titres ouverts. Aucune écriture.

`new_mission` et le premier contrat créent une intervention. `revise` d'une clé existante reste sur l'intervention de ce contrat. `corrective` garde l'origine et la tentative. `unchanged_applicable` ne crée pas de version. `discuss`, `consult`, `investigate` n'écrivent pas.

Une origine de contrat, seule, rattache à son intervention sans `correctsContractId`.

## 5. Continuité du contenu

`resumeGitMandate` ne lit pas le contrat historique. Il lit la dernière production `same_intervention` non enregistrée du même travail.

- champ absent : valeur établie conservée ;
- liste renseignée : elle remplace ;
- liste vide, sans exclusion couvrant les opérations et sans `applicability=changed` : les opérations établies restent, et `mandateNote` le dit ;
- exclusion explicite de toutes les opérations, ou `applicability=changed` : la liste vide est retenue.

L'empreinte de l'appel admis reste celle des arguments Nora. L'empreinte du contrat est celle du corps consolidé. Elles restent distinctes.

## 6. Restitution

`choicesAfterContractResult` retire `examiner-contrat` et le libellé « Examiner le contrat préparé » quand rien n'est enregistré. Les autres choix restent. Quand l'écriture réussit, la référence `kind=contract` pointe vers la ligne persistée. `applicativeFactsForNora` reçoit `mandateNote`. Pas de nouvel appel de contrôle.

## 7. Preuve principale

Fichier : `web/tests/integration/contract-continuity-simplification.pg.test.ts`.
Chemin exécuté : `POST` de `messages/route.ts` → `postUserMessageAndNora` → fournisseur scripté → admission → `bridgeNoraTurnToContractPreparation` → `decideSameInterventionAttachment` → `prepareTechnicalContractFromNora` → PostgreSQL → `turnProjection`.

Séquence observée, 11/12/2026, base e2e :

1. Deux interventions ouvertes, deux contrats historiques.
2. Premier tour scripté : `same_intervention`, intervention d'éligibilité et origine du cadrage. Résultat : `recorded false`, motif incompatibles, choix restant `preciser-perimetre`, pas de référence contrat.
3. Second tour, même travail, sans identifiant, `publicationOps: []`.
4. Résultat lu en base : version 1 DRAFT, clé distincte, intervention de l'éligibilité, `correctsContractId` null, `publicationOps` `create_branch, commit, push`, `baseRef` `procura/approval-eligibility-v1`.
5. Empreintes des deux contrats historiques inchangées. Nombre d'interventions, de tentatives et de décisions humaines inchangé.
6. Projection : choix d'examen présent, référence du nouveau contrat présente, `mandateNote` présent.

Les trois autres tests du fichier couvrent la liste vide inexpliquée, l'omission, le retrait explicite, le refus entre deux interventions, l'origine sans filiation, l'identifiant étranger et l'intervention close.

Autres suites exécutées et vertes : autorité PostgreSQL (10), continuité corrective, continuité de contrat, remédiation unitaire, projection de tour. 4 + 10 + suites de régression.

`npx tsc --noEmit` : une erreur du nouveau test, corrigée (champs de qualification). Aucune erreur signalée dans les fichiers du lot après ce filtre.

Navigateur DEV `http://127.0.0.1:3100`, `next dev` processus parent 64044, serveur 64071. `/login` 200. La route messages compile et répond 401 sans session. Le harnais `/dev/ml5-page12-visual/12.01` affiche la conversation Nora, sans erreur de compilation. Ce harnais ne contient pas le nouveau résultat d'écriture. Le clic jusqu'à un contrat persisté n'a pas été fait : cela demanderait un tour Nora sur le DEV réel. La projection de ce résultat est prouvée par le test de service.

## 8. Écart observé hors lot

`contract-documentary-foundation.pg.test.ts`, test « keeps the publication branch distinct », échoue seul : lecture documentaire `DENIED` au lieu de `AVAILABLE`, budget 280 caractères. Aucun fichier de ce test ni le lecteur documentaire ne sont dans le diff. Non corrigé. Non attribué à la continuité contractuelle.

## 9. Réserves

- RECETTE non basculée. S1 LIVE non rejoué.
- Le risque accepté par Morris demeure : un changement de sujet non signalé dans le même travail peut réutiliser l'intervention précédente. Le brouillon reste inspectable. Aucune exécution n'en sort.
- La création API directe sans intervention ouvre encore une intervention. Ce n'est pas le chemin de conversation.
- La prose de la seconde passe peut rester imparfaite. Le fait, le bouton et la référence suivent l'écriture.
- Le harnais visuel n'a pas exercé le nouveau libellé de mandat.

## 10. Prochaine décision

Revue ChatGPT. Puis GO distinct de livraison RECETTE. Reprise S1 par Morris. S2 seulement après inspection et GO REAL.

Fichiers du commit : le module `contract-preparation-decision.ts`, le bridge, le service, la persistance, la projection, l'adaptateur scripté de test, le composant de conversation, le test d'intégration, le suivi §19, l'historique de livraison, le registre de couverture, l'as-built du conducteur.

## 11. Fichier créé, intégral

`projects/sfia-studio-next/web/src/domains/execution/contract-preparation-decision.ts`

```ts
/**
 * One attachment decision for a Nora contract preparation.
 * Persistence executes the decision. It does not choose another intervention.
 * No new table: prior context is read from admitted turn productions.
 */

import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { conversationTurnCommands, realizationInterventions, technicalContracts } from "@/db/schema";
import {
  canonicalContractProduction,
  type CursorContractProductionArgs,
} from "@/domains/conversation/cursor-contract-production-tool";
import type { PublicationOperation } from "./git-mandate";

const CLARIFY = "Intervention non établie — aucune nouvelle mission rattachée par déduction";

export type SameInterventionAttachment =
  | { ok: true; interventionId: string }
  | { ok: false; reason: string };

type TurnView = {
  production: CursorContractProductionArgs;
  recorded: boolean;
  workId: string | null;
};

function readTurn(resultJson: string | null): TurnView | null {
  if (!resultJson) return null;
  try {
    const parsed = JSON.parse(resultJson) as {
      canonicalContractOperation?: { production?: unknown };
      contractPreparation?: { recorded?: boolean };
      cognitiveWork?: { workId?: string };
    };
    const production = canonicalContractProduction(parsed.canonicalContractOperation?.production);
    if (!production) return null;
    return {
      production,
      recorded: parsed.contractPreparation?.recorded === true,
      workId: parsed.cognitiveWork?.workId?.trim() || null,
    };
  } catch {
    return null;
  }
}

async function interventionState(
  pilotId: string,
  projectId: string,
  interventionId: string,
): Promise<"open" | "closed" | "missing"> {
  const row = (
    await db
      .select({
        projectId: realizationInterventions.projectId,
        ownerPilotId: realizationInterventions.ownerPilotId,
        status: realizationInterventions.status,
      })
      .from(realizationInterventions)
      .where(eq(realizationInterventions.id, interventionId))
      .limit(1)
  )[0];
  if (!row || row.projectId !== projectId || row.ownerPilotId !== pilotId) return "missing";
  return row.status === "OPEN" ? "open" : "closed";
}

function refuseIntervention(state: "open" | "closed" | "missing"): string | null {
  if (state === "open") return null;
  if (state === "closed") return "Intervention clôturée — aucune création";
  return "Intervention introuvable";
}

async function contractIntervention(
  pilotId: string,
  projectId: string,
  contractId: string,
): Promise<string | "missing"> {
  const row = (
    await db
      .select({
        interventionId: technicalContracts.interventionId,
        projectId: technicalContracts.projectId,
        pilotId: technicalContracts.pilotId,
      })
      .from(technicalContracts)
      .where(eq(technicalContracts.id, contractId))
      .limit(1)
  )[0];
  if (!row || row.projectId !== projectId || row.pilotId !== pilotId || !row.interventionId) {
    return "missing";
  }
  return row.interventionId;
}

async function attemptIntervention(
  pilotId: string,
  projectId: string,
  attemptId: string,
): Promise<string | "missing"> {
  const { effectAttempts } = await import("@/db/schema");
  const row = (
    await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1)
  )[0];
  if (!row || row.pilotId !== pilotId || row.projectId !== projectId) return "missing";
  let contractId: string | null = null;
  try {
    contractId = (JSON.parse(row.planJson || "{}") as { contractId?: string }).contractId ?? null;
  } catch {
    return "missing";
  }
  if (!contractId) return "missing";
  return contractIntervention(pilotId, projectId, contractId);
}

export async function openPreparationTitles(
  pilotId: string,
  projectId: string,
  preparationId: string,
): Promise<string[]> {
  const rows = await db
    .select({
      id: realizationInterventions.id,
      title: realizationInterventions.title,
    })
    .from(technicalContracts)
    .innerJoin(
      realizationInterventions,
      eq(technicalContracts.interventionId, realizationInterventions.id),
    )
    .where(
      and(
        eq(technicalContracts.projectId, projectId),
        eq(technicalContracts.pilotId, pilotId),
        eq(technicalContracts.preparationId, preparationId),
        eq(realizationInterventions.status, "OPEN"),
      ),
    );
  const titles: string[] = [];
  const seen = new Set<string>();
  for (const row of rows) {
    if (seen.has(row.id)) continue;
    seen.add(row.id);
    const title = row.title.trim();
    if (title) titles.push(title);
  }
  return titles;
}

function clarify(titles: string[]): string {
  if (titles.length === 0) return CLARIFY;
  return `${CLARIFY}. Sujets ouverts : ${titles.join(", ")}.`;
}

export type PriorContractContext = {
  /** Last explicit intervention admitted for same_intervention in this work. */
  interventionId: string | null;
  /** Unrecorded preparation whose content may be resumed. Not a persisted contract. */
  production: CursorContractProductionArgs | null;
};

/**
 * Reads admitted productions already stored on this conversation.
 * Bounded to the latest turns. Does not cross another cognitive work.
 */
export async function loadPriorContractContext(input: {
  pilotId: string;
  conversationId: string;
  workId: string | null;
  currentTurnCommandId: string;
}): Promise<PriorContractContext> {
  if (!input.workId) return { interventionId: null, production: null };
  const rows = await db
    .select({
      id: conversationTurnCommands.id,
      resultJson: conversationTurnCommands.resultJson,
    })
    .from(conversationTurnCommands)
    .where(
      and(
        eq(conversationTurnCommands.conversationId, input.conversationId),
        eq(conversationTurnCommands.ownerPilotId, input.pilotId),
      ),
    )
    .orderBy(desc(conversationTurnCommands.createdAt))
    .limit(40);

  let interventionId: string | null = null;
  let production: CursorContractProductionArgs | null = null;
  let scalarFallback: CursorContractProductionArgs | null = null;
  let attachmentClosed = false;
  let contentClosed = false;

  for (const row of rows) {
    if (row.id === input.currentTurnCommandId) continue;
    const turn = readTurn(row.resultJson);
    if (!turn || turn.workId !== input.workId) continue;
    const operation = turn.production.realizationOperation;
    if (operation === "new_mission" || operation === "first") {
      attachmentClosed = true;
      contentClosed = true;
      break;
    }
    if (operation !== "same_intervention") continue;
    if (!attachmentClosed && !interventionId && turn.production.interventionId) {
      interventionId = turn.production.interventionId;
    }
    if (contentClosed) continue;
    if (turn.recorded) {
      contentClosed = true;
      continue;
    }
    const ops = turn.production.publicationOps;
    if (Array.isArray(ops) && ops.length > 0) {
      production = turn.production;
      contentClosed = true;
      continue;
    }
    if (Array.isArray(ops) && ops.length === 0 && turn.production.applicability === "changed") {
      production = turn.production;
      contentClosed = true;
      continue;
    }
    if (!scalarFallback) scalarFallback = turn.production;
  }

  return { interventionId, production: production ?? scalarFallback };
}

/**
 * Chooses the intervention for same_intervention. One result, no implicit create.
 * An explicit reference that is missing, foreign or closed is not replaced.
 */
export async function decideSameInterventionAttachment(input: {
  pilotId: string;
  projectId: string;
  preparationId: string;
  statedInterventionId: string | null;
  originContractId: string | null;
  originAttemptId: string | null;
  /** Intervention of an explicit contract key, when the key identified one contract. */
  contractKeyInterventionId: string | null;
  /** Single open intervention already present on this preparation. Null when several or none. */
  preparationInterventionId: string | null;
  rememberedInterventionId: string | null;
}): Promise<SameInterventionAttachment> {
  const stated = input.statedInterventionId?.trim() || null;
  if (stated) {
    const refused = refuseIntervention(await interventionState(input.pilotId, input.projectId, stated));
    if (refused) return { ok: false, reason: refused };
  }

  const sources = new Set<string>();
  if (stated) sources.add(stated);
  if (input.contractKeyInterventionId) sources.add(input.contractKeyInterventionId);
  if (input.originContractId) {
    const found = await contractIntervention(input.pilotId, input.projectId, input.originContractId);
    if (found === "missing") {
      return { ok: false, reason: "Contrat d'origine introuvable dans ce projet — aucune création" };
    }
    sources.add(found);
  }
  if (input.originAttemptId) {
    const found = await attemptIntervention(input.pilotId, input.projectId, input.originAttemptId);
    if (found === "missing") {
      return { ok: false, reason: "Tentative d'origine introuvable — aucune création" };
    }
    if (sources.size === 0) {
      return {
        ok: false,
        reason: clarify(await openPreparationTitles(input.pilotId, input.projectId, input.preparationId)),
      };
    }
    sources.add(found);
  }
  if (sources.size > 1) {
    return { ok: false, reason: "Références incompatibles — aucune création" };
  }
  if (sources.size === 1) {
    const chosen = [...sources][0]!;
    const refused = refuseIntervention(
      await interventionState(input.pilotId, input.projectId, chosen),
    );
    if (refused) return { ok: false, reason: refused };
    return { ok: true, interventionId: chosen };
  }

  const remembered = input.rememberedInterventionId?.trim() || null;
  if (remembered) {
    const refused = refuseIntervention(
      await interventionState(input.pilotId, input.projectId, remembered),
    );
    if (refused) return { ok: false, reason: refused };
    return { ok: true, interventionId: remembered };
  }

  if (input.preparationInterventionId) {
    const refused = refuseIntervention(
      await interventionState(input.pilotId, input.projectId, input.preparationInterventionId),
    );
    if (refused) return { ok: false, reason: refused };
    return { ok: true, interventionId: input.preparationInterventionId };
  }

  return {
    ok: false,
    reason: clarify(await openPreparationTitles(input.pilotId, input.projectId, input.preparationId)),
  };
}

export type ResumedGitMandate = {
  gitNeed: CursorContractProductionArgs["gitNeed"];
  gitEffect: CursorContractProductionArgs["gitEffect"];
  repositoryFullName: string | null;
  baseRef: string | null;
  workBranch: string | null;
  publicationOps: PublicationOperation[] | undefined;
  excludedPublicationOps: PublicationOperation[] | undefined;
  branchChoice: CursorContractProductionArgs["branchChoice"];
  baseSha: string | null;
  mandateNote: string | null;
};

function present<T>(value: T | null | undefined): value is T {
  return value !== undefined && value !== null;
}

/**
 * Resumes git content of the same unrecorded preparation.
 * An omitted field keeps the established value.
 * An explicit empty publication list does not erase that value
 * unless the call explains the removal.
 * A different preparation (prior null) is left unchanged.
 */
export function resumeGitMandate(input: {
  current: CursorContractProductionArgs;
  prior: CursorContractProductionArgs | null;
}): ResumedGitMandate {
  const current = input.current;
  const prior = input.prior;
  const pick = <T>(now: T | null | undefined, before: T | null | undefined): T | null | undefined =>
    present(now) ? now : prior && present(before) ? before : now;

  let publicationOps = current.publicationOps;
  let mandateNote: string | null = null;
  if (prior && publicationOps === undefined && prior.publicationOps !== undefined) {
    publicationOps = prior.publicationOps;
  }
  if (
    prior &&
    Array.isArray(publicationOps) &&
    publicationOps.length === 0 &&
    Array.isArray(prior.publicationOps) &&
    prior.publicationOps.length > 0
  ) {
    const excluded = new Set(current.excludedPublicationOps ?? []);
    const explained =
      current.applicability === "changed" ||
      prior.publicationOps.every((op) => excluded.has(op));
    if (!explained) {
      publicationOps = prior.publicationOps;
      mandateNote =
        "Les opérations de publication déjà établies pour cette préparation sont conservées. La liste vide du dernier appel n'est pas une décision du Pilote.";
    }
  }

  return {
    gitNeed: pick(current.gitNeed, prior?.gitNeed) ?? undefined,
    gitEffect: pick(current.gitEffect, prior?.gitEffect) ?? undefined,
    repositoryFullName: pick(current.repositoryFullName, prior?.repositoryFullName) ?? null,
    baseRef: pick(current.baseRef, prior?.baseRef) ?? null,
    workBranch: pick(current.workBranch, prior?.workBranch) ?? null,
    publicationOps,
    excludedPublicationOps: current.excludedPublicationOps,
    branchChoice: pick(current.branchChoice, prior?.branchChoice) ?? undefined,
    baseSha: pick(current.baseSha, prior?.baseSha) ?? null,
    mandateNote,
  };
}
```

## 12. Extraits des modifications utiles

Persistance, `realization-continuity.ts` lignes 1047-1055. `attach` sans intervention refuse. `create`, ou l'écriture directe historique, ouvre l'intervention.

```1047:1055:projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
    if (!interventionId) {
      if (input.interventionAct === "attach") {
        throw new StudioError(
          "AMBIGUOUS",
          "Intervention non décidée — aucune création implicite",
          { exposeMessage: true },
        );
      }
      interventionId = newId("riv");
```

Service, lignes 2217-2225. Les références admises passent. La filiation corrective reste le seul cas où la continuité autorisée remplace l'origine.

```2217:2225:projects/sfia-studio-next/web/src/domains/conversation/service.ts
              contractKey: production?.contractKey ?? null,
              interventionId: production?.interventionId ?? null,
              originContractId: filiated
                ? (continuity?.contractId ?? null)
                : (production?.originContractId ?? null),
              originAttemptId: filiated
                ? (continuity?.attemptId ?? null)
                : (production?.originAttemptId ?? null),
```

Projection, `turn-projection.ts` lignes 291-301.

```291:301:projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
export function choicesAfterContractResult<T extends { id: string; label: string }>(
  choices: T[] | null | undefined,
  recorded: boolean,
): T[] | null {
  if (!choices) return null;
  return choices.filter((choice) => {
    const examinesPreparedContract =
      choice.id === "examiner-contrat" ||
      choice.label.trim().toLowerCase() === "examiner le contrat préparé";
    return recorded || !examinesPreparedContract;
  });
}
```
