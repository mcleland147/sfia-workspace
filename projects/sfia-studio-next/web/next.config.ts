import type { NextConfig } from "next";

/**
 * Operator DEV (:3100) keeps default `.next`.
 * Playwright E2E runner sets STUDIO_E2E=1 → dedicated `.next-e2e` cache.
 */
const isE2E = process.env.STUDIO_E2E === "1";
const distDir =
  process.env.SFIA_DIST_DIR === "qa"
    ? ".next-qa"
    : process.env.SFIA_DIST_DIR === "live"
      ? ".next-live"
      : isE2E
        ? ".next-e2e"
        : ".next";

const nextConfig: NextConfig = {
  distDir,
  /**
   * Keep @cursor/sdk external — Turbopack otherwise tries to load
   * `*.js.LICENSE.txt` as modules ("Unknown module type") and breaks
   * realization/attempts routes on surface=execution.
   */
  serverExternalPackages: ["@cursor/sdk", "pdfjs-dist"],
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "localhost:3100" }],
        destination: "http://127.0.0.1:3100/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
