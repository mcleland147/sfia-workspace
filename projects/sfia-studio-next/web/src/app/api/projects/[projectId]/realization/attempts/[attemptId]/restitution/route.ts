import { NextResponse } from "next/server";
import { collectTripleRestitution } from "@/domains/execution/triple-restitution";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";

/** Refresh collection only. No dispatch, no publication, no D8, no Nora. */
export async function POST(
  _req: Request,
  ctx: { params: Promise<{ projectId: string; attemptId: string }> },
) {
  try {
    const session = await requireStudioSession();
    const { projectId, attemptId } = await ctx.params;
    const result = await collectTripleRestitution({
      pilotId: session.pilotId,
      projectId,
      attemptId,
    });
    return NextResponse.json(result);
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
