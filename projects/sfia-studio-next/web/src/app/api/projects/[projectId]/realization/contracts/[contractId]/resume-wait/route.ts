import { NextResponse } from "next/server";
import { restoreLostPilotWaitForDraft } from "@/domains/execution/contract-pilot-wait";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";

export async function POST(
  _req: Request,
  ctx: { params: Promise<{ projectId: string; contractId: string }> },
) {
  try {
    const session = await requireStudioSession();
    const { projectId, contractId } = await ctx.params;
    const result = await restoreLostPilotWaitForDraft({
      pilotId: session.pilotId,
      projectId,
      contractId,
    });
    return NextResponse.json(result);
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
