import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { canonicalLoopbackRedirect } from "@/lib/canonical-dev-origin";

export function middleware(request: NextRequest) {
  const destination = canonicalLoopbackRedirect({
    requestHost: request.headers.get("host"),
    canonicalUrl: process.env.BETTER_AUTH_URL,
    pathAndQuery: `${request.nextUrl.pathname}${request.nextUrl.search}`,
  });
  if (!destination) return NextResponse.next();
  return NextResponse.redirect(destination, 307);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
