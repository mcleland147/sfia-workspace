/**
 * C22 — Next.js process boot hook.
 * Resume LIVE Cursor supervisors and incomplete autonomous restitutions.
 * Observation / collect only — never a second SDK send.
 */

export async function register() {
  if (process.env.NEXT_RUNTIME === "edge") return;
  if (
    (process.env.SFIA_G_LIVE_API ?? "").trim() === "1" ||
    (process.env.SFIA_G_WEB_PUBLIC ?? "").trim() === "1"
  ) {
    if ((process.env.SFIA_QA_SUBSTITUTE_OPENAI ?? "").trim() === "1") {
      throw new Error("SFIA_QA_SUBSTITUTE_OPENAI cannot be combined with a LIVE campaign gate");
    }
    if (
      (process.env.STUDIO_E2E ?? "").trim() === "1" ||
      (process.env.STUDIO_FORCE_NORA_FIXTURE ?? "").trim() === "1" ||
      (process.env.STUDIO_NORA_SIMULATED_PROVIDER ?? "").trim() === "1"
    ) {
      throw new Error("Nora fixtures cannot be combined with a LIVE campaign gate");
    }
  }
  if ((process.env.SFIA_LIVE_QUALIFICATION ?? "").trim() === "1") {
    const { assertProvisionalLiveQualificationEnv } = await import(
      "@/domains/conversation/cognitive-policy"
    );
    assertProvisionalLiveQualificationEnv(process.env);
    console.info("SFIA_LIVE_QUALIFICATION boot; historical supervisors skipped");
    return;
  }
  if (process.env.SFIA_QA_SUBSTITUTE_OPENAI === "1") {
    const { installQaSubstitutedOpenAI } = await import("@/lib/qa-substituted-openai");
    installQaSubstitutedOpenAI();
    console.info("SFIA_QA_SUBSTITUTE_OPENAI installed; live supervisors skipped");
    return;
  }
  try {
    const { resolveCursorAdapterMode } = await import("@/domains/execution/cursor-sdk-adapter");
    const { resolveConfiguredEffectProviderMode } = await import("@/domains/integrations/github-provider");
    console.info(
      `SFIA_EFFECTIVE_MODE cursor=${resolveCursorAdapterMode()} github=${resolveConfiguredEffectProviderMode()} lane=${process.env.STUDIO_LANE ?? "unset"} startupHold=${(process.env.SFIA_DEV_STARTUP_HOLD ?? "historical").trim() || "historical"}`,
    );
  } catch {
    /* diagnostic must not crash boot */
  }
  const { visualReferenceAllowed } = await import("@/lib/visual-reference-gate");
  if (visualReferenceAllowed(process.env)) {
    console.info("SFIA_VISUAL_REFERENCE boot resume skipped");
    return;
  }
  try {
    const { devHistoricalStartupHeld } = await import(
      "@/domains/execution/cursor-autonomous-restitution"
    );
    console.info(
      `SFIA_DEV_STARTUP_HOLD ${devHistoricalStartupHeld() ? "historical" : "off"}`,
    );
    const { ensureLiveSupervisorsResumedOnce } = await import(
      "@/domains/execution/cursor-live-supervisor"
    );
    await ensureLiveSupervisorsResumedOnce();
  } catch {
    /* boot must not crash */
  }
  try {
    const { resumeIncompleteRestitutions } = await import(
      "@/domains/execution/cursor-autonomous-restitution"
    );
    await resumeIncompleteRestitutions();
  } catch {
    /* boot must not crash */
  }
}
