/**
 * Static maintenance response.
 *
 * The Azure backend (`api.lexhaiti.org`) is offline, so every data-driven page
 * would render an error. Rather than let visitors hit broken screens, the
 * middleware short-circuits *all* document requests to this page while
 * `MAINTENANCE_MODE=1`.
 *
 * Two deliberate choices:
 *
 * 1. **HTTP 503, not 200.** A 200 "we're down" page invites search engines to
 *    index the notice and drop the real URLs. 503 + `Retry-After` tells them to
 *    keep the existing index and come back later.
 * 2. **Fully self-contained.** No fonts, scripts, or API calls — only the
 *    same-origin logo. It renders even if the app itself cannot build, and it
 *    satisfies the strict CSP without needing a nonce.
 */

// Roughly a day; crawlers treat this as "check back then", not a hard promise.
export const RETRY_AFTER_SECONDS = 86400

export function maintenanceHtml(): string {
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Maintenance — LexHaiti</title>
<meta name="description" content="LexHaiti est temporairement indisponible. Le service sera rétabli prochainement.">
<link rel="icon" href="/favicon.ico">
<style>
  :root { --navy:#0D1B4C; --ink:#1a2340; --muted:#5b6480; --line:#e3e7f0; --bg:#f7f8fb; }
  * { box-sizing:border-box; }
  html,body { margin:0; padding:0; }
  body {
    min-height:100vh; display:flex; align-items:center; justify-content:center;
    padding:24px; background:var(--bg); color:var(--ink);
    font-family:"DM Sans",system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;
    line-height:1.6; -webkit-font-smoothing:antialiased;
  }
  .card {
    width:100%; max-width:560px; background:#fff; border:1px solid var(--line);
    border-radius:14px; padding:40px 32px; text-align:center;
    box-shadow:0 1px 3px rgba(13,27,76,.06), 0 8px 32px rgba(13,27,76,.07);
  }
  .logo { width:64px; height:64px; margin:0 auto 24px; display:block; }
  h1 {
    margin:0 0 8px; font-size:26px; line-height:1.25; color:var(--navy);
    font-family:"Source Serif 4",Georgia,"Times New Roman",serif; font-weight:600;
  }
  .rule { width:44px; height:3px; background:var(--navy); opacity:.18; border-radius:2px; margin:20px auto; }
  p { margin:0 0 14px; font-size:16px; }
  .ht { color:var(--muted); font-size:15px; }
  .ht strong { color:var(--ink); font-weight:600; }
  .contact { margin-top:28px; padding-top:22px; border-top:1px solid var(--line); font-size:14px; color:var(--muted); }
  a { color:var(--navy); font-weight:600; }
  a:hover { text-decoration:none; }
  @media (prefers-color-scheme: dark) {
    :root { --ink:#e8ebf5; --muted:#a3abc4; --line:#26304f; --bg:#0b1020; }
    .card { background:#121a33; box-shadow:none; }
    h1 { color:#c3cdf0; }
    a { color:#9fb4f5; }
    .rule { background:#9fb4f5; }
  }
</style>
</head>
<body>
  <main class="card">
    <img class="logo" src="/lexhaiti-logo.svg" alt="LexHaiti" width="64" height="64">
    <h1>Service temporairement indisponible</h1>
    <div class="rule"></div>
    <p>LexHaiti est momentanément hors ligne pour des raisons techniques. La base documentaire est intacte&nbsp;: aucun texte n'a été perdu.</p>
    <p class="ht"><strong>Sèvis la endisponib pou kounye a.</strong> LexHaiti fèmen tanporèman pou rezon teknik. Tout dokiman yo an sekirite&nbsp;: nou pa pèdi anyen.</p>
    <div class="contact">
      Une question&nbsp;? <a href="mailto:contact@lexhaiti.org">contact@lexhaiti.org</a>
    </div>
  </main>
</body>
</html>`
}
