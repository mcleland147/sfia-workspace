import { describe, expect, it } from "vitest";
import { reconcileProviderUpdate } from "@/domains/conversation/composer-dictation-reconcile";
import {
  canAutoSendFinalizedDictation,
  composerFieldBox,
  dictationDrainAdmitsFinalize,
  dictationFinalizeAdmission,
  dictationToggleIcon,
  holdWaveLevel,
  pushWaveSample,
  resizeWaveHistory,
  timeDomainRms,
  waveBarCountForWidth,
  waveLevelFromRms,
} from "@/components/figma/ComposerDictationControl";

describe("dictation field height", () => {
  it("grows with content and stays under the nominal composer cap", () => {
    const short = composerFieldBox({ scrollHeight: 40, viewportHeight: 1000, minPx: 44 });
    const grown = composerFieldBox({ scrollHeight: 160, viewportHeight: 1000, minPx: 44 });
    expect(short).toEqual({ height: 44, overflowY: "hidden" });
    expect(grown).toEqual({ height: 160, overflowY: "hidden" });
  });

  it("shrinks after a deletion", () => {
    const tall = composerFieldBox({ scrollHeight: 220, viewportHeight: 1000, minPx: 44 });
    const shorter = composerFieldBox({ scrollHeight: 70, viewportHeight: 1000, minPx: 44 });
    expect(shorter.height).toBeLessThan(tall.height);
    expect(shorter.height).toBe(70);
  });

  it("caps the field and scrolls inside it", () => {
    const box = composerFieldBox({ scrollHeight: 900, viewportHeight: 1000, minPx: 44 });
    expect(box.height).toBe(280);
    expect(box.overflowY).toBe("auto");
  });

  it("uses the smaller of the viewport share and the pixel cap", () => {
    const box = composerFieldBox({ scrollHeight: 400, viewportHeight: 500, minPx: 44 });
    expect(box.height).toBe(180);
    expect(box.overflowY).toBe("auto");
  });
});

describe("dictation temporal wave", () => {
  it("keeps silence near the floor and raises speech", () => {
    const silence = timeDomainRms(new Uint8Array(256).fill(128));
    const speech = new Uint8Array(256);
    for (let i = 0; i < speech.length; i += 1) speech[i] = i % 2 === 0 ? 40 : 216;
    expect(waveLevelFromRms(silence)).toBe(0.12);
    expect(waveLevelFromRms(timeDomainRms(speech))).toBeGreaterThan(0.5);
  });

  it("scrolls the newest amplitude in from the right", () => {
    const start = holdWaveLevel(36, 0.12);
    const next = pushWaveSample(start, 0.8);
    expect(next).toHaveLength(36);
    expect(next[0]).toBe(0.12);
    expect(next[35]).toBe(0.8);
    const later = pushWaveSample(next, 0.2);
    expect(later[34]).toBe(0.8);
    expect(later[35]).toBe(0.2);
  });

  it("holds one level when motion is reduced", () => {
    expect(holdWaveLevel(36, 0.4)).toEqual(Array.from({ length: 36 }, () => 0.4));
  });

  it("adapts the live wave to the available width without inventing samples", () => {
    expect(waveBarCountForWidth(240)).toBeGreaterThan(36);
    expect(waveBarCountForWidth(80)).toBeGreaterThanOrEqual(12);
    const history = pushWaveSample(holdWaveLevel(12, 0.12), 0.7);
    const widened = resizeWaveHistory(history, 18);
    expect(widened).toHaveLength(18);
    expect(widened[17]).toBe(0.7);
    expect(widened[0]).toBe(0.12);
  });
});

describe("dictation transcription toggle and direct send gate", () => {
  it("points the chevron down when the transcription is visible", () => {
    expect(dictationToggleIcon(false)).toBe("expand");
    expect(dictationToggleIcon(true)).toBe("collapse");
  });

  it("refuses automatic send on partial, failed or empty unqualified results", () => {
    expect(
      canAutoSendFinalizedDictation({
        ok: true,
        partial: false,
        draft: "Texte final",
        hasAdmissibleAttachments: false,
      }),
    ).toBe(true);
    expect(
      canAutoSendFinalizedDictation({
        ok: true,
        partial: true,
        draft: "Texte partiel",
        hasAdmissibleAttachments: false,
      }),
    ).toBe(false);
    expect(
      canAutoSendFinalizedDictation({
        ok: false,
        partial: false,
        draft: "Texte ambigu",
        hasAdmissibleAttachments: true,
      }),
    ).toBe(false);
    expect(
      canAutoSendFinalizedDictation({
        ok: true,
        partial: false,
        draft: "   ",
        hasAdmissibleAttachments: false,
      }),
    ).toBe(false);
  });

  it("refuses automatic send when the last audio segment was lost during drain", () => {
    expect(
      dictationDrainAdmitsFinalize({
        uploadFailed: true,
        expectedSeq: 4,
        lastAckedSeq: 2,
      }),
    ).toBe(false);
    expect(
      dictationDrainAdmitsFinalize({
        uploadFailed: false,
        expectedSeq: 4,
        lastAckedSeq: 2,
      }),
    ).toBe(false);
    expect(
      dictationDrainAdmitsFinalize({
        uploadFailed: false,
        expectedSeq: 4,
        lastAckedSeq: 3,
      }),
    ).toBe(true);
    const admitted = dictationFinalizeAdmission({
      drainOk: false,
      finalizeOk: true,
      partial: false,
      aborted: false,
    });
    expect(admitted).toEqual({ ok: false, partial: true });
    expect(
      canAutoSendFinalizedDictation({
        ok: admitted.ok,
        partial: admitted.partial,
        draft: "Texte récupérable après perte du dernier segment",
        hasAdmissibleAttachments: false,
      }),
    ).toBe(false);
  });
});

describe("dictation correction still wins", () => {
  it("keeps a manual correction when the next provider fragment arrives", () => {
    const result = reconcileProviderUpdate({
      previousProvider: "ouvrir un cycle",
      nextProvider: "ouvrir un cycle cadrage",
      edited: "ouvrir un parcours",
    });
    expect(result.text).toBe("ouvrir un parcours cadrage");
    expect(result.unrecovered).toEqual([]);
  });
});
