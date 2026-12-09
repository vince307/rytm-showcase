// @ts-check
import { defineConfig, envField } from "astro/config";

import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  site: "https://rytm.ariom.cloud",
  output: "server",
  integrations: [react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  // Standalone Node server (dist/server/entry.mjs), run in a container behind a TLS-terminating reverse proxy.
  adapter: node({ mode: "standalone" }),
  // The proxy sends X-Forwarded-Proto/-Host. Astro trusts those headers only for hosts listed here; without it
  // context.url is http://…, so the CSRF origin check would reject form POSTs and e-mailed links would point at http://.
  security: {
    allowedDomains: [{ hostname: "rytm.ariom.cloud", protocol: "https" }],
  },
  env: {
    schema: {
      SUPABASE_URL: envField.string({ context: "server", access: "secret", optional: true }),
      SUPABASE_KEY: envField.string({ context: "server", access: "secret", optional: true }),
      DEMO_EMAIL: envField.string({ context: "server", access: "secret", optional: true }),
      // Bearer secret for /api/keep-alive (used by the smoke test).
      // Optional so builds pass without it; the route fails closed (401).
      CRON_SECRET: envField.string({ context: "server", access: "secret", optional: true }),
    },
  },
});
