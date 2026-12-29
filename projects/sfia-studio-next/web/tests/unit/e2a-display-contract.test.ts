import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(__dirname, "../..");

function read(rel: string): string {
  return readFileSync(resolve(root, rel), "utf8");
}

describe("E2-A-05 display contract", () => {
  it("lets shared surfaces use available width instead of a rigid content cap", () => {
    const tokens = read("src/components/figma/tokens.css");
    expect(tokens).toContain("--fig-content-max: 100%");
    expect(tokens).toMatch(/\.fig-page \{[\s\S]*max-width: none;/);
    expect(tokens).toMatch(/\.project-overview,[\s\S]*max-width: none;/);
    expect(tokens).not.toMatch(/grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*438px\)\)/);
  });

  it("keeps project activity cards fluid and wrap-capable", () => {
    const overview = read("src/components/figma/ProjectOverview.tsx");
    expect(overview).toContain('repeat(auto-fit, minmax(min(100%, 280px), 1fr))');
    expect(overview).toContain('width: "100%"');
    expect(overview).not.toContain("width: 438");
  });

  it("lets journal split panes shrink or wrap instead of forcing 784px", () => {
    const tokens = read("src/components/figma/tokens.css");
    expect(tokens).toContain("min-width: min(320px, 100%)");
    expect(tokens).toContain(".journal-layout-split .journal-viewer");
    expect(tokens).not.toMatch(/\.journal-viewer \{[\s\S]*min-width: var\(--journal-viewer-w\);/);
  });

  it("keeps the rail navigation vertically scrollable", () => {
    const shell = read("src/components/shell/studio-shell.css");
    expect(shell).toMatch(/\.studio-shell-rail-nav \{[\s\S]*overflow-y: auto;/);
    expect(shell).toContain("min-height: 0");
  });

  it("unlocks stacked journal vertical scrolling without changing the nominal split", () => {
    const tokens = read("src/components/figma/tokens.css");
    const shell = read("src/components/shell/studio-shell.css");
    expect(shell).toMatch(
      /\.studio-shell-main\[data-journal-layout="1"\] \{[\s\S]*overflow: hidden;/,
    );
    expect(shell).toContain("E2A-ZR01");
    expect(shell).toMatch(
      /@media \(max-width: 1280px\) \{[\s\S]*\.studio-shell-main\[data-journal-layout="1"\] \{[\s\S]*overflow-y: auto;/,
    );
    expect(tokens).toContain("E2A-ZR01");
    expect(tokens).toMatch(
      /@media \(max-width: 1280px\) \{[\s\S]*\.journal-layout-split\.journal-shell,[\s\S]*overflow-y: visible;/,
    );
    expect(tokens).toMatch(
      /@media \(max-width: 1280px\) \{[\s\S]*\.journal-layout-split \.journal-viewer-body,[\s\S]*overflow: visible;/,
    );
    expect(tokens).not.toMatch(/zoom\s*:/);
  });

  it("protects the Git breadcrumb band while Sources Git content scrolls", () => {
    const shellTsx = read("src/components/shell/StudioShell.tsx");
    const shell = read("src/components/shell/studio-shell.css");
    expect(shellTsx).toContain('data-git-layout={');
    expect(shell).toMatch(
      /\.studio-shell-main\[data-git-layout="1"\] \{[\s\S]*padding: 0 2\.4rem 1\.75rem;/,
    );
    expect(shell).toMatch(
      /\.studio-shell-main\[data-git-layout="1"\] \.project-space-header--breadcrumb-only \{[\s\S]*position: sticky;[\s\S]*top: 0;[\s\S]*background: #0b101b;/,
    );
    expect(shell).toContain("z-index: 6");
  });
});
