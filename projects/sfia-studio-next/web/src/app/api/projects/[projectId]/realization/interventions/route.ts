import { NextResponse } from "next/server";
import { listRealizationInterventions } from "@/domains/execution/realization-continuity";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";

export async function GET(_req: Request, ctx: { params: Promise<{ projectId: string }> }) {
  try {
    const session = await requireStudioSession();
    const { projectId } = await ctx.params;
    const interventions = await listRealizationInterventions({
      pilotId: session.pilotId,
      projectId,
    });
    return NextResponse.json({ interventions });
  } catch (error) {
    const mapped = studioErrorResponse(error);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
