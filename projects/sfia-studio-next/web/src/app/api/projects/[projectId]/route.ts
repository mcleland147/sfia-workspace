import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";
import { resolutionStats, runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
import { getOwnedProjectContext } from "@/domains/preparation/project-context";

export async function GET(_: Request, ctx: { params: Promise<{ projectId: string }> }) {
  try {
    const session = await requireStudioSession();
    const { projectId } = await ctx.params;
    const started = performance.now();
    let stats = { loads: 0, reuses: 0 };
    const data = await runWithRequestResolutionCache(async () => {
      const value = await getOwnedProjectContext(session.pilotId, projectId);
      stats = resolutionStats() ?? stats;
      return value;
    });
    const duration = Math.max(0, Math.round(performance.now() - started));
    return NextResponse.json({
      // C3 — authenticated session pilot (not project owner identity alone).
      session: { pilotId: session.pilotId },
      project: data.project,
      preparation: data.preparation,
      conversation: data.conversation,
      link: data.link,
      messages: data.messages,
      turnProjections: data.turnProjections,
      documents: data.documents,
      knowledge: data.knowledge,
      cognitiveQuestions: data.cognitiveQuestions,
      pilotage: data.pilotage,
      initialQualification: data.initialQualification,
      activity: data.activity,
    }, {
      headers: {
        "Server-Timing": `project;dur=${duration}, resolutions;dur=0;desc="loads=${stats.loads},reuses=${stats.reuses}"`,
      },
    });
  } catch (e) {
    const code = (e as { code?: string }).code;
    if (code === "NOT_FOUND") return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
    if (code === "SESSION_INVALID") {
      return NextResponse.json({ error: "SESSION_INVALID" }, { status: 401 });
    }
    return NextResponse.json({ error: "INTERNAL" }, { status: 500 });
  }
}
