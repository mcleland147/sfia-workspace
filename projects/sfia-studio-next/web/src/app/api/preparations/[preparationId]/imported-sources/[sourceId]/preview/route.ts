import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";
import { readImportedSourceOriginal } from "@/domains/imported-sources/service";
import { studioErrorResponse } from "@/lib/http-errors";

const PREVIEWABLE = new Set(["image/png", "image/jpeg", "image/webp", "application/pdf"]);

export async function GET(
  _: Request,
  ctx: { params: Promise<{ preparationId: string; sourceId: string }> },
) {
  try {
    const session = await requireStudioSession();
    const { preparationId, sourceId } = await ctx.params;
    const { source, bytes } = await readImportedSourceOriginal(session.pilotId, preparationId, sourceId);
    if (source.preparationId !== preparationId) {
      return NextResponse.json({ error: "NOT_FOUND", errorCategory: "NOT_FOUND" }, { status: 404 });
    }
    if (!PREVIEWABLE.has(source.detectedMediaType)) {
      return NextResponse.json(
        { error: "PREVIEW_UNAVAILABLE", message: "Aperçu indisponible pour ce format." },
        { status: 415 },
      );
    }
    return new NextResponse(new Uint8Array(bytes), {
      status: 200,
      headers: {
        "Content-Type": source.detectedMediaType,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'none'; script-src 'none'",
      },
    });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
