import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";
import { abandonImportedUpload } from "@/domains/imported-sources/service";
import { studioErrorResponse } from "@/lib/http-errors";

export async function DELETE(
  _: Request,
  ctx: { params: Promise<{ preparationId: string; uploadId: string }> },
) {
  try {
    const session = await requireStudioSession();
    const { preparationId, uploadId } = await ctx.params;
    await abandonImportedUpload({
      pilotId: session.pilotId,
      preparationId,
      sessionId: session.sessionId,
      uploadId,
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
