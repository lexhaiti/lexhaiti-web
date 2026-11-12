import type { NextConfig } from "next";

// API proxy target for the ``/api/v1/*`` rewrite.
//
//   * On Vercel (``process.env.VERCEL`` is automatically set to "1"
//     in build and runtime): point at the public Azure Container Apps
//     custom-domain ``api.lexhaiti.org``. Hardcoded so a misconfigured
//     or missing env var can't degrade prod to a localhost rewrite —
//     which was the cause of the ``DNS_HOSTNAME_RESOLVED_PRIVATE``
//     errors that rendered every law-detail page as ``Page introuvable``
//     even though the backend was healthy.
//   * Off Vercel (local dev, CI builds): honour
//     ``LEXHAITI_API_INTERNAL_URL`` when set; default to the local
//     uvicorn on ``http://localhost:8000``.
const API_TARGET = process.env.VERCEL
  ? "https://api.lexhaiti.org"
  : (process.env.LEXHAITI_API_INTERNAL_URL ?? "http://localhost:8000");

// Hosts allowed to pull Next's dev-only resources (HMR socket, fonts,
// chunks) from an origin other than localhost. Without this, testing on
// a phone over the LAN loads the HTML but every dev resource is refused,
// the client never hydrates, and anything that depends on JS to become
// visible simply is not there. Dev only — Next ignores it in production.
const DEV_ORIGINS = ["192.168.178.68", "*.local"]

const nextConfig: NextConfig = {
  allowedDevOrigins: DEV_ORIGINS,
  // No dev badge. It is a fixed 32x36 button in the BOTTOM-LEFT corner,
  // which on a 375px phone is exactly where the drawer's last rows sit
  // and where the language dropdown opens. Measured on the dev server:
  // the "Kreyol" option rendered with aria-expanded="true" and
  // pointer-events:auto, yet elementFromPoint at its centre returned the
  // badge's shadow-DOM div, so every tap went to the badge. That is the
  // whole of "the language and dark-mode switchers don't work on my
  // phone" — a dev-only overlay, never present in production, but this
  // app IS tested from a phone over the LAN, which is what
  // allowedDevOrigins above exists for.
  devIndicators: false,
  reactCompiler: true,
  output: "standalone",
  // Builds are now type-checked. The codebase passes ``npx tsc
  // --noEmit`` on every save; flipping ``ignoreBuildErrors`` off
  // makes that contract enforceable in CI / production builds too.
  // If a type error sneaks in, ``npm run build`` will fail rather
  // than ship a broken bundle.
  typescript: {
    ignoreBuildErrors: false,
  },
  // Don't rewrite trailing slashes — FastAPI's collection routes end with `/`
  // and the proxy must pass URLs through verbatim.
  skipTrailingSlashRedirect: true,
  // Proxy /api/v1/* to the FastAPI backend so the browser sees one origin
  // (localhost:3000). This lets Auth.js cookies travel to backend requests
  // without CORS gymnastics.
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${API_TARGET}/api/v1/:path*`,
      },
    ];
  },
  // Baseline security headers on every response. HSTS is already added by
  // Vercel's edge. `frame-ancestors 'self'` (+ X-Frame-Options for older
  // browsers) blocks clickjacking of the app — including the editor panel —
  // without a full script-src CSP (which would need nonces for Next's inline
  // bootstrap and risk breaking the app).
  async headers() {
    const securityHeaders = [
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
      },
      { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
    ];
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
