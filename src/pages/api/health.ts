import type { APIRoute } from "astro";

export const prerender = false;

// Liveness probe for the container healthcheck. Deliberately touches nothing else — no Supabase, no env — so a
// healthy process answers 200 even when the database is unreachable or the configuration is incomplete.
export const GET: APIRoute = () =>
  new Response(JSON.stringify({ status: "ok" }), {
    status: 200,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
