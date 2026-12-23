import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { effectAttempts, humanDecisions, observedGitFacts } from "@/db/schema";
import type { PublicationPlan } from "@/domains/execution/types";

export const GIT_PUBLICATION_HISTORICAL_ATTACH = "GIT_PUBLICATION_HISTORICAL_ATTACH";

export type HistoricalPublicationTrace = {
  established: boolean;
  effectAttemptId: string | null;
  sources: string[];
};

function parseEnvelope(conditions: string | null): {
  documentId?: string;
  revisionId?: string;
  repositoryId?: string;
  targetPath?: string;
  headSha?: string;
} | null {
  if (!conditions?.trim()) return null;
  try {
    const parsed = JSON.parse(conditions) as {
      envelope?: {
        documentId?: string;
        revisionId?: string;
        repositoryId?: string;
        targetPath?: string;
        headSha?: string;
      };
      documentId?: string;
      revisionId?: string;
      repositoryId?: string;
      targetPath?: string;
      headSha?: string;
    };
    const env = parsed.envelope ?? parsed;
    return {
      documentId: env.documentId,
      revisionId: env.revisionId,
      repositoryId: env.repositoryId,
      targetPath: env.targetPath,
      headSha: env.headSha,
    };
  } catch {
    return null;
  }
}

export async function findHistoricalPublicationTrace(input: {
  pilotId: string;
  projectId: string;
  documentId: string;
  revisionId: string;
  repositoryId: string;
  targetPath: string;
  headSha: string;
}): Promise<HistoricalPublicationTrace> {
  const head = input.headSha.toLowerCase();
  const sources: string[] = [];
  let tracedAttemptId: string | null = null;

  const attempts = await db
    .select({
      id: effectAttempts.id,
      status: effectAttempts.status,
      planJson: effectAttempts.planJson,
      resultJson: effectAttempts.resultJson,
    })
    .from(effectAttempts)
    .where(
      and(
        eq(effectAttempts.pilotId, input.pilotId),
        eq(effectAttempts.projectId, input.projectId),
        eq(effectAttempts.kind, "GIT_PUBLICATION"),
      ),
    );

  for (const attempt of attempts) {
    let plan: Partial<PublicationPlan> = {};
    try {
      plan = JSON.parse(attempt.planJson) as PublicationPlan;
    } catch {
      continue;
    }
    const sameIdentity =
      plan.documentId === input.documentId &&
      plan.revisionId === input.revisionId &&
      plan.repositoryId === input.repositoryId &&
      plan.targetPath === input.targetPath;
    if (!sameIdentity) continue;

    tracedAttemptId = attempt.id;
    sources.push(`GIT_PUBLICATION:${attempt.id}:${attempt.status}`);

    if (attempt.status === "COMPLETED") {
      continue;
    }

    let result: { commitSha?: string; headSha?: string } = {};
    try {
      result = JSON.parse(attempt.resultJson || "{}") as { commitSha?: string; headSha?: string };
    } catch {
      result = {};
    }
    const commit = (result.commitSha || result.headSha || "").toLowerCase();
    if (commit === head) {
      sources.push(`effect_result_commit:${commit}`);
      return { established: true, effectAttemptId: attempt.id, sources };
    }

    const facts = await db
      .select({ id: observedGitFacts.id, sha: observedGitFacts.sha, detailJson: observedGitFacts.detailJson })
      .from(observedGitFacts)
      .where(eq(observedGitFacts.attemptId, attempt.id));
    for (const fact of facts) {
      if (fact.sha.toLowerCase() !== head) continue;
      let pathOk = true;
      try {
        const detail = JSON.parse(fact.detailJson || "{}") as { path?: string; targetPath?: string };
        const p = detail.path ?? detail.targetPath;
        if (p && p !== input.targetPath) pathOk = false;
      } catch {
        pathOk = true;
      }
      if (pathOk) {
        sources.push(`observed_git_fact:${fact.id}`);
        return { established: true, effectAttemptId: attempt.id, sources };
      }
    }
  }

  const orphanFacts = await db
    .select({ id: observedGitFacts.id, attemptId: observedGitFacts.attemptId, detailJson: observedGitFacts.detailJson })
    .from(observedGitFacts)
    .where(
      and(eq(observedGitFacts.projectId, input.projectId), eq(observedGitFacts.sha, head)),
    );
  for (const fact of orphanFacts) {
    try {
      const detail = JSON.parse(fact.detailJson || "{}") as {
        documentId?: string;
        revisionId?: string;
        path?: string;
        targetPath?: string;
      };
      if (
        detail.documentId === input.documentId &&
        detail.revisionId === input.revisionId &&
        (detail.path === input.targetPath || detail.targetPath === input.targetPath)
      ) {
        sources.push(`observed_git_fact_orphan:${fact.id}`);
        return { established: true, effectAttemptId: fact.attemptId, sources };
      }
    } catch {
      continue;
    }
  }

  if (sources.length > 0) {
    sources.push("identity_without_commit_or_observation");
  }
  return { established: false, effectAttemptId: tracedAttemptId, sources };
}

export async function validatePilotHistoricalAttachment(input: {
  pilotId: string;
  projectId: string;
  decisionId: string;
  documentId: string;
  revisionId: string;
  repositoryId: string;
  targetPath: string;
  headSha: string;
}): Promise<boolean> {
  const row = (
    await db
      .select({
        pilotId: humanDecisions.pilotId,
        projectId: humanDecisions.projectId,
        kind: humanDecisions.kind,
        state: humanDecisions.state,
        effectConditions: humanDecisions.effectConditions,
      })
      .from(humanDecisions)
      .where(eq(humanDecisions.id, input.decisionId))
      .limit(1)
  )[0];
  if (!row) return false;
  if (row.pilotId !== input.pilotId || row.projectId !== input.projectId) return false;
  if (row.kind !== GIT_PUBLICATION_HISTORICAL_ATTACH || row.state !== "APPLICABLE") return false;
  const env = parseEnvelope(row.effectConditions);
  if (!env) return false;
  return (
    env.documentId === input.documentId &&
    env.revisionId === input.revisionId &&
    env.repositoryId === input.repositoryId &&
    env.targetPath === input.targetPath &&
    (env.headSha ?? "").toLowerCase() === input.headSha.toLowerCase()
  );
}