import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  integrationAuthorizations,
  projectGitLinks,
  projects,
} from "@/db/schema";
import { StudioError } from "@/lib/http-errors";

async function currentInstallationNames(pilotId: string): Promise<Set<string> | null> {
  const { listCurrentInstallationFullNames } = await import("./authorization-service");
  return listCurrentInstallationFullNames(pilotId);
}

async function markRepositoryWithdrawn(repositoryId: string) {
  await db
    .update(authorizedRepositories)
    .set({ status: "REMOVED", syncedAt: new Date() })
    .where(
      and(eq(authorizedRepositories.id, repositoryId), eq(authorizedRepositories.status, "ACTIVE")),
    );
}

export type ResolvedPilotGitRepository = {
  repo: typeof authorizedRepositories.$inferSelect;
  projectLinkId: string | null;
  projectAttached: boolean;
};

/**
 * Resolve a pilot Git repository from owner/repo or internal Studio id.
 * Project scope validates Studio conversation context only — not Git access.
 */
export async function resolvePilotGitRepository(input: {
  pilotId: string;
  projectId: string;
  repositoryRef: string;
}): Promise<ResolvedPilotGitRepository> {
  const repositoryRef = input.repositoryRef.trim();
  if (!repositoryRef) {
    throw new StudioError("INVALID_REQUEST", "Référence dépôt requise");
  }

  const project = (
    await db
      .select({ id: projects.id })
      .from(projects)
      .where(and(eq(projects.id, input.projectId), eq(projects.ownerPilotId, input.pilotId)))
      .limit(1)
  )[0];
  if (!project) throw new StudioError("NOT_FOUND", "Projet introuvable");

  const auth = (
    await db
      .select()
      .from(integrationAuthorizations)
      .where(
        and(
          eq(integrationAuthorizations.pilotId, input.pilotId),
          eq(integrationAuthorizations.status, "CONNECTED"),
        ),
      )
      .limit(1)
  )[0];
  if (!auth) throw new StudioError("ACCESS_DENIED", "Intégration non connectée");

  const byFullName = repositoryRef.includes("/");
  let repo: typeof authorizedRepositories.$inferSelect | undefined;
  if (byFullName) {
    const rows = await db
      .select()
      .from(authorizedRepositories)
      .where(
        and(
          eq(authorizedRepositories.pilotId, input.pilotId),
          eq(authorizedRepositories.status, "ACTIVE"),
        ),
      );
    repo = rows.find((row) => row.fullName.toLowerCase() === repositoryRef.toLowerCase());
    if (!repo) {
      throw new StudioError(
        "NOT_FOUND",
        "Dépôt inconnu ou hors périmètre GitHub du Pilote",
      );
    }
  } else {
    repo = (
      await db
        .select()
        .from(authorizedRepositories)
        .where(
          and(
            eq(authorizedRepositories.id, repositoryRef),
            eq(authorizedRepositories.pilotId, input.pilotId),
            eq(authorizedRepositories.status, "ACTIVE"),
          ),
        )
        .limit(1)
    )[0];
    if (!repo) {
      throw new StudioError(
        "NOT_FOUND",
        "Dépôt inconnu ou hors périmètre GitHub du Pilote",
      );
    }
  }

  const selected = await currentInstallationNames(input.pilotId);
  if (selected && !selected.has(repo.fullName.toLowerCase())) {
    await markRepositoryWithdrawn(repo.id);
    throw new StudioError("ACCESS_DENIED", "Dépôt retiré du périmètre GitHub");
  }

  const link = (
    await db
      .select({ id: projectGitLinks.id })
      .from(projectGitLinks)
      .where(
        and(
          eq(projectGitLinks.projectId, input.projectId),
          eq(projectGitLinks.pilotId, input.pilotId),
          eq(projectGitLinks.repositoryId, repo.id),
          eq(projectGitLinks.status, "ATTACHED"),
        ),
      )
      .limit(1)
  )[0];

  return {
    repo,
    projectLinkId: link?.id ?? null,
    projectAttached: Boolean(link),
  };
}