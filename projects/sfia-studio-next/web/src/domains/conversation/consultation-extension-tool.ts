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

export function buildConsultationExtensionTool(budget: ConsultationBudget) {
  return tool({
    name: "request_consultation_extension",
    description:
      "Ask Studio for more consultation characters inside this same run. Use it only when a read stopped because the consultation budget was exhausted and the same source still has a next page. chars is the useful amount, at most one text page. sourceRef identifies the source and offset is the next page. A repeated page is refused. This does not raise token ceilings, does not authorize an effect, and does not decide that the investigation is sufficient.",
    parameters: z.object({
      chars: z.number().int().min(1).max(CONSULTATION_EXTENSION_MAX_CHARS),
      sourceRef: z.string().min(3).max(200),
      offset: z.number().int().min(0),
    }),
    execute: async (args: { chars: number; sourceRef: string; offset: number }) =>
      admitConsultationExtension(budget, args),
  });
}
