import { AsyncLocalStorage } from "node:async_hooks";

/**
 * One map for the current request. A later request starts empty, so a revoked
 * right is seen again. This is not a durable permission cache.
 */
const store = new AsyncLocalStorage<Map<string, Promise<unknown>>>();

export function runWithRequestResolutionCache<T>(work: () => Promise<T>): Promise<T> {
  return store.run(new Map(), work);
}

export async function cachedResolution<T>(key: string, load: () => Promise<T>): Promise<T> {
  const current = store.getStore();
  if (!current) return load();
  const hit = current.get(key) as Promise<T> | undefined;
  if (hit) return hit;
  const job = load();
  current.set(key, job);
  return job;
}
