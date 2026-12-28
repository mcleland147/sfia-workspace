import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";
import {
  deleteImportedSource,
  readImportedSourceText,
  retryImportedSourceExtraction,
} from "@/domains/imported-sources/service";
import { studioErrorResponse } from "@/lib/http-errors";

export async function GET(
  req: Request,
  ctx: { params: Promise<{ preparationId: string; sourceId: string }> },
) {
  try {
    const session = await requireStudioSession();
    const { preparationId, sourceId } = await ctx.params;
    const url = new URL(req.url);
    const { getImportedSourceForScope, readImportedSourceConsultation } = await import(
      "@/domains/imported-sources/service"
    );
    const source = await getImportedSourceForScope(session.pilotId, preparationId, sourceId);
    if (url.searchParams.get("view") === "consultation") {
      const consultation = await readImportedSourceConsultation(
        session.pilotId,
        preparationId,
        sourceId,
      );
      return NextResponse.json({ source, consultation });
    }
    const detail = await readImportedSourceText({
      pilotId: session.pilotId,
      preparationId,
      sourceId,
      charOffset: Number(url.searchParams.get("charOffset") ?? 0),
      maxChars: Number(url.searchParams.get("maxChars") ?? 64_000),
    });
    return NextResponse.json({ source, detail });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}

export async function DELETE(
  _: Request,
  ctx: { params: Promise<{ preparationId: string; sourceId: string }> },
) {
  try {
    const session = await requireStudioSession();
    const { preparationId, sourceId } = await ctx.params;
    await deleteImportedSource(session.pilotId, preparationId, sourceId);
    return NextResponse.json({ ok: true, deleted: true });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}

export async function POST(
  _: Request,
  ctx: { params: Promise<{ preparationId: string; sourceId: string }> },
) {
  try {
    const session = await requireStudioSession();
    const { preparationId, sourceId } = await ctx.params;
    await retryImportedSourceExtraction(session.pilotId, preparationId, sourceId);
    return NextResponse.json({ ok: true });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
