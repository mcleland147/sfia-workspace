import { NextResponse } from "next/server";
import { resolutionStats, runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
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
    const started = performance.now();
    let stats = { loads: 0, reuses: 0 };
    const reading = await runWithRequestResolutionCache(async () => {
      const value = await consultRealizationBilan({
        pilotId: session.pilotId,
        projectId,
        attemptId,
      });
      stats = resolutionStats() ?? stats;
      return value;
    });
    const duration = Math.max(0, Math.round(performance.now() - started));
    return NextResponse.json({ reading }, {
      headers: {
        "Server-Timing": `bilan;dur=${duration}, resolutions;dur=0;desc="loads=${stats?.loads ?? 0},reuses=${stats?.reuses ?? 0}"`,
      },
    });
  } catch (error) {
    const mapped = studioErrorResponse(error);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
