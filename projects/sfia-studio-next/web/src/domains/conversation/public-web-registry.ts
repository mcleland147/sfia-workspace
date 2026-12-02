/**
 * Public URL candidates typed by the Pilote in the current message.
 * Parsing only. A mention does not open the page by itself.
 */

import { assertPublicHttpsUrl } from "./public-web-search-frontier";

export function extractPilotProvidedPublicUrls(pilotText: string): string[] {
  const found: string[] = [];
  const re = /https:\/\/[^\s<>"'\)\]]+/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(pilotText)) !== null) {
    const raw = match[0]!.replace(/[.,;:!?)]+$/g, "");
    const checked = assertPublicHttpsUrl(raw);
    if (!checked.ok) continue;
    found.push(checked.url);
  }
  return [...new Set(found)].slice(0, 8);
}
