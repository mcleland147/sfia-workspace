import { NextResponse } from "next/server";
import { reconcilePublicationRef } from "@/domains/integrations/publication-reconciliation-service";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";

export async function POST(req: Request, ctx: { params: Promise<{ projectId: string }> }) {
  try {
    const session = await requireStudioSession();
    const { projectId } = await ctx.params;
    const body = (await req.json()) as Record<string, unknown>;
    const result = await reconcilePublicationRef({
      pilotId: session.pilotId,
      projectId,
      documentId: String(body.documentId ?? ""),
      revisionId: String(body.revisionId ?? ""),
      repositoryId: String(body.repositoryId ?? ""),
      repositoryFullName: String(body.repositoryFullName ?? ""),
      targetPath: String(body.targetPath ?? ""),
      targetBranch: String(body.targetBranch ?? "main"),
      headSha: String(body.headSha ?? ""),
      baseSha: typeof body.baseSha === "string" ? body.baseSha : null,
      publicationBranch: typeof body.publicationBranch === "string" ? body.publicationBranch : null,
      prNumber: typeof body.prNumber === "number" ? body.prNumber : null,
      mergeCommitSha: typeof body.mergeCommitSha === "string" ? body.mergeCommitSha : null,
      status:
        body.status === "MERGED" || body.status === "PR_OPEN" || body.status === "PUBLISHED"
          ? body.status
          : undefined,
      correlationKey: String(body.correlationKey ?? ""),
      reconciliationKind:
        body.reconciliationKind === "historical_reconciled" || body.reconciliationKind === "nominal"
          ? body.reconciliationKind
          : undefined,
      pilotAttachmentDecisionId:
        typeof body.pilotAttachmentDecisionId === "string" ? body.pilotAttachmentDecisionId : null,
      preview: body.preview === true,
    });
    return NextResponse.json(result);
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}