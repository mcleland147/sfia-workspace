import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";
import { studioErrorResponse } from "@/lib/http-errors";

/**
 * Optional GitHub App Setup URL landing.
 * Distinct from the OAuth callback. A browser installation_id is ignored
 * and never treated as proof of authority.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  try {
    await requireStudioSession();
    return NextResponse.redirect(
      new URL("/settings/integrations?setup=1", url.origin),
    );
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return NextResponse.json(mapped.body, { status: mapped.status });
  }
}
