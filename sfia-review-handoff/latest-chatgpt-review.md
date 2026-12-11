# Review Pack FULL — Finalisation T1 et T2 de la continuité contractuelle

Cycle 8 — Delivery. Profil Standard. Typologie EVOL.
Branche : `fix/next-governed-realization`
HEAD initial : `fb359d3d2289f762a65d595bfb6ac3d400ad5d72`
HEAD final local et distant : `25bd4dbe62162878f85ed9933bee515822b3d5db`
Base `origin/main` : `c2fd6f0551ae396d07a6e1d108a7b906b1702a43`
Arbre web : `4a97c183a3a2bbfff3a029b3e2d7a2c49abdb327`
Message : `fix(next): preserve coherent contract preparation continuity`
RECETTE non basculée : `0292433622c2609fbbbdab8408e0cb5f4de4285d`, BUILD_ID `0sXH5Cts_LeEQFCxuBhfo`, processus 59032, port 3200.
Handoff précédent : `a8cf819754cbae49aef400d27c89eaee4b69f33d`

Verdict :
CONTRACT CONTINUITY FINALIZATION — CANDIDATE PUBLISHED WITH RESERVES

Ce verdict ne dit pas READY FOR REAL. Il ne réceptionne pas N05 ni N06.

## 1. Git Truth

Dépôt `mcleland147/sfia-workspace`. Worktree de construction inchangé de chemin.
Avant : HEAD `fb359d3d`, identique à origin, 11 commits d'avance sur `origin/main`, 0 de retard, 41 fichiers dans le diff global. Seul untracked : `.tmp-sfia-review/`.
Après push : HEAD `25bd4dbe` identique à origin. `.tmp-sfia-review/` reste local.
DEV 3100, processus 64071, toujours en écoute après le build. RECETTE 3200, processus 59032, non redémarré.

## 2. Sources

SEF, ADR R4, suivi §8 et §17 à §19, conducteur, décision de préparation, bridge, outil de production, test d'intégration. Handoffs `bc465c65`, `1f71ad94`, `a8cf8197`. CKC cycle 8 : carte synthétique candidate, guidance seule.

## 3. T1 — avant / après

Avant : `loadPriorContractContext` prenait le dernier `interventionId` d'un `same_intervention` du même travail, même si cette production avait été refusée pour références incompatibles. Le test de service le confirmait : contradiction éligibilité contre cadrage, puis omission, puis écriture dans l'éligibilité.

Après : une production est cohérente seulement si ses références ouvertes désignent une seule intervention. Une contradiction, une référence introuvable ou une intervention close arrêtent la reprise. Une omission ultérieure ne résout pas ce conflit et ne va pas chercher une référence plus ancienne. Une production cohérente dont `recorded` est faux reste utilisable. C'est le cas Procura : l'intervention et le contrat d'origine désignaient le même lieu, l'écriture avait échoué sans contradiction.

Si l'appel courant apporte un déterminant cohérent, il résout. Sinon le résultat est une clarification par titre.

## 4. T2 — avant / après

Avant : dès qu'une production non enregistrée existait dans le travail, `resumeGitMandate` en reprenait le mandat Git.

Après : `isSameOpenPreparation` exige la même préparation. `preparationContinuity=new`, une autre intervention, un autre dépôt ou une autre clé sont une autre préparation. Le contenu n'est alors pas repris. Pour la même préparation, le brouillon cohérent est la base. Les champs envoyés remplacent. Une liste d'opérations vide, sans exclusion, ne retire pas les opérations établies. `applicability=changed` ne le fait plus. Une nouvelle `baseRef` ne conserve pas l'ancien `baseSha`. Un autre dépôt n'hérite ni de la branche, ni du SHA, ni des opérations.

Les arguments admis du tour et leur empreinte ne sont pas réécrits. Le corps enregistré est la préparation consolidée.

## 5. Restitution

Aucun nouveau filtre de libellé. Le garde déjà en place sur `examiner-contrat` et « Examiner le contrat préparé » reste. La référence `kind=contract` reste l'action qui pointe vers la ligne persistée. Pas de dictionnaire, pas de nouveau type d'action.

## 6. Preuves exécutées

`contract-continuity-simplification.pg.test.ts`, 6 tests, verts.

Chemin du service : `POST /messages` → fournisseur scripté → `postUserMessageAndNora` → décision → PostgreSQL → projection.

- Contradiction, puis omission : rien écrit, pas de bouton d'examen.
- Référence cohérente ensuite : version 1, intervention d'éligibilité, sans filiation. Rejeu du même `clientTurnKey` : le même contrat, une seule version.
- Préparation cohérente non enregistrée, représentée comme historique, puis reprise réelle avec `publicationOps: []` : V1 DRAFT, clé distincte, opérations `create_branch`, `commit`, `push`, base `procura/approval-eligibility-v1`, SHA conservé, périmètre, exclusions et conditions d'arrêt conservés. Empreintes historiques intactes. Deux interventions, pas de tentative, pas de décision humaine.
- Autre préparation, `preparationContinuity=new`, autre intervention, autre dépôt : pas les opérations, pas le SHA, pas le périmètre de la première.

Autorité PostgreSQL 10/10. Continuité corrective et continuité de contrat vertes. Projection et remédiation unitaire vertes.

`git diff 3f9ab72f -- d4-read-tools.ts` et le test documentaire : vide. L'échec `DENIED` au lieu de `AVAILABLE` est donc le même code qu'à `3f9ab72f`. Préexistant. Hors lot. Non modifié.

`npx tsc --noEmit` : sortie 2, 115 erreurs. Aucune dans les fichiers de ce lot. Ce n'est pas un PASS global.

`npm run build` : compilé, puis lint avec des avertissements déjà présents hors lot, puis succès. Next.js 15.5.29. Version `0.0.0-dev`.

Navigateur : `http://127.0.0.1:3100/dev/ml5-page12-visual/12.01` affiche la conversation. Le clic jusqu'à un contrat persisté n'est pas dans ce harnais. Il reste pour la reprise S1. `/login` 200 après le build. DEV et RECETTE toujours sur leurs processus d'origine.

## 7. Simplicité

Corrigé : la sélection du contexte déjà lu, et la condition de reprise du contenu.
Ajouté : le champ optionnel `preparationContinuity`, compatible avec les productions qui l'omettent.
Pas de table, pas de second résolveur, pas de fusion générale, pas de dictionnaire de boutons.
Conservé : `decideSameInterventionAttachment`, attach/create, empreinte admise, faits applicatifs, D6, idempotence.

## 8. Réserves

S1 LIVE non rejoué. RECETTE non basculée. Typecheck global non vert, hors lot. Échec documentaire préexistant. Le harnais visuel ne montre pas le nouveau contrat. Une nouvelle préparation qui n'envoie ni `preparationContinuity=new`, ni une autre intervention, ni un autre dépôt, ni une autre clé, reste une reprise du brouillon ouvert.

## 9. Prochaine décision

Revue ChatGPT. Puis GO distinct de livraison RECETTE. Reprise S1 par Morris.

## 10. Régularisation du cycle fb359d3d

Le handoff `a8cf8197` contenait le module `contract-preparation-decision.ts` intégral et trois extraits. Il ne contenait pas le test d'intégration créé, ni les diffs complets des autres fichiers modifiés entre `3f9ab72f` et `fb359d3d`.

Le module créé était déjà dans ce handoff. Il n'est pas recopié ici. Le test créé, dans son état `fb359d3d`, suit. Puis les diffs des modifications de code qui n'avaient été que citées.

### Test créé à fb359d3d, intégral

Fichier : `projects/sfia-studio-next/web/tests/integration/contract-continuity-simplification.pg.test.ts`

```ts
/**
 * Option B — one attachment decision, resumed preparation, real conversation service.
 * Scripted provider. No Nora LIVE call. Isolated e2e database.
 */
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

vi.mock("@/domains/identity/session", () => ({
  requireStudioSession: vi.fn(),
}));

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, humanDecisions, realizationInterventions, technicalContracts } from "@/db/schema";
import { POST as postMessage } from "@/app/api/preparations/[preparationId]/messages/route";
import {
  clearScriptedContractTurns,
  registerScriptedContractTurn,
  type CursorContractProductionArgs,
} from "@/domains/conversation/cursor-contract-production-tool";
import { requireStudioSession } from "@/domains/identity/session";
import {
  bridgeNoraTurnToContractPreparation,
} from "@/domains/conversation/nora-contract-bridge";
import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
import { resumeGitMandate } from "@/domains/execution/contract-preparation-decision";
import {
  createTechnicalContract,
  getTechnicalContract,
  listTechnicalContracts,
} from "@/domains/execution/technical-contract";
import { withScriptedRestitution } from "@/domains/execution/restitution-obligations";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { seedPilotProjectWithCognitiveFiliation } from "../helpers/cognitive-filiation-seed";
import { newId } from "@/lib/ids";

const EXAMINE = {
  id: "examiner-contrat",
  label: "Examiner le contrat préparé",
  transmitText: "Je souhaite examiner le brouillon du contrat préparé avant toute décision.",
};
const CLARIFY_CHOICE = {
  id: "preciser-perimetre",
  label: "Préciser le périmètre",
  transmitText: "Je souhaite préciser le périmètre de cette préparation.",
};

function contractBody(mission: string): TechnicalContractBody {
  return withScriptedRestitution({
    title: mission,
    engagements: {
      willDo: mission,
      willNotDo: "Aucun effet externe",
      expectedResult: "Résultat local vérifiable",
      pilotControl: "Autorisation du Pilote",
    },
    volets: {
      mission,
      perimeter: "page locale",
      capabilitiesAuthority: "édition locale",
      stopConditions: "STOP si une donnée client apparaît",
      proofsSources: "compte rendu local",
      integrity: "empreinte du contrat",
    },
    instructionText: mission,
    risks: ["donnée fictive incomplète"],
    exclusions: ["réseau", "données client"],
    acceptance: { criteria: ["la page s'ouvre hors ligne"], expectedProofs: ["compte rendu local"] },
    executor: {
      kind: "CURSOR_SDK_LOCAL",
      capabilities: ["édition locale"],
      permissionsNeeded: ["lecture des documents"],
    },
    stopConditions: ["STOP si une donnée client apparaît"],
    reversibilityLimits: ["suppression des fichiers locaux"],
    gitScope: { required: false },
  });
}

function production(
  overrides: Partial<CursorContractProductionArgs> & { omitPublicationOps?: boolean } = {},
): CursorContractProductionArgs {
  const { omitPublicationOps, ...rest } = overrides;
  const value: CursorContractProductionArgs = {
    productionInstruction:
      "Évaluer plusieurs approbateurs potentiels pour une même étape de validation, sans lancer la réalisation.",
    acceptanceCriteria: ["plusieurs approbateurs sont comparés"],
    desiredOutcome: "Un brouillon distinct",
    realizationOperation: "same_intervention",
    mission: "Évaluer plusieurs approbateurs",
    willDo: "Réutiliser le composant existant",
    expectedResult: "Une comparaison locale",
    gitNeed: "required",
    gitEffect: "mutate",
    repositoryFullName: "mcleland147/chantiers360",
    baseRef: "procura/approval-eligibility-v1",
    branchChoice: "delegated",
    publicationOps: ["create_branch", "commit", "push"],
    ...rest,
  };
  if (omitPublicationOps) delete value.publicationOps;
  return value;
}

async function bridgeTurn(
  seeded: Awaited<ReturnType<typeof seedPilotProjectWithCognitiveFiliation>>,
  args: CursorContractProductionArgs,
) {
  return bridgeNoraTurnToContractPreparation({
    pilotId: seeded.pilotId,
    projectId: seeded.projectId,
    preparationId: seeded.preparationId,
    conversationId: newId("conv"),
    turnCommandId: newId("tcmd"),
    userText: "Préparer le contrat",
    workId: seeded.cognitiveWorkId,
    workRevision: seeded.cognitiveRevision,
    canonicalProduction: canonicalContractProduction(args),
    qualification: {
      schemaVersion: "ml4c-sem-qual-v1",
      status: "QUALIFIED",
      goal: "Préparer le contrat",
      projectIntention: "",
      desiredOutcome: "Un brouillon",
      initialScope: "",
      proposedProjectName: "",
      replyDraft: "",
      intents: [],
    },
    attemptPrepare: true,
    productionInstruction: args.productionInstruction,
    acceptanceCriteria: args.acceptanceCriteria,
    realizationOperation: args.realizationOperation,
  });
}

async function send(pilotId: string, preparationId: string, content: string, key: string, workId?: string) {
  vi.mocked(requireStudioSession).mockResolvedValue({
    pilotId,
    sessionId: "continuity-simplification",
    authMode: "dev",
  } as never);
  const response = await postMessage(
    new Request("http://127.0.0.1/messages", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        content,
        clientTurnKey: key,
        ...(workId ? { cognitiveWorkId: workId } : {}),
      }),
    }),
    { params: Promise.resolve({ preparationId }) },
  );
  const json = (await response.json()) as {
    status?: string;
    contractPreparation?: {
      recorded?: boolean;
      contractId?: string | null;
      version?: number | null;
      reason?: string | null;
      mandateNote?: string | null;
    };
    cognitiveWork?: { workId?: string };
    turnProjection?: {
      choices?: Array<{ id: string; label: string }>;
      references?: Array<{ kind: string; resourceId?: string }>;
    };
    error?: string;
    message?: string;
  };
  return { status: response.status, json };
}

describe("contract continuity simplification", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL?.includes("sfia_next_e2e")) throw new Error("e2e only");
    process.env.STUDIO_LANE = "DEV";
    process.env.STUDIO_NORA_SIMULATED_PROVIDER = "1";
    process.env.SFIA_CURSOR_EFFECT_MODE = "SCRIPTED";
    delete process.env.OPENAI_API_KEY;
  });

  afterEach(() => {
    clearScriptedContractTurns();
  });

  it("keeps an established publication list when a resume sends an empty list without a pilot change", () => {
    const prior = production();
    const resumed = resumeGitMandate({
      current: production({ publicationOps: [] }),
      prior,
    });
    expect(resumed.publicationOps).toEqual(["create_branch", "commit", "push"]);
    expect(resumed.mandateNote).toMatch(/conservées/);
    const omitted = resumeGitMandate({
      current: production({ omitPublicationOps: true }),
      prior,
    });
    expect(omitted.publicationOps).toEqual(["create_branch", "commit", "push"]);
    expect(omitted.mandateNote).toBeNull();
    const removed = resumeGitMandate({
      current: production({
        publicationOps: [],
        excludedPublicationOps: ["create_branch", "commit", "push"],
      }),
      prior,
    });
    expect(removed.publicationOps).toEqual([]);
    expect(removed.mandateNote).toBeNull();
    const independent = resumeGitMandate({
      current: production({ publicationOps: [] }),
      prior: null,
    });
    expect(independent.publicationOps).toEqual([]);
    expect(independent.baseRef).toBe("procura/approval-eligibility-v1");
  });

  it("does not choose among two open interventions and does not mint one", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("two-open");
    const eligibility = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Éligibilité des approbateurs"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Cadrage fonctionnel"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const before = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    const refused = await bridgeTurn(seeded, production({ interventionId: undefined }));
    expect(refused.prepared).toBeNull();
    expect(refused.blockedReason).toMatch(/Intervention non établie/);
    expect(refused.blockedReason).toMatch(/Éligibilité des approbateurs/);
    const after = await listTechnicalContracts({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
    });
    expect(after).toHaveLength(before.length);
    const historical = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: eligibility.contractId,
    });
    expect(historical.fingerprint).toBe(eligibility.fingerprint);
  });

  it("uses an origin contract as context without corrective filiation, and refuses a foreign or closed id", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("origin-context");
    const eligibility = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Éligibilité des approbateurs"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const fromOrigin = await bridgeTurn(
      seeded,
      production({
        interventionId: undefined,
        originContractId: eligibility.contractId,
      }),
    );
    expect(fromOrigin.blockedReason).toBeNull();
    const created = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: fromOrigin.prepared!.contractId,
    });
    expect(created.version).toBe(1);
    expect(created.interventionId).toBe(eligibility.interventionId);
    expect(created.contractKey).not.toBe(eligibility.contractKey);
    expect(created.correctsContractId).toBeNull();

    const attemptOnly = await bridgeTurn(
      seeded,
      production({ interventionId: undefined, originAttemptId: newId("efx"), originContractId: undefined }),
    );
    expect(attemptOnly.prepared).toBeNull();
    expect(attemptOnly.blockedReason).toMatch(/introuvable|Intervention non établie/);

    const foreign = await bridgeTurn(
      seeded,
      production({ interventionId: newId("riv") }),
    );
    expect(foreign.prepared).toBeNull();
    expect(foreign.blockedReason).toMatch(/introuvable/);

    await db
      .update(realizationInterventions)
      .set({ status: "CLOSED" })
      .where(eq(realizationInterventions.id, eligibility.interventionId!));
    const closed = await bridgeTurn(
      seeded,
      production({ interventionId: eligibility.interventionId ?? undefined }),
    );
    expect(closed.prepared).toBeNull();
    expect(closed.blockedReason).toMatch(/clôturée/);
  });

  it("traverses the conversation service: a refused explicit preparation is resumed without repeating the id", async () => {
    const seeded = await seedPilotProjectWithCognitiveFiliation("service-resume");
    const eligibility = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Éligibilité des approbateurs"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const cadrage = await createTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      preparationId: seeded.preparationId,
      contractKey: newId("rctr"),
      body: contractBody("Cadrage fonctionnel"),
      cognitiveWorkId: seeded.cognitiveWorkId,
      cognitiveRevision: seeded.cognitiveRevision,
    });
    const interventionsBefore = await db
      .select()
      .from(realizationInterventions)
      .where(eq(realizationInterventions.projectId, seeded.projectId));
    const attemptsBefore = await db
      .select()
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    const decisionsBefore = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));

    const refusalText =
      "Prépare le nouveau contrat dans l'intervention d'éligibilité, avec les références indiquées.";
    registerScriptedContractTurn(refusalText, {
      production: production({
        interventionId: eligibility.interventionId ?? undefined,
        originContractId: cadrage.contractId,
      }),
      continueChoices: [EXAMINE, CLARIFY_CHOICE],
    });
    const refused = await send(seeded.pilotId, seeded.preparationId, refusalText, "turn-refusal");
    expect(refused.status).toBe(200);
    expect(refused.json.contractPreparation?.recorded).toBe(false);
    expect(refused.json.contractPreparation?.reason).toMatch(/incompatibles/);
    expect(refused.json.turnProjection?.choices?.map((choice) => choice.id)).toEqual(["preciser-perimetre"]);
    expect(refused.json.turnProjection?.references?.some((ref) => ref.kind === "contract")).toBe(false);
    const workId = refused.json.cognitiveWork?.workId;
    expect(workId).toBeTruthy();

    const resumeText =
      "Reprenons l'enregistrement de ce nouveau contrat dans l'intervention existante, afin de l'examiner.";
    registerScriptedContractTurn(resumeText, {
      production: production({
        interventionId: undefined,
        originContractId: undefined,
        publicationOps: [],
      }),
      continueChoices: [EXAMINE, CLARIFY_CHOICE],
      cognitiveWorkRelation: "CONTINUE",
      proposedCognitiveWorkId: workId,
    });
    const resumed = await send(
      seeded.pilotId,
      seeded.preparationId,
      resumeText,
      "turn-resume",
      workId,
    );
    expect(resumed.status, JSON.stringify(resumed.json)).toBe(200);
    expect(resumed.json.contractPreparation?.recorded).toBe(true);
    expect(resumed.json.contractPreparation?.version).toBe(1);
    expect(resumed.json.contractPreparation?.mandateNote).toMatch(/conservées/);
    expect(resumed.json.turnProjection?.choices?.map((choice) => choice.id)).toEqual([
      "examiner-contrat",
      "preciser-perimetre",
    ]);
    expect(
      resumed.json.turnProjection?.references?.some(
        (ref) => ref.kind === "contract" && ref.resourceId === resumed.json.contractPreparation?.contractId,
      ),
    ).toBe(true);

    const created = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: resumed.json.contractPreparation!.contractId!,
    });
    expect(created.version).toBe(1);
    expect(created.status).toBe("DRAFT");
    expect(created.contractKey).not.toBe(eligibility.contractKey);
    expect(created.interventionId).toBe(eligibility.interventionId);
    expect(created.correctsContractId).toBeNull();
    expect(created.body.gitScope?.publicationOps).toEqual(["create_branch", "commit", "push"]);
    expect(created.body.gitScope?.baseRef).toBe("procura/approval-eligibility-v1");
    expect(created.body.gitScope?.repositoryFullName).toBe("mcleland147/chantiers360");

    const historical = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: eligibility.contractId,
    });
    expect(historical.version).toBe(eligibility.version);
    expect(historical.fingerprint).toBe(eligibility.fingerprint);
    const cadrageRow = await getTechnicalContract({
      pilotId: seeded.pilotId,
      projectId: seeded.projectId,
      contractId: cadrage.contractId,
    });
    expect(cadrageRow.fingerprint).toBe(cadrage.fingerprint);

    const interventionsAfter = await db
      .select()
      .from(realizationInterventions)
      .where(eq(realizationInterventions.projectId, seeded.projectId));
    expect(interventionsAfter).toHaveLength(interventionsBefore.length);
    const attemptsAfter = await db
      .select()
      .from(effectAttempts)
      .where(eq(effectAttempts.projectId, seeded.projectId));
    expect(attemptsAfter).toHaveLength(attemptsBefore.length);
    const decisionsAfter = await db
      .select()
      .from(humanDecisions)
      .where(eq(humanDecisions.projectId, seeded.projectId));
    expect(decisionsAfter).toHaveLength(decisionsBefore.length);
  });
});
```

### Diffs de code 3f9ab72f..fb359d3d précédemment omis

```diff
diff --git a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
index 10a22394..26ad3a9e 100644
--- a/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
+++ b/projects/sfia-studio-next/web/src/components/figma/NoraConversation.tsx
@@ -344,6 +344,9 @@ export function NoraConversation(props: {
                   {proj.contractPreparation.recorded
                     ? `Contrat enregistré, version ${proj.contractPreparation.version ?? "?"}.`
                     : `Contrat non enregistré. ${proj.contractPreparation.reason ?? "La préparation n'a pas abouti."}`}
+                  {proj.contractPreparation.mandateNote
+                    ? ` ${proj.contractPreparation.mandateNote}`
+                    : ""}
                 </p>
               ) : null}
               {proj?.restitutionPending ? (
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index 61bd4853..3a96e148 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -135,3 +135,65 @@ export function latestContractProduction(
   if (!journal?.submissions.length) return null;
   return journal.submissions[journal.submissions.length - 1]!;
 }
+
+/**
+ * Test-only scripted tool call. Production leaves the map empty.
+ * A continuation that appends applicative facts does not submit the tool again.
+ */
+const scriptedContractTurns = new Map<
+  string,
+  {
+    production: CursorContractProductionArgs;
+    continueChoices?: Array<{ id: string; label: string; transmitText: string }>;
+    cognitiveWorkRelation?: "CONTINUE" | "INDEPENDENT" | "CLARIFY" | "MATERIAL_CHANGE" | "UNRELATED";
+    proposedCognitiveWorkId?: string;
+  }
+>();
+
+export function registerScriptedContractTurn(
+  userText: string,
+  turn: {
+    production: CursorContractProductionArgs;
+    continueChoices?: Array<{ id: string; label: string; transmitText: string }>;
+    cognitiveWorkRelation?: "CONTINUE" | "INDEPENDENT" | "CLARIFY" | "MATERIAL_CHANGE" | "UNRELATED";
+    proposedCognitiveWorkId?: string;
+  } | null,
+) {
+  if (turn) scriptedContractTurns.set(userText, turn);
+  else scriptedContractTurns.delete(userText);
+}
+
+export function clearScriptedContractTurns() {
+  scriptedContractTurns.clear();
+}
+
+export function scriptedContractTurnFor(userText: string): {
+  production: CursorContractProductionArgs | null;
+  continueChoices?: Array<{ id: string; label: string; transmitText: string }>;
+  cognitiveWorkRelation?: "CONTINUE" | "INDEPENDENT" | "CLARIFY" | "MATERIAL_CHANGE" | "UNRELATED";
+  proposedCognitiveWorkId?: string;
+  continuation: boolean;
+} | null {
+  const exact = scriptedContractTurns.get(userText);
+  if (exact) return { ...exact, continuation: false };
+  let bestKey = "";
+  let bestTurn: (typeof scriptedContractTurns extends Map<string, infer V> ? V : never) | null = null;
+  for (const [key, turn] of scriptedContractTurns) {
+    if (!userText.startsWith(key)) continue;
+    if (key.length > bestKey.length) {
+      bestKey = key;
+      bestTurn = turn;
+    }
+  }
+  if (!bestTurn) return null;
+  if (userText.includes("Faits applicatifs confirmés")) {
+    return {
+      production: null,
+      continueChoices: bestTurn.continueChoices,
+      cognitiveWorkRelation: bestTurn.cognitiveWorkRelation,
+      proposedCognitiveWorkId: bestTurn.proposedCognitiveWorkId,
+      continuation: true,
+    };
+  }
+  return { ...bestTurn, continuation: false };
+}
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
index 0759e44b..84cb2b80 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-adapter.ts
@@ -20,6 +20,7 @@ import { buildNoraGitReadTools } from "./git-read-tools";
 import { emitObs, newAttemptId } from "@/lib/observability";
 import { isStudioError } from "@/lib/http-errors";
 import { fixtureSemanticQualify } from "./fixture-semantic-qualify";
+import { scriptedContractTurnFor } from "./cursor-contract-production-tool";
 import { resolveProviderSimulatedQualification } from "./provider-simulated-qualification";
 import { extractProviderUsageFromRunResult } from "./provider-usage";
 import {
@@ -2743,7 +2744,46 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
   // fixtureSemanticQualify / UI keys. DEV-only; does not contact the provider.
   // SIM takes precedence over LIVE even when STUDIO_E2E=1 (mustUseNoraFixture already false).
   if (isDevLane() && process.env.STUDIO_NORA_SIMULATED_PROVIDER === "1") {
-    const sim = resolveProviderSimulatedQualification(input.userText);
+    const scriptedTurn = scriptedContractTurnFor(input.userText);
+    const sim =
+      resolveProviderSimulatedQualification(input.userText) ??
+      (scriptedTurn
+        ? {
+            schemaVersion: "ml4c-sem-qual-v1" as const,
+            status: "QUALIFIED" as const,
+            goal: scriptedTurn.continuation
+              ? "Restituer le résultat enregistré"
+              : "Préparer le contrat",
+            projectIntention: "",
+            desiredOutcome: "",
+            initialScope: "",
+            proposedProjectName: "",
+            clarifications: [] as string[],
+            replyDraft: scriptedTurn.continuation
+              ? "Le résultat enregistré par Studio fait foi. Aucun effet supplémentaire n'est annoncé."
+              : "La préparation est transmise. L'enregistrement est confirmé seulement par le résultat de Studio.",
+            intents: [
+              {
+                id: "sim-contract",
+                capabilityId: "d3.converse" as const,
+                mode: "EXPLAIN" as const,
+                summary: "Préparation",
+                parameters: {},
+                constraints: ["NO_EFFECT"],
+                dependsOn: [] as string[],
+                sourceEvidence: [] as string[],
+              },
+            ],
+            ...(scriptedTurn.continueChoices ? { continueChoices: scriptedTurn.continueChoices } : {}),
+            ...(scriptedTurn.cognitiveWorkRelation
+              ? { cognitiveWorkRelation: scriptedTurn.cognitiveWorkRelation }
+              : {}),
+            ...(scriptedTurn.proposedCognitiveWorkId
+              ? { proposedCognitiveWorkId: scriptedTurn.proposedCognitiveWorkId }
+              : {}),
+            workDisposition: "COMPLETE" as const,
+          }
+        : null);
     if (sim) {
       const validated = validateNoraTurnQualification(
         stripVisualCompositionForFrozenReplies(sim),
@@ -2843,9 +2883,12 @@ export async function generateNoraReply(input: NoraGenerateInput): Promise<NoraG
               providerContacted: "NO",
             },
           ],
-          toolCallsObserved: 0,
+          toolCallsObserved: scriptedTurn?.production ? 1 : 0,
           d4CharsReturned: 0,
           qualification: validated.value,
+          ...(scriptedTurn?.production
+            ? { cursorContractProduction: scriptedTurn.production }
+            : {}),
         },
         input.ckiDelivery,
         true,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index 2872dbd6..ce6b1ee3 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -12,6 +12,11 @@ import {
   type BranchChoice,
   type PublicationOperation,
 } from "@/domains/execution/git-mandate";
+import {
+  decideSameInterventionAttachment,
+  loadPriorContractContext,
+  resumeGitMandate,
+} from "@/domains/execution/contract-preparation-decision";
 import { prepareTechnicalContractFromNora } from "@/domains/execution/nora-contract-prepare";
 import type { TechnicalContractBody } from "@/domains/execution/types";
 import {
@@ -23,9 +28,9 @@ import { appendActivityEvent } from "./activity-projection";
 import type { NoraTurnQualification } from "./semantic-qualification";

 /**
- * What the conversation service may copy onto the bridge.
- * A same-intervention production keeps its stated intervention and does not
- * become a corrective filiation because an origin was also named.
+ * Filiation boundary, not the attachment decision.
+ * same_intervention does not become a corrective filiation.
+ * The service passes the admitted references. decideSameInterventionAttachment chooses the place.
  */
 export function continuityRefsForContractBridge(input: {
   operation: string | null;
@@ -56,40 +61,6 @@ export function continuityRefsForContractBridge(input: {
   return { interventionId: null, originContractId: null, originAttemptId: null };
 }

-async function ownedContractIntervention(
-  pilotId: string,
-  projectId: string,
-  contractId: string,
-): Promise<string | "missing"> {
-  const { getTechnicalContract } = await import("@/domains/execution/technical-contract");
-  try {
-    const found = await getTechnicalContract({ pilotId, projectId, contractId });
-    return found.interventionId ?? "missing";
-  } catch {
-    return "missing";
-  }
-}
-
-async function ownedAttemptIntervention(
-  pilotId: string,
-  projectId: string,
-  attemptId: string,
-): Promise<string | "missing"> {
-  const { db } = await import("@/db/client");
-  const { effectAttempts } = await import("@/db/schema");
-  const { eq } = await import("drizzle-orm");
-  const row = (await db.select().from(effectAttempts).where(eq(effectAttempts.id, attemptId)).limit(1))[0];
-  if (!row || row.pilotId !== pilotId || row.projectId !== projectId) return "missing";
-  let contractId: string | null = null;
-  try {
-    contractId = (JSON.parse(row.planJson || "{}") as { contractId?: string }).contractId ?? null;
-  } catch {
-    return "missing";
-  }
-  if (!contractId) return "missing";
-  return ownedContractIntervention(pilotId, projectId, contractId);
-}
-
 /** C14 — semantic prepare signal from structured qualification (not user-text regex). */
 export function semanticWantsCursorContractPrepare(
   qualification: NoraTurnQualification | null | undefined,
@@ -447,6 +418,8 @@ export type NoraContractBridgeResult = {
     status: string;
   } | null;
   blockedReason: string | null;
+  /** Set when a resumed preparation kept an established Git mandate. Not a permission. */
+  mandateNote?: string | null;
   cursorRedispatch: false;
 };

@@ -563,7 +536,7 @@ export async function bridgeNoraTurnToContractPreparation(
   const productionInstruction = canonical.productionInstruction.trim();
   const investigation = createEmptyInvestigation(canonical.desiredOutcome);
   investigation.sources = (input.observedSources ?? []).filter((source) => source.ref?.trim());
-  const body = draftBodyFromInvestigation(investigation, {
+  let body = draftBodyFromInvestigation(investigation, {
     title: canonical.title ?? input.title ?? undefined,
     realizationSources: canonical.realizationSources ?? input.realizationSources ?? null,
     instructionFromNora: productionInstruction || undefined,
@@ -718,60 +691,66 @@ export async function bridgeNoraTurnToContractPreparation(
     };
   }
   const statedIntervention = input.interventionId ?? canonical.interventionId ?? null;
+  const originContractId = canonical.originContractId ?? input.originContractId ?? null;
+  const originAttemptId = canonical.originAttemptId ?? input.originAttemptId ?? null;
+  let mandateNote: string | null = null;
+  let attachedInterventionId: string | null = statedIntervention ?? resolved.interventionId;
+  let interventionAct: "attach" | "create" =
+    operation === "new_mission" ||
+    operation === "first" ||
+    (operation === "revise" && !resolved.contractKey && !attachedKey)
+      ? "create"
+      : "attach";
   if (operation === "same_intervention") {
-    const determinants = new Set<string>();
-    if (statedIntervention) determinants.add(statedIntervention);
-    if (resolved.interventionId) determinants.add(resolved.interventionId);
-    const originContractId = canonical.originContractId ?? null;
-    if (originContractId) {
-      const found = await ownedContractIntervention(input.pilotId, input.projectId, originContractId);
-      if (found === "missing") {
-        return {
-          intentDetected,
-          correctiveIntent,
-          investigation: null,
-          prepared: null,
-          blockedReason: "Contrat d'origine introuvable dans ce projet — aucune création",
-          cursorRedispatch: false,
-        };
-      }
-      determinants.add(found);
-    }
-    const originAttemptId = canonical.originAttemptId ?? null;
-    if (originAttemptId) {
-      const found = await ownedAttemptIntervention(input.pilotId, input.projectId, originAttemptId);
-      if (found === "missing") {
-        return {
-          intentDetected,
-          correctiveIntent,
-          investigation: null,
-          prepared: null,
-          blockedReason: "Tentative d'origine introuvable — aucune création",
-          cursorRedispatch: false,
-        };
-      }
-      determinants.add(found);
-    }
-    if (determinants.size > 1) {
+    const prior = await loadPriorContractContext({
+      pilotId: input.pilotId,
+      conversationId: input.conversationId,
+      workId: input.workId ?? null,
+      currentTurnCommandId: input.turnCommandId,
+    });
+    const attachment = await decideSameInterventionAttachment({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      preparationId: input.preparationId,
+      statedInterventionId: statedIntervention,
+      originContractId,
+      originAttemptId,
+      contractKeyInterventionId: attachedKey ? resolved.interventionId : null,
+      preparationInterventionId: attachedKey ? null : resolved.interventionId,
+      rememberedInterventionId: prior.interventionId,
+    });
+    if (!attachment.ok) {
       return {
         intentDetected,
         correctiveIntent,
         investigation: null,
         prepared: null,
-        blockedReason: "Références incompatibles — aucune création",
+        blockedReason: attachment.reason,
         cursorRedispatch: false,
       };
     }
-  }
-  if (operation === "same_intervention" && !statedIntervention && !resolved.interventionId) {
-    return {
-      intentDetected,
-      correctiveIntent,
-      investigation: null,
-      prepared: null,
-      blockedReason: "Intervention non établie — aucune nouvelle mission rattachée par déduction",
-      cursorRedispatch: false,
-    };
+    attachedInterventionId = attachment.interventionId;
+    interventionAct = "attach";
+    if (prior.production) {
+      const resumed = resumeGitMandate({ current: canonical, prior: prior.production });
+      mandateNote = resumed.mandateNote;
+      const scope = { ...(body.gitScope ?? { required: false }) };
+      if (resumed.publicationOps !== undefined) scope.publicationOps = resumed.publicationOps;
+      if (!body.gitScope?.repositoryFullName && resumed.repositoryFullName) {
+        scope.repositoryFullName = resumed.repositoryFullName;
+      }
+      if (!body.gitScope?.baseRef && resumed.baseRef) scope.baseRef = resumed.baseRef;
+      if (!body.gitScope?.workBranch && resumed.workBranch) scope.workBranch = resumed.workBranch;
+      if (!body.gitScope?.branchChoice && resumed.branchChoice) scope.branchChoice = resumed.branchChoice;
+      if (!body.gitScope?.baseSha && resumed.baseSha) scope.baseSha = resumed.baseSha;
+      if (!body.gitScope?.gitEffect && resumed.gitEffect) {
+        scope.gitEffect = resumed.gitEffect;
+        scope.businessMutation = resumed.gitEffect === "mutate";
+        if (resumed.gitNeed === "not_required") scope.required = false;
+        if (resumed.gitNeed === "required") scope.required = true;
+      }
+      body = { ...body, gitScope: scope };
+    }
   }
   if ((operation === "corrective" || correctiveIntent) && input.originContractId && !input.originAttemptId) {
     return {
@@ -813,14 +792,7 @@ export async function bridgeNoraTurnToContractPreparation(
       };
     }
   }
-  if (operation === "same_intervention") {
-    input = { ...input, interventionId: statedIntervention ?? resolved.interventionId };
-  }
   if (operation === "new_mission" || operation === "same_intervention") {
-    input = {
-      ...input,
-      interventionId: operation === "new_mission" ? null : (input.interventionId ?? resolved.interventionId),
-    };
     key = mintedKey;
   }

@@ -854,14 +826,15 @@ export async function bridgeNoraTurnToContractPreparation(
       continuityOperationId: input.turnCommandId,
       turnFence: input.turnFence,
       admittedFingerprint: input.admittedFingerprint,
+      interventionAct,
       interventionId:
-        operation === "new_mission"
+        operation === "new_mission" || operation === "first"
           ? null
           : operation === "same_intervention"
-            ? (input.interventionId ?? resolved.interventionId)
+            ? attachedInterventionId
             : input.originContractId
               ? null
-              : (input.interventionId ?? resolved.interventionId),
+              : attachedInterventionId,
       correctsContractId: operation === "same_intervention" ? null : (input.originContractId ?? null),
       originAttemptId: operation === "same_intervention" ? null : (input.originAttemptId ?? null),
     });
@@ -903,6 +876,7 @@ export async function bridgeNoraTurnToContractPreparation(
         status: created.status,
       },
       blockedReason: null,
+      mandateNote,
       cursorRedispatch: false,
     };
   } catch (e) {
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/service.ts b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
index 836f53ea..163fb88d 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/service.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/service.ts
@@ -210,6 +210,7 @@ import {
   applyPersistedContractProvenance,
   attachProducedContractReferences,
   buildTurnProjection,
+  choicesAfterContractResult,
   extractTurnProjectionFromResultJson,
   interruptionActivityNotice,
   type TurnProjection,
@@ -939,6 +940,8 @@ export type TurnResult = {
     version: number | null;
     status: string | null;
     reason: string | null;
+    /** Established mandate kept on a resume. Not an execution permission. */
+    mandateNote?: string | null;
   } | null;
   /** C17 — cognitive work filiation for continuity / READY. */
   cognitiveWork?: {
@@ -2177,7 +2180,6 @@ export async function postUserMessageAndNora(
             });
           }
           if (wantsPrepare) {
-            const { continuityRefsForContractBridge } = await import("./nora-contract-bridge");
             const observedSources = Array.isArray(reply.observedToolSources)
               ? reply.observedToolSources
               : [];
@@ -2214,14 +2216,13 @@ export async function postUserMessageAndNora(
               acceptanceCriteria: structuredCriteria,
               realizationOperation: filiated ? "corrective" : corrective ? null : operation,
               contractKey: production?.contractKey ?? null,
-              ...continuityRefsForContractBridge({
-                operation,
-                productionInterventionId: production?.interventionId ?? null,
-                filiated,
-                continuityInterventionId: continuity?.interventionId ?? null,
-                continuityContractId: continuity?.contractId ?? null,
-                continuityAttemptId: continuity?.attemptId ?? null,
-              }),
+              interventionId: production?.interventionId ?? null,
+              originContractId: filiated
+                ? (continuity?.contractId ?? null)
+                : (production?.originContractId ?? null),
+              originAttemptId: filiated
+                ? (continuity?.attemptId ?? null)
+                : (production?.originAttemptId ?? null),
               title: production?.title ?? null,
               realizationSources: production?.realizationSources ?? null,
               willDo: production?.willDo ?? null,
@@ -2444,6 +2445,7 @@ export async function postUserMessageAndNora(
           reason: preparedContract
             ? null
             : bridge.blockedReason ?? "La préparation n'a pas abouti.",
+          mandateNote: bridge.mandateNote ?? null,
         };
       } catch (bridgeErr) {
         contractPreparation = {
@@ -5874,7 +5876,10 @@ export async function postUserMessageAndNora(
         turnStatus !== "COMPLETE" &&
         !ownershipLostBeforeD4,
       // P1-A: never map clarifications[] → continue buttons.
-      continueChoices: continueChoicesOverride ?? qualification.continueChoices ?? null,
+      continueChoices: choicesAfterContractResult(
+        continueChoicesOverride ?? qualification.continueChoices ?? null,
+        Boolean(contractPreparation?.recorded && contractPreparation.contractId),
+      ),
       references: (qualification.resourceReferences ?? []).map((r) => ({
         kind: r.kind,
         label: r.label,
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
index c2f9108e..350320cb 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/turn-projection.ts
@@ -118,6 +118,7 @@ export type TurnProjection = {
     version: number | null;
     status: string | null;
     reason: string | null;
+    mandateNote?: string | null;
   } | null;
 };

@@ -281,10 +282,25 @@ function parseContractPreparation(raw: unknown): {
       version: typeof value.version === "number" ? value.version : null,
       status: typeof value.status === "string" ? value.status : null,
       reason: typeof value.reason === "string" ? value.reason : null,
+      mandateNote: typeof value.mandateNote === "string" ? value.mandateNote : null,
     },
   };
 }

+/** A continue choice that promises an inspectable contract. Kept only after a real write. */
+export function choicesAfterContractResult<T extends { id: string; label: string }>(
+  choices: T[] | null | undefined,
+  recorded: boolean,
+): T[] | null {
+  if (!choices) return null;
+  return choices.filter((choice) => {
+    const examinesPreparedContract =
+      choice.id === "examiner-contrat" ||
+      choice.label.trim().toLowerCase() === "examiner le contrat préparé";
+    return recorded || !examinesPreparedContract;
+  });
+}
+
 export type PersistedContractProvenance = {
   id: string;
   version: number;
diff --git a/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts b/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
index b7bf7006..02d753ff 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/nora-contract-prepare.ts
@@ -35,6 +35,7 @@ export type NoraContractPrepareInput = {
   interventionId?: string | null;
   correctsContractId?: string | null;
   originAttemptId?: string | null;
+  interventionAct?: "attach" | "create";
   /** When false, the contract write does not load, evaluate or save an investigation. */
   recordInvestigation?: boolean;
   turnFence?: import("@/domains/conversation/turn-command").TurnOwnershipFence | null;
@@ -105,6 +106,7 @@ export async function prepareTechnicalContractFromNora(
     continuityOperationId: input.continuityOperationId,
     basedOnContractId: input.basedOnContractId,
     interventionId: input.interventionId,
+    interventionAct: input.interventionAct,
     correctsContractId: input.correctsContractId,
     originAttemptId: input.originAttemptId,
     turnFence: input.turnFence,
diff --git a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
index a38cc535..0f497f82 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/realization-continuity.ts
@@ -721,6 +721,12 @@ export async function persistRealizationContractVersion(input: {
   interventionObjective?: string | null;
   correctsContractId?: string | null;
   originAttemptId?: string | null;
+  /**
+   * attach uses the resolved intervention.
+   * create opens one only for an identified first mission or new mission.
+   * Omitted keeps the historical direct-write create, outside the conversation resolver.
+   */
+  interventionAct?: "attach" | "create";
   turnFence?: TurnOwnershipFence | null;
   admittedFingerprint?: string | null;
 }): Promise<PersistedContractVersion> {
@@ -753,6 +759,7 @@ async function writeVersion(
     interventionObjective?: string | null;
     correctsContractId?: string | null;
     originAttemptId?: string | null;
+    interventionAct?: "attach" | "create";
     turnFence?: TurnOwnershipFence | null;
     admittedFingerprint?: string | null;
   },
@@ -1038,6 +1045,13 @@ async function writeVersion(
     }

     if (!interventionId) {
+      if (input.interventionAct === "attach") {
+        throw new StudioError(
+          "AMBIGUOUS",
+          "Intervention non décidée — aucune création implicite",
+          { exposeMessage: true },
+        );
+      }
       interventionId = newId("riv");
       const now = new Date();
       await tx.insert(realizationInterventions).values({
diff --git a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
index cf4de8db..089335f3 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/technical-contract.ts
@@ -260,6 +260,7 @@ export async function createTechnicalContract(input: {
   /** Distinct contract being corrected. Not a version successor. */
   correctsContractId?: string | null;
   originAttemptId?: string | null;
+  interventionAct?: "attach" | "create";
   turnFence?: import("@/domains/conversation/turn-command").TurnOwnershipFence | null;
   admittedFingerprint?: string | null;
 }) {
@@ -296,6 +297,7 @@ export async function createTechnicalContract(input: {
     continuityOperationId: input.continuityOperationId,
     basedOnContractId: input.basedOnContractId ?? input.supersedesContractId,
     interventionId: input.interventionId,
+    interventionAct: input.interventionAct ?? (input.interventionId ? "attach" : "create"),
     interventionTitle: input.interventionTitle,
     interventionObjective: input.interventionObjective,
     correctsContractId: input.correctsContractId,
```

## 11. Diff de ce cycle

`fb359d3d..25bd4dbe`, fichiers de code et de test.

```diff
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
index 3a96e148..1e88d172 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/cursor-contract-production-tool.ts
@@ -63,6 +63,12 @@ export const CursorContractProductionArgsSchema = z.object({
   /** Full commit SHA only. A short or invalid value is not stored as a base. */
   baseSha: z.string().min(1).max(80).optional(),
   realizationOperation: RealizationOperationSchema.optional(),
+  /**
+   * resume continues the unrecorded draft of this work.
+   * new starts another contract, even in the same intervention.
+   * Omitted stays compatible with historical productions.
+   */
+  preparationContinuity: z.enum(["resume", "new"]).optional(),
   /** References Studio must verify. They are not creation authority. */
   contractKey: z.string().min(3).max(120).optional(),
   contractId: z.string().min(3).max(120).optional(),
@@ -111,7 +117,7 @@ export function buildCursorContractProductionTool(journal: CursorContractProduct
   return tool({
     name: "submit_cursor_contract_production",
     description:
-      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. The intervention title names the subject. The contract title names the realization. Keep both titles when the same work is only enriched. productionInstruction states what Cursor must do, with the chapters you choose. On a punctual revision, keep the applicable requirements, limits, tests and sources, and add the new demand. It is not a summary of preparing this contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. publicationOps lists planned Git operations and must be omitted when they are not established; an empty list means none are planned and is not inferred from prose. excludedPublicationOps lists operations explicitly excluded. branchChoice=delegated lets the executor name the branch; branchChoice=imposed requires workBranch. baseSha is a known 40-hex commit, otherwise omit it. A named branch is not the branch later observed. A needed permission is not a granted permission. gitNeed says whether the mission needs Git. gitEffect=read consults or works from the repository. gitEffect=mutate changes the business repository. gitNeed=not_required means Git is not needed. Excluding a remote publication does not set gitNeed=not_required: state that exclusion in exclusions or willNotDo. An authorizable operation is not an effective authorization. When more than one contract exists, pass contractId or contractKey of the one to revise. Without that reference Studio does not choose a contract. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. This call captures arguments only and does not write the version. Do not tell the pilot that a version was recorded. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
+      "Record the technical mission for Cursor. This call is the only preparation. Do not also emit intent d7.prepare_cursor_contract. The intervention title names the subject. The contract title names the realization. Keep both titles when the same work is only enriched. productionInstruction states what Cursor must do, with the chapters you choose. On a punctual revision, keep the applicable requirements, limits, tests and sources, and add the new demand. It is not a summary of preparing this contract. realizationSources lists references Cursor must consult; documents you only read do not belong there. An internal project document uses documentProposal and d4.create_document or d4.revise_document, not this tool. A file an external executor must create in a repository is a technical mission, distinct from that internal document and from a Git publication. Restate the whole applicable mission, including on an enrichment, not only the delta and not the act of editing this contract. Also record the verifiable result, proofs, needed capabilities, needed permissions, mission-specific stop and reversibility, and whether Git is required. publicationOps lists planned Git operations and must be omitted when they are not established; an empty list means none are planned and is not inferred from prose. excludedPublicationOps lists operations explicitly excluded. branchChoice=delegated lets the executor name the branch; branchChoice=imposed requires workBranch. baseSha is a known 40-hex commit, otherwise omit it. A named branch is not the branch later observed. A needed permission is not a granted permission. gitNeed says whether the mission needs Git. gitEffect=read consults or works from the repository. gitEffect=mutate changes the business repository. gitNeed=not_required means Git is not needed. Excluding a remote publication does not set gitNeed=not_required: state that exclusion in exclusions or willNotDo. An authorizable operation is not an effective authorization. When more than one contract exists, pass contractId or contractKey of the one to revise. Without that reference Studio does not choose a contract. Set realizationOperation to revise when the mission should be recorded or updated. If no contract exists yet, do not invent an identifier: Studio records version 1. An explicit key that does not exist is not turned into a new mission. Use new_mission for an independent mission and same_intervention for a distinct contract in the current intervention. preparationContinuity=new starts another contract even in the same intervention. preparationContinuity=resume continues the unrecorded draft. Omit it when you are not making that distinction. applicability=unchanged_applicable confirms the exact current contract remains applicable and does not create a version. This call captures arguments only and does not write the version. Do not tell the pilot that a version was recorded. Studio records a DRAFT after it still owns the turn. This call does not authorize or dispatch.",
     parameters: CursorContractProductionArgsSchema,
     execute: async (args: CursorContractProductionArgs) => {
       journal.submissions.push({
diff --git a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
index ce6b1ee3..ba5efc73 100644
--- a/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
+++ b/projects/sfia-studio-next/web/src/domains/conversation/nora-contract-bridge.ts
@@ -14,8 +14,8 @@ import {
 } from "@/domains/execution/git-mandate";
 import {
   decideSameInterventionAttachment,
+  consolidateResumedPreparation,
   loadPriorContractContext,
-  resumeGitMandate,
 } from "@/domains/execution/contract-preparation-decision";
 import { prepareTechnicalContractFromNora } from "@/domains/execution/nora-contract-prepare";
 import type { TechnicalContractBody } from "@/domains/execution/types";
@@ -704,6 +704,7 @@ export async function bridgeNoraTurnToContractPreparation(
   if (operation === "same_intervention") {
     const prior = await loadPriorContractContext({
       pilotId: input.pilotId,
+      projectId: input.projectId,
       conversationId: input.conversationId,
       workId: input.workId ?? null,
       currentTurnCommandId: input.turnCommandId,
@@ -717,7 +718,8 @@ export async function bridgeNoraTurnToContractPreparation(
       originAttemptId,
       contractKeyInterventionId: attachedKey ? resolved.interventionId : null,
       preparationInterventionId: attachedKey ? null : resolved.interventionId,
-      rememberedInterventionId: prior.interventionId,
+      rememberedInterventionId: prior.unresolvedContradiction ? null : prior.interventionId,
+      unresolvedContradiction: prior.unresolvedContradiction,
     });
     if (!attachment.ok) {
       return {
@@ -731,25 +733,41 @@ export async function bridgeNoraTurnToContractPreparation(
     }
     attachedInterventionId = attachment.interventionId;
     interventionAct = "attach";
-    if (prior.production) {
-      const resumed = resumeGitMandate({ current: canonical, prior: prior.production });
-      mandateNote = resumed.mandateNote;
-      const scope = { ...(body.gitScope ?? { required: false }) };
-      if (resumed.publicationOps !== undefined) scope.publicationOps = resumed.publicationOps;
-      if (!body.gitScope?.repositoryFullName && resumed.repositoryFullName) {
-        scope.repositoryFullName = resumed.repositoryFullName;
-      }
-      if (!body.gitScope?.baseRef && resumed.baseRef) scope.baseRef = resumed.baseRef;
-      if (!body.gitScope?.workBranch && resumed.workBranch) scope.workBranch = resumed.workBranch;
-      if (!body.gitScope?.branchChoice && resumed.branchChoice) scope.branchChoice = resumed.branchChoice;
-      if (!body.gitScope?.baseSha && resumed.baseSha) scope.baseSha = resumed.baseSha;
-      if (!body.gitScope?.gitEffect && resumed.gitEffect) {
-        scope.gitEffect = resumed.gitEffect;
-        scope.businessMutation = resumed.gitEffect === "mutate";
-        if (resumed.gitNeed === "not_required") scope.required = false;
-        if (resumed.gitNeed === "required") scope.required = true;
-      }
-      body = { ...body, gitScope: scope };
+    const consolidated = consolidateResumedPreparation({
+      current: canonical,
+      prior: prior.production,
+    });
+    mandateNote = consolidated.mandateNote;
+    if (consolidated.resumed) {
+      const source = consolidated.production;
+      body = draftBodyFromInvestigation(investigation, {
+        title: source.title ?? input.title ?? undefined,
+        realizationSources: source.realizationSources ?? null,
+        instructionFromNora: source.productionInstruction,
+        businessCriteria: source.acceptanceCriteria,
+        willDo: source.willDo,
+        willNotDo: source.willNotDo,
+        expectedResult: source.expectedResult,
+        pilotControl: source.pilotControl,
+        mission: source.mission,
+        perimeter: source.perimeter,
+        productionExclusions: source.exclusions,
+        productionRisks: source.risks,
+        expectedProofs: source.expectedProofs,
+        capabilitiesNeeded: source.capabilitiesNeeded,
+        permissionsNeeded: source.permissionsNeeded,
+        stopConditions: source.stopConditions,
+        reversibilityLimits: source.reversibilityLimits,
+        gitNeed: source.gitNeed,
+        gitEffect: source.gitEffect,
+        repositoryFullName: source.repositoryFullName,
+        baseRef: source.baseRef,
+        workBranch: source.workBranch,
+        publicationOps: source.publicationOps,
+        excludedPublicationOps: source.excludedPublicationOps,
+        branchChoice: source.branchChoice,
+        baseSha: source.baseSha,
+      });
     }
   }
   if ((operation === "corrective" || correctiveIntent) && input.originContractId && !input.originAttemptId) {
diff --git a/projects/sfia-studio-next/web/src/domains/execution/contract-preparation-decision.ts b/projects/sfia-studio-next/web/src/domains/execution/contract-preparation-decision.ts
index 8cb3283c..7c7f5604 100644
--- a/projects/sfia-studio-next/web/src/domains/execution/contract-preparation-decision.ts
+++ b/projects/sfia-studio-next/web/src/domains/execution/contract-preparation-decision.ts
@@ -153,23 +153,75 @@ function clarify(titles: string[]): string {
 }

 export type PriorContractContext = {
-  /** Last explicit intervention admitted for same_intervention in this work. */
+  /** Coherent intervention from an earlier production. Not taken from a contradiction. */
   interventionId: string | null;
-  /** Unrecorded preparation whose content may be resumed. Not a persisted contract. */
+  /**
+   * The newest relevant production contradicted itself.
+   * A later omission does not resolve it, and an older reference is not used instead.
+   */
+  unresolvedContradiction: boolean;
+  /** Coherent unrecorded draft that may be the same preparation. */
   production: CursorContractProductionArgs | null;
 };

+type ProductionCoherence =
+  | { kind: "coherent"; interventionId: string }
+  | { kind: "contradictory" }
+  | { kind: "omission" };
+
+async function assessSameInterventionProduction(input: {
+  pilotId: string;
+  projectId: string;
+  production: CursorContractProductionArgs;
+}): Promise<ProductionCoherence> {
+  const sources = new Set<string>();
+  if (input.production.interventionId) {
+    const state = await interventionState(
+      input.pilotId,
+      input.projectId,
+      input.production.interventionId,
+    );
+    if (state !== "open") return { kind: "contradictory" };
+    sources.add(input.production.interventionId);
+  }
+  if (input.production.originContractId) {
+    const found = await contractIntervention(
+      input.pilotId,
+      input.projectId,
+      input.production.originContractId,
+    );
+    if (found === "missing") return { kind: "contradictory" };
+    sources.add(found);
+  }
+  if (input.production.originAttemptId) {
+    const found = await attemptIntervention(
+      input.pilotId,
+      input.projectId,
+      input.production.originAttemptId,
+    );
+    if (found === "missing") return { kind: "contradictory" };
+    if (sources.size === 0) return { kind: "omission" };
+    sources.add(found);
+  }
+  if (sources.size > 1) return { kind: "contradictory" };
+  if (sources.size === 1) return { kind: "coherent", interventionId: [...sources][0]! };
+  return { kind: "omission" };
+}
+
 /**
  * Reads admitted productions already stored on this conversation.
- * Bounded to the latest turns. Does not cross another cognitive work.
+ * A coherent unrecorded draft can be resumed. A contradictory production cannot,
+ * and it hides any older reference. Bounded to the latest turns.
  */
 export async function loadPriorContractContext(input: {
   pilotId: string;
+  projectId: string;
   conversationId: string;
   workId: string | null;
   currentTurnCommandId: string;
 }): Promise<PriorContractContext> {
-  if (!input.workId) return { interventionId: null, production: null };
+  const empty = { interventionId: null, unresolvedContradiction: false, production: null };
+  if (!input.workId) return empty;
   const rows = await db
     .select({
       id: conversationTurnCommands.id,
@@ -187,44 +239,40 @@ export async function loadPriorContractContext(input: {

   let interventionId: string | null = null;
   let production: CursorContractProductionArgs | null = null;
-  let scalarFallback: CursorContractProductionArgs | null = null;
-  let attachmentClosed = false;
-  let contentClosed = false;
+  const recordedInterventions = new Set<string>();
+  let sawCoherent = false;

   for (const row of rows) {
     if (row.id === input.currentTurnCommandId) continue;
     const turn = readTurn(row.resultJson);
     if (!turn || turn.workId !== input.workId) continue;
     const operation = turn.production.realizationOperation;
-    if (operation === "new_mission" || operation === "first") {
-      attachmentClosed = true;
-      contentClosed = true;
-      break;
-    }
+    if (operation === "new_mission" || operation === "first") break;
     if (operation !== "same_intervention") continue;
-    if (!attachmentClosed && !interventionId && turn.production.interventionId) {
-      interventionId = turn.production.interventionId;
-    }
-    if (contentClosed) continue;
-    if (turn.recorded) {
-      contentClosed = true;
+    const coherence = await assessSameInterventionProduction({
+      pilotId: input.pilotId,
+      projectId: input.projectId,
+      production: turn.production,
+    });
+    if (coherence.kind === "contradictory") {
+      if (!sawCoherent) {
+        return { interventionId: null, unresolvedContradiction: true, production: null };
+      }
       continue;
     }
-    const ops = turn.production.publicationOps;
-    if (Array.isArray(ops) && ops.length > 0) {
-      production = turn.production;
-      contentClosed = true;
+    if (coherence.kind !== "coherent") continue;
+    sawCoherent = true;
+    if (!interventionId) interventionId = coherence.interventionId;
+    if (turn.recorded) {
+      recordedInterventions.add(coherence.interventionId);
       continue;
     }
-    if (Array.isArray(ops) && ops.length === 0 && turn.production.applicability === "changed") {
+    if (!production && !recordedInterventions.has(coherence.interventionId)) {
       production = turn.production;
-      contentClosed = true;
-      continue;
     }
-    if (!scalarFallback) scalarFallback = turn.production;
   }

-  return { interventionId, production: production ?? scalarFallback };
+  return { interventionId, unresolvedContradiction: false, production };
 }

 /**
@@ -243,6 +291,8 @@ export async function decideSameInterventionAttachment(input: {
   /** Single open intervention already present on this preparation. Null when several or none. */
   preparationInterventionId: string | null;
   rememberedInterventionId: string | null;
+  /** A newer omission does not clear this, and the single-intervention fallback stays closed. */
+  unresolvedContradiction?: boolean;
 }): Promise<SameInterventionAttachment> {
   const stated = input.statedInterventionId?.trim() || null;
   if (stated) {
@@ -285,6 +335,13 @@ export async function decideSameInterventionAttachment(input: {
     return { ok: true, interventionId: chosen };
   }

+  if (input.unresolvedContradiction) {
+    return {
+      ok: false,
+      reason: clarify(await openPreparationTitles(input.pilotId, input.projectId, input.preparationId)),
+    };
+  }
+
   const remembered = input.rememberedInterventionId?.trim() || null;
   if (remembered) {
     const refused = refuseIntervention(
@@ -354,9 +411,7 @@ export function resumeGitMandate(input: {
     prior.publicationOps.length > 0
   ) {
     const excluded = new Set(current.excludedPublicationOps ?? []);
-    const explained =
-      current.applicability === "changed" ||
-      prior.publicationOps.every((op) => excluded.has(op));
+    const explained = prior.publicationOps.every((op) => excluded.has(op));
     if (!explained) {
       publicationOps = prior.publicationOps;
       mandateNote =
@@ -377,3 +432,93 @@ export function resumeGitMandate(input: {
     mandateNote,
   };
 }
+
+function differs(left: string | null | undefined, right: string | null | undefined): boolean {
+  const a = left?.trim() || "";
+  const b = right?.trim() || "";
+  return Boolean(a && b && a !== b);
+}
+
+/**
+ * Same unrecorded draft. Same cognitive work is not enough, nor is the intervention alone.
+ * preparationContinuity=new, another intervention, another repository or another contract key
+ * starts a different preparation. An omitted field does not.
+ */
+export function isSameOpenPreparation(
+  current: CursorContractProductionArgs,
+  prior: CursorContractProductionArgs | null,
+): prior is CursorContractProductionArgs {
+  if (!prior) return false;
+  if (current.preparationContinuity === "new") return false;
+  if (current.realizationOperation && current.realizationOperation !== "same_intervention") return false;
+  if (prior.realizationOperation && prior.realizationOperation !== "same_intervention") return false;
+  if (differs(current.interventionId, prior.interventionId)) return false;
+  if (differs(current.repositoryFullName, prior.repositoryFullName)) return false;
+  if (differs(current.contractKey, prior.contractKey)) return false;
+  return true;
+}
+
+/**
+ * Resumes one coherent preparation as a whole, then applies the fields this call actually sent.
+ * A repository change is a different preparation and is not merged.
+ * A new base reference does not keep the previous commit SHA.
+ */
+export function consolidateResumedPreparation(input: {
+  current: CursorContractProductionArgs;
+  prior: CursorContractProductionArgs | null;
+}): { production: CursorContractProductionArgs; mandateNote: string | null; resumed: boolean } {
+  if (!isSameOpenPreparation(input.current, input.prior)) {
+    return { production: input.current, mandateNote: null, resumed: false };
+  }
+  const prior = input.prior;
+  const current = input.current;
+  const resumed = resumeGitMandate({ current, prior });
+  const production: CursorContractProductionArgs = {
+    ...prior,
+    productionInstruction: current.productionInstruction,
+    acceptanceCriteria: current.acceptanceCriteria,
+    desiredOutcome: current.desiredOutcome,
+    realizationOperation: current.realizationOperation ?? prior.realizationOperation,
+  };
+  const optionalKeys = [
+    "title",
+    "realizationSources",
+    "willDo",
+    "willNotDo",
+    "expectedResult",
+    "pilotControl",
+    "mission",
+    "perimeter",
+    "exclusions",
+    "risks",
+    "expectedProofs",
+    "capabilitiesNeeded",
+    "permissionsNeeded",
+    "stopConditions",
+    "reversibilityLimits",
+    "gitNeed",
+    "gitEffect",
+    "repositoryFullName",
+    "baseRef",
+    "workBranch",
+    "branchChoice",
+    "baseSha",
+    "excludedPublicationOps",
+    "preparationContinuity",
+  ] as const;
+  for (const key of optionalKeys) {
+    if (current[key] !== undefined) {
+      production[key] = current[key] as never;
+    }
+  }
+  if (resumed.publicationOps !== undefined) production.publicationOps = resumed.publicationOps;
+  else delete production.publicationOps;
+  if (differs(current.baseRef, prior.baseRef) && current.baseSha === undefined) {
+    delete production.baseSha;
+  }
+  const excluded = new Set(production.excludedPublicationOps ?? []);
+  if (production.publicationOps && excluded.size > 0) {
+    production.publicationOps = production.publicationOps.filter((op) => !excluded.has(op));
+  }
+  return { production, mandateNote: resumed.mandateNote, resumed: true };
+}
diff --git a/projects/sfia-studio-next/web/tests/integration/contract-continuity-simplification.pg.test.ts b/projects/sfia-studio-next/web/tests/integration/contract-continuity-simplification.pg.test.ts
index 09267681..73f48f3e 100644
--- a/projects/sfia-studio-next/web/tests/integration/contract-continuity-simplification.pg.test.ts
+++ b/projects/sfia-studio-next/web/tests/integration/contract-continuity-simplification.pg.test.ts
@@ -12,7 +12,14 @@ vi.mock("@/domains/identity/session", () => ({

 import { eq } from "drizzle-orm";
 import { db } from "@/db/client";
-import { effectAttempts, humanDecisions, realizationInterventions, technicalContracts } from "@/db/schema";
+import {
+  conversationTurnCommands,
+  conversations,
+  effectAttempts,
+  humanDecisions,
+  realizationInterventions,
+  technicalContracts,
+} from "@/db/schema";
 import { POST as postMessage } from "@/app/api/preparations/[preparationId]/messages/route";
 import {
   clearScriptedContractTurns,
@@ -24,7 +31,11 @@ import {
   bridgeNoraTurnToContractPreparation,
 } from "@/domains/conversation/nora-contract-bridge";
 import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
-import { resumeGitMandate } from "@/domains/execution/contract-preparation-decision";
+import {
+  consolidateResumedPreparation,
+  isSameOpenPreparation,
+  resumeGitMandate,
+} from "@/domains/execution/contract-preparation-decision";
 import {
   createTechnicalContract,
   getTechnicalContract,
@@ -215,6 +226,29 @@ describe("contract continuity simplification", () => {
     });
     expect(independent.publicationOps).toEqual([]);
     expect(independent.baseRef).toBe("procura/approval-eligibility-v1");
+    const changed = resumeGitMandate({
+      current: production({ publicationOps: [], applicability: "changed" }),
+      prior,
+    });
+    expect(changed.publicationOps).toEqual(["create_branch", "commit", "push"]);
+    const priorSha = production({ baseSha: "a".repeat(40) });
+    const movedBase = consolidateResumedPreparation({
+      current: production({ baseRef: "procura/other-base", omitPublicationOps: true }),
+      prior: priorSha,
+    });
+    expect(movedBase.resumed).toBe(true);
+    expect(movedBase.production.baseRef).toBe("procura/other-base");
+    expect(movedBase.production.baseSha).toBeUndefined();
+    expect(
+      isSameOpenPreparation(
+        production({
+          preparationContinuity: "new",
+          repositoryFullName: "other/repo",
+          omitPublicationOps: true,
+        }),
+        prior,
+      ),
+    ).toBe(false);
   });

   it("does not choose among two open interventions and does not mint one", async () => {
@@ -313,7 +347,7 @@ describe("contract continuity simplification", () => {
     expect(closed.blockedReason).toMatch(/clôturée/);
   });

-  it("traverses the conversation service: a refused explicit preparation is resumed without repeating the id", async () => {
+  it("does not resume a contradictory production, then accepts a coherent reference", async () => {
     const seeded = await seedPilotProjectWithCognitiveFiliation("service-resume");
     const eligibility = await createTechnicalContract({
       pilotId: seeded.pilotId,
@@ -364,9 +398,13 @@ describe("contract continuity simplification", () => {
     const workId = refused.json.cognitiveWork?.workId;
     expect(workId).toBeTruthy();

-    const resumeText =
-      "Reprenons l'enregistrement de ce nouveau contrat dans l'intervention existante, afin de l'examiner.";
-    registerScriptedContractTurn(resumeText, {
+    const contractsAfterRefusal = await listTechnicalContracts({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+    });
+    const omissionText =
+      "Reprenons l'enregistrement sans nouvelle référence structurée.";
+    registerScriptedContractTurn(omissionText, {
       production: production({
         interventionId: undefined,
         originContractId: undefined,
@@ -376,40 +414,78 @@ describe("contract continuity simplification", () => {
       cognitiveWorkRelation: "CONTINUE",
       proposedCognitiveWorkId: workId,
     });
-    const resumed = await send(
+    const omitted = await send(
       seeded.pilotId,
       seeded.preparationId,
-      resumeText,
-      "turn-resume",
+      omissionText,
+      "turn-omission",
       workId,
     );
-    expect(resumed.status, JSON.stringify(resumed.json)).toBe(200);
-    expect(resumed.json.contractPreparation?.recorded).toBe(true);
-    expect(resumed.json.contractPreparation?.version).toBe(1);
-    expect(resumed.json.contractPreparation?.mandateNote).toMatch(/conservées/);
-    expect(resumed.json.turnProjection?.choices?.map((choice) => choice.id)).toEqual([
+    expect(omitted.status, JSON.stringify(omitted.json)).toBe(200);
+    expect(omitted.json.contractPreparation?.recorded).toBe(false);
+    expect(omitted.json.contractPreparation?.reason).toMatch(/Intervention non établie/);
+    expect(omitted.json.turnProjection?.choices?.map((choice) => choice.id)).not.toContain(
       "examiner-contrat",
-      "preciser-perimetre",
-    ]);
+    );
+    const stillTwo = await listTechnicalContracts({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+    });
+    expect(stillTwo).toHaveLength(contractsAfterRefusal.length);
+
+    const coherentText =
+      "Le nouveau contrat est bien dans l'intervention d'éligibilité, sans l'origine du cadrage.";
+    registerScriptedContractTurn(coherentText, {
+      production: production({
+        interventionId: eligibility.interventionId ?? undefined,
+        originContractId: undefined,
+      }),
+      continueChoices: [EXAMINE, CLARIFY_CHOICE],
+      cognitiveWorkRelation: "CONTINUE",
+      proposedCognitiveWorkId: workId,
+    });
+    const recorded = await send(
+      seeded.pilotId,
+      seeded.preparationId,
+      coherentText,
+      "turn-coherent",
+      workId,
+    );
+    expect(recorded.status, JSON.stringify(recorded.json)).toBe(200);
+    expect(recorded.json.contractPreparation?.recorded).toBe(true);
+    expect(recorded.json.contractPreparation?.version).toBe(1);
+    expect(recorded.json.turnProjection?.choices?.map((choice) => choice.id)).toContain(
+      "examiner-contrat",
+    );
     expect(
-      resumed.json.turnProjection?.references?.some(
-        (ref) => ref.kind === "contract" && ref.resourceId === resumed.json.contractPreparation?.contractId,
+      recorded.json.turnProjection?.references?.some(
+        (ref) => ref.kind === "contract" && ref.resourceId === recorded.json.contractPreparation?.contractId,
       ),
     ).toBe(true);
+    const replay = await send(
+      seeded.pilotId,
+      seeded.preparationId,
+      coherentText,
+      "turn-coherent",
+      workId,
+    );
+    expect(replay.json.contractPreparation?.contractId).toBe(recorded.json.contractPreparation?.contractId);

     const created = await getTechnicalContract({
       pilotId: seeded.pilotId,
       projectId: seeded.projectId,
-      contractId: resumed.json.contractPreparation!.contractId!,
+      contractId: recorded.json.contractPreparation!.contractId!,
     });
     expect(created.version).toBe(1);
     expect(created.status).toBe("DRAFT");
     expect(created.contractKey).not.toBe(eligibility.contractKey);
     expect(created.interventionId).toBe(eligibility.interventionId);
     expect(created.correctsContractId).toBeNull();
-    expect(created.body.gitScope?.publicationOps).toEqual(["create_branch", "commit", "push"]);
-    expect(created.body.gitScope?.baseRef).toBe("procura/approval-eligibility-v1");
-    expect(created.body.gitScope?.repositoryFullName).toBe("mcleland147/chantiers360");
+    const afterReplay = await listTechnicalContracts({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+    });
+    expect(afterReplay.filter((row) => row.contractKey === created.contractKey)).toHaveLength(1);

     const historical = await getTechnicalContract({
       pilotId: seeded.pilotId,
@@ -441,4 +517,240 @@ describe("contract continuity simplification", () => {
       .where(eq(humanDecisions.projectId, seeded.projectId));
     expect(decisionsAfter).toHaveLength(decisionsBefore.length);
   });
+
+  it("resumes a coherent unrecorded preparation through the conversation service", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("procura-shape");
+    const eligibility = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Éligibilité des approbateurs"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const cadrage = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Cadrage fonctionnel"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const setupText = "Ouvrons le travail sans écrire de contrat pour l'instant.";
+    registerScriptedContractTurn(setupText, {
+      production: production({ realizationOperation: "discuss", omitPublicationOps: true }),
+    });
+    const setup = await send(seeded.pilotId, seeded.preparationId, setupText, "turn-setup");
+    expect(setup.status).toBe(200);
+    const workId = setup.json.cognitiveWork?.workId;
+    expect(workId).toBeTruthy();
+    const conversation = (
+      await db.select().from(conversations).where(eq(conversations.preparationId, seeded.preparationId))
+    )[0];
+    expect(conversation?.id).toBeTruthy();
+    const draft = production({
+      interventionId: eligibility.interventionId ?? undefined,
+      originContractId: eligibility.contractId,
+      perimeter: "comparer plusieurs approbateurs sur la même étape",
+      stopConditions: ["STOP si le composant historique est modifié"],
+      exclusions: ["ne pas réviser le contrat historique"],
+      baseSha: "ab".repeat(20),
+    });
+    await db.insert(conversationTurnCommands).values({
+      id: newId("tcmd"),
+      conversationId: conversation!.id,
+      ownerPilotId: seeded.pilotId,
+      clientTurnKey: "historical-coherent",
+      requestFingerprint: "historical-coherent",
+      operationId: newId("op"),
+      status: "COMPLETE",
+      resultJson: JSON.stringify({
+        canonicalContractOperation: {
+          commandId: "historical",
+          fingerprint: "historical",
+          production: draft,
+        },
+        contractPreparation: {
+          recorded: false,
+          contractId: null,
+          version: null,
+          status: null,
+          reason: "Intervention non établie — aucune nouvelle mission rattachée par déduction",
+        },
+        cognitiveWork: { workId },
+      }),
+    });
+    const before = await listTechnicalContracts({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+    });
+    const attemptsBefore = await db
+      .select()
+      .from(effectAttempts)
+      .where(eq(effectAttempts.projectId, seeded.projectId));
+    const decisionsBefore = await db
+      .select()
+      .from(humanDecisions)
+      .where(eq(humanDecisions.projectId, seeded.projectId));
+    const resumeText =
+      "Reprenons l'enregistrement de cette préparation, afin de l'examiner avant toute réalisation.";
+    registerScriptedContractTurn(resumeText, {
+      production: {
+        productionInstruction:
+          "Reprendre l'enregistrement de la préparation déjà établie, sans lancer la réalisation.",
+        acceptanceCriteria: ["le brouillon reste inspectable"],
+        desiredOutcome: "Le brouillon déjà préparé",
+        realizationOperation: "same_intervention",
+        publicationOps: [],
+      },
+      continueChoices: [EXAMINE],
+      cognitiveWorkRelation: "CONTINUE",
+      proposedCognitiveWorkId: workId,
+    });
+    const resumed = await send(
+      seeded.pilotId,
+      seeded.preparationId,
+      resumeText,
+      "turn-procura-resume",
+      workId,
+    );
+    expect(resumed.status, JSON.stringify(resumed.json)).toBe(200);
+    expect(resumed.json.contractPreparation?.recorded).toBe(true);
+    expect(resumed.json.contractPreparation?.mandateNote).toMatch(/conservées/);
+    const created = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: resumed.json.contractPreparation!.contractId!,
+    });
+    expect(created.version).toBe(1);
+    expect(created.status).toBe("DRAFT");
+    expect(created.interventionId).toBe(eligibility.interventionId);
+    expect(created.contractKey).not.toBe(eligibility.contractKey);
+    expect(created.correctsContractId).toBeNull();
+    expect(created.body.gitScope?.publicationOps).toEqual(["create_branch", "commit", "push"]);
+    expect(created.body.gitScope?.repositoryFullName).toBe("mcleland147/chantiers360");
+    expect(created.body.gitScope?.baseRef).toBe("procura/approval-eligibility-v1");
+    expect(created.body.gitScope?.baseSha).toBe("ab".repeat(20));
+    expect(created.body.volets.perimeter).toMatch(/comparer plusieurs approbateurs/);
+    expect(created.body.stopConditions.join(" ")).toMatch(/composant historique/);
+    expect(created.body.exclusions.join(" ")).toMatch(/contrat historique/);
+    const historical = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: eligibility.contractId,
+    });
+    expect(historical.fingerprint).toBe(eligibility.fingerprint);
+    const cadrageRow = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: cadrage.contractId,
+    });
+    expect(cadrageRow.fingerprint).toBe(cadrage.fingerprint);
+    const after = await listTechnicalContracts({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+    });
+    expect(after).toHaveLength(before.length + 1);
+    const attemptsAfter = await db
+      .select()
+      .from(effectAttempts)
+      .where(eq(effectAttempts.projectId, seeded.projectId));
+    expect(attemptsAfter).toHaveLength(attemptsBefore.length);
+    const decisionsAfter = await db
+      .select()
+      .from(humanDecisions)
+      .where(eq(humanDecisions.projectId, seeded.projectId));
+    expect(decisionsAfter).toHaveLength(decisionsBefore.length);
+    const interventions = await db
+      .select()
+      .from(realizationInterventions)
+      .where(eq(realizationInterventions.projectId, seeded.projectId));
+    expect(interventions).toHaveLength(2);
+  });
+
+  it("does not copy one preparation into another contract of the same work", async () => {
+    const seeded = await seedPilotProjectWithCognitiveFiliation("two-drafts");
+    const eligibility = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Éligibilité des approbateurs"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const cadrage = await createTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      preparationId: seeded.preparationId,
+      contractKey: newId("rctr"),
+      body: contractBody("Cadrage fonctionnel"),
+      cognitiveWorkId: seeded.cognitiveWorkId,
+      cognitiveRevision: seeded.cognitiveRevision,
+    });
+    const setupText = "Préparer le contexte de deux brouillons distincts.";
+    registerScriptedContractTurn(setupText, {
+      production: production({ realizationOperation: "discuss", omitPublicationOps: true }),
+    });
+    const setup = await send(seeded.pilotId, seeded.preparationId, setupText, "turn-two-setup");
+    const workId = setup.json.cognitiveWork?.workId;
+    expect(workId).toBeTruthy();
+    const conversation = (
+      await db.select().from(conversations).where(eq(conversations.preparationId, seeded.preparationId))
+    )[0];
+    await db.insert(conversationTurnCommands).values({
+      id: newId("tcmd"),
+      conversationId: conversation!.id,
+      ownerPilotId: seeded.pilotId,
+      clientTurnKey: "draft-a",
+      requestFingerprint: "draft-a",
+      operationId: newId("op"),
+      status: "COMPLETE",
+      resultJson: JSON.stringify({
+        canonicalContractOperation: {
+          commandId: "draft-a",
+          fingerprint: "draft-a",
+          production: production({
+            interventionId: eligibility.interventionId ?? undefined,
+            perimeter: "comparer plusieurs approbateurs sur la même étape",
+            baseSha: "cd".repeat(20),
+          }),
+        },
+        contractPreparation: { recorded: false, reason: "écriture non aboutie" },
+        cognitiveWork: { workId },
+      }),
+    });
+    const otherText = "Préparer un autre contrat, dans le cadrage, sur un autre dépôt.";
+    registerScriptedContractTurn(otherText, {
+      production: {
+        productionInstruction:
+          "Préparer un contrat distinct pour le cadrage, sans reprendre le brouillon d'éligibilité.",
+        acceptanceCriteria: ["le cadrage reste un sujet séparé"],
+        desiredOutcome: "Un brouillon de cadrage",
+        realizationOperation: "same_intervention",
+        preparationContinuity: "new",
+        interventionId: cadrage.interventionId ?? undefined,
+        repositoryFullName: "other/repository",
+        gitNeed: "required",
+        gitEffect: "mutate",
+      },
+      cognitiveWorkRelation: "CONTINUE",
+      proposedCognitiveWorkId: workId,
+    });
+    const other = await send(seeded.pilotId, seeded.preparationId, otherText, "turn-other", workId);
+    expect(other.status, JSON.stringify(other.json)).toBe(200);
+    expect(other.json.contractPreparation?.recorded).toBe(true);
+    const created = await getTechnicalContract({
+      pilotId: seeded.pilotId,
+      projectId: seeded.projectId,
+      contractId: other.json.contractPreparation!.contractId!,
+    });
+    expect(created.interventionId).toBe(cadrage.interventionId);
+    expect(created.body.gitScope?.repositoryFullName).toBe("other/repository");
+    expect(created.body.gitScope?.publicationOps).toBeUndefined();
+    expect(created.body.gitScope?.baseSha).toBeUndefined();
+    expect(created.body.volets.perimeter).not.toMatch(/comparer plusieurs approbateurs/);
+  });
 });
```
