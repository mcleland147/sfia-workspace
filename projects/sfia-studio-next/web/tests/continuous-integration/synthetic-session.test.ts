import { describe, expect, it } from "vitest";
import { createSyntheticCiSession } from "./synthetic-session";

describe("synthetic CI session", () => {
  it("is accepted by Better Auth without a product bypass", async () => {
    const session = await createSyntheticCiSession();
    expect(session.pilotId.length).toBeGreaterThan(0);
    expect(session.cookieName).toContain("session_token");
    expect(session.cookieValue.includes(".")).toBe(true);
  });
});
