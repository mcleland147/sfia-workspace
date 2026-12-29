import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  composerDraftStorageKey,
  prepComposerDraftStorageKey,
} from "@/domains/conversation/composer-draft";

const root = join(process.cwd(), "src/components/figma");

describe("NoraSharedComposer wiring", () => {
  it("isolates prep vs projet draft storage keys (C.2)", () => {
    const projectKey = composerDraftStorageKey({
      pilotId: "pilot-a",
      projectId: "proj-1",
      lane: "3100",
    });
    const prepKey = prepComposerDraftStorageKey({
      pilotId: "pilot-a",
      preparationId: "prep-1",
      lane: "3100",
    });
    expect(projectKey).not.toEqual(prepKey);
    expect(projectKey).toContain("travail");
    expect(prepKey).toContain("prep");
  });

  it("exists and is imported by Travail and sas parents", () => {
    const shared = join(root, "NoraSharedComposer.tsx");
    expect(existsSync(shared)).toBe(true);
    const noraConversation = readFileSync(join(root, "NoraConversation.tsx"), "utf8");
    const preparationConversation = readFileSync(
      join(root, "PreparationConversation.tsx"),
      "utf8",
    );
    expect(noraConversation).toMatch(/from "@\/components\/figma\/NoraSharedComposer"/);
    expect(noraConversation).toMatch(/<NoraSharedComposer[\s\S]*variant="travail"/);
    expect(preparationConversation).toMatch(/from "@\/components\/figma\/NoraSharedComposer"/);
    expect(preparationConversation).toMatch(/<NoraSharedComposer[\s\S]*variant="prep"/);
  });

  it("keeps the microphone in the shared row, not a second command bar", () => {
    const src = readFileSync(join(root, "NoraSharedComposer.tsx"), "utf8");
    expect(src).not.toMatch(/sas-composer/);
    const row = src.match(/<div className="fig-travail-composer-row">[\s\S]*?<\/div>/)?.[0] ?? "";
    expect(row).toContain("dictationControl");
    expect(row).not.toContain("aria-hidden={");
  });

  it("routes dictation to project API when projectId is set", () => {
    const src = readFileSync(join(root, "NoraSharedComposer.tsx"), "utf8");
    expect(src).toMatch(
      /dictationPreparationId = props\.projectId \? undefined : props\.preparationId/,
    );
  });
});

describe("ComposerDictationControl contracts", () => {
  it("dictationApiBase prefers project over preparation", async () => {
    const { dictationApiBase } = await import("@/components/figma/ComposerDictationControl");
    expect(
      dictationApiBase({ projectId: "prj_1", preparationId: "prep_1" }),
    ).toBe("/api/projects/prj_1/dictation");
    expect(dictationApiBase({ preparationId: "prep_1" })).toBe(
      "/api/preparations/prep_1/dictation",
    );
    expect(dictationApiBase({})).toBeNull();
  });

  it("shows audio wave only in listening phase (not requesting/finalizing)", () => {
    const src = readFileSync(
      join(process.cwd(), "src/components/figma/ComposerDictationControl.tsx"),
      "utf8",
    );
    expect(src).toMatch(/const showWave = phase === "listening";/);
    expect(src).not.toMatch(/const showWave = phase === "listening" \|\| phase === "finalizing"/);
    // Wave RAF starts only after setPhase("listening") — not during connexion.
    expect(src).toMatch(
      /setPhase\("listening"\);[\s\S]*requestAnimationFrame\(tick\)/,
    );
  });

  it("keeps a microphone failure visible inside the composer, with a cause", async () => {
    const { microphoneStartFailureMessage } = await import(
      "@/components/figma/ComposerDictationControl"
    );
    const css = readFileSync(join(root, "tokens.css"), "utf8");
    const rule = css.match(/\.fig-dictation-error \{[\s\S]*?\n\}/)?.[0] ?? "";
    expect(rule).toMatch(/position:\s*static/);
    expect(rule).not.toMatch(/position:\s*absolute/);
    expect(rule).not.toMatch(/bottom:\s*calc\(100%/);
    expect(css).toMatch(/\.fig-dictation-error-slot:empty/);
    expect(css).not.toMatch(/\.fig-travail-composer-row:has\(\.fig-dictation-error\)/);
    const shared = readFileSync(join(root, "NoraSharedComposer.tsx"), "utf8");
    expect(shared).toMatch(/fig-dictation-error-slot/);
    expect(shared).toMatch(/errorSlot=\{dictationErrorSlot\}/);
    const control = readFileSync(
      join(root, "ComposerDictationControl.tsx"),
      "utf8",
    );
    expect(control).toMatch(/createPortal\(errorNotice, props\.errorSlot\)/);
    expect(control).toMatch(/data-testid="dictation-error"/);
    expect(control).toMatch(/role="alert"/);
    expect(microphoneStartFailureMessage(new DOMException("x", "NotAllowedError"))).toMatch(
      /refusé par le navigateur/,
    );
    expect(microphoneStartFailureMessage(new DOMException("x", "NotFoundError"))).toMatch(
      /Aucun microphone/,
    );
    expect(microphoneStartFailureMessage(new DOMException("x", "NotReadableError"))).toMatch(
      /occupé ou illisible/,
    );
    expect(microphoneStartFailureMessage(new DOMException("x", "SecurityError"))).toMatch(
      /127\.0\.0\.1:3100/,
    );
    expect(
      microphoneStartFailureMessage(new DOMException("x", "NotAllowedError")),
    ).not.toEqual(microphoneStartFailureMessage(new DOMException("x", "NotFoundError")));
    const { dictationClientErrorMessage } = await import(
      "@/components/figma/ComposerDictationControl"
    );
    expect(
      dictationClientErrorMessage({
        code: "PROOF_PROVIDER_OPEN_EXHAUSTED",
        message: "Bounded proof allows one provider opening for this process.",
      }),
    ).toMatch(/dictée d'essai/);
    expect(
      dictationClientErrorMessage({
        code: "PROOF_PROVIDER_OPEN_EXHAUSTED",
        message: "Bounded proof allows one provider opening for this process.",
      }),
    ).not.toMatch(/Bounded proof/);
  });

  it("edits the transcript in the shell and finalizes the reconciled text", () => {
    const control = readFileSync(
      join(root, "ComposerDictationControl.tsx"),
      "utf8",
    );
    expect(control).toMatch(/data-testid="dictation-editor"/);
    expect(control).toMatch(/<textarea/);
    expect(control).toMatch(/finalizeEditedDictation\(/);
    expect(control).not.toMatch(/props\.onDraft\(body\.draft\)/);
    const cancel = control.match(/const cancel = useCallback\(async \(\) => \{[\s\S]*?\n  \}, \[/);
    expect(cancel?.[0]).toMatch(/props\.onDraft\(baselineRef\.current\)/);
    expect(cancel?.[0]).not.toMatch(/finalizeEditedDictation/);
    expect(control).toMatch(/onaudioprocess = \(e\) => \{/);
    expect(control).toMatch(/downsampleTo24k\(input, audioCtx\.sampleRate\)/);
    expect(control).toMatch(/getByteTimeDomainData\(timeData\)/);
    expect(control).not.toMatch(/getByteFrequencyData/);
    expect(control).toMatch(/pushWaveSample\(history, level\)/);
    expect(control).toMatch(/applyComposerFieldBox\(/);
    expect(control).not.toMatch(/document\.activeElement/);
    expect(control).toMatch(/onCompositionStart/);
    expect(control).toMatch(/composingRef/);
  });

  it("does not open a provider session when microphone capture throws", () => {
    const control = readFileSync(
      join(root, "ComposerDictationControl.tsx"),
      "utf8",
    );
    const start = control.match(/const startListening = useCallback\(async \(\) => \{[\s\S]*?\n  \}, \[/);
    expect(start?.[0]).toBeTruthy();
    const body = start?.[0] ?? "";
    const media = body.indexOf("getUserMedia");
    const create = body.indexOf("/sessions");
    expect(media).toBeGreaterThan(-1);
    expect(create).toBeGreaterThan(media);
  });

  it("maps SESSION_OPEN_TIMEOUT to an explicit French client error (MP-06 DET)", async () => {
    const { dictationClientErrorMessage } = await import(
      "@/components/figma/ComposerDictationControl"
    );
    expect(
      dictationClientErrorMessage({ code: "SESSION_OPEN_TIMEOUT" }),
    ).toMatch(/Connexion dictée expirée/);
    expect(
      dictationClientErrorMessage({ message: "SESSION_OPEN_TIMEOUT" }),
    ).toMatch(/Connexion dictée expirée/);
    expect(
      dictationClientErrorMessage({ code: "TRANSPORT_OPEN_FAILED" }),
    ).toMatch(/Transport dictée indisponible/);
  });
});

describe("NoraSharedComposer C.1 consolidation", () => {
  it("shares one keydown/IME path via sharedTextareaProps (prep vs travail)", () => {
    const src = readFileSync(join(root, "NoraSharedComposer.tsx"), "utf8");
    expect(src).toMatch(/const sharedTextareaProps = \{/);
    expect(src).toMatch(/function onTextareaKeyDown/);
    expect(src).toMatch(/function canAdmitSend/);
    const keydown = src.match(/function onTextareaKeyDown[\s\S]*?\n  \}/)?.[0] ?? "";
    expect(keydown).not.toMatch(/variant|metaKey|ctrlKey/);
    expect(keydown).toMatch(/!e\.shiftKey/);
    expect(src).toMatch(/className="fig-composer fig-travail-composer relative"/);
    expect(src).not.toMatch(/if \(props\.variant === "prep"\) return/);
    expect(src).toMatch(/dictationActive[\s\S]*e\.preventDefault/);
  });

  it("blocks draft mutation while dictation is active", () => {
    const src = readFileSync(join(root, "NoraSharedComposer.tsx"), "utf8");
    expect(src).toMatch(
      /onChange: \(e: ChangeEvent<HTMLTextAreaElement>\) => \{\s*if \(composerLocked \|\| dictationActive\) return;/,
    );
  });

  it("remeasures the classic field after dictation returns it to view", () => {
    const src = readFileSync(join(root, "NoraSharedComposer.tsx"), "utf8");
    expect(src).toMatch(/if \(dictationActive\) return;/);
    expect(src).toMatch(/\[props\.draft, dictationActive\]/);
    expect(src).toMatch(/requestAnimationFrame\(apply\)/);
  });

  it("hands direct dictation send to the canonical path without waiting for Nora", () => {
    const src = readFileSync(join(root, "NoraSharedComposer.tsx"), "utf8");
    expect(src).toMatch(/void emitSend\(finalDraft\)/);
    expect(src).not.toMatch(/await emitSend\(finalDraft\)/);
    const control = readFileSync(join(root, "ComposerDictationControl.tsx"), "utf8");
    expect(control).toMatch(/releaseSessionUi\(\);\s*await handoff;/);
    expect(control).toMatch(/dictationDrainAdmitsFinalize/);
    expect(control).toMatch(/Dernier segment audio non transmis/);
  });
});
