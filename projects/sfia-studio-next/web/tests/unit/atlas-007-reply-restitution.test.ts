import { describe, expect, it } from "vitest";
import {
  acceptConversationalOutput,
  hasTypedDocumentProposalBody,
  NoraTurnQualificationLiveOutputSchema,
  pilotRestitutionAdmissible,
  pilotRestitutionText,
  prepareLiveStructuredOutput,
  SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
} from "@/domains/conversation/semantic-qualification";
import { REPLY_DRAFT_MAX_CHARS } from "@/domains/conversation/conversational-composition/derive-text";
import { isExplicitConserveOnlyOwnerTurn } from "@/domains/conversation/document-candidate";
import { bindLiveStructuredOutputGuard, enrichStreamingNotesWithValidationDiagnostics } from "@/domains/conversation/nora-adapter";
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

  it("does not treat documentProposal alone as conversational restitution", () => {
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
    expect(hasTypedDocumentProposalBody(q)).toBe(true);
    expect(pilotRestitutionAdmissible(q)).toBe(false);
    const accepted = acceptConversationalOutput({
      replyDraft: "",
      documentProposal: q.documentProposal,
      intents: [],
    });
    expect(accepted.ok).toBe(false);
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

  it("maps REPLY_EMPTY to a pilot-facing interruption notice", () => {
    const notice = interruptionActivityNotice("QUALIFICATION_REPLY_EMPTY", false);
    expect(notice).toMatch(/aucune restitution/i);
    expect(notice).not.toMatch(/intention d'effet/i);
  });

  it("LIVE output schema requires non-empty replyDraft", () => {
    const parsed = NoraTurnQualificationLiveOutputSchema.safeParse({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      replyDraft: "",
    });
    expect(parsed.success).toBe(false);
  });

  it("prepareLiveStructuredOutput soft-truncates oversized replyDraft", () => {
    const huge = "x".repeat(REPLY_DRAFT_MAX_CHARS + 500);
    const prepared = prepareLiveStructuredOutput({
      schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
      status: "QUALIFIED",
      replyDraft: huge,
    });
    const text = (prepared.value as { replyDraft?: string }).replyDraft ?? "";
    expect(text.length).toBe(REPLY_DRAFT_MAX_CHARS);
    const live = NoraTurnQualificationLiveOutputSchema.safeParse(prepared.value);
    expect(live.success).toBe(true);
  });

  it("detects explicit CONSERVE_ONLY owner command without Nora reply", () => {
    expect(
      isExplicitConserveOnlyOwnerTurn({
        mode: "deterministic-fixture",
        attempts: [{ notes: "CONSERVE_ONLY_NO_PROVIDER" }],
      }),
    ).toBe(true);
    expect(
      isExplicitConserveOnlyOwnerTurn({
        mode: "deterministic-fixture",
        attempts: [{ notes: "structured_non_stream_finalOutput" }],
      }),
    ).toBe(false);
  });

  it("recovers a replyDraft that is a single markdown string field", () => {
    const accepted = acceptConversationalOutput({
      replyDraft: { markdown: "Les orientations sont retenues." },
      intents: [],
    });
    expect(accepted.ok).toBe(true);
    if (!accepted.ok) return;
    expect(accepted.value.replyDraft).toBe("Les orientations sont retenues.");
  });

  it("refuses a replyDraft object that carries any extra field", () => {
    const accepted = acceptConversationalOutput({
      replyDraft: { markdown: "Texte déjà produit.", note: "" },
      intents: [],
    });
    expect(accepted.ok).toBe(false);
    if (accepted.ok) return;
    expect(accepted.reason).toBe("REPLY_NON_STRING");
  });

  it("recovers a single-field replyDraft at the SDK output guard", () => {
    const agent = {
      processFinalOutput(_output: string): unknown {
        throw new Error("Invalid output type");
      },
    };
    bindLiveStructuredOutputGuard(agent);
    const value = agent.processFinalOutput(
      JSON.stringify({
        schemaVersion: SEMANTIC_QUALIFICATION_SCHEMA_VERSION,
        status: "QUALIFIED",
        replyDraft: { markdown: "Texte déjà produit par Nora." },
        intents: [],
      }),
    ) as { replyDraft?: string };
    expect(value.replyDraft).toBe("Texte déjà produit par Nora.");
  });

  it("keeps a valid intent when a later intent has an invalid type", () => {
    const accepted = acceptConversationalOutput({
      replyDraft: "Voici les exemples demandés.",
      intents: [
        {
          id: "keep-me",
          capabilityId: "d4.record_knowledge",
          mode: "REQUEST_EFFECT",
          summary: "Acquis de maintenance",
          parameters: {
            knowledgeKind: "ACQUIS",
            knowledgeStatement: "La maintenance est intégrée aux interventions ordinaires.",
          },
          constraints: [],
          dependsOn: [],
          sourceEvidence: [],
        },
        { id: "intents.1", capabilityId: 12, mode: "REQUEST_EFFECT" },
      ],
    });
    expect(accepted.ok).toBe(true);
    if (!accepted.ok) return;
    expect(accepted.value.intents?.map((item) => item.id)).toEqual(["keep-me"]);
    expect(accepted.droppedEffects).toBe(true);
  });

  it("propagates schema diagnostics into streaming notes", () => {
    const notes = enrichStreamingNotesWithValidationDiagnostics(
      "PROVIDER_SCHEMA_OR_OUTPUT",
      { path: "replyDraft", rule: "too_big", sdkRedacted: false } as never,
      {
        zod_issue_path: "replyDraft",
        validation_rule_hint: "max_length",
        error_kind: "structured_output_schema_validation",
      } as never,
    );
    expect(notes).toContain("zod_path:replyDraft");
    expect(notes).toContain("validation_hint:max_length");
    expect(
      interruptionActivityNotice(notes, false),
    ).toMatch(/validée pour ce tour/i);
  });
});

describe("Nora activity error banner — pending effect copy", () => {
  it("branches copy on unresolvedPending without unproven mutation claims", () => {
    const src = readFileSync(
      join(process.cwd(), "src/components/figma/NoraConversation.tsx"),
      "utf8",
    );
    expect(src).toMatch(/unresolvedPending/);
    expect(src).toMatch(/intention d’effet reste ouverte/);
    expect(src).not.toMatch(/mutation n.&apos;a été enregistrée/);
    expect(src).not.toMatch(/Aucune mutation n&apos;a été enregistrée/);
  });
});