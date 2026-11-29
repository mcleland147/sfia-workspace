import { NextResponse } from "next/server";
import { closeRealizationIntervention } from "@/domains/execution/realization-continuity";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";

export async function POST(req: Request, ctx: { params: Promise<{ projectId: string; interventionId: string }> }) {
  try {
    const session = await requireStudioSession();
    const { projectId, interventionId } = await ctx.params;
    const body = (await req.json().catch(() => ({}))) as { action?: string; note?: string };
    if (body.action !== "close") {
      return NextResponse.json(
        { error: "INVALID_REQUEST", message: "Action attendue : close" },
        { status: 400 },
      );
    }
    const result = await closeRealizationIntervention({
      pilotId: session.pilotId,
      projectId,
      interventionId,
      note: body.note,
    });
    return NextResponse.json(result);
  } catch (error) {
    const mapped = studioErrorResponse(error);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
