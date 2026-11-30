import { NextResponse } from "next/server";
import { qualificationInspectionRef } from "@/domains/execution/mandate-applicability";
import {
  createTechnicalContract,
  listTechnicalContracts,
} from "@/domains/execution/technical-contract";
import { prepareTechnicalContractFromNora } from "@/domains/execution/nora-contract-prepare";
import { applyCommonRestitution } from "@/domains/execution/restitution-obligations";
import { listProjectGitLinks } from "@/domains/integrations/project-link-service";
import type { TechnicalContractBody } from "@/domains/execution/types";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";

export async function GET(req: Request, ctx: { params: Promise<{ projectId: string }> }) {
  try {
    const session = await requireStudioSession();
    const { projectId } = await ctx.params;
    const url = new URL(req.url);
    const contractKey = url.searchParams.get("contractKey") ?? undefined;
    const items = await listTechnicalContracts({
      pilotId: session.pilotId,
      projectId,
      contractKey,
    });
    return NextResponse.json({
      contracts: items.map((item) => ({
        ...item,
        qualificationRef: qualificationInspectionRef({
          contractId: item.id,
          version: item.version,
          fingerprint: item.fingerprint,
          readiness: item.readiness,
        }),
      })),
    });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}

export async function POST(req: Request, ctx: { params: Promise<{ projectId: string }> }) {
  try {
    const session = await requireStudioSession();
    const { projectId } = await ctx.params;
    const body = (await req.json()) as {
      contractKey?: string;
      preparationId?: string | null;
      body?: TechnicalContractBody;
      sourceTurnCommandId?: string | null;
      supersedesContractId?: string | null;
      /** When true, prepare via durable investigation (Nora path) — always DRAFT. */
      fromNoraInvestigation?: boolean;
      /** Ignored for READY — syntax-complete create is DRAFT unless markReady+server facts. */
      markReady?: boolean;
    };
    if (!body.contractKey || !body.body) {
      return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
    }

    if (body.fromNoraInvestigation) {
      if (!body.preparationId) {
        return NextResponse.json(
          { error: "INVALID_REQUEST", message: "preparationId requis pour préparation Nora" },
          { status: 400 },
        );
      }
      const result = await prepareTechnicalContractFromNora({
        pilotId: session.pilotId,
        projectId,
        preparationId: body.preparationId,
        contractKey: body.contractKey,
        body: body.body,
        sourceTurnCommandId: body.sourceTurnCommandId,
      });
      return NextResponse.json(result);
    }

    // Manual/API create: always DRAFT. READY only via server-side /ready route (CF-02).
    // Obligations are rewritten canonically. A client text cannot add or remove them.
    const links = await listProjectGitLinks(session.pilotId, projectId);
    const proposed = body.body.gitScope?.repositoryFullName?.trim() || null;
    const usable = links.filter((link) => link.fullName.trim() && link.defaultBranch?.trim());
    const matched = proposed ? usable.filter((link) => link.fullName === proposed) : usable;
    const normalized = applyCommonRestitution(
      body.body,
      matched.length === 1
        ? {
            repositoryFullName: matched[0].fullName,
            baseRef: matched[0].defaultBranch!.trim(),
            baseSha: null,
            workBranch: "sfia/restitution",
            businessMutation: body.body.gitScope?.required === true,
            contradictory: false,
          }
        : null,
      body.contractKey,
    );
    const result = await createTechnicalContract({
      pilotId: session.pilotId,
      projectId,
      contractKey: body.contractKey,
      preparationId: body.preparationId,
      body: normalized,
      sourceTurnCommandId: body.sourceTurnCommandId,
      supersedesContractId: body.supersedesContractId,
      markReady: false,
    });
    return NextResponse.json(result);
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
