import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";
import { resolveRealizationContinuityContext } from "@/domains/conversation/realization-continuity-context";
import { studioErrorResponse } from "@/lib/http-errors";

export async function GET(req: Request, ctx: { params: Promise<{ projectId: string; attemptId: string }> }) {
  try {
    const session = await requireStudioSession();
    const { projectId, attemptId } = await ctx.params;
    const url = new URL(req.url);
    const resolved = await resolveRealizationContinuityContext({
      pilotId: session.pilotId,
      projectId,
      attemptId,
      observedSnapshotRef: url.searchParams.get("snapshot"),
      observedQualificationId: url.searchParams.get("qualification"),
    });
    return NextResponse.json({
      status: resolved.status,
      attemptId: resolved.status === "denied" ? null : resolved.attemptId,
      interventionId: resolved.status === "restricted" || resolved.status === "denied" ? null : resolved.interventionId,
      contractId: resolved.status === "denied" ? null : resolved.contractId,
      contractVersion: resolved.status === "denied" ? null : resolved.contractVersion,
      contractFingerprint: resolved.status === "restricted" || resolved.status === "denied" ? null : resolved.contractFingerprint,
      qualificationId: resolved.status === "restricted" || resolved.status === "denied" ? null : resolved.qualificationId,
      dossierVersion: resolved.status === "denied" ? null : resolved.dossierVersion,
      snapshotRef: resolved.status === "restricted" || resolved.status === "denied" ? null : resolved.snapshotRef,
      analysisAvailable: resolved.analysisAvailable,
      opinion: resolved.status === "authorized" ? resolved.opinion : null,
      summary: resolved.status === "authorized" ? resolved.summary : null,
    });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
