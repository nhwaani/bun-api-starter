import { createMiddleware } from 'hono/factory';

type Window = { count: number; resetAt: number };

const windows = new Map<string, Window>();

// Clean up expired entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, win] of windows) {
    if (win.resetAt <= now) windows.delete(key);
  }
}, 300_000);

export function rateLimit(maxRequests: number, windowSeconds: number) {
  return createMiddleware(async (c, next) => {
    const key = c.req.header('CF-Connecting-IP')
      ?? c.req.header('X-Forwarded-For')
      ?? c.req.header('True-Client-IP')
      ?? 'unknown';
    const now = Date.now();
    const win = windows.get(key);

    if (!win || win.resetAt <= now) {
      windows.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
      c.res.headers.set('X-RateLimit-Remaining', String(maxRequests - 1));
      return next();
    }

    win.count++;
    c.res.headers.set('X-RateLimit-Remaining', String(maxRequests - win.count));

    if (win.count > maxRequests) {
      c.status(429);
      return c.json({
        error: 'too many requests',
        retryAfter: Math.ceil((win.resetAt - now) / 1000),
      });
    }

    await next();
  });
}
