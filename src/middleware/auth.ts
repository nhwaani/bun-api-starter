import { createMiddleware } from 'hono/factory';
import { verify } from 'hono/jwt';

export type JwtPayload = {
  sub: number;
  email: string;
  exp: number;
  iat: number;
};

export const authMiddleware = createMiddleware<{ Variables: { userId: number; email: string } }>(async (c, next) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    c.status(500);
    return c.json({ error: 'JWT_SECRET not configured' });
  }

  const header = c.req.header('Authorization');
  if (!header || !header.startsWith('Bearer ')) {
    c.status(401);
    return c.json({ error: 'Missing or malformed authorization header' });
  }

  const token = header.slice(7);
  try {
    const { payload } = await verify(token, secret, 'HS256');
    const jwt = payload as unknown as JwtPayload;
    c.set('userId', jwt.sub);
    c.set('email', jwt.email);
    await next();
  } catch (err) {
    c.status(401);
    return c.json({ error: 'Invalid or expired token' });
  }
});
