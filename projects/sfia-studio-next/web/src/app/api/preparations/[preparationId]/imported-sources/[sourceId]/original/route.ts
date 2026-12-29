import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";
import { readImportedSourceOriginal } from "@/domains/imported-sources/service";
import { studioErrorResponse } from "@/lib/http-errors";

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
    const safeName = source.originalFilename.replace(/"/g, "");
    return new NextResponse(new Uint8Array(bytes), {
      status: 200,
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${safeName}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
