import { AsyncLocalStorage } from "node:async_hooks";

type ResolutionStore = {
  values: Map<string, Promise<unknown>>;
  loads: number;
  reuses: number;
};

/**
 * One map for the current request phase. A later request, or a new phase after a
 * relevant change, starts empty, so a revoked right is seen again.
 * Do not wrap a multi-minute cognitive turn in one boundary: open a boundary for
 * the preparation reads, close it before the conductor, and open another for the
 * final conversation projection. This is not a durable permission cache.
 */
const store = new AsyncLocalStorage<ResolutionStore>();

export function runWithRequestResolutionCache<T>(work: () => Promise<T>): Promise<T> {
  return store.run({ values: new Map(), loads: 0, reuses: 0 }, work);
}

export function resolutionStats(): { loads: number; reuses: number } | null {
  const current = store.getStore();
  if (!current) return null;
  return { loads: current.loads, reuses: current.reuses };
}

/** Keys resolved in the current phase. Qualification only; not a permission cache. */
export function resolutionKeys(): string[] | null {
  const current = store.getStore();
  if (!current) return null;
  return [...current.values.keys()];
}

/**
 * Store a value already loaded by a grouped query.
 * Does not replace a verdict already resolved in this phase.
 * Outside a phase this is a no-op: callers still load individually.
 */
export function primeResolution<T>(key: string, value: T): void {
  const current = store.getStore();
  if (!current || current.values.has(key)) return;
  current.values.set(key, Promise.resolve(value));
}

export async function cachedResolution<T>(key: string, load: () => Promise<T>): Promise<T> {
  const current = store.getStore();
  if (!current) return load();
  const hit = current.values.get(key) as Promise<T> | undefined;
  if (hit) {
    current.reuses += 1;
    return hit;
  }
  current.loads += 1;
  const job = load();
  current.values.set(key, job);
  return job;
}
