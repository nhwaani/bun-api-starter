import { Hono } from 'hono';
import { eq } from 'drizzle-orm';
import { authMiddleware } from '../middleware/auth.ts';
import { db, schema } from '../db/index.ts';

export const users = new Hono();

// All user routes require auth
users.use(authMiddleware);

users.get('/me', async (c) => {
  const userId = c.get('userId');

  const found = await db
    .select()
    .from(schema.users)
    .where(eq(schema.users.id, userId))
    .limit(1);

  if (found.length === 0) {
    c.status(404);
    return c.json({ error: 'user not found' });
  }

  const user = found[0];
  return c.json({
    id: user.id,
    email: user.email,
    name: user.name,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  });
});

users.patch('/me', async (c) => {
  const userId = c.get('userId');
  const body = await c.req.json<{ name?: string }>();

  if (body.name !== undefined && body.name.length === 0) {
    c.status(400);
    return c.json({ error: 'name cannot be empty' });
  }

  if (body.name === undefined) {
    c.status(400);
    return c.json({ error: 'no fields to update' });
  }

  const updated = await db
    .update(schema.users)
    .set({ name: body.name, updatedAt: new Date() })
    .where(eq(schema.users.id, userId))
    .returning();

  if (updated.length === 0) {
    c.status(404);
    return c.json({ error: 'user not found' });
  }

  const user = updated[0];
  return c.json({
    id: user.id,
    email: user.email,
    name: user.name,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  });
});
