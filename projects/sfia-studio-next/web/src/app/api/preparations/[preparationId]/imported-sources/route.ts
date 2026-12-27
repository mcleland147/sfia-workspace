import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";
import { listImportedSources, processImportedSourceJobs } from "@/domains/imported-sources/service";
import { studioErrorResponse } from "@/lib/http-errors";

export async function GET(_: Request, ctx: { params: Promise<{ preparationId: string }> }) {
  try {
    const session = await requireStudioSession();
    const { preparationId } = await ctx.params;
    void processImportedSourceJobs().catch(() => undefined);
    const sources = await listImportedSources(session.pilotId, preparationId);
    return NextResponse.json({ sources });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
