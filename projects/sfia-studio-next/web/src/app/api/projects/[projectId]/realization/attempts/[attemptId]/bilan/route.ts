import { NextResponse } from "next/server";
import { runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
import { consultRealizationBilan } from "@/domains/proofs/realization-bilan";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";

/** Read the canonical bilan and its owner projection. Opening this route does not write. */
export async function GET(
  _req: Request,
  ctx: { params: Promise<{ projectId: string; attemptId: string }> },
) {
  try {
    const session = await requireStudioSession();
    const { projectId, attemptId } = await ctx.params;
    const reading = await runWithRequestResolutionCache(() => consultRealizationBilan({
      pilotId: session.pilotId,
      projectId,
      attemptId,
    }));
    return NextResponse.json({ reading });
  } catch (error) {
    const mapped = studioErrorResponse(error);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
