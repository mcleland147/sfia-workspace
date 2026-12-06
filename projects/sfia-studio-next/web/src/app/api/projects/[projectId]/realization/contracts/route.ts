import { NextResponse } from "next/server";
import { contractStatusAdmitsExecution } from "@/domains/execution/contract-execution-admission";
import { qualificationInspectionRef } from "@/domains/execution/mandate-applicability";
import {
  createTechnicalContract,
  listTechnicalContracts,
} from "@/domains/execution/technical-contract";
import { prepareTechnicalContractFromNora } from "@/domains/execution/nora-contract-prepare";
import {
  applyCommonRestitution,
  resolveAuthorizedRestitutionDestination,
  restitutionAuthorityGap,
  restitutionBlockedReasons,
} from "@/domains/execution/restitution-obligations";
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
    const contracts = await Promise.all(
      items.map(async (item) => {
        const blocked = restitutionBlockedReasons(item.body);
        const gap = await restitutionAuthorityGap({
          pilotId: session.pilotId,
          projectId,
          body: item.body,
        });
        const reason = gap ?? blocked[0] ?? null;
        return {
          ...item,
          qualificationRef: qualificationInspectionRef({
            contractId: item.id,
            version: item.version,
            fingerprint: item.fingerprint,
            readiness: item.readiness,
          }),
          currentApplicability: {
            applicable: contractStatusAdmitsExecution(item.status) && !reason,
            reason,
          },
        };
      }),
    );
    return NextResponse.json({ contracts });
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
    const destination = await resolveAuthorizedRestitutionDestination({
      pilotId: session.pilotId,
      projectId,
      body: body.body,
    });
    const normalized = applyCommonRestitution(body.body, destination, body.contractKey);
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
