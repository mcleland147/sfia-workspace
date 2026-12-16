import { describe, expect, it } from "vitest";
import {
  acceptConversationalOutput,
  hasMaterializedDocumentRestitution,
  pilotRestitutionAdmissible,
  pilotRestitutionText,
} from "@/domains/conversation/semantic-qualification";
import { interruptionActivityNotice } from "@/domains/conversation/turn-projection";
import { readFileSync } from "node:fs";
import { join } from "node:path";

describe("ATLAS-007 pilot restitution admission", () => {
  it("rejects an empty replyDraft after provider-shaped output", () => {
    const accepted = acceptConversationalOutput({
      replyDraft: "",
      intents: [],
    });
    expect(accepted.ok).toBe(false);
    if (accepted.ok) return;
    expect(accepted.reason).toBe("REPLY_EMPTY");
  });

  it("rejects whitespace-only replyDraft", () => {
    const accepted = acceptConversationalOutput({
      replyDraft: "   \n\t  ",
      intents: [],
    });
    expect(accepted.ok).toBe(false);
    if (accepted.ok) return;
    expect(accepted.reason).toBe("REPLY_WHITESPACE_ONLY");
  });

  it("accepts a valid reply with a receivable knowledge intent", () => {
    const accepted = acceptConversationalOutput({
      replyDraft: "Voici l'analyse demandée.",
      intents: [
        {
          id: "cap-1",
          capabilityId: "d4.create_knowledge_item",
          mode: "REQUEST_EFFECT",
          parameters: { title: "Note", bodyMarkdown: "Contenu" },
          dependsOn: [],
        },
      ],
    });
    expect(accepted.ok).toBe(true);
    if (!accepted.ok) return;
    expect(pilotRestitutionAdmissible(accepted.value)).toBe(true);
    expect(pilotRestitutionText(accepted.value)).toContain("analyse");
  });

  it("allows document-only restitution when contentMarkdown is present", () => {
    const q = {
      schemaVersion: "ml4c-sem-qual-v1" as const,
      status: "QUALIFIED" as const,
      replyDraft: "",
      intents: [],
      documentProposal: {
        title: "Brief",
        contentMarkdown: "# Section\nCorps documentaire.",
      },
    };
    expect(hasMaterializedDocumentRestitution(q)).toBe(true);
    expect(pilotRestitutionAdmissible(q)).toBe(true);
  });

  it("maps REPLY_EMPTY to a pilot-facing interruption notice", () => {
    const notice = interruptionActivityNotice("QUALIFICATION_REPLY_EMPTY", false);
    expect(notice).toMatch(/aucune restitution/i);
    expect(notice).not.toMatch(/intention d'effet/i);
  });
});

describe("Nora activity error banner — pending effect copy", () => {
  it("branches copy on unresolvedPending", () => {
    const src = readFileSync(
      join(process.cwd(), "src/components/figma/NoraConversation.tsx"),
      "utf8",
    );
    expect(src).toMatch(/unresolvedPending/);
    expect(src).toMatch(/n&apos;a été enregistrée/);
    expect(src).toMatch(/intention d&apos;effet reste ouverte/);
  });
});