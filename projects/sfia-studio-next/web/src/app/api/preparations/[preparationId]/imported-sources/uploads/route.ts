import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";
import { stageImportedUpload } from "@/domains/imported-sources/service";
import { studioErrorResponse } from "@/lib/http-errors";

export async function POST(req: Request, ctx: { params: Promise<{ preparationId: string }> }) {
  try {
    const session = await requireStudioSession();
    const { preparationId } = await ctx.params;
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "INVALID_REQUEST", errorCategory: "INVALID_REQUEST" }, { status: 400 });
    }
    const bytes = Buffer.from(await file.arrayBuffer());
    const staged = await stageImportedUpload({
      pilotId: session.pilotId,
      preparationId,
      sessionId: session.sessionId,
      filename: file.name,
      bytes,
    });
    return NextResponse.json(staged, { status: staged.status === "REFUSED" ? 422 : 200 });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
