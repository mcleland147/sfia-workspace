/**
 * Fold the other loopback name onto the configured origin when the port matches.
 * This does not trust a second origin: the browser is sent to the single configured one.
 * A different port is another lane and is left untouched.
 */
export function canonicalLoopbackRedirect(input: {
  requestHost: string | null | undefined;
  canonicalUrl: string | null | undefined;
  pathAndQuery: string;
}): string | null {
  const raw = input.canonicalUrl?.trim();
  if (!raw) return null;
  let canonical: URL;
  try {
    canonical = new URL(raw);
  } catch {
    return null;
  }
  if (canonical.protocol !== "http:" && canonical.protocol !== "https:") return null;
  const requestHost = (input.requestHost ?? "").trim().toLowerCase();
  const canonicalHost = canonical.host.toLowerCase();
  if (!requestHost || requestHost === canonicalHost) return null;

  const split = (host: string) => {
    const v6 = /^\[([^\]]+)\](?::(\d+))?$/.exec(host);
    if (v6) return { name: v6[1], port: v6[2] ?? "" };
    const idx = host.lastIndexOf(":");
    if (idx > 0 && /^\d+$/.test(host.slice(idx + 1))) {
      return { name: host.slice(0, idx), port: host.slice(idx + 1) };
    }
    return { name: host, port: "" };
  };
  const request = split(requestHost);
  const target = split(canonicalHost);
  const loopback = new Set(["localhost", "127.0.0.1", "::1"]);
  if (!loopback.has(request.name) || !loopback.has(target.name)) return null;
  if (request.port !== target.port) return null;

  const path = input.pathAndQuery.startsWith("/") ? input.pathAndQuery : `/${input.pathAndQuery}`;
  return `${canonical.origin}${path}`;
}
