import { Hono } from 'hono';
import { sign } from 'hono/jwt';
import { eq } from 'drizzle-orm';
import { db, schema } from '../db/index.ts';

export const auth = new Hono();

const JWT_EXPIRATION = 60 * 60 * 24 * 7; // 7 days

auth.post('/register', async (c) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    c.status(500);
    return c.json({ error: 'JWT_SECRET not configured' });
  }

  const body = await c.req.json<{
    email: string;
    password: string;
    name: string;
  }>();

  if (!body.email || !body.password || !body.name) {
    c.status(400);
    return c.json({ error: 'email, password, and name are required' });
  }

  if (body.password.length < 8) {
    c.status(400);
    return c.json({ error: 'password must be at least 8 characters' });
  }

  // Check existing user
  const existing = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.email, body.email))
    .limit(1);

  if (existing.length > 0) {
    c.status(409);
    return c.json({ error: 'email already registered' });
  }

  const passwordHash = await Bun.password.hash(body.password);
  const created = await db
    .insert(schema.users)
    .values({
      email: body.email,
      name: body.name,
      passwordHash,
    })
    .returning();

  const user = created[0];
  if (!user) {
    c.status(500);
    return c.json({ error: 'failed to create user' });
  }

  const token = await sign(
    {
      sub: user.id,
      email: user.email,
      exp: Math.floor(Date.now() / 1000) + JWT_EXPIRATION,
    },
    secret,
  );

  c.status(201);
  return c.json({
    user: { id: user.id, email: user.email, name: user.name },
    token,
  });
});

auth.post('/login', async (c) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    c.status(500);
    return c.json({ error: 'JWT_SECRET not configured' });
  }

  const body = await c.req.json<{ email: string; password: string }>();

  if (!body.email || !body.password) {
    c.status(400);
    return c.json({ error: 'email and password are required' });
  }

  const found = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.email, body.email))
    .limit(1);

  if (found.length === 0) {
    c.status(401);
    return c.json({ error: 'invalid email or password' });
  }

  const user = found[0];
  const valid = await Bun.password.verify(body.password, user.passwordHash);
  if (!valid) {
    c.status(401);
    return c.json({ error: 'invalid email or password' });
  }

  const token = await sign(
    {
      sub: user.id,
      email: user.email,
      exp: Math.floor(Date.now() / 1000) + JWT_EXPIRATION,
    },
    secret,
  );

  return c.json({
    user: { id: user.id, email: user.email, name: user.name },
    token,
  });
});
