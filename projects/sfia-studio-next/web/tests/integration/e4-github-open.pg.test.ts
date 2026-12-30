import { beforeAll, describe, expect, it } from "vitest";
import { config } from "dotenv";
config({ path: ".env.local" });

import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  authorizedRepositories,
  integrationAuthorizations,
  pilots,
  projects,
} from "@/db/schema";
import { getIntegrationStatus } from "@/domains/integrations/authorization-service";
import { newId } from "@/lib/ids";

describe("E4 GitHub open integration persistence", () => {
  beforeAll(() => {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL required");
    process.env.STUDIO_LANE = "DEV";
    process.env.STUDIO_GITHUB_PROVIDER = "scripted";
  });

  it("keeps two Pilots isolated on the same repository name", async () => {
    const pilotA = newId("pilot");
    const pilotB = newId("pilot");
    await db.insert(pilots).values([
      { id: pilotA, displayName: "E4 A", githubUserId: `gh-${pilotA}` },
      { id: pilotB, displayName: "E4 B", githubUserId: `gh-${pilotB}` },
    ]);
    const projectA = newId("prj");
    const projectB = newId("prj");
    await db.insert(projects).values([
      { id: projectA, ownerPilotId: pilotA, name: "Projet A" },
      { id: projectB, ownerPilotId: pilotB, name: "Projet B" },
    ]);
    const authA = newId("iauth");
    const authB = newId("iauth");
    await db.insert(integrationAuthorizations).values([
      {
        id: authA,
        pilotId: pilotA,
        provider: "github",
        status: "CONNECTED",
        appId: "6460584",
        metadataJson: JSON.stringify({ mode: "SCRIPTED_FIXTURE" }),
      },
      {
        id: authB,
        pilotId: pilotB,
        provider: "github",
        status: "CONNECTED",
        appId: "6460584",
        metadataJson: JSON.stringify({ mode: "SCRIPTED_FIXTURE" }),
      },
    ]);
    await db.insert(authorizedRepositories).values([
      {
        id: newId("arepo"),
        pilotId: pilotA,
        authorizationId: authA,
        owner: "shared-org",
        name: "shared-repo",
        fullName: "shared-org/shared-repo",
        status: "ACTIVE",
      },
      {
        id: newId("arepo"),
        pilotId: pilotB,
        authorizationId: authB,
        owner: "shared-org",
        name: "shared-repo",
        fullName: "shared-org/shared-repo",
        status: "ACTIVE",
      },
    ]);
    const statusA = await getIntegrationStatus(pilotA);
    const statusB = await getIntegrationStatus(pilotB);
    expect(statusA.repositories.map((repo) => repo.fullName)).toEqual(["shared-org/shared-repo"]);
    expect(statusB.repositories.map((repo) => repo.fullName)).toEqual(["shared-org/shared-repo"]);
    const foreign = await db
      .select({ id: projects.id })
      .from(projects)
      .where(and(eq(projects.id, projectA), eq(projects.ownerPilotId, pilotB)));
    expect(foreign).toHaveLength(0);
  });

  it("does not present a historical DEV grant as CONNECTED", async () => {
    const pilotId = newId("pilot");
    await db.insert(pilots).values({
      id: pilotId,
      displayName: "E4 historical",
      githubUserId: `gh-${pilotId}`,
    });
    await db.insert(integrationAuthorizations).values({
      id: newId("iauth"),
      pilotId,
      provider: "github",
      status: "CONNECTED",
      metadataJson: JSON.stringify({ mode: "REAL_USER_OAUTH", flow: "github_app_user_oauth" }),
    });
    const status = await getIntegrationStatus(pilotId);
    expect(status.status).toBe("REQUIRES_REAUTH");
    expect(status.repositories).toEqual([]);
  });
});
