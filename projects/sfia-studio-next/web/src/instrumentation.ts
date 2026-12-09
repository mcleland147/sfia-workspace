/**
 * C22 — Next.js process boot hook.
 * The node implementation stays in a separate module so the edge build,
 * required once middleware exists, does not load Node or the Cursor SDK.
 */

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { registerNode } = await import("./instrumentation-node");
    await registerNode();
  }
}
