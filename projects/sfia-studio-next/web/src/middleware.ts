import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { canonicalLoopbackRedirect } from "./lib/canonical-dev-origin";

export function middleware(request: NextRequest) {
  const destination = canonicalLoopbackRedirect({
    requestHost: request.headers.get("host"),
    canonicalUrl: process.env.BETTER_AUTH_URL,
    pathAndQuery: `${request.nextUrl.pathname}${request.nextUrl.search}`,
  });
  if (!destination) return NextResponse.next();
  // Next relativizes a 307 against the socket address, then the browser
  // resolves it with the original Host. A document navigation keeps the
  // configured origin and the query, including an OAuth callback.
  const html = `<!doctype html><meta charset="utf-8"><script>location.replace(${JSON.stringify(destination)})</script>`;
  return new NextResponse(html, {
    status: 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
