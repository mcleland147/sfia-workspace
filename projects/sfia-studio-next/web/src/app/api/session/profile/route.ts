import { NextResponse } from "next/server";
import { requireStudioSession } from "@/domains/identity/session";
import { projectAccountVisual } from "@/domains/identity/github-profile-visual";
import { studioErrorResponse } from "@/lib/http-errors";

export const dynamic = "force-dynamic";

function json(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "cache-control": "private, no-store" },
  });
}

/** Minimal private projection of the authenticated account. Not an authority check. */
export async function GET() {
  try {
    const session = await requireStudioSession();
    const visual = projectAccountVisual({
      githubLogin: session.githubLogin,
      avatarUrl: session.avatarUrl,
      authMode: session.authMode,
    });
    return json({
      githubLogin: visual.githubLogin,
      avatarUrl: visual.avatarUrl,
      authMode: visual.authMode,
      visualKind: visual.visualKind,
      primaryLabel: visual.primaryLabel,
      initial: visual.initial,
    });
  } catch (e) {
    const mapped = studioErrorResponse(e);
    return json(mapped.body, mapped.status);
  }
}
