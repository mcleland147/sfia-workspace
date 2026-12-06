import { NextResponse } from "next/server";
import { qualifyTechnicalContractReadyServerSide } from "@/domains/execution/technical-contract-server-ready";
import { assessLostPilotWait } from "@/domains/execution/contract-pilot-wait";
import { getTechnicalContract } from "@/domains/execution/technical-contract";
import { PILOT_WAIT_NOT_ESTABLISHED } from "@/domains/conversation/investigation-state";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";

export async function POST(
  _req: Request,
  ctx: { params: Promise<{ projectId: string; contractId: string }> },
) {
  const { projectId, contractId } = await ctx.params;
  try {
    const session = await requireStudioSession();
    // Body intentionally unused for authority: client preparationId / sufficiency flags ignored.
    await _req.json().catch(() => ({}));
    const existing = await getTechnicalContract({
      pilotId: session.pilotId,
      projectId,
      contractId,
    });
    // CF-02 / CA-04: preparation linkage from persisted contract only.
    const result = await qualifyTechnicalContractReadyServerSide({
      pilotId: session.pilotId,
      projectId,
      contractId,
      preparationId: existing.preparationId ?? undefined,
    });
    return NextResponse.json(result);
  } catch (e) {
    const mapped = studioErrorResponse(e);
    const body: { error: string; errorCategory: string; message?: string; resumeAvailable?: boolean } =
      { ...mapped.body };
    if (body.message === PILOT_WAIT_NOT_ESTABLISHED) {
      const session = await requireStudioSession().catch(() => null);
      if (session) {
        const assessed = await assessLostPilotWait({
          pilotId: session.pilotId,
          projectId,
          contractId,
        }).catch(() => null);
        if (assessed?.available) body.resumeAvailable = true;
      }
    }
    return NextResponse.json(body, { status: mapped.status });
  }
}
