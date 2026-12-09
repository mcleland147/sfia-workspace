import { describe, expect, it } from "vitest";
import { canonicalLoopbackRedirect } from "@/lib/canonical-dev-origin";
import { integrationCallbackMessage } from "@/components/integrations/IntegrationsPanel";

describe("canonical loopback origin", () => {
  it("sends localhost to the configured loopback origin on the same port", () => {
    expect(
      canonicalLoopbackRedirect({
        requestHost: "localhost:3100",
        canonicalUrl: "http://127.0.0.1:3100",
        pathAndQuery: "/api/auth/callback/github?state=opaque",
      }),
    ).toBe("http://127.0.0.1:3100/api/auth/callback/github?state=opaque");
  });

  it("leaves the canonical host and a different lane port unchanged", () => {
    expect(
      canonicalLoopbackRedirect({
        requestHost: "127.0.0.1:3100",
        canonicalUrl: "http://127.0.0.1:3100",
        pathAndQuery: "/login",
      }),
    ).toBeNull();
    expect(
      canonicalLoopbackRedirect({
        requestHost: "localhost:3200",
        canonicalUrl: "http://127.0.0.1:3100",
        pathAndQuery: "/login",
      }),
    ).toBeNull();
    expect(
      canonicalLoopbackRedirect({
        requestHost: "example.com:3100",
        canonicalUrl: "http://127.0.0.1:3100",
        pathAndQuery: "/login",
      }),
    ).toBeNull();
  });

  it("names a callback failure without exposing a credential", () => {
    expect(integrationCallbackMessage("session_mismatch")).toMatch(/session Studio/);
    expect(integrationCallbackMessage("token")).toBeNull();
  });
});
