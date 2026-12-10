import { Hono } from 'hono';
import { db } from '../db/index.ts';

export const health = new Hono();

health.get('/', async (c) => {
  const dbOk = await checkDatabase();
  return c.json({
    status: dbOk ? 'healthy' : 'degraded',
    database: dbOk ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

async function checkDatabase(): Promise<boolean> {
  try {
    const result = await db.execute('SELECT 1 AS ok');
    return result !== null;
  } catch {
    return false;
  }
}
