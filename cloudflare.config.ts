// Cloudflare Worker that serves the static site in public/.
// Deploy: npx -y cf@1.0.0-rc.6 deploy public (CI does this on every push to main).
// www.finchbuilds.dev redirects here via a zone redirect rule, not this Worker.
export default {
  worker: {
    name: "portfolio",
    compatibilityDate: "2026-12-01",
    domains: ["finchbuilds.dev"],
  },
};
