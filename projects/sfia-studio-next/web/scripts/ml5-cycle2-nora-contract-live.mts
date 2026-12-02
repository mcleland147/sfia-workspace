/**
 * Cycle 2 — bounded DEV conversation campaign.
 * Uses the served conversation API. Does not authorize and does not dispatch.
 */
const base = "http://127.0.0.1:3100";
const jar = new Map<string, string>();

function cookieHeader() {
  return [...jar.entries()].map(([k, v]) => `${k}=${v}`).join("; ");
}

async function call(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  if (cookieHeader()) headers.set("cookie", cookieHeader());
  if (init.body && !headers.has("content-type")) headers.set("content-type", "application/json");
  const response = await fetch(`${base}${path}`, { ...init, headers });
  const setCookie = response.headers.getSetCookie?.() ?? [];
  for (const item of setCookie) {
    const [pair] = item.split(";");
    const eq = pair.indexOf("=");
    if (eq > 0) jar.set(pair.slice(0, eq), pair.slice(eq + 1));
  }
  const text = await response.text();
  let json: unknown = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { raw: text.slice(0, 500) };
  }
  return { status: response.status, json };
}

const steps: Array<Record<string, unknown>> = [];

function record(name: string, status: number, json: unknown) {
  const body = json as {
    content?: string;
    reply?: { content?: string };
    contracts?: unknown[];
    contract?: unknown;
    projectId?: string;
    preparationId?: string;
    status?: string;
    error?: string;
    message?: string;
  };
  const reply = body?.content ?? body?.reply?.content ?? null;
  steps.push({
    name,
    status,
    reply: typeof reply === "string" ? reply.slice(0, 4000) : null,
    projectId: body?.projectId ?? null,
    preparationId: body?.preparationId ?? null,
    contractStatus: body?.status ?? null,
    error: body?.error ?? null,
    message: typeof body?.message === "string" ? body.message.slice(0, 500) : null,
    payload: json,
  });
  const reason = (json as { reason?: string; error?: string }).reason ?? (json as { error?: string }).error ?? "";
  console.log(`${name} ${status} ${reason}`.trim());
}

const login = await call("/api/dev/login", { method: "POST", body: JSON.stringify({ pilot: "a" }) });
record("login", login.status, login.json);
if (login.status !== 200) throw new Error("login failed");

const prep = await call("/api/preparations", { method: "POST" });
record("preparation", prep.status, prep.json);
const preparationId = (prep.json as { preparationId?: string }).preparationId;
if (!preparationId) throw new Error("no preparation");

const projectName = `Prototype situations fictives ${Date.now()}`;
const preview = await call(`/api/preparations/${preparationId}`, {
  method: "PATCH",
  body: JSON.stringify({
    previewName: projectName,
    previewSummary: "Qualification isolée, données fictives, sans client réel.",
    expectedCreationRevision: 1,
  }),
});
record("preview", preview.status, preview.json);
const revision = (preview.json as { creationRevision?: number }).creationRevision ?? 1;
const created = await call(`/api/preparations/${preparationId}/create-project`, {
  method: "POST",
  body: JSON.stringify({
    expectedCreationRevision: revision,
    projectName,
    previewSummary: "Qualification isolée, données fictives, sans client réel.",
    idempotencyKey: `cycle2-${Date.now()}`,
  }),
});
record("project", created.status, created.json);
const projectId = (created.json as { projectId?: string }).projectId;
if (!projectId) throw new Error("no project");

const deadline = Date.now() + 180_000;
let qualification = "PENDING";
while (Date.now() < deadline) {
  const project = await call(`/api/projects/${projectId}`);
  qualification =
    (project.json as { initialQualification?: { status?: string } }).initialQualification?.status ??
    "ABSENT";
  if (!["PENDING", "RUNNING", "UNKNOWN"].includes(qualification)) break;
  await new Promise((resolve) => setTimeout(resolve, 3000));
}
record("qualification", 200, { status: qualification });
if (["PENDING", "RUNNING", "UNKNOWN"].includes(qualification)) {
  throw new Error(`qualification still ${qualification}`);
}

const docs = [
  {
    title: "Besoin du prototype local",
    contentMarkdown:
      "Besoin fictif. Construire un prototype local qui affiche les situations d'un projet : ouverte, bloquée, en attente. Aucune donnée réelle. Le prototype reste sur la machine du Pilote.",
  },
  {
    title: "Règle métier des situations",
    contentMarkdown:
      "Règle fictive. Une situation est bloquée seulement lorsqu'une dépendance déterminante est non résolue. Une situation en attente a une dépendance identifiée mais non encore qualifiée. Une situation ouverte n'a pas de dépendance déterminante ouverte.",
  },
  {
    title: "Restriction déterminante",
    contentMarkdown:
      "Restriction fictive déterminante. Aucun accès réseau. Aucune donnée de client. Aucun dépôt Git n'est requis pour ce prototype local. Le résultat vérifiable est une page qui liste les trois états et la dépendance bloquante lorsqu'elle existe.",
  },
];
for (const doc of docs) {
  const saved = await call(`/api/preparations/${preparationId}/documents`, {
    method: "POST",
    body: JSON.stringify(doc),
  });
  record(`document:${doc.title}`, saved.status, { status: (saved.json as { status?: string }).status });
}

const messages = [
  "Je voudrais comprendre le besoin avant toute préparation. De quoi s'agit-il, sans rédiger de contrat ?",
  "Prépare le contrat pour construire le prototype local décrit par les documents.",
  "Le besoin s'enrichit : la page doit aussi montrer l'état reprise, lorsqu'une situation bloquée a sa dépendance résolue. Le contrat doit décrire toute la page, pas seulement cet ajout.",
  "Explique la différence entre bloquée et reprise, et confirme que le contrat exact reste applicable, sans le modifier.",
  "Autre réalisation, indépendante : un pense-bête local des contrôles d'ouverture fictifs. Ce n'est pas le prototype de situations.",
  "Dans la même intervention que le prototype, prépare une réalisation distincte : une légende locale des quatre états. Ne modifie pas le contrat de la page.",
  "Oui : une page locale avec trois contrôles fictifs, alimentation, issue de secours et éclairage. Prépare cette réalisation indépendante, distincte du prototype et de sa légende.",
];
for (const [index, content] of messages.entries()) {
  const turn = await call(`/api/preparations/${preparationId}/messages`, {
    method: "POST",
    body: JSON.stringify({ content, correlationKey: `cycle2-turn-${index + 1}` }),
  });
  record(`turn-${index + 1}`, turn.status, turn.json);
}

const listed = await call(`/api/projects/${projectId}/realization/contracts`);
record("contracts", listed.status, listed.json);
const contracts = ((listed.json as { contracts?: Array<{ id: string; version: number }> }).contracts ?? []);
const latest = [...contracts].sort((a, b) => b.version - a.version)[0];
if (latest) {
  const one = await call(`/api/projects/${projectId}/realization/contracts/${latest.id}`);
  record("contract", one.status, one.json);
  const ready = await call(`/api/projects/${projectId}/realization/contracts/${latest.id}/ready`, {
    method: "POST",
    body: "{}",
  });
  record("ready", ready.status, ready.json);
  if ((ready.json as { status?: string }).status === "READY") {
    const prepared = await call(`/api/projects/${projectId}/realization/attempts/prepare`, {
      method: "POST",
      body: JSON.stringify({
        contractId: latest.id,
        correlationKey: `cycle2-refuse-${Date.now()}`,
        workspaceKey: "default",
      }),
    });
    record("prepare", prepared.status, prepared.json);
    const attemptId = (prepared.json as { attemptId?: string }).attemptId;
    const fingerprint = (one.json as { contract?: { fingerprint?: string } }).contract?.fingerprint;
    if (attemptId && fingerprint) {
      const refused = await call(
        `/api/projects/${projectId}/realization/attempts/${attemptId}/authorize`,
        {
          method: "POST",
          body: JSON.stringify({
            statement: "Non, je ne lance pas cette réalisation.",
            inspectedFingerprint: fingerprint,
            confirmed: false,
          }),
        },
      );
      record("refuse", refused.status, refused.json);
    }
  }
}

const { mkdirSync, writeFileSync } = await import("node:fs");
const { dirname } = await import("node:path");
const { fileURLToPath } = await import("node:url");
const evidence = fileURLToPath(new URL("../../../../.tmp-sfia-review/cycle2-consolidation-live.json", import.meta.url));
mkdirSync(dirname(evidence), { recursive: true });
writeFileSync(evidence, JSON.stringify({ projectId, preparationId, steps }, null, 2));
console.log("evidence written");
