import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import "./globals.css";
import "../components/figma/tokens.css";
import { StudioShell } from "@/components/shell/StudioShell";

/**
 * Inter 4.1 variable, rsms/inter release v4.1, SIL OFL 1.1.
 * Files live in src/fonts/inter. The build does not download a font.
 */
const inter = localFont({
  src: [
    { path: "../fonts/inter/InterVariable.woff2", weight: "100 900", style: "normal" },
    { path: "../fonts/inter/InterVariable-Italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-inter",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: "SFIA Studio",
  description: "SFIA Studio Next — accès, sas et continuité",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className={inter.className}>
        <Suspense
          fallback={
            <div className="min-h-screen flex">
              <main className="flex-1 p-4 md:p-8">Chargement de Studio…</main>
            </div>
          }
        >
          <StudioShell>{children}</StudioShell>
        </Suspense>
      </body>
    </html>
  );
}
