export const SETUP_REFRESH_IN_PROGRESS =
  "Actualisation des accès GitHub en cours.";
export const SETUP_REFRESH_FAILED =
  "L'actualisation des accès GitHub n'a pas abouti. Les droits précédents ne sont pas confirmés.";
export const SETUP_REAUTH_REQUIRED =
  "La connexion GitHub doit être renouvelée pour cette application.";

const SETUP_REFRESH_FLAG = "sfia-e4-setup-refresh";

export function integrationCallbackMessage(code: string | null): string | null {
  switch (code) {
    case "access_denied":
      return "GitHub n'a pas confirmé cette autorisation.";
    case "installation_required":
      return "Autorisation reçue. Installez l'application GitHub sur votre compte ou une organisation, puis actualisez.";
    case "identity_conflict":
      return "L'identité GitHub ne correspond pas à votre session Studio.";
    case "session_mismatch":
      return "La session Studio ne correspond plus à cette demande. Recommencez depuis cette page.";
    case "invalid_state":
      return "Cette demande d'autorisation a expiré. Recommencez.";
    case "missing_code":
      return "GitHub n'a pas renvoyé de confirmation. Recommencez.";
    case "not_configured":
      return "La connexion GitHub App n'est pas configurée sur cet environnement.";
    case "conflict":
      return "Cette demande a déjà été utilisée. Recommencez.";
    case "failed":
      return "La connexion GitHub n'a pas abouti. Recommencez depuis la même adresse.";
    default:
      return null;
  }
}

export function readIntegrationsReturn(search: string): {
  error: string | null;
  setup: boolean;
} {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  return {
    error: params.get("error"),
    setup: params.get("setup") === "1",
  };
}

export function cleanedIntegrationsPath(pathname: string, search: string): string {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  params.delete("setup");
  params.delete("error");
  params.delete("connected");
  const next = params.toString();
  return next ? `${pathname}?${next}` : pathname;
}

export function shouldStartSetupRefresh(
  setup: boolean,
  storage: Pick<Storage, "getItem" | "setItem">,
): boolean {
  if (!setup) return false;
  if (storage.getItem(SETUP_REFRESH_FLAG) === "1") return false;
  storage.setItem(SETUP_REFRESH_FLAG, "1");
  return true;
}

export function clearSetupRefreshFlag(storage: Pick<Storage, "removeItem">): void {
  storage.removeItem(SETUP_REFRESH_FLAG);
}

export function noticeAfterIntegrationState(input: {
  message: string | null;
  status: string;
}): string | null {
  const message = input.message;
  if (!message) return null;
  if (message === SETUP_REFRESH_IN_PROGRESS) return message;
  const status = input.status;
  const setupLike =
    message.startsWith("Retour d'installation") ||
    message.startsWith("Autorisation reçue.");
  if (status === "CONNECTED" && setupLike) return null;
  if (
    (status === "DISCONNECTED" || status === "REVOKED" || status === "ACCESS_REMOVED") &&
    (setupLike || message === SETUP_REFRESH_IN_PROGRESS)
  ) {
    return null;
  }
  if (status === "REQUIRES_REAUTH" && setupLike) return SETUP_REAUTH_REQUIRED;
  return message;
}

export function refreshFailureNotice(input: {
  status: number;
  error?: unknown;
  message?: unknown;
}): string {
  if (input.status === 401) return "Session invalide";
  if (input.error === "ACCESS_DENIED") return SETUP_REAUTH_REQUIRED;
  if (typeof input.message === "string") {
    const text = input.message.trim().replace(/\s+/g, " ");
    if (text && text.length <= 180 && !/token|secret|verifier|cookie|bearer|password/i.test(text)) {
      return text;
    }
  }
  return SETUP_REFRESH_FAILED;
}
