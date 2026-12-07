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
   * The edge compilation used by middleware still walks the package and
   * must not parse its declaration source maps.
   */
  serverExternalPackages: ["@cursor/sdk", "pdfjs-dist"],
  webpack: (config) => {
    config.plugins.push(
      new (require("webpack") as typeof import("webpack")).IgnorePlugin({
        resourceRegExp: /\.d\.ts\.map$/,
      }),
    );
    return config;
  },
};

export default nextConfig;
