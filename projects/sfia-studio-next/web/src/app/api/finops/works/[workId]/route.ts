import { NextResponse } from "next/server";
import { loadFinOpsWorkDetail } from "@/domains/finops/usage-read-service";
import { parseFinOpsPeriodDays } from "@/domains/finops/usage-projection";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";

export async function GET(
  req: Request,
  ctx: { params: Promise<{ workId: string }> },
) {
  try {
    const session = await requireStudioSession();
    const { workId } = await ctx.params;
    const url = new URL(req.url);
    const detail = await loadFinOpsWorkDetail(session.pilotId, workId, {
      periodDays: parseFinOpsPeriodDays(url.searchParams.get("period")),
      projectId: url.searchParams.get("projectId"),
      model: url.searchParams.get("model"),
    });
    return NextResponse.json(detail);
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}