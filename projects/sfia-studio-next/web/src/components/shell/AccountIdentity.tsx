"use client";

import { useEffect, useRef, useState } from "react";

export type AccountIdentityView = {
  githubLogin: string | null;
  avatarUrl: string | null;
  authMode: "github-oauth" | "dev-test-login" | "unknown";
  visualKind: "github-login" | "github-unknown" | "dev-test";
  primaryLabel: string;
  initial: string;
};

const EMPTY_VIEW: AccountIdentityView = {
  githubLogin: null,
  avatarUrl: null,
  authMode: "unknown",
  visualKind: "github-unknown",
  primaryLabel: "Compte GitHub",
  initial: "?",
};

export function useAccountIdentity(refreshKey: string) {
  const [view, setView] = useState<AccountIdentityView>(EMPTY_VIEW);
  const generation = useRef(0);

  useEffect(() => {
    const load = () => {
      const current = ++generation.current;
      const controller = new AbortController();
      void (async () => {
        try {
          const response = await fetch("/api/session/profile", {
            cache: "no-store",
            credentials: "same-origin",
            signal: controller.signal,
          });
          if (current !== generation.current) return;
          if (!response.ok) {
            setView(EMPTY_VIEW);
            return;
          }
          const body = (await response.json()) as Partial<AccountIdentityView>;
          if (current !== generation.current) return;
          setView({
            githubLogin: typeof body.githubLogin === "string" ? body.githubLogin : null,
            avatarUrl: typeof body.avatarUrl === "string" ? body.avatarUrl : null,
            authMode:
              body.authMode === "dev-test-login" || body.authMode === "github-oauth"
                ? body.authMode
                : "unknown",
            visualKind:
              body.visualKind === "github-login" || body.visualKind === "dev-test"
                ? body.visualKind
                : "github-unknown",
            primaryLabel:
              typeof body.primaryLabel === "string" && body.primaryLabel.trim()
                ? body.primaryLabel
                : "Compte GitHub",
            initial:
              typeof body.initial === "string" && body.initial.trim()
                ? body.initial.slice(0, 1)
                : "?",
          });
        } catch {
          if (current !== generation.current) return;
          setView(EMPTY_VIEW);
        }
      })();
      return controller;
    };

    setView(EMPTY_VIEW);
    let controller = load();
    const reload = () => {
      controller.abort();
      controller = load();
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") reload();
    };
    window.addEventListener("focus", reload);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      controller.abort();
      window.removeEventListener("focus", reload);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [refreshKey]);

  return view;
}

export function AccountIdentityMark({
  view,
  size,
}: {
  view: AccountIdentityView;
  size: 25 | 32;
}) {
  const [broken, setBroken] = useState(false);
  useEffect(() => {
    setBroken(false);
  }, [view.avatarUrl]);
  const showImage =
    Boolean(view.avatarUrl) && !broken && view.visualKind !== "dev-test";
  return (
    <span
      aria-hidden
      className="studio-account-mark inline-flex items-center justify-center rounded-full text-xs font-bold shrink-0 overflow-hidden"
      style={{
        width: size,
        height: size,
        background: "rgba(101,111,225,0.25)",
        color: "var(--fig-accent-soft)",
        fontSize: size === 25 ? 12 : undefined,
      }}
      data-testid="studio-account-mark"
      data-visual-kind={view.visualKind}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={view.avatarUrl ?? ""}
          alt=""
          width={size}
          height={size}
          className="studio-account-avatar"
          onError={() => setBroken(true)}
        />
      ) : (
        view.initial
      )}
    </span>
  );
}
