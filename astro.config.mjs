import { defineConfig } from "astro/config";

// The site is static, but the donation checkout needs one server endpoint.
// `output: "server"` with a prerendered-by-default setup lets most pages stay
// static while `src/pages/api/*` run as serverless functions on deploy.
export default defineConfig({
  output: "static",
  // On Netlify/Vercel/Cloudflare the adapter is added at deploy time.
  // Locally, `astro dev` runs the API route for us without an adapter.
});
