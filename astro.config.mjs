import { defineConfig } from "astro/config";
import netlify from "@astrojs/netlify";

// Hybrid rendering: pages are prerendered (static) by default, so the lyrics
// site is fast static HTML. Only files that opt out with
// `export const prerender = false` (the Stripe endpoint) run as serverless
// functions on Netlify.
export default defineConfig({
  output: "hybrid",
  adapter: netlify(),
});
