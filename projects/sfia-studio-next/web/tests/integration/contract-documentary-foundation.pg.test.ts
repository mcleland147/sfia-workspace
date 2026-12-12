/**
 * Cycle 1 — recorded document publications beyond the three recent snippets.
 * Isolated e2e database. No GitHub REAL write. No business repository.
 */
import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  documentPublicationRefs,
  documentRevisions,
  documents,
  pilots,
  preparations,
  projectGitLinks,
} from "@/db/schema";
import { newId } from "@/lib/ids";
import { openOrCreatePreparation, updatePreview } from "@/domains/preparation/service";
import { createProjectCommand } from "@/domains/preparation/create-project";
import {
  completeGitHubAuthorization,
  startGitHubAuthorization,
} from "@/domains/integrations/authorization-service";
import { attachRepositoryToProject } from "@/domains/integrations/project-link-service";
import {
  getScriptedGitHubProvider,
  resetScriptedStore,
} from "@/domains/integrations/scripted-github-provider";
import {
  listRecordedDocumentPublications,
  readProjectDocumentRevision,
} from "@/domains/conversation/d4-read-tools";
import { createToolSourceJournal } from "@/domains/conversation/tool-source-journal";
import { canonicalContractProduction } from "@/domains/conversation/cursor-contract-production-tool";
import { bridgeNoraTurnToContractPreparation } from "@/domains/conversation/nora-contract-bridge";
import { getTechnicalContract, listTechnicalContracts } from "@/domains/execution/technical-contract";
import { listProjectContracts, readProjectContract } from "@/domains/conversation/contract-read-tools";

async function seedProject(label: string) {
  resetScriptedStore();
  const pilotId = newId("pilot");
  await db.insert(pilots).values({ id: pilotId, displayName: label, githubUserId: `gh-${pilotId}` });
  const prep = await openOrCreatePreparation(pilotId);
  await updatePreview(pilotId, prep.id, label, "s");
  const refreshed = (await db.select().from(preparations).where(eq(preparations.id, prep.id)))[0];
  const created = await createProjectCommand({
    pilotId,
    preparationId: prep.id,
    expectedCreationRevision: refreshed!.creationRevision,
    projectName: label,
    previewSummary: "s",
    idempotencyKey: newId("idem"),
  });
  if (created.status !== "CREATED" || !created.projectId) {
    throw new Error(`seed failed: ${created.status}`);
  }
  const sessionId = newId("sid");
  const { state } = await startGitHubAuthorization(pilotId, "/settings/integrations", sessionId);
  const status = await completeGitHubAuthorization({
    pilotId,
    state,
    studioSessionId: sessionId,
  });
  const repositoryId = status.repositories[0]!.id;
  await attachRepositoryToProject(pilotId, created.projectId, repositoryId);
  getScriptedGitHubProvider();
  return { pilotId, projectId: created.projectId, preparationId: prep.id, repositoryId };
}

describe("recorded document publications (PG / scripted)", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    expect(process.env.DATABASE_URL).toMatch(/\/sfia_next_e2e(?:\?|$)/);
    process.env.STUDIO_LANE = "DEV";
    process.env.STUDIO_E2E = "1";
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
    delete process.env.STUDIO_GITHUB_ALLOW_MUTATIONS;
    delete process.env.OPENAI_API_KEY;
  });

  it("returns older recorded commits, and nothing for another pilot", async () => {
    const owner = await seedProject("socle-doc");
    const other = newId("pilot");
    await db.insert(pilots).values({ id: other, displayName: "autre", githubUserId: `gh-${other}` });
    const documentId = newId("doc");
    const olderRevision = newId("drev");
    const newerRevision = newId("drev");
    await db.insert(documents).values({
      id: documentId,
      preparationId: owner.preparationId,
      projectId: owner.projectId,
      ownerPilotId: owner.pilotId,
      title: "Règles locales",
    });
    await db.insert(documentRevisions).values([
      {
        id: olderRevision,
        documentId,
        revisionNumber: 1,
        contentMarkdown: "version ancienne",
        status: "AVAILABLE",
      },
      {
        id: newerRevision,
        documentId,
        revisionNumber: 2,
        contentMarkdown: "version récente",
        status: "AVAILABLE",
      },
    ]);
    const olderSha = "1111111111111111111111111111111111111111";
    const newerSha = "2222222222222222222222222222222222222222";
    const extra = ["3", "4", "5", "6"].map((n) => ({
      id: newId("dpr"),
      projectId: owner.projectId,
      pilotId: owner.pilotId,
      documentId,
      revisionId: newerRevision,
      repositoryId: owner.repositoryId,
      targetPath: `docs/regles-${n}.md`,
      targetBranch: "main",
      headSha: `${n.repeat(40)}`.slice(0, 40),
      status: "PUBLISHED",
      updatedAt: new Date("2026-12-01T00:00:00Z"),
    }));
    await db.insert(documentPublicationRefs).values([
      {
        id: newId("dpr"),
        projectId: owner.projectId,
        pilotId: owner.pilotId,
        documentId,
        revisionId: olderRevision,
        repositoryId: owner.repositoryId,
        targetPath: "docs/regles.md",
        targetBranch: "main",
        headSha: olderSha,
        status: "PUBLISHED",
        updatedAt: new Date("2026-11-01T00:00:00Z"),
      },
      {
        id: newId("dpr"),
        projectId: owner.projectId,
        pilotId: owner.pilotId,
        documentId,
        revisionId: newerRevision,
        repositoryId: owner.repositoryId,
        targetPath: "docs/regles.md",
        targetBranch: "main",
        headSha: newerSha,
        status: "PUBLISHED",
        updatedAt: new Date("2026-12-02T00:00:00Z"),
      },
      ...extra,
    ]);

    const facts = await listRecordedDocumentPublications(owner.pilotId, documentId);
    expect(facts.observation).toBe("recorded");
    expect(facts.publications.length).toBeGreaterThan(3);
    expect(facts.publications.map((item) => item.commitSha)).toContain(olderSha);
    expect(facts.publications.map((item) => item.commitSha)).toContain(newerSha);
    expect(facts.publications.map((item) => item.revisionId)).toEqual(
      expect.arrayContaining([olderRevision, newerRevision]),
    );
    expect(facts.note).toMatch(/n'établit pas l'absence/);
    expect(olderSha).toHaveLength(40);

    const absent = await listRecordedDocumentPublications(owner.pilotId, newId("doc"));
    expect(absent.observation).toBe("no_recorded_publication");
    expect(absent.publications).toEqual([]);

    const isolated = await listRecordedDocumentPublications(other, documentId);
    expect(isolated.observation).toBe("no_recorded_publication");

    const read = await readProjectDocumentRevision(
      {
        pilotId: owner.pilotId,
        preparationId: owner.preparationId,
        operationId: "op_socle",
        generationId: "gen_socle",
        budget: { remainingCalls: 4, remainingChars: 8000 },
      },
      { documentId, revisionId: newerRevision, maxChars: 200 },
    );
    expect(read.status).toBe("AVAILABLE");
    if (read.status !== "AVAILABLE") return;
    expect(read.publications.observation).toBe("recorded");
    expect(read.publications.publications.map((item) => item.commitSha)).toContain(olderSha);
    expect(read.publications.publications.every((item) => item.publicationBranch === null)).toBe(true);
    expect(read.publications.publications.every((item) => item.currentAccess !== "accessible")).toBe(true);
  });

  it("keeps the publication branch distinct and finds a revision outside the page", async () => {
    const owner = await seedProject("socle-branche");
    const other = await seedProject("socle-autre-projet");
    const documentId = newId("doc");
    const hiddenRevision = newId("drev");
    const recentRevision = newId("drev");
    await db.insert(documents).values({
      id: documentId,
      preparationId: owner.preparationId,
      projectId: owner.projectId,
      ownerPilotId: owner.pilotId,
      title: "Note documentaire",
    });
    await db.insert(documentRevisions).values([
      {
        id: hiddenRevision,
        documentId,
        revisionNumber: 1,
        contentMarkdown: "texte ancien",
        status: "AVAILABLE",
      },
      {
        id: recentRevision,
        documentId,
        revisionNumber: 2,
        contentMarkdown: "texte récent",
        status: "AVAILABLE",
      },
    ]);
    const hiddenSha = "abababababababababababababababababababab";
    const recent = Array.from({ length: 20 }, (_, index) => ({
      id: newId("dpr"),
      projectId: owner.projectId,
      pilotId: owner.pilotId,
      documentId,
      revisionId: recentRevision,
      repositoryId: owner.repositoryId,
      targetPath: `docs/recent-${index}.md`,
      targetBranch: "main",
      headSha: `${index.toString(16).padStart(40, "c")}`.slice(0, 40),
      status: "PUBLISHED",
      detailJson: "{}",
      updatedAt: new Date(`2026-12-${String(index + 1).padStart(2, "0")}T00:00:00Z`),
    }));
    await db.insert(documentPublicationRefs).values([
      {
        id: newId("dpr"),
        projectId: owner.projectId,
        pilotId: owner.pilotId,
        documentId,
        revisionId: hiddenRevision,
        repositoryId: owner.repositoryId,
        targetPath: "docs/note.md",
        targetBranch: "main",
        headSha: hiddenSha,
        status: "PUBLISHED",
        detailJson: JSON.stringify({ publicationBranch: "docs/qualif" }),
        updatedAt: new Date("2026-01-01T00:00:00Z"),
      },
      {
        id: newId("dpr"),
        projectId: other.projectId,
        pilotId: owner.pilotId,
        documentId,
        revisionId: hiddenRevision,
        repositoryId: other.repositoryId,
        targetPath: "docs/autre-projet.md",
        targetBranch: "main",
        headSha: "dddddddddddddddddddddddddddddddddddddddd",
        status: "PUBLISHED",
        detailJson: JSON.stringify({ publicationBranch: "docs/autre" }),
        updatedAt: new Date("2026-12-31T00:00:00Z"),
      },
      ...recent,
    ]);

    const page = await listRecordedDocumentPublications(owner.pilotId, documentId, {
      projectId: owner.projectId,
    });
    expect(page.truncated).toBe(true);
    expect(page.observation).toBe("partial");
    expect(page.publications.map((item) => item.commitSha)).not.toContain(hiddenSha);
    expect(page.publications.some((item) => item.targetPath === "docs/autre-projet.md")).toBe(false);

    const targeted = await listRecordedDocumentPublications(owner.pilotId, documentId, {
      projectId: owner.projectId,
      revisionId: hiddenRevision,
    });
    const recorded = targeted.publications.find((item) => item.commitSha === hiddenSha);
    expect(recorded?.targetBranch).toBe("main");
    expect(recorded?.publicationBranch).toBe("docs/qualif");
    expect(recorded?.currentAccess).toBe("not_established");
    expect(recorded?.limits.join(" ")).toMatch(/n'est pas une fusion/);

    await db
      .update(projectGitLinks)
      .set({ status: "DETACHED" })
      .where(eq(projectGitLinks.projectId, owner.projectId));
    const detached = await listRecordedDocumentPublications(owner.pilotId, documentId, {
      projectId: owner.projectId,
      revisionId: hiddenRevision,
    });
    expect(detached.publications.find((item) => item.commitSha === hiddenSha)?.currentAccess).toBe("detached");

    await db
      .update(authorizedRepositories)
      .set({ status: "REMOVED" })
      .where(eq(authorizedRepositories.id, owner.repositoryId));
    const removed = await listRecordedDocumentPublications(owner.pilotId, documentId, {
      projectId: owner.projectId,
      revisionId: hiddenRevision,
    });
    expect(removed.publications.find((item) => item.commitSha === hiddenSha)?.currentAccess).toBe("unavailable");

    const journal = createToolSourceJournal();
    const tight = await readProjectDocumentRevision(
      {
        pilotId: owner.pilotId,
        preparationId: owner.preparationId,
        operationId: "op_budget",
        generationId: "gen_budget",
        budget: { remainingCalls: 2, remainingChars: 280 },
        sourceJournal: journal,
      },
      { documentId, revisionId: hiddenRevision, maxChars: 40 },
    );
    expect(tight.status).toBe("AVAILABLE");
    if (tight.status !== "AVAILABLE") return;
    expect(tight.publications.truncated).toBe(true);
    expect(tight.publications.note).toMatch(/budget/);
    expect(tight.publications.publications.length).toBeLessThan(20);
    const journaled = journal.entries.find((entry) => entry.ref.includes(documentId));
    expect(journaled?.coverage).not.toBe("CONSULTED");
    if (!tight.contentExcerpt) expect(journaled?.notes).toBe("EXTRAIT_NON_RESTITUE");
    else expect(journaled?.coverage).toBe("PARTIAL");
  });

  it("records observed sources on the native contract and keeps them in version 2", async () => {
    const owner = await seedProject("socle-sources");
    const production = {
      productionInstruction:
        "Construire le module local. Consulter les règles lues. Ne pas pousser le résultat.",
      acceptanceCriteria: ["Le module répond hors publication"],
      desiredOutcome: "Module local",
      title: "Module local hors publication",
      mission: "Construire le module local",
      willDo: "Construire le module local",
      expectedResult: "Module testé localement",
      exclusions: ["Pas de push distant"],
      realizationOperation: "first" as const,
      gitNeed: "required" as const,
      gitEffect: "read" as const,
      realizationSources: ["docs/regles.md@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"],
    };
    const first = await bridgeNoraTurnToContractPreparation({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Construire le module local",
      attemptPrepare: true,
      observedSources: [
        { kind: "D4", ref: "doc:regles", title: "Règles", versionOrSha: "v2", coverage: "CONSULTED" },
        { kind: "D4", ref: "doc:extrait", coverage: "PARTIAL" },
        { kind: "GIT", ref: "acme/liste", coverage: "DISCOVERED" },
      ],
      canonicalProduction: canonicalContractProduction(production),
    });
    expect(first.prepared?.version).toBe(1);
    const stored = await getTechnicalContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractId: first.prepared!.contractId,
    });
    expect(stored.body.instructionText).toContain("titre=Règles");
    expect(stored.body.instructionText).toContain("couverture=PARTIAL");
    expect(stored.body.instructionText).toContain("Découvertes non lues");
    expect(stored.body.instructionText).not.toMatch(/Sources consultées par Nora :.*doc:extrait/);
    expect(stored.body.instructionText).toContain("ne deviennent effectives qu'avec la confirmation du Pilote");
    expect(stored.body.volets.realizationSources).toEqual([
      "docs/regles.md@aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    ]);
    expect(stored.body.gitScope?.gitEffect).toBe("read");
    const v1Instruction = stored.body.instructionText;

    const second = await bridgeNoraTurnToContractPreparation({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Ajouter le fichier README",
      attemptPrepare: true,
      contractKey: stored.contractKey,
      observedSources: [
        { kind: "D4", ref: "doc:regles", title: "Règles", versionOrSha: "v2", coverage: "CONSULTED" },
      ],
      canonicalProduction: canonicalContractProduction({
        ...production,
        productionInstruction:
          "Construire le module local. Consulter les règles lues. Ne pas pousser le résultat. Ajouter le fichier README demandé.",
        realizationOperation: "revise",
        contractKey: stored.contractKey,
      }),
    });
    expect(second.prepared?.version).toBe(2);
    expect(second.prepared?.contractId).not.toBe(stored.id);
    const historical = await getTechnicalContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractId: stored.id,
    });
    expect(historical.version).toBe(1);
    expect(historical.body.instructionText).toBe(v1Instruction);
    const revised = await getTechnicalContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractId: second.prepared!.contractId,
    });
    expect(revised.body.instructionText).toContain("Ajouter le fichier README demandé");
    expect(revised.body.instructionText).toContain("Construire le module local");
    expect(revised.body.instructionText).toContain("titre=Règles");
    expect(revised.contractKey).toBe(stored.contractKey);
    const listed = await listTechnicalContracts({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractKey: stored.contractKey,
    });
    expect(listed.map((row) => row.version).sort()).toEqual([1, 2]);
  });

  it("revises the named contract among several and refuses an unnamed or foreign reference", async () => {
    const owner = await seedProject("socle-attach");
    const other = await seedProject("socle-attach-other");
    const production = {
      productionInstruction:
        "Construire le composant de vérification des habilitations, avec le motif de refus.",
      acceptanceCriteria: ["Le refus indique son motif"],
      desiredOutcome: "Habilitations vérifiées",
      title: "Composant autonome de vérification des habilitations",
      mission: "Vérifier les habilitations",
      willDo: "Vérifier les habilitations",
      expectedResult: "Décision et motif",
      realizationOperation: "first" as const,
    };
    const first = await bridgeNoraTurnToContractPreparation({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Premier contrat",
      attemptPrepare: true,
      canonicalProduction: canonicalContractProduction(production),
    });
    const second = await bridgeNoraTurnToContractPreparation({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Second contrat",
      attemptPrepare: true,
      canonicalProduction: canonicalContractProduction({
        ...production,
        title: "Composant de calcul des échéances",
        mission: "Calculer les échéances",
        productionInstruction:
          "Construire le composant de calcul des échéances des contrôles périodiques.",
        realizationOperation: "new_mission",
      }),
    });
    expect(first.prepared?.contractKey).toBeTruthy();
    expect(second.prepared?.contractKey).toBeTruthy();
    expect(second.prepared?.contractKey).not.toBe(first.prepared?.contractKey);

    const unnamed = await bridgeNoraTurnToContractPreparation({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Compléter le contrat",
      attemptPrepare: true,
      canonicalProduction: canonicalContractProduction({
        ...production,
        productionInstruction:
          "Construire le composant de vérification des habilitations, avec le motif de refus explicite.",
        realizationOperation: "revise",
      }),
    });
    expect(unnamed.prepared).toBeNull();
    expect(unnamed.blockedReason).toMatch(/ambigu/i);

    const revised = await bridgeNoraTurnToContractPreparation({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Compléter le premier contrat",
      attemptPrepare: true,
      contractId: first.prepared!.contractId,
      canonicalProduction: canonicalContractProduction({
        ...production,
        contractId: first.prepared!.contractId,
        productionInstruction:
          "Construire le composant de vérification des habilitations, avec le motif de refus explicite.",
        realizationOperation: "revise",
      }),
    });
    expect(revised.prepared?.contractKey).toBe(first.prepared?.contractKey);
    expect(revised.prepared?.version).toBe(2);
    const untouched = await listTechnicalContracts({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractKey: second.prepared!.contractKey,
    });
    expect(untouched.map((row) => row.version)).toEqual([1]);

    const missing = await bridgeNoraTurnToContractPreparation({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Clé absente",
      attemptPrepare: true,
      canonicalProduction: canonicalContractProduction({
        ...production,
        contractKey: "rctr_absent",
        productionInstruction:
          "Construire le composant de vérification des habilitations, avec le motif de refus explicite.",
        realizationOperation: "revise",
      }),
    });
    expect(missing.prepared).toBeNull();
    expect(missing.blockedReason).toMatch(/inexistante/i);

    const foreign = await bridgeNoraTurnToContractPreparation({
      pilotId: other.pilotId,
      projectId: other.projectId,
      preparationId: other.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Référence étrangère",
      attemptPrepare: true,
      canonicalProduction: canonicalContractProduction({
        ...production,
        contractId: first.prepared!.contractId,
        productionInstruction:
          "Construire le composant de vérification des habilitations, avec le motif de refus explicite.",
        realizationOperation: "revise",
      }),
    });
    expect(foreign.prepared).toBeNull();
    expect(foreign.blockedReason).toMatch(/introuvable/i);

    const contradictory = await bridgeNoraTurnToContractPreparation({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Références contradictoires",
      attemptPrepare: true,
      contractKey: second.prepared!.contractKey,
      canonicalProduction: canonicalContractProduction({
        ...production,
        contractId: first.prepared!.contractId,
        contractKey: second.prepared!.contractKey,
        productionInstruction:
          "Construire le composant de vérification des habilitations, avec le motif de refus explicite.",
        realizationOperation: "revise",
      }),
    });
    expect(contradictory.prepared).toBeNull();
    expect(contradictory.blockedReason).toMatch(/incompatibles/i);
  });

  it("discovers a contract beyond the first page, reads it, and confirms the current version without writing", async () => {
    const owner = await seedProject("socle-read");
    const production = {
      productionInstruction:
        "Construire le composant demandé, avec ses cas limites et ses tests, sans publication distante.",
      acceptanceCriteria: ["Le composant répond au cas nominal"],
      desiredOutcome: "Composant livré",
      title: "Composant de départ",
      mission: "Construire le composant",
      willDo: "Construire le composant",
      expectedResult: "Composant testé",
      realizationOperation: "first" as const,
    };
    const created = [];
    for (let index = 0; index < 21; index += 1) {
      const turn = newId("tcmd");
      const result = await bridgeNoraTurnToContractPreparation({
        pilotId: owner.pilotId,
        projectId: owner.projectId,
        preparationId: owner.preparationId,
        conversationId: newId("conv"),
        turnCommandId: turn,
        userText: `Mission ${index}`,
        attemptPrepare: true,
        canonicalProduction: canonicalContractProduction({
          ...production,
          title: `Composant ${index}`,
          productionInstruction: `Construire le composant ${index}, avec ses cas limites et ses tests, sans publication distante.`,
          realizationOperation: index === 0 ? "first" : "new_mission",
        }),
      });
      expect(result.prepared?.contractId).toBeTruthy();
      created.push(result.prepared!);
    }
    const firstPage = await listProjectContracts({ pilotId: owner.pilotId, projectId: owner.projectId, offset: 0 });
    expect(firstPage.total).toBe(21);
    expect(firstPage.returned).toBe(20);
    expect(firstPage.remaining).toBe(1);
    expect(firstPage.coverage).toBe("PAGE");
    const secondPage = await listProjectContracts({ pilotId: owner.pilotId, projectId: owner.projectId, offset: 20 });
    expect(secondPage.returned).toBe(1);
    expect(secondPage.remaining).toBe(0);
    const beyond = secondPage.items[0]!;
    const exact = await readProjectContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractId: beyond.contractId,
      part: "instruction",
    });
    expect(exact.found).toBe(true);
    if (!exact.found) return;
    expect(exact.coverage).toBe("COMPLETE");
    expect(exact.historical).toBe(false);
    expect("instruction" in exact && exact.instruction).toContain(beyond.title.replace("Composant ", "composant "));

    const revised = await bridgeNoraTurnToContractPreparation({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Compléter le premier",
      attemptPrepare: true,
      canonicalProduction: canonicalContractProduction({
        ...production,
        contractId: created[0]!.contractId,
        productionInstruction:
          "Construire le composant 0, avec ses cas limites, ses tests et le motif demandé, sans publication distante.",
        realizationOperation: "revise",
      }),
    });
    expect(revised.prepared?.version).toBe(2);
    expect(revised.prepared?.contractKey).toBe(created[0]!.contractKey);
    const historical = await readProjectContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractId: created[0]!.contractId,
      part: "instruction",
    });
    expect(historical.found).toBe(true);
    if (!historical.found) return;
    expect(historical.historical).toBe(true);
    expect(historical.version).toBe(1);
    expect(historical.currentVersion).toBe(2);
    const before = await listTechnicalContracts({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractKey: created[0]!.contractKey,
    });
    const confirmed = await bridgeNoraTurnToContractPreparation({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Le premier contrat couvre déjà la demande",
      attemptPrepare: true,
      canonicalProduction: canonicalContractProduction({
        ...production,
        contractId: created[0]!.contractId,
        applicability: "unchanged_applicable",
        productionInstruction:
          "Construire le composant 0, avec ses cas limites, ses tests et le motif demandé, sans publication distante.",
      }),
    });
    expect(confirmed.prepared?.contractId).toBe(revised.prepared?.contractId);
    expect(confirmed.prepared?.version).toBe(2);
    expect(confirmed.blockedReason).toBeNull();
    const after = await listTechnicalContracts({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractKey: created[0]!.contractKey,
    });
    expect(after.map((row) => row.version).sort()).toEqual(before.map((row) => row.version).sort());
    const other = await listTechnicalContracts({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractKey: created[1]!.contractKey,
    });
    expect(other.map((row) => row.version)).toEqual([1]);
    const denied = await readProjectContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractId: created[0]!.contractId,
      contractKey: created[1]!.contractKey,
    });
    expect(denied.found).toBe(false);
  });

  it("keeps a paged read on the version that was opened", async () => {
    const owner = await seedProject("socle-page");
    const production = {
      productionInstruction:
        "Construire le composant de lecture, avec ses cas limites et ses tests, sans publication distante.",
      acceptanceCriteria: ["La lecture reste sur la version ouverte"],
      desiredOutcome: "Lecture stable",
      title: "Composant de lecture",
      mission: "Lire sans mélanger les versions",
      willDo: "Lire la version ouverte",
      expectedResult: "Version stable",
      realizationOperation: "first" as const,
    };
    const first = await bridgeNoraTurnToContractPreparation({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Première version",
      attemptPrepare: true,
      canonicalProduction: canonicalContractProduction(production),
    });
    const opened = await readProjectContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractKey: first.prepared!.contractKey,
    });
    expect(opened.found).toBe(true);
    if (!opened.found) return;
    expect(opened.version).toBe(1);
    const revised = await bridgeNoraTurnToContractPreparation({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      preparationId: owner.preparationId,
      conversationId: newId("conv"),
      turnCommandId: newId("tcmd"),
      userText: "Deuxième version",
      attemptPrepare: true,
      canonicalProduction: canonicalContractProduction({
        ...production,
        contractId: first.prepared!.contractId,
        productionInstruction:
          "Construire le composant de lecture, avec ses cas limites, ses tests et la règle ajoutée, sans publication distante.",
        realizationOperation: "revise",
      }),
    });
    expect(revised.prepared?.version).toBe(2);
    const drifted = await readProjectContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractKey: first.prepared!.contractKey,
      offset: 40,
    });
    expect(drifted.found).toBe(false);
    const stayed = await readProjectContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractId: opened.contractId,
      version: opened.version,
      fingerprint: opened.fingerprint,
      offset: 40,
    });
    expect(stayed.found).toBe(true);
    if (!stayed.found) return;
    expect(stayed.version).toBe(1);
    expect(stayed.fingerprint).toBe(opened.fingerprint);
    const current = await readProjectContract({
      pilotId: owner.pilotId,
      projectId: owner.projectId,
      contractKey: first.prepared!.contractKey,
    });
    expect(current.found).toBe(true);
    if (!current.found) return;
    expect(current.version).toBe(2);
  });
});
