import { describe, expect, it } from "vitest";
import { nextForceStick } from "@/hooks/useNoraThreadScroll";

describe("journal message focus versus an earlier send", () => {
  it("does not replay a token that is already set when Travail mounts", () => {
    expect(nextForceStick(null, 2)).toEqual({ applied: 2, scroll: false });
  });

  it("follows a send that happens after the thread is mounted", () => {
    expect(nextForceStick(2, 3)).toEqual({ applied: 3, scroll: true });
  });

  it("ignores a token that does not increase", () => {
    expect(nextForceStick(3, 3)).toEqual({ applied: 3, scroll: false });
  });
});
