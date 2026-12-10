import { Hono } from 'hono';

export const ui = new Hono();

ui.get('/', (c) => {
  const base = c.req.header('X-Forwarded-Proto') ?? 'https';
  const host = c.req.header('Host') ?? 'localhost:8080';
  const origin = `${base}://${host}`;

  return c.html(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bun API Starter</title>
<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #0d1117; color: #c9d1d9; line-height: 1.6; }
.container { max-width: 800px; margin: 0 auto; padding: 40px 20px; }
h1 { font-size: 1.8rem; margin-bottom: 4px; color: #e6edf3; }
h2 { font-size: 1.2rem; margin: 20px 0 8px; color: #e6edf3; }
p { color: #8b949e; margin-bottom: 12px; }
.card { background: #161b22; border: 1px solid #30363d; border-radius: 8px; padding: 16px; margin-bottom: 16px; }
code { font-family: 'JetBrains Mono', 'Fira Code', monospace; background: #0d1117; padding: 2px 6px; border-radius: 4px; font-size: 0.85rem; }
pre { background: #0d1117; border: 1px solid #30363d; border-radius: 6px; padding: 12px; overflow-x: auto; font-size: 0.85rem; color: #c9d1d9; }
.endpoint { display: flex; align-items: center; gap: 8px; padding: 8px 0; border-bottom: 1px solid #21262d; }
.method { display: inline-block; padding: 2px 8px; border-radius: 4px; font-weight: 600; font-size: 0.8rem; min-width: 50px; text-align: center; }
.get { background: #1f6feb; color: #58a6ff; }
.post { background: #238636; color: #3fb950; }
.patch { background: #d29922; color: #d29922; }
.path { font-family: monospace; color: #c9d1d9; }
.desc { color: #8b949e; font-size: 0.85rem; }
.badge { display: inline-block; background: #238636; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 0.75rem; margin-right: 6px; }
a { color: #58a6ff; text-decoration: none; }
a:hover { text-decoration: underline; }
.footer { text-align: center; color: #484f58; font-size: 0.85rem; margin-top: 40px; }
</style>
</head>
<body>
<div class="container">
  <h1>⚡ Bun API Starter</h1>
  <p>
    <span class="badge">LIVE</span>
    Bun + Hono + Drizzle + PostgreSQL + JWT auth
    — <a href="https://github.com/nhwaani/bun-api-starter">GitHub</a>
  </p>

  <div class="card">
    <h2>Endpoints</h2>
    <div class="endpoint"><span class="method get">GET</span><span class="path">/health</span><span class="desc">Service health &amp; database check</span></div>
    <div class="endpoint"><span class="method post">POST</span><span class="path">/auth/register</span><span class="desc">Create account → returns JWT</span></div>
    <div class="endpoint"><span class="method post">POST</span><span class="path">/auth/login</span><span class="desc">Login → returns JWT</span></div>
    <div class="endpoint"><span class="method get">GET</span><span class="path">/users/me</span><span class="desc">Profile (auth required)</span></div>
    <div class="endpoint"><span class="method patch">PATCH</span><span class="path">/users/me</span><span class="desc">Update profile (auth required)</span></div>
  </div>

  <div class="card">
    <h2>Try it</h2>
    <pre># Register
curl -X POST ${origin}/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{"email":"alice@test.com","password":"secure-pass-123","name":"Alice"}'

# Login (copy the token)
curl -X POST ${origin}/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email":"alice@test.com","password":"secure-pass-123"}'

# Use the token
curl ${origin}/users/me \\
  -H "Authorization: Bearer <token>"</pre>
  </div>

  <div class="card">
    <h2>Deploy your own</h2>
    <p>
      This API is built with the <strong>Bun API Starter</strong> template.
      <a href="https://railway.com/deploy/calm-warm">Deploy your own copy on Railway</a>
      in one click &mdash; PostgreSQL included, JWT auth built in.
    </p>
    <p>
      First time on Railway? <a href="https://railway.com?referralCode=kQklqx">Sign up and get $20 in free credits →</a>
    </p>
  </div>

  <div class="footer">
    <a href="https://railway.com/deploy/calm-warm">Bun API Starter</a> &mdash; MIT &mdash;
    <a href="https://railway.com?referralCode=kQklqx">New to Railway? Get $20 in credits →</a>
  </div>
</div>
</body>
</html>`);
});
