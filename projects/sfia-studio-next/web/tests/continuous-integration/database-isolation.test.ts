import { describe, expect, it } from "vitest";
import {
  assertApprovedCiDatabaseUrl,
  CiDatabaseGateError,
} from "@/lib/ci-database-gate";

describe("synthetic database identity", () => {
  it("accepts the local continuous-integration target", () => {
    const url = assertApprovedCiDatabaseUrl(
      "postgresql://ci:ci@127.0.0.1:5436/sfia_studio_next_ci",
    );
    expect(url.pathname).toBe("/sfia_studio_next_ci");
  });

  it("refuses the operator DEV port and database", () => {
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5433/sfia_next_dev"),
    ).toThrow(CiDatabaseGateError);
  });

  it("refuses the RECETTE port even with the synthetic name", () => {
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5434/sfia_studio_next_ci"),
    ).toThrow(CiDatabaseGateError);
  });

  it("refuses the historical e2e database name", () => {
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5436/sfia_next_e2e"),
    ).toThrow(CiDatabaseGateError);
  });

  it("refuses a non-synthetic role, connection options, and local port 5432", () => {
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://postgres:ci@127.0.0.1:5436/sfia_studio_next_ci"),
    ).toThrow(CiDatabaseGateError);
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5436/sfia_studio_next_ci?sslmode=disable"),
    ).toThrow(CiDatabaseGateError);
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5432/sfia_studio_next_ci"),
    ).toThrow(CiDatabaseGateError);
  });

  it("accepts the GitHub Actions service mapping only in that runtime", () => {
    const previous = process.env.CI_DATABASE_RUNTIME;
    process.env.CI_DATABASE_RUNTIME = "github-actions";
    const url = assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5432/sfia_studio_next_ci");
    expect(url.port).toBe("5432");
    expect(() =>
      assertApprovedCiDatabaseUrl("postgresql://ci:ci@127.0.0.1:5436/sfia_studio_next_ci"),
    ).toThrow(CiDatabaseGateError);
    if (previous === undefined) delete process.env.CI_DATABASE_RUNTIME;
    else process.env.CI_DATABASE_RUNTIME = previous;
  });
});
