import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  SETUP_REFRESH_FAILED,
  SETUP_REFRESH_IN_PROGRESS,
  SETUP_REAUTH_REQUIRED,
  cleanedIntegrationsPath,
  integrationCallbackMessage,
  noticeAfterIntegrationState,
  readIntegrationsReturn,
  refreshFailureNotice,
  shouldStartSetupRefresh,
} from "@/components/integrations/integration-return";

describe("E4 Integrations return lifecycle", () => {
  it("removes Plus tard and auto-refreshes through the canonical refresh route", () => {
    const panel = readFileSync(
      resolve(process.cwd(), "src/components/integrations/IntegrationsPanel.tsx"),
      "utf8",
    );
    expect(panel).not.toContain("Plus tard");
    expect(panel).toContain("/api/integrations/github/refresh");
    expect(panel).toContain("shouldStartSetupRefresh");
    expect(panel).toContain("Actualiser les accès");
    expect(panel).toContain('router.replace("/login")');
  });

  it("reads setup and error returns without treating installation_id as authority", () => {
    expect(readIntegrationsReturn("?setup=1&installation_id=199302770")).toEqual({
      error: null,
      setup: true,
    });
    expect(readIntegrationsReturn("error=access_denied")).toEqual({
      error: "access_denied",
      setup: false,
    });
    expect(cleanedIntegrationsPath("/settings/integrations", "?setup=1&error=failed")).toBe(
      "/settings/integrations",
    );
    expect(integrationCallbackMessage("installation_required")).toMatch(/Installez/);
  });

  it("starts setup refresh once and refuses a repeated automatic call", () => {
    const store = new Map<string, string>();
    const storage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      },
    };
    expect(shouldStartSetupRefresh(true, storage)).toBe(true);
    expect(shouldStartSetupRefresh(true, storage)).toBe(false);
    expect(shouldStartSetupRefresh(false, storage)).toBe(false);
  });

  it("clears obsolete setup notices after CONNECTED, disconnect or reauth", () => {
    expect(
      noticeAfterIntegrationState({
        message: "Autorisation reçue. Installez l'application GitHub sur votre compte ou une organisation, puis actualisez.",
        status: "CONNECTED",
      }),
    ).toBeNull();
    expect(
      noticeAfterIntegrationState({
        message: "Retour d'installation GitHub. Actualisez les accès pour vérifier les dépôts réellement accordés.",
        status: "REVOKED",
      }),
    ).toBeNull();
    expect(
      noticeAfterIntegrationState({
        message: "Autorisation reçue. Installez l'application GitHub sur votre compte ou une organisation, puis actualisez.",
        status: "REQUIRES_REAUTH",
      }),
    ).toBe(SETUP_REAUTH_REQUIRED);
    expect(
      noticeAfterIntegrationState({
        message: SETUP_REFRESH_FAILED,
        status: "CONNECTED",
      }),
    ).toBe(SETUP_REFRESH_FAILED);
    expect(
      noticeAfterIntegrationState({
        message: SETUP_REFRESH_IN_PROGRESS,
        status: "CONNECTED",
      }),
    ).toBe(SETUP_REFRESH_IN_PROGRESS);
    expect(
      noticeAfterIntegrationState({
        message: "GitHub n'a pas confirmé cette autorisation.",
        status: "DISCONNECTED",
      }),
    ).toBe("GitHub n'a pas confirmé cette autorisation.");
  });

  it("maps refresh failures without inventing CONNECTED or leaking secrets", () => {
    expect(refreshFailureNotice({ status: 403, error: "ACCESS_DENIED" })).toBe(
      SETUP_REAUTH_REQUIRED,
    );
    expect(
      refreshFailureNotice({
        status: 500,
        message: "token secret leaked",
      }),
    ).toBe(SETUP_REFRESH_FAILED);
    expect(refreshFailureNotice({ status: 404, message: "Intégration non connectée" })).toBe(
      "Intégration non connectée",
    );
  });
});
