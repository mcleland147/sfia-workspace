"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  SETUP_REAUTH_REQUIRED,
  SETUP_REFRESH_IN_PROGRESS,
  cleanedIntegrationsPath,
  clearSetupRefreshFlag,
  integrationCallbackMessage,
  noticeAfterIntegrationState,
  readIntegrationsReturn,
  refreshFailureNotice,
  shouldStartSetupRefresh,
} from "./integration-return";

export { integrationCallbackMessage };

type IntegrationView = {
  provider: string;
  providerMode: string;
  status: string;
  installUrl?: string | null;
  manageInstallationsUrl?: string | null;
  repositories: Array<{
    id: string;
    fullName: string;
    defaultBranch: string | null;
    permissions?: { source?: string; contents?: string; pull_requests?: string };
  }>;
};

function statusBanner(status: string): { tone: "ok" | "warn"; text: string } {
  switch (status) {
    case "CONNECTED":
      return {
        tone: "ok",
        text: "Votre compte GitHub est connecté. Vos dépôts autorisés sont accessibles.",
      };
    case "PENDING_APPROVAL":
      return {
        tone: "warn",
        text: "Approbation d'organisation en attente — aucun accès anticipé aux dépôts.",
      };
    case "INSTALLATION_REQUIRED":
      return {
        tone: "warn",
        text: "L'application GitHub n'est pas encore installée sur un compte accessible. Installez-la, puis actualisez. Aucun accès anticipé.",
      };
    case "REQUIRES_REAUTH":
      return {
        tone: "warn",
        text: "La connexion GitHub doit être renouvelée pour cette application. Les documents et faits historiques restent conservés.",
      };
    case "ACCESS_REMOVED":
    case "REVOKED":
      return {
        tone: "warn",
        text: "Accès Studio local retiré. Ce n’est pas automatiquement une révocation complète de l’installation GitHub. Les documents et faits historiques restent conservés.",
      };
    default:
      return {
        tone: "warn",
        text: "GitHub n'est pas connecté. Studio et Nora restent entièrement utilisables.",
      };
  }
}

function safeIntegrationNotice(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim().replace(/\s+/g, " ");
  if (!text || text.length > 180) return null;
  if (/token|secret|verifier|cookie|bearer|password/i.test(text)) return null;
  return text;
}

const SCOPE_CARDS: Array<{ title: string; body: string }> = [
  {
    title: "Votre compte GitHub",
    body: "Votre connexion est personnelle et distincte de vos projets.",
  },
  {
    title: "Dépôts de vos projets",
    body: "Chaque projet peut associer un ou plusieurs dépôts.",
  },
  {
    title: "Publier avec Nora",
    body: "Demandez à Nora de publier vos documents depuis Travail.",
  },
];

export function IntegrationsPanel() {
  const router = useRouter();
  const [view, setView] = useState<IntegrationView | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmDisconnect, setConfirmDisconnect] = useState(false);
  const statusRef = useRef("DISCONNECTED");

  const refresh = useCallback(async () => {
    const res = await fetch("/api/integrations/status");
    if (res.status === 401) {
      router.replace("/login");
      return null;
    }
    if (!res.ok) return null;
    const body = (await res.json()) as IntegrationView;
    setView(body);
    statusRef.current = body.status;
    setMessage((current) => noticeAfterIntegrationState({ message: current, status: body.status }));
    return body;
  }, [router]);

  async function connect() {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/integrations/github/authorize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ returnPath: "/settings/integrations" }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.status === 401) {
        router.replace("/login");
        return;
      }
      if (!res.ok || (!j.authorizeUrl && !j.state)) {
        setMessage(
          j.error === "NOT_CONFIGURED"
            ? "La connexion GitHub App n'est pas configurée sur cet environnement."
            : (safeIntegrationNotice(j.message) ?? "Impossible de démarrer l'autorisation. Restez sur l'adresse affichée dans la barre du navigateur, puis reconnectez-vous si la session a changé."),
        );
        return;
      }
      // SCRIPTED complete only when server chose flow=scripted.
      if (j.flow === "scripted") {
        const done = await fetch("/api/integrations/github/authorize/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ state: j.state }),
        });
        const statusBody = await done.json();
        if (!done.ok) {
          setMessage(statusBody.message ?? statusBody.error ?? "Autorisation SCRIPTED refusée");
          await refresh();
          return;
        }
        setView(statusBody);
        if (typeof statusBody?.status === "string") statusRef.current = statusBody.status;
        return;
      }
      if (!j.authorizeUrl || typeof j.authorizeUrl !== "string") {
        setMessage("URL d'autorisation GitHub absente — flux REAL non démarré");
        return;
      }
      window.location.assign(j.authorizeUrl);
    } finally {
      setBusy(false);
    }
  }

  async function disconnectConfirmed() {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/integrations/github/disconnect", { method: "POST" });
      if (res.status === 401) {
        router.replace("/login");
        return;
      }
      await refresh();
      setConfirmDisconnect(false);
    } finally {
      setBusy(false);
    }
  }

  const refreshRepos = useCallback(async () => {
    setBusy(true);
    setMessage(SETUP_REFRESH_IN_PROGRESS);
    try {
      const res = await fetch("/api/integrations/github/refresh", { method: "POST" });
      const body = await res.json().catch(() => ({}));
      if (res.status === 401) {
        router.replace("/login");
        return;
      }
      if (!res.ok) {
        setMessage(
          statusRef.current === "REQUIRES_REAUTH"
            ? SETUP_REAUTH_REQUIRED
            : refreshFailureNotice({
                status: res.status,
                error: body.error,
                message: body.message,
              }),
        );
      } else if (body && typeof body.status === "string") {
        setView(body as IntegrationView);
        statusRef.current = body.status;
        setMessage(null);
      } else {
        setMessage(null);
      }
      await refresh();
    } finally {
      setBusy(false);
    }
  }, [refresh, router]);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const returned = readIntegrationsReturn(window.location.search);
      const text = integrationCallbackMessage(returned.error);
      if (text) setMessage(text);
      await refresh();
      if (cancelled) return;
      if (shouldStartSetupRefresh(returned.setup, window.sessionStorage)) {
        await refreshRepos();
      }
      if (returned.setup || returned.error) {
        window.history.replaceState(
          {},
          "",
          cleanedIntegrationsPath(window.location.pathname, window.location.search),
        );
        clearSetupRefreshFlag(window.sessionStorage);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [refresh, refreshRepos]);

  const status = view?.status ?? "DISCONNECTED";
  const banner = statusBanner(status);
  const repos = view?.repositories ?? [];

  if (confirmDisconnect) {
    return (
      <div className="integrations-1106" data-testid="integrations-disconnect-confirm">
        <header className="integrations-1106-header">
          <p className="integrations-1106-eyebrow">PARAMÈTRES / SERVICES EXTERNES</p>
          <h1 className="integrations-1106-title">Déconnecter GitHub</h1>
          <p className="integrations-1106-lead">
            Le retrait de la connexion personnelle affecte les futures lectures Git de tous les
            projets concernés.
          </p>
        </header>
        <div
          className="integrations-1106-banner is-warn"
          data-testid="disconnect-consequence-banner"
        >
          Aucune suppression de dépôt GitHub ni de document Studio ne résulte de cette action.
        </div>
        <div className="integrations-1106-grid">
          <section className="integrations-1106-card" data-testid="disconnect-confirm-card">
            <h2 className="integrations-1106-card-title">Déconnecter le compte GitHub ?</h2>
            <p className="integrations-1106-muted">
              Les accès Git dépendants de cette connexion seront suspendus dans les projets du
              Pilote. Ceci coupe l’accès Studio local — ce n’est pas automatiquement une révocation
              complète de l’installation GitHub.
            </p>
            <div className="integrations-1106-repo">
              <p className="integrations-1106-repo-name">Dépôts associés aux projets</p>
              <p className="integrations-1106-repo-meta">
                Les associations historiques ne sont pas effacées.
              </p>
            </div>
            <div className="integrations-1106-repo">
              <p className="integrations-1106-repo-name">Publications antérieures</p>
              <p className="integrations-1106-repo-meta">
                Les références, commits et PR observés restent dans les preuves du projet.
              </p>
            </div>
            <div className="integrations-1106-actions">
              <button
                type="button"
                className="git-btn-primary"
                disabled={busy}
                onClick={() => void disconnectConfirmed()}
                data-testid="disconnect-github-confirm"
              >
                Confirmer la déconnexion
              </button>
              <button
                type="button"
                className="git-btn-secondary"
                disabled={busy}
                onClick={() => setConfirmDisconnect(false)}
                data-testid="disconnect-github-cancel"
              >
                Annuler
              </button>
            </div>
          </section>
          <aside className="integrations-1106-card" data-testid="integrations-explain-column">
            <h2 className="integrations-1106-aside-title">États des projets</h2>
            {[
              ["Documents Studio", "Toujours disponibles sans Git."],
              ["Nouvelles lectures", "Refusées jusqu’au rétablissement des accès."],
              ["Publications", "Aucune nouvelle publication autorisée sans capacités effectives."],
            ].map(([title, body]) => (
              <div key={title} className="integrations-1106-repo">
                <p className="integrations-1106-repo-name">{title}</p>
                <p className="integrations-1106-repo-meta">{body}</p>
              </div>
            ))}
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div className="integrations-1106" data-testid="integrations-panel">
      <header className="integrations-1106-header">
        <p className="integrations-1106-eyebrow">PARAMÈTRES / SERVICES EXTERNES</p>
        <h1 className="integrations-1106-title">Intégrations</h1>
        <p className="integrations-1106-lead">
          Gérez votre connexion GitHub et consultez les dépôts accessibles.
        </p>
      </header>

      <div
        className={`integrations-1106-banner ${banner.tone === "ok" ? "is-ok" : "is-warn"}`}
        data-testid="integrations-status-banner"
        role="status"
      >
        {banner.text}
      </div>

      <div className="integrations-1106-grid" data-testid="integrations-layout-1106">
        <section className="integrations-1106-card" data-testid="github-integration-card">
          <div className="integrations-1106-provider">
            <h2 className="integrations-1106-card-title">GitHub</h2>
            {status === "CONNECTED" ? (
              <span className="integrations-1106-connected" data-testid="github-connected-badge">
                ● Connecté
              </span>
            ) : null}
          </div>

          {status === "CONNECTED" ? (
            <>
              <p className="integrations-1106-muted">
                Dépôts accessibles depuis votre compte GitHub.
              </p>
              {repos.length === 0 ? (
                <p className="integrations-1106-muted" data-testid="repo-list-empty">
                  Aucun dépôt autorisé.
                </p>
              ) : (
                <ul className="integrations-1106-repo-list" data-testid="repo-list">
                  {repos.map((r) => (
                    <li
                      key={r.id}
                      className="integrations-1106-repo"
                      data-testid={`integration-repo-${r.id}`}
                    >
                      <p className="integrations-1106-repo-name">{r.fullName}</p>
                      <p className="integrations-1106-repo-meta">
                        Accessible au compte Pilote
                        {r.defaultBranch ? ` · branche par défaut ${r.defaultBranch}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
              <div className="integrations-1106-actions">
                <button
                  type="button"
                  className="git-btn-secondary"
                  disabled={busy}
                  onClick={() => void refreshRepos()}
                  data-testid="refresh-repos"
                >
                  Actualiser les accès
                </button>
                {view?.manageInstallationsUrl ? (
                  <a
                    className="git-btn-secondary"
                    href={view.manageInstallationsUrl}
                    data-testid="manage-github-installations"
                  >
                    Gérer les installations GitHub
                  </a>
                ) : null}
                <button
                  type="button"
                  className="git-btn-secondary"
                  disabled={busy}
                  onClick={() => setConfirmDisconnect(true)}
                  data-testid="disconnect-github"
                  title="Ouvre la confirmation — aucun appel de déconnexion avant confirmation"
                >
                  Déconnecter GitHub
                </button>
              </div>
              <p className="integrations-1106-write-note" data-testid="integrations-write-boundary">
                Les publications vers GitHub restent soumises à une autorisation distincte. Si les
                écritures ne sont pas activées pour cet environnement, aucune publication distante
                n’est effectuée depuis cette page.
              </p>
            </>
          ) : (
            <>
              <p className="integrations-1106-muted">
                Consultez vos dépôts autorisés, travaillez avec Nora et publiez des documents sous
                votre contrôle.
              </p>
              <p className="integrations-1106-muted" data-testid="repo-list-empty">
                Aucun dépôt autorisé.
              </p>
              <div className="integrations-1106-actions">
                <button
                  type="button"
                  className="git-btn-primary"
                  disabled={busy}
                  onClick={() => void connect()}
                  data-testid="connect-github"
                >
                  Connecter GitHub
                </button>
                {status === "INSTALLATION_REQUIRED" && view?.installUrl ? (
                  <a
                    className="git-btn-secondary"
                    href={view.installUrl}
                    data-testid="install-github-app"
                  >
                    Installer l&apos;application GitHub
                  </a>
                ) : null}
                {status === "INSTALLATION_REQUIRED" || status === "PENDING_APPROVAL" ? (
                  <button
                    type="button"
                    className="git-btn-secondary"
                    disabled={busy}
                    onClick={() => void refreshRepos()}
                    data-testid="refresh-repos"
                  >
                    Actualiser les accès
                  </button>
                ) : null}
                {view?.manageInstallationsUrl ? (
                  <a
                    className="git-btn-secondary"
                    href={view.manageInstallationsUrl}
                    data-testid="manage-github-installations"
                  >
                    Gérer les installations GitHub
                  </a>
                ) : null}
              </div>
            </>
          )}
        </section>

        <aside className="integrations-1106-card" data-testid="integrations-explain-column">
          <h2 className="integrations-1106-aside-title">À propos de votre connexion</h2>
          {SCOPE_CARDS.map((card) => (
            <div key={card.title} className="integrations-1106-repo">
              <p className="integrations-1106-repo-name">{card.title}</p>
              <p className="integrations-1106-repo-meta">{card.body}</p>
            </div>
          ))}
        </aside>
      </div>

      {message ? (
        <p className="integrations-1106-message" role="alert" data-testid="integrations-message">
          {message}
        </p>
      ) : null}
    </div>
  );
}
