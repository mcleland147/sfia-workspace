/**
 * Nora asks for more consultation room inside the same generation.
 * Studio grants the requested page, or refuses. It does not decide the investigation is sufficient.
 */

import { z } from "zod";
import { tool } from "@openai/agents";
import {
  CONSULTATION_EXTENSION_MAX_CHARS,
  admitConsultationExtension,
  type ConsultationBudget,
} from "./consultation-budget";

export function buildConsultationExtensionTool(
  budget: ConsultationBudget,
  gate?: { aborted?: () => boolean },
) {
  return tool({
    name: "request_consultation_extension",
    description:
      "Ask Studio for more consultation characters inside this same run. Granted only when a read of that exact source stopped because the consultation balance could not pay for the next useful page (zero balance or balance too small for JSON metadata) and returned sourceRef, fingerprint and nextCharOffset. chars is the useful amount, at most one text page — align with suggestedExtensionChars when present. A source that was not read, a wrong offset, fingerprint or a balance that can still fund the requested page is refused. This does not raise token ceilings, does not authorize an effect, and does not decide that the investigation is sufficient.",
    parameters: z.object({
      chars: z.number().int().min(1).max(CONSULTATION_EXTENSION_MAX_CHARS),
      sourceRef: z.string().min(3).max(200),
      offset: z.number().int().min(0),
      fingerprint: z.string().min(16).max(128),
    }),
    execute: async (args: { chars: number; sourceRef: string; offset: number; fingerprint?: string }) =>
      admitConsultationExtension(budget, args, { aborted: gate?.aborted?.() === true }),
  });
}
