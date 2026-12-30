import { afterEach, describe, expect, it, vi } from "vitest";
import {
  assertInstallationAuthorized,
  assertSandboxRepoInList,
  buildGitHubAppUserAuthorizeUrl,
  classifyUserInstallations,
  exchangeAuthorizationCode,
  fetchGitHubUserIdentity,
  ignoreBrowserInstallationId,
  isGitHubAppUserOauthConfigured,
  listUserInstallationsForApp,
  mintPkcePair,
  readGitHubAppUserOauthConfig,
} from "@/domains/integrations/github-app-user-oauth";
import {
  GITHUB_APP_EXPECTED_APP_ID,
  GITHUB_APP_LANE_PROFILES,
} from "@/domains/integrations/github-app-config";

const ORIGINAL = { ...process.env };
const DEV_CLIENT = GITHUB_APP_LANE_PROFILES.DEV.clientId!;

afterEach(() => {
  for (const k of Object.keys(process.env)) {
    if (!(k in ORIGINAL)) delete process.env[k];
  }
  Object.assign(process.env, ORIGINAL);
  vi.restoreAllMocks();
});

describe("github-app-user-oauth helpers", () => {
  it("detects missing client credentials without inventing them", () => {
    process.env.STUDIO_LANE = "DEV";
    delete process.env.GITHUB_APP_CLIENT_ID;
    delete process.env.GITHUB_APP_CLIENT_SECRET;
    delete process.env.GITHUB_APP_CALLBACK_URL;
    expect(isGitHubAppUserOauthConfigured()).toBe(false);
    expect(() => readGitHubAppUserOauthConfig()).toThrow(
      /GITHUB_APP_CALLBACK_URL|GITHUB_APP_CLIENT_ID/,
    );
  });

  it("builds authorize URL with PKCE and dedicated App client id", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.GITHUB_APP_CLIENT_ID = DEV_CLIENT;
    process.env.GITHUB_APP_CLIENT_SECRET = "secret";
    process.env.GITHUB_APP_CALLBACK_URL = "http://127.0.0.1:3100/api/integrations/github/callback";
    process.env.GITHUB_APP_ID = GITHUB_APP_EXPECTED_APP_ID;
    const config = readGitHubAppUserOauthConfig();
    const pkce = mintPkcePair();
    const url = buildGitHubAppUserAuthorizeUrl({
      config,
      state: "st",
      codeChallenge: pkce.codeChallenge,
      codeChallengeMethod: pkce.method,
    });
    expect(url).toContain(`client_id=${DEV_CLIENT}`);
    expect(url).toContain("code_challenge=");
    expect(url).toContain("code_challenge_method=S256");
    expect(url).not.toContain(process.env.GITHUB_CLIENT_ID ?? "Ov23");
    expect(config.expectedInstallationId).toBe("");
  });

  it("rejects a historical DEV client id", () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.GITHUB_APP_CLIENT_ID = "Iv23liYylkxJUzU2VXux";
    process.env.GITHUB_APP_CLIENT_SECRET = "secret";
    process.env.GITHUB_APP_CALLBACK_URL = "http://127.0.0.1:3100/api/integrations/github/callback";
    process.env.GITHUB_APP_ID = GITHUB_APP_EXPECTED_APP_ID;
    expect(() => readGitHubAppUserOauthConfig()).toThrow(/GITHUB_APP_CLIENT_ID inattendu/);
  });

  it("exchanges code and fetches identity via mocked GitHub", async () => {
    process.env.STUDIO_LANE = "DEV";
    process.env.GITHUB_APP_ID = GITHUB_APP_EXPECTED_APP_ID;
    process.env.GITHUB_APP_CLIENT_ID = DEV_CLIENT;
    process.env.GITHUB_APP_CLIENT_SECRET = "secret";
    process.env.GITHUB_APP_CALLBACK_URL = "http://127.0.0.1:3100/api/integrations/github/callback";
    const config = readGitHubAppUserOauthConfig();
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("login/oauth/access_token")) {
        return new Response(
          JSON.stringify({
            access_token: "ghs_test",
            refresh_token: "ghr_test",
            expires_in: 3600,
            scope: "",
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      }
      if (url.endsWith("/user")) {
        return new Response(JSON.stringify({ id: 42, login: "mcleland147" }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response("{}", { status: 500 });
    });
    const tokens = await exchangeAuthorizationCode({
      config,
      code: "abc",
      codeVerifier: "ver",
      fetchImpl: fetchImpl as unknown as typeof fetch,
    });
    expect(tokens.accessToken).toBe("ghs_test");
    const identity = await fetchGitHubUserIdentity(
      tokens.accessToken,
      fetchImpl as unknown as typeof fetch,
    );
    expect(identity).toEqual({ id: "42", login: "mcleland147" });
  });

  it("accepts every installation of the lane app and classifies an empty inventory", () => {
    const config = {
      clientId: "x",
      clientSecret: "y",
      callbackUrl: "http://localhost/cb",
      appId: GITHUB_APP_EXPECTED_APP_ID,
      slug: "sfia-studio-dev",
      expectedInstallationId: "",
      expectedOwner: "",
      allowedFullName: "",
    };
    const accepted = assertInstallationAuthorized(
      [
        {
          id: "1",
          appId: GITHUB_APP_EXPECTED_APP_ID,
          accountLogin: "other-org",
          accountType: "Organization",
          repositorySelection: "selected",
          suspendedAt: null,
        },
      ],
      config,
    );
    expect(accepted.id).toBe("1");
    expect(
      classifyUserInstallations([], config).kind,
    ).toBe("installation_required");
    expect(() =>
      assertInstallationAuthorized(
        [
          {
            id: "9",
            appId: "another-app",
            accountLogin: "mcleland147",
            accountType: "User",
            repositorySelection: "all",
            suspendedAt: null,
          },
        ],
        config,
      ),
    ).toThrow(/Aucune installation/);
    expect(() => assertSandboxRepoInList([], config.allowedFullName)).not.toThrow();
    expect(() => ignoreBrowserInstallationId("999")).not.toThrow();
  });

  it("paginates user installations until a short page", async () => {
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = new URL(String(input));
      const page = url.searchParams.get("page");
      const installations =
        page === "1"
          ? Array.from({ length: 100 }, (_, i) => ({
              id: i + 1,
              app_id: Number(GITHUB_APP_EXPECTED_APP_ID),
              account: { login: `org-${i}`, type: "Organization" },
            }))
          : [
              {
                id: 101,
                app_id: Number(GITHUB_APP_EXPECTED_APP_ID),
                account: { login: "last-org", type: "Organization" },
              },
            ];
      return new Response(JSON.stringify({ installations }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    });
    const rows = await listUserInstallationsForApp(
      "token",
      GITHUB_APP_EXPECTED_APP_ID,
      fetchImpl as unknown as typeof fetch,
    );
    expect(rows).toHaveLength(101);
    expect(fetchImpl).toHaveBeenCalledTimes(2);
  });

  it("accepts RECETTE callback and App identity under STUDIO_LANE=RECETTE", () => {
    const recette = GITHUB_APP_LANE_PROFILES.RECETTE;
    process.env.STUDIO_LANE = "RECETTE";
    process.env.GITHUB_APP_CLIENT_ID = recette.clientId!;
    process.env.GITHUB_APP_CLIENT_SECRET = "secret";
    process.env.GITHUB_APP_CALLBACK_URL = recette.callbackUrl;
    process.env.GITHUB_APP_ID = recette.appId;
    const config = readGitHubAppUserOauthConfig();
    expect(config.appId).toBe(recette.appId);
    expect(config.clientId).toBe("Iv23liMjI5irMXcYXuot");
    expect(config.callbackUrl).toBe(recette.callbackUrl);
  });

  it("rejects DEV callback under STUDIO_LANE=RECETTE", () => {
    const recette = GITHUB_APP_LANE_PROFILES.RECETTE;
    process.env.STUDIO_LANE = "RECETTE";
    process.env.GITHUB_APP_CLIENT_ID = recette.clientId!;
    process.env.GITHUB_APP_CLIENT_SECRET = "secret";
    process.env.GITHUB_APP_CALLBACK_URL = GITHUB_APP_LANE_PROFILES.DEV.callbackUrl;
    process.env.GITHUB_APP_ID = recette.appId;
    expect(() => readGitHubAppUserOauthConfig()).toThrow(/GITHUB_APP_CALLBACK_URL inattendu/);
  });
});
