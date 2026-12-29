"use client";

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { SafeMarkdown } from "@/components/SafeMarkdown";
import { NoraComposition } from "@/components/figma/NoraComposition";
import { useNoraThreadScroll } from "@/hooks/useNoraThreadScroll";
import type {
  MessageProjectionView,
  TurnChoice,
  TurnReference,
} from "@/domains/conversation/turn-projection";
import { admitConversationalComposition } from "@/domains/conversation/conversational-composition";
import {
  compositionAnchorsChoices,
  compositionAnchorsReferences,
} from "@/domains/conversation/visual-composition";
import { closedHistoryLabel, historyActivityLabel, NoraLiveActivity } from "@/components/figma/NoraLiveActivity";
import { drainActivityPages, mergeActivityEvents } from "@/domains/conversation/activity-client";
import { interpretActivityHistoryPayload } from "@/domains/conversation/activity-labels";
import { NoraSharedComposer } from "@/components/figma/NoraSharedComposer";
import { ImportedSourceChip } from "@/components/imported-sources/ImportedSourceChip";
import { importedSourceThreadHref } from "@/components/figma/imported-source-client";

export type NoraMsg = {
  id: string;
  role: string;
  content: string;
  status: string;
  /** System information. Not a Nora reply. */
  systemNotice?: string | null;
  importedSources?: Array<{
    sourceId: string;
    filename: string;
    family: string;
    status: string;
    userStatusLabel: string;
  }>;
};

export function NoraConversation(props: {
  messages: NoraMsg[];
  draft: string;
  busy: boolean;
  unresolvedPending?: boolean;
  activity?: "idle" | "preparing" | "error";
  status?: string;
  onDraft: (v: string) => void;
  onSend: (overrideText?: string) => void | Promise<void | import("@/components/figma/imported-source-client").ComposerAdmissionResult>;
  onReconcile?: () => void;
  aside?: React.ReactNode;
  /** When set, participates in project-travail-stage CSS grid via display:contents. */
  embeddedInStage?: boolean;
  projections?: MessageProjectionView[];
  onChoice?: (choice: TurnChoice, messageId: string) => void;
  /** Consultation links — independent of choice lifetime (§6.10). */
  onReference?: (ref: TurnReference) => void;
  choiceFrozen?: boolean;
  forceStickToken?: number;
  layoutMode?: "normal" | "split" | "enlarged";
  /** J-C13 — scroll/highlight exact message without sending. */
  focusMessageId?: string | null;
  onFocusMessageHandled?: () => void;
  focusStatus?: string | null;
  /** Ensemble 07 — verrou qualification initiale (UI + accessibilité). */
  composerLocked?: boolean;
  composerLockReason?: string;
  /** E07 05.17 — bandeau qualification + lien Trajectoire. */
  qualificationBanner?: boolean;
  onOpenTrajectoire?: () => void;
  /** C01/C05/C07 — mid-turn functional activity (polled), distinct from response streaming. */
  liveActivityEvents?: Array<{
    sequence: number;
    nature: string;
    status: string;
    summary: string;
    phase: string;
    sourceRef?: string | null;
    detail?: Record<string, unknown> | null;
  }>;
  liveActivityHeadline?: string;
  liveActivityStartedAt?: string | null;
  liveActivityClosedAt?: string | null;
  liveActivityIncomplete?: boolean;
  /** Figma 12.09 — retirable D8 dossier reference (not free-text). */
  dossierAttachment?: {
    attemptId: string;
    contractId?: string | null;
    dossierVersion?: number | string | null;
    verdictD8?: string | null;
  } | null;
  onRemoveDossierAttachment?: () => void;
  /** ML3 — project id for dictation session admission. */
  projectId?: string;
  preparationId?: string;
  /** Base for on-demand history, e.g. `/api/projects/{id}/turns`. */
  activityHistoryBase?: string;
  /** ML3 — SFIA_COMPOSER_DICTATION mirrored from server (optional). */
  dictationEnabled?: boolean;
}) {
  const n = props.messages.length;
  const frame = n === 0 ? "161:216" : n <= 2 ? "161:288" : "94:214";
  const variantLabel =
    n === 0 ? "Première conversation" : n <= 2 ? "Reprise contextualisée" : "Fil long";
  const embedded = Boolean(props.embeddedInStage);
  const composerLocked = Boolean(props.composerLocked);
  const lastMessageId = n > 0 ? props.messages[n - 1]!.id : null;
  const { threadRef, onScroll, scrollToBottom, newBelow } = useNoraThreadScroll({
    messageCount: n,
    lastMessageId,
    activityPreparing: props.activity === "preparing",
    forceStickToken: props.forceStickToken ?? 0,
    focusMessageId: props.focusMessageId,
  });
  // Include message id order so Journal→Travail highlight rebinds after a same-length
  // setMessages remount (length-only deps lost data-journal-focus on replaced nodes).
  const messageIdsKey = props.messages.map((m) => m.id).join("\0");
  const positionedFocusRef = useRef<string | null>(null);
  useLayoutEffect(() => {
    const targetId = props.focusMessageId?.trim();
    if (!targetId) {
      positionedFocusRef.current = null;
      return;
    }
    const root = threadRef.current;
    const node = root?.querySelector(
      `[data-message-id="${CSS.escape(targetId)}"]`,
    ) as HTMLElement | null;
    if (!root || !node || root.clientHeight === 0) return;
    if (positionedFocusRef.current === targetId) return;
    const delta = node.getBoundingClientRect().top - root.getBoundingClientRect().top;
    root.scrollTop = Math.max(0, root.scrollTop + delta - 24);
    node.setAttribute("data-journal-focus", "1");
    node.classList.add("is-journal-focus");
    positionedFocusRef.current = targetId;
  }, [props.focusMessageId, messageIdsKey, threadRef]);

  const projectionByMessage = new Map(
    (props.projections ?? []).map((p) => [p.messageId ?? "", p]),
  );

  return (
    <div
      className={
        embedded
          ? "fig-travail-workspace-embed"
          : "fig-workspace fig-nora-responsive fig-travail-workspace"
      }
      data-figma-frame={frame}
      data-figma-mobile-frames="282:468,282:492"
      data-testid="nora-workspace"
      data-travail-embed={embedded ? "1" : "0"}
      data-travail-layout={props.layoutMode ?? "normal"}
    >
      <section
        className="fig-conversation-panel"
        data-testid="nora-conversation-panel"
        data-nora-main="1"
        id="nora-main"
        hidden={props.layoutMode === "enlarged"}
      >
        <div className="fig-conversation-head">
          <p className="fig-kicker !mb-0">Conversation du projet</p>
          <span className="fig-tag fig-tag-muted">{variantLabel}</span>
          {props.unresolvedPending ? (
            <span className="fig-tag fig-tag-warn">Interruption / reprise</span>
          ) : null}
          {props.focusStatus ? (
            <span className="fig-tag fig-tag-warn" data-testid="nora-focus-status">
              {props.focusStatus}
            </span>
          ) : null}
          {newBelow ? (
            <button
              type="button"
              className="fig-tag fig-tag-ok"
              data-testid="nora-new-below"
              onClick={() => scrollToBottom("smooth")}
            >
              Nouveaux messages ↓
            </button>
          ) : null}
        </div>

        <div
          className="fig-nora-thread"
          data-testid="nora-thread"
          ref={threadRef}
          onScroll={onScroll}
        >
          {n === 0 ? (
            <div className="fig-msg fig-msg-nora" data-testid="nora-first-empty">
              <div className="fig-msg-meta">
                <span className="fig-msg-avatar" aria-hidden>
                  N
                </span>
                <span className="fig-msg-role">Nora</span>
              </div>
              <p className="fig-msg-body">
                Première conversation — écrivez pour démarrer le fil du projet. Aucun message fictif
                n&apos;est prérempli.
              </p>
            </div>
          ) : null}
          {props.messages.map((m) => {
            const isNora = m.role === "assistant";
            const proj = isNora ? projectionByMessage.get(m.id) : undefined;
            const showHistory = Boolean(proj?.turnCommandId && props.activityHistoryBase);
            if (m.systemNotice && !m.content.trim() && !showHistory && !proj?.restitutionPending) {
              return (
                <div
                  key={m.id}
                  className="fig-alert"
                  role="status"
                  data-testid="nora-system-notice"
                >
                  {m.systemNotice}
                </div>
              );
            }
            const showBubble = m.content.trim().length > 0 || Boolean(proj?.contractPreparation) || Boolean(proj?.bilanEffect);
            if (!showBubble && !proj?.restitutionPending && !showHistory && !(m.systemNotice && !m.content.trim())) return null;
            return (
              <Fragment key={m.id}>
              {m.systemNotice && !m.content.trim() ? (
                <div className="fig-alert" role="status" data-testid="nora-system-notice">
                  {m.systemNotice}
                </div>
              ) : null}
              {showBubble ? (
              <article
                className={`fig-msg ${isNora ? "fig-msg-nora" : "fig-msg-pilot"}`}
                data-message-id={m.id}
                data-testid={isNora ? "nora-msg-assistant" : "nora-msg-pilot"}
              >
                <div className="fig-msg-meta">
                  {isNora ? (
                    <span className="fig-msg-avatar" aria-hidden>
                      N
                    </span>
                  ) : null}
                  <span className={`fig-msg-role ${isNora ? "" : "fig-msg-role-pilot"}`}>
                    {isNora ? "Nora" : "Pilote"}
                  </span>
                  <span className="sr-only">{m.status}</span>
                </div>
                {isNora ? (
                  <div className="fig-msg-body">
                    {(() => {
                      const admission = proj?.visualComposition
                        ? admitConversationalComposition(proj.visualComposition, {
                            canonicalText: m.content,
                          })
                        : null;
                      const policy = admission?.bodyPolicy ?? "markdown_only";
                      const compositionEl =
                        proj?.visualComposition && policy !== "markdown_only" ? (
                          <NoraComposition
                            composition={proj.visualComposition}
                            canonicalText={m.content}
                            choices={proj.choices}
                            references={proj.references}
                            actionable={proj.actionable}
                            busy={props.busy}
                            choiceFrozen={props.choiceFrozen}
                            messageId={m.id}
                            onChoice={props.onChoice}
                            onReference={props.onReference}
                          />
                        ) : null;
                      if (policy === "substitute" && compositionEl) {
                        return compositionEl;
                      }
                      if (policy === "complement" && compositionEl) {
                        return (
                          <>
                            <SafeMarkdown content={m.content} />
                            <div
                              className="fig-comp-complement"
                              data-testid="nora-composition-complement"
                            >
                              {compositionEl}
                            </div>
                          </>
                        );
                      }
                      return <SafeMarkdown content={m.content} />;
                    })()}
                  </div>
                ) : (
                  <div className="fig-msg-body whitespace-pre-wrap">{m.content}</div>
                )}
                {m.importedSources && m.importedSources.length > 0 ? (
                  <ul className="fig-imported-uploads" data-testid="thread-imported-sources">
                    {m.importedSources.map((source) => (
                      <li key={source.sourceId}>
                        <ImportedSourceChip
                          filename={source.filename}
                          family={source.family}
                          statusLabel={source.userStatusLabel}
                          href={importedSourceThreadHref(source.sourceId, "travail")}
                        />
                      </li>
                    ))}
                  </ul>
                ) : null}
                {proj &&
                proj.choices.length > 0 &&
                !compositionAnchorsChoices(proj.visualComposition) ? (
                  <div
                    className="fig-nora-choices"
                    data-testid="nora-choices"
                    data-actionable={proj.actionable ? "1" : "0"}
                    data-message-id={m.id}
                  >
                    {proj.choices.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className="fig-nora-choice"
                        data-testid="nora-choice"
                        data-choice-id={c.id}
                        disabled={!proj.actionable || props.busy || props.choiceFrozen}
                        onClick={() => props.onChoice?.(c, m.id)}
                      >
                        {c.label}
                      </button>
                    ))}
                    {!proj.actionable ? (
                      <p className="fig-nora-choices-expired" data-testid="nora-choices-expired">
                        Propositions expirées — consultation seule.
                      </p>
                    ) : null}
                  </div>
                ) : null}
                {proj?.references?.length &&
                !compositionAnchorsReferences(proj.visualComposition) ? (
                  <ul className="fig-nora-refs" data-testid="nora-refs">
                    {proj.references.map((r, i) => (
                      <li key={`${r.kind}-${r.resourceId ?? r.path ?? i}`}>
                        <button
                          type="button"
                          className="fig-nora-ref-link"
                          data-testid="nora-ref-link"
                          data-ref-kind={r.kind}
                          data-ref-id={r.resourceId ?? ""}
                          onClick={() => props.onReference?.(r)}
                        >
                          Consulter · {r.label}
                          {r.available === false ? " (à vérifier)" : ""}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
              ) : null}
              {proj?.turnCommandId && props.activityHistoryBase ? (
                <NoraTurnActivityHistory
                  href={`${props.activityHistoryBase}/${encodeURIComponent(proj.turnCommandId)}/activity`}
                  fallback={
                    proj.activity && proj.activity.kind !== "wait" ? proj.activity.label : null
                  }
                  startedAt={proj.activityStartedAt}
                  closedAt={proj.activityClosedAt}
                  turnStatus={proj.status}
                />
              ) : proj?.activity && proj.activity.kind !== "wait" ? (
                <details className="fig-nora-activity-history" data-testid="nora-activity-history">
                  <summary>
                    <span>{proj.activity.label}</span>
                  </summary>
                  {proj.activity.detail ? <p>{proj.activity.detail}</p> : null}
                </details>
              ) : null}
              {proj?.bilanEffect ? (
                <p className="fig-msg-meta" data-testid="bilan-effect-result">{proj.bilanEffect.label}</p>
              ) : null}
              {proj?.contractPreparation ? (
                <p className="fig-msg-meta" data-testid="contract-preparation-result">
                  {proj.contractPreparation.recorded
                    ? `Contrat enregistré, version ${proj.contractPreparation.version ?? "?"}.`
                    : `Contrat non enregistré. ${proj.contractPreparation.reason ?? "La préparation n'a pas abouti."}`}
                  {proj.contractPreparation.mandateNote
                    ? ` ${proj.contractPreparation.mandateNote}`
                    : ""}
                </p>
              ) : null}
              {proj?.restitutionPending ? (
                <div className="fig-alert" role="status" data-testid="nora-restitution-pending">
                  <p>Restitution incomplète. Les faits applicatifs ci-dessous font autorité.</p>
                  {proj.applicativeFacts ? (
                    <pre className="whitespace-pre-wrap" data-testid="nora-applicative-facts">
                      {proj.applicativeFacts}
                    </pre>
                  ) : proj.contractPreparation?.recorded ? (
                    <p>
                      {`Contrat enregistré${proj.contractPreparation.version != null ? `, version ${proj.contractPreparation.version}` : ""}${proj.contractPreparation.title ? ` — ${proj.contractPreparation.title}` : ""}.`}
                    </p>
                  ) : (
                    <p>Le résultat réel de l&apos;opération n&apos;a pas pu être reformulé par Nora.</p>
                  )}
                </div>
              ) : null}
              </Fragment>
            );
          })}
          {props.qualificationBanner ? (
            <div
              className="fig-panel space-y-3 my-3"
              role="status"
              aria-live="polite"
              data-testid="qualification-activity-banner"
              style={{ borderColor: "#7477ed55" }}
            >
              <p className="text-[10px] uppercase tracking-wide text-[#7477ed] font-semibold">
                Nora prépare sa réponse
              </p>
              <div className="space-y-2 text-sm text-[#a3b0c7]">
                <p>Qualification initiale en cours. Aucune consultation n&apos;est encore attestée.</p>
              </div>
              {props.onOpenTrajectoire ? (
                <button
                  type="button"
                  className="text-sm font-semibold text-[#7477ed] hover:underline"
                  data-testid="qualification-voir-trajectoire"
                  onClick={props.onOpenTrajectoire}
                >
                  Voir la trajectoire ↗
                </button>
              ) : null}
            </div>
          ) : null}
          {/* RB-14: single LIVE projection — NoraLiveActivity when events/headline exist;
              legacy preparer only as fallback when no live card is shown. */}
          {props.activity === "preparing" && !props.qualificationBanner ? (
            <NoraLiveActivity
              events={props.liveActivityEvents ?? []}
              headline={props.liveActivityHeadline || "Nora prépare sa réponse"}
              active
              startedAt={props.liveActivityStartedAt}
              closedAt={props.liveActivityClosedAt}
              incomplete={props.liveActivityIncomplete}
              figmaFrame="12.01"
            />
          ) : null}
          {props.activity === "error" ? (
            <div className="fig-alert" role="alert" data-testid="nora-activity-error">
              {props.unresolvedPending
                ? "La réponse de Nora a été interrompue. Aucune mutation n’est relancée automatiquement. L’intention d’effet reste ouverte."
                : "La réponse de Nora a été interrompue. Vous pouvez reprendre votre échange."}
            </div>
          ) : null}
        </div>
      </section>

      {/*
        Pending banner lives outside the Figma-sized composer card so
        max-height never clips reconcile controls under the shell lock.
      */}
      <div
        className="fig-travail-composer-stack"
        data-testid="nora-composer-stack"
        data-pending={props.unresolvedPending ? "1" : "0"}
        hidden={props.layoutMode === "enlarged"}
      >
        {props.unresolvedPending && props.onReconcile ? (
          <div className="fig-travail-pending" data-testid="thread-pending-banner">
            <p className="fig-travail-pending-copy">
              Tentative non résolue — vérifier l&apos;état serveur avant un nouveau tour. Une
              génération cognitive déjà terminée sans effet métier peut être levée ; un effet
              métier incertain reste protégé.
            </p>
            <button
              type="button"
              className="btn secondary"
              disabled={props.busy}
              data-testid="thread-reconcile-pending"
              onClick={props.onReconcile}
            >
              Vérifier et reprendre
            </button>
          </div>
        ) : null}
        <NoraSharedComposer
          variant="travail"
          draft={props.draft}
          onDraft={props.onDraft}
          busy={props.busy}
          onSend={props.onSend}
          projectId={props.projectId}
          preparationId={props.preparationId}
          dictationEnabled={props.dictationEnabled}
          composerLocked={composerLocked}
          composerLockReason={props.composerLockReason}
          dossierAttachment={props.dossierAttachment}
          onRemoveDossierAttachment={props.onRemoveDossierAttachment}
          status={props.status}
        />
      </div>

      {props.aside ? (
        <aside className="fig-travail-aside" data-testid="nora-aside">
          {props.aside}
        </aside>
      ) : null}
    </div>
  );
}

type HistoryEvent = {
  sequence: number;
  nature: string;
  status: string;
  summary: string;
  phase: string;
  sourceRef?: string | null;
  detail?: Record<string, unknown> | null;
};

export function NoraTurnActivityHistory(props: {
  href: string;
  fallback?: string | null;
  startedAt?: string | null;
  closedAt?: string | null;
  turnStatus?: string | null;
}) {
  const [events, setEvents] = useState<HistoryEvent[] | null>(null);
  const [turnStatus, setTurnStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "loading" | "ready" | "empty" | "error">("idle");
  const [startedAt, setStartedAt] = useState<string | null>(null);
  const [closedAt, setClosedAt] = useState<string | null>(null);
  const [incomplete, setIncomplete] = useState(false);
  const cursorRef = useRef(0);
  const hrefRef = useRef(props.href);
  hrefRef.current = props.href;

  useEffect(() => {
    setEvents(null);
    setTurnStatus(null);
    setError(null);
    setPhase("idle");
    setStartedAt(null);
    setClosedAt(null);
    setIncomplete(false);
    cursorRef.current = 0;
  }, [props.href]);

  async function load(continueReading = false) {
    if (phase === "loading") return;
    if (!continueReading && (phase === "ready" || phase === "empty") && !incomplete) return;
    const requested = props.href;
    setPhase("loading");
    setError(null);
    try {
      const base = requested.split("?")[0] ?? requested;
      const drained = await drainActivityPages(base, continueReading ? cursorRef.current : 0);
      if (hrefRef.current !== requested) return;
      if (!drained.turnCommandId && drained.events.length === 0) {
        setPhase("error");
        setError("Lecture de l'activité indisponible pour ce tour.");
        return;
      }
      const read = interpretActivityHistoryPayload({ events: drained.events, turnStatus: drained.turnStatus });
      if (read.kind === "invalid") {
        setPhase("error");
        setError("Lecture de l'activité indisponible — réponse inexploitable.");
        return;
      }
      setTurnStatus(read.turnStatus);
      setStartedAt(drained.startedAt);
      setClosedAt(drained.closedAt);
      setIncomplete(!drained.complete);
      if (read.kind === "empty") {
        if (continueReading && (events?.length ?? 0) > 0) {
          setIncomplete(true);
          setPhase("ready");
          return;
        }
        setEvents([]);
        setPhase("empty");
        return;
      }
      const merged = mergeActivityEvents(
        continueReading ? (events ?? []) : [],
        read.events as HistoryEvent[],
      );
      const last = merged.at(-1);
      if (last) cursorRef.current = last.sequence;
      setEvents(merged);
      setPhase("ready");
    } catch {
      if (hrefRef.current !== requested) return;
      setIncomplete(true);
      setError("Lecture de l'activité indisponible pour ce tour.");
      setPhase(events && events.length > 0 ? "ready" : "error");
    }
  }

  return (
    <details
      className="fig-nora-activity-history"
      data-testid="nora-activity-history"
      onToggle={(event) => {
        if ((event.currentTarget as HTMLDetailsElement).open) void load();
      }}
    >
      <summary>
        <span>
          {events
            ? historyActivityLabel({
                events,
                startedAt: startedAt || props.startedAt,
                closedAt: closedAt || props.closedAt,
              })
            : closedHistoryLabel({
                startedAt: props.startedAt,
                closedAt: props.closedAt,
                turnStatus: props.turnStatus,
              })}
        </span>
        <span className="fig-nora-activity-history-chevron" aria-hidden>
          ▾
        </span>
      </summary>
      {error ? (
        <p>
          {error}{" "}
          <button type="button" onClick={() => void load()}>
            Relire
          </button>
        </p>
      ) : null}
      {phase === "idle" && props.fallback ? <p>{props.fallback}</p> : null}
      {phase === "empty" ? <p>Aucun événement enregistré pour ce tour.</p> : null}
      {incomplete ? (
        <button type="button" onClick={() => void load(true)}>
          Continuer la lecture
        </button>
      ) : null}
      {phase === "ready" && events ? (
        <NoraLiveActivity
          mode="history"
          active={false}
          startedAt={startedAt}
          closedAt={closedAt}
          incomplete={incomplete}
          events={events.map((event) => ({
            ...event,
            detail: event.detail ?? undefined,
          }))}
        />
      ) : null}
    </details>
  );
}
