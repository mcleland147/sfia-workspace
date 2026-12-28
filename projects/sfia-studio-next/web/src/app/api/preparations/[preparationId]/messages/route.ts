import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";
import { listMessages, postUserMessageAndNora } from "@/domains/conversation/service";
import { normalizeReferencedImportedSourceDto } from "@/domains/imported-sources/turn-binding";
import { runWithRequestResolutionCache } from "@/domains/integrations/request-resolution-cache";
import { studioErrorResponse } from "@/lib/http-errors";
import { emitObs, newRequestId } from "@/lib/observability";

export async function GET(_: Request, ctx: { params: Promise<{ preparationId: string }> }) {
  const requestId = newRequestId();
  try {
    const session = await requireStudioSession();
    const { preparationId } = await ctx.params;
    const messages = await runWithRequestResolutionCache(() =>
      listMessages(session.pilotId, preparationId),
    );
    return NextResponse.json({ messages, requestId });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    emitObs({
      event_name: "api.messages.get_error",
      component: "api.messages",
      request_id: requestId,
      outcome: "FAILED",
      error_category: mapped.body.errorCategory,
    });
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}

export async function POST(req: Request, ctx: { params: Promise<{ preparationId: string }> }) {
  const requestId = newRequestId();
  try {
    const session = await requireStudioSession();
    const { preparationId } = await ctx.params;
    const body = (await req.json()) as {
      content?: string;
      correlationKey?: string;
      clientTurnKey?: string;
      unresolvedPendingClientTurnKey?: string;
      cognitiveWorkId?: string | null;
      forceNewCognitiveWork?: boolean;
      realizationAttachment?: {
        attemptId?: string | null;
        observedSnapshotRef?: string | null;
        observedQualificationId?: string | null;
      } | null;
      importedUploadIds?: string[];
      referencedImportedSources?: Array<{
        sourceId?: string;
        expectedSha256?: string | null;
        contentSha256?: string | null;
      }>;
      documentFocus?: {
        documentId: string;
        sourceRevisionId: string;
        sourceRevisionNumber?: number;
        /** Client body ignored by server drafting authority (R1). */
        sourceContentMarkdown?: string;
        observedHeadRevisionId: string;
        observedHeadRevisionNumber?: number;
        confirmedHistoricalSource?: boolean;
        historicalConfirmation?: {
          documentId: string;
          sourceRevisionId: string;
          observedHeadRevisionId: string;
          choice: "USE_SOURCE" | "USE_HEAD" | "REFUSED";
        };
        historicalAuthorizationId?: string;
        conserveProposal?: boolean;
        pendingCandidateId?: string;
        pendingCandidateContentSha256?: string;
      } | null;
    };
    const importedUploadIds = Array.isArray(body.importedUploadIds)
      ? body.importedUploadIds.filter((id) => typeof id === "string" && id.trim())
      : [];
    const referencedImportedSources = Array.isArray(body.referencedImportedSources)
      ? body.referencedImportedSources
          .map((row) => normalizeReferencedImportedSourceDto(row))
          .filter((row): row is { sourceId: string; expectedSha256: string } => Boolean(row))
      : [];
    if (!body.content?.trim() && importedUploadIds.length === 0 && referencedImportedSources.length === 0) {
      return NextResponse.json(
        { error: "INVALID_REQUEST", errorCategory: "INVALID_REQUEST" },
        { status: 400 },
      );
    }
    const result = await postUserMessageAndNora(
      session.pilotId,
      preparationId,
      (body.content ?? "").trim(),
      {
        correlationKey: body.correlationKey,
        clientTurnKey: body.clientTurnKey ?? body.correlationKey,
        unresolvedPendingClientTurnKey: body.unresolvedPendingClientTurnKey,
        documentFocus: body.documentFocus ?? null,
        cognitiveWorkId: body.cognitiveWorkId ?? null,
        forceNewCognitiveWork: body.forceNewCognitiveWork === true,
        realizationAttachment: body.realizationAttachment ?? null,
        importedUploadIds,
        referencedImportedSources,
        sessionId: session.sessionId,
        requestId,
      },
    );
    const messages = await runWithRequestResolutionCache(() =>
      listMessages(session.pilotId, preparationId),
    );
    // Pass through factual flags from the turn — never force humanDecisionCreated=false.
    return NextResponse.json({
      ...result,
      messages,
      humanDecisionCreated: Boolean(result.humanDecisionCreated),
      pilotageEffect: result.pilotageEffect ?? null,
      admission: result.userMessageId
        ? {
            status: "ADMITTED",
            userMessageId: result.userMessageId,
            turnCommandId: result.turnCommandId ?? null,
          }
        : { status: "UNKNOWN", userMessageId: null, turnCommandId: null },
      requestId,
    });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    emitObs({
      event_name: "api.messages.post_error",
      component: "api.messages",
      request_id: requestId,
      outcome: "FAILED",
      error_category: mapped.body.errorCategory,
    });
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
