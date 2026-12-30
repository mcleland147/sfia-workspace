import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";

/**
 * GitHub App Setup URL landing for DEV:
 * http://127.0.0.1:3100/api/integrations/github/setup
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
  } catch {
    return NextResponse.redirect(new URL("/login", url.origin));
  }
}
