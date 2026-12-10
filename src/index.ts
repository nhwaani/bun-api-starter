import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { secureHeaders } from 'hono/secure-headers';
import { auth } from './routes/auth.ts';
import { users } from './routes/users.ts';
import { health } from './routes/health.ts';
import { rateLimit } from './middleware/rate-limit.ts';
import { ui } from './ui/index.ts';

const app = new Hono();

// Global middleware
app.use(logger());
app.use(secureHeaders());
app.use(
  cors({
    origin: (origin) => origin ?? '*',
    credentials: true,
  })
);

// Public routes
app.route('/', ui);
app.route('/health', health);

// Auth routes with rate limiting (20 req/min)
auth.use(rateLimit(20, 60));
app.route('/auth', auth);

// Protected routes
app.route('/users', users);

// 404 handler
app.notFound((c) => c.json({ error: 'not found' }, 404));

// Error handler
app.onError((err, c) => {
  console.error('Unhandled error:', err.message);
  return c.json({ error: 'internal server error' }, 500);
});

export default {
  port: parseInt(process.env.PORT || '8080', 10),
  fetch: app.fetch,
};
